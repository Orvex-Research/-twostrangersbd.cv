// Official video support, used by both the visitor and the staff member.
// The channel only opens after the visitor has accepted (enforced in the database).
import { h, icon, act, toast } from './lib.js';
import { Call, openCamera, stopStream } from './rtc.js';

export async function supportCall({ client, rpc, conversation, caller, mount, themLabel, onend, kind = 'video', onstate }) {
  const voice = kind === 'audio', stream = await openCamera({ video: !voice }), remote = h('video', { autoplay: true, playsInline: true }), local = h('video', { autoplay: true, playsInline: true, muted: true, srcObject: stream });
  const status = h('p.call-status', { role: 'status' }, 'Connecting…');
  let call, level = 100, quiet = false; const allowed = { audio: true, video: true }, isOn = k => stream.getTracks().some(t => t.kind === k && t.enabled), tell = () => onstate?.({ mic: isOn('audio'), cam: isOn('video'), volume: quiet ? 0 : level });
  const face = (b, v, on, off, a, z) => { b.classList.toggle('off', !v); b.setAttribute('aria-pressed', !v); b.replaceChildren(icon(v ? on : off), h('span', v ? a : z)); };
  const flip = (kind, on, off, a, z) => { const b = h('button.control', { type: 'button', onclick: () => { call.toggle(kind); draw(); } }); b.draw = () => { b.disabled = !allowed[kind] || !stream.getTracks().some(t => t.kind === kind); face(b, isOn(kind), on, off, a, z); }; return b; };
  const mic = flip('audio', 'mic', 'micoff', 'Mute', 'Unmute'), cam = !voice && flip('video', 'video', 'camoff', 'Camera off', 'Camera on'), sound = h('button.control', { type: 'button', onclick: () => { quiet = !quiet; draw(); } });
  const draw = () => { mic.draw(); if (cam) cam.draw(); remote.muted = quiet; remote.volume = level / 100; face(sound, !quiet, 'speaker', 'quiet', 'Sound off', 'Sound on'); tell(); };
  const close = () => { call.close(); stopStream(stream); box.remove(); removeEventListener('pagehide', close); };
  const box = h('div.support-call', { class: voice ? 'voice' : '' }, h('p.official-tag', icon('shield'), voice ? 'Official voice call. Not recorded.' : 'Official support call. Not recorded.'), voice && h('div.voice-face', h('span.voice-ring', h('i'), h('i'), icon('mic')), h('strong', themLabel)), h('div.support-panes', h('figure', remote, h('figcaption', themLabel)), h('figure', local, h('figcaption', 'You'))), status,
    h('div.controls', mic, cam, sound, h('button.control.stop', { type: 'button', onclick: act(async () => { close(); await onend(); }) }, icon('end'), h('span', 'End call'))));
  call = new Call({ client, topic: `support:${conversation}`, caller, ice: await rpc('support_ice', { p_conv: conversation }), stream,
    onremote: s => { remote.srcObject = s; remote.play().catch(() => {}); },
    onstate: s => { if (s === 'failed') { close(); toast('The support call could not connect.', 'bad'); onend(); } else status.textContent = { connected: 'Connected', reconnecting: 'Reconnecting…' }[s]; } });
  draw(); mount.prepend(box); addEventListener('pagehide', close); await call.start();
  return { close, el: box,
    allow(kind, on) { allowed[kind] = on; if (!on && isOn(kind)) call.toggle(kind); draw(); },
    volume(v) { quiet = !v; if (v) level = v; draw(); },
    isOn, turnOn(kind) { if (allowed[kind] && !isOn(kind)) call.toggle(kind); draw(); } };
}
export function supportThread({ rpc, side }) {
  const list = h('ol.bubbles', { 'aria-live': 'polite' }), input = h('input.message-input', { maxlength: 1000, placeholder: 'Message', 'aria-label': 'Message', autocomplete: 'off' });
  const form = h('form.composer', { onsubmit: act(async () => { const b = input.value.trim(); if (!b) return; await rpc('support_send', { p_conv: api.id, p_body: b }); input.value = ''; await api.load(); }) }, input, h('button.primary.round', { type: 'submit', 'aria-label': 'Send' }, icon('up')));
  const api = { id: null, el: h('div.thread', list, form), form, async load() {
    const id = api.id, rows = await rpc('support_messages_list', { p_conv: id }); if (id !== api.id) return;
    const key = id + ':' + rows.length + ':' + (rows.at(-1)?.id ?? ''); if (key === api.key) return; api.key = key; // nothing new
    list.replaceChildren(...rows.map(m => h('li', { class: m.sender_kind === 'system' ? 'note' : m.sender_kind === side ? 'mine' : 'theirs' }, m.sender_kind === 'system' ? m.body : [h('p', m.sender_kind === 'admin' && h('b.staff', icon('shield'), `${m.sender_name}, Two Strangers BD staff`), m.sender_kind === 'user' && side === 'admin' && h('b', m.sender_name), m.body), h('small', new Date(m.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }))])));
    list.scrollTop = list.scrollHeight;
  } };
  return api;
}
