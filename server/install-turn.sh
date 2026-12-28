#!/usr/bin/env bash
# Sets up a TURN relay (coturn) for video calls on a fresh Ubuntu or Debian server.
#   sudo bash install-turn.sh                          ports 3478 only
#   sudo bash install-turn.sh turn.example.com         also port 443 with TLS, for strict networks
# Safe to run again: it keeps the same password. New password: add --new-password.
set -euo pipefail
DOMAIN=""; NEW=0
for a in "$@"; do case "$a" in --new-password) NEW=1 ;; -*) echo "Unknown option $a"; exit 1 ;; *) DOMAIN="$a" ;; esac; done
[ "$(id -u)" = 0 ] || { echo "Run this with sudo."; exit 1; }
[[ -z "$DOMAIN" || "$DOMAIN" =~ ^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ ]] || { echo "That is not a domain name: $DOMAIN"; exit 1; }

export DEBIAN_FRONTEND=noninteractive
apt-get update -qq; apt-get install -y -qq coturn curl openssl iproute2 >/dev/null
[ -z "$DOMAIN" ] || apt-get install -y -qq certbot >/dev/null

PRIVATE=$(ip -4 route get 1.1.1.1 | sed -n 's/.* src \([0-9.]*\).*/\1/p')
PUBLIC=${PUBLIC_IP:-$(curl -4 -fsS -m 15 https://api.ipify.org || curl -4 -fsS -m 15 https://ifconfig.me)}
[[ "$PUBLIC" =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}$ ]] || { echo "Could not find this server's public address."; exit 1; }
EXTERNAL=$PUBLIC; [ "$PUBLIC" = "$PRIVATE" ] || EXTERNAL="$PUBLIC/$PRIVATE" # behind the provider's NAT

KEEP=/etc/coturn-login; umask 077
if [ $NEW = 1 ] || [ ! -s $KEEP ]; then echo "tsbd$(openssl rand -hex 3) $(openssl rand -hex 24)" > $KEEP; fi
read -r NAME PASS < $KEEP

CERTS=/etc/coturn-certs; TLS="no-tls
no-dtls"
if [ -n "$DOMAIN" ]; then
  mkdir -p $CERTS /etc/letsencrypt/renewal-hooks/deploy
  cat > /etc/letsencrypt/renewal-hooks/deploy/coturn.sh <<H
#!/bin/sh
install -o turnserver -g turnserver -m 600 /etc/letsencrypt/live/$DOMAIN/fullchain.pem $CERTS/cert.pem
install -o turnserver -g turnserver -m 600 /etc/letsencrypt/live/$DOMAIN/privkey.pem $CERTS/key.pem
systemctl restart coturn
H
  chmod 755 /etc/letsencrypt/renewal-hooks/deploy/coturn.sh; chown turnserver:turnserver $CERTS
fi

# Firewall of the server itself, only where it is in use. Port 80 is for the certificate.
if command -v ufw >/dev/null && ufw status | grep -q 'Status: active'; then
  ufw allow 3478 >/dev/null; ufw allow 49152:65535/udp >/dev/null; [ -z "$DOMAIN" ] || { ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; }
fi

if [ -n "$DOMAIN" ]; then
  certbot certonly --standalone --non-interactive --agree-tos --register-unsafely-without-email --keep-until-expiring -d "$DOMAIN" || { echo "No certificate. Does $DOMAIN point to $PUBLIC (in Cloudflare: DNS only, grey cloud), and is port 80 open?"; exit 1; }
  sed '/systemctl/d' /etc/letsencrypt/renewal-hooks/deploy/coturn.sh | sh
  TLS="tls-listening-port=443
cert=$CERTS/cert.pem
pkey=$CERTS/key.pem
no-tlsv1
no-tlsv1_1
no-dtls"
fi

cat > /etc/turnserver.conf <<C
# Written by install-turn.sh
listening-port=3478
listening-ip=$PRIVATE
relay-ip=$PRIVATE
external-ip=$EXTERNAL
min-port=49152
max-port=65535
fingerprint
lt-cred-mech
user=$NAME:$PASS
realm=${DOMAIN:-twostrangersbd.cv}
$TLS
# One connection may use at most about 8 Mbit/s, and 2000 may run at once.
max-bps=1000000
total-quota=2000
stale-nonce=600
no-cli
no-multicast-peers
no-tcp-relay
no-stdout-log
syslog
# Nobody may use the relay to reach private networks. The server's own address is needed
# when both people of a call come through this relay.
allowed-peer-ip=$PRIVATE
denied-peer-ip=0.0.0.0-0.255.255.255
denied-peer-ip=10.0.0.0-10.255.255.255
denied-peer-ip=100.64.0.0-100.127.255.255
denied-peer-ip=127.0.0.0-127.255.255.255
denied-peer-ip=169.254.0.0-169.254.255.255
denied-peer-ip=172.16.0.0-172.31.255.255
denied-peer-ip=192.0.0.0-192.0.0.255
denied-peer-ip=192.168.0.0-192.168.255.255
denied-peer-ip=198.18.0.0-198.19.255.255
denied-peer-ip=240.0.0.0-255.255.255.255
C
chown root:turnserver /etc/turnserver.conf; chmod 640 /etc/turnserver.conf
[ ! -f /etc/default/coturn ] || sed -i 's/^#\?TURNSERVER_ENABLED=.*/TURNSERVER_ENABLED=1/' /etc/default/coturn
mkdir -p /etc/systemd/system/coturn.service.d; umask 022
printf '[Service]\nAmbientCapabilities=CAP_NET_BIND_SERVICE\nLimitNOFILE=65536\nRestart=always\n' > /etc/systemd/system/coturn.service.d/relay.conf
chmod 644 /etc/systemd/system/coturn.service.d/relay.conf
systemctl daemon-reload; systemctl enable coturn >/dev/null 2>&1; systemctl restart coturn; sleep 2
systemctl is-active --quiet coturn || { echo "The relay did not start. See: journalctl -u coturn -n 50"; exit 1; }

HOST=${DOMAIN:-$PUBLIC}; URLS="\"turn:$HOST:3478?transport=udp\", \"turn:$HOST:3478?transport=tcp\""
[ -z "$DOMAIN" ] || URLS="$URLS, \"turns:$DOMAIN:443?transport=tcp\""
echo; echo "The relay runs. In the provider's own firewall, open: 3478 (TCP and UDP), 49152-65535 (UDP)${DOMAIN:+, 80 and 443 (TCP)}."
echo "Paste this under Admin → Settings → Video connections → ICE servers:"; echo
echo "[{\"urls\": [\"stun:stun.cloudflare.com:3478\", \"stun:stun.l.google.com:19302\"]}, {\"urls\": [$URLS], \"username\": \"$NAME\", \"credential\": \"$PASS\"}]"
