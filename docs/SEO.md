# SEO: audit, keyword map and Search Console

Audit date: 27 December 2026. Pages are generated: edit `scripts/pages/`, then run `python3 scripts/pages/pages.py`. This folder is not published.

## Problems found

| Problem | State |
|---|---|
| `http://twostrangersbd.cv/` answers 200 instead of redirecting to HTTPS. A script moves visitors, but search engines and link checkers see two versions. `http://www` also leads to plain HTTP | **Open: Cloudflare setting**, see below |
| AdSense script in the `<head>` of every home page: Lighthouse 72, largest paint 4.9 s. With the script blocked, the same live page scored 92 and 3.3 s | Fixed: AdSense stays on, everywhere as before, but loads after the page is ready |
| `robots.txt` blocked `/admin/` and `/profile/`, so search engines could not see their `noindex`. Every page links to `/profile/` | Fixed |
| `/video/`, `/text/` and `/support/` had no H1 and almost no text until JavaScript had run | Fixed |
| Titles of `/video/` and `/text/` promised Bangladesh, which the pages never mentioned | Fixed: Bangladesh has its own guide |
| No Twitter title, description or image. `og:locale` values were not valid | Fixed |
| Structured data used the name "Two Strangers Bangladesh", which appears nowhere on the site | Removed |
| Footer logo could be stretched when a logo is uploaded in the admin console | Fixed |
| `llms.txt` said "nothing stored", but profiles, reports and connection details are stored | Fixed: "chats are not stored" |
| About page said nine languages; there are ten | Fixed |
| Share image was 508 KB | Fixed: 114 KB |
| Cloudflare adds its Web Analytics script, which the security policy of the inner pages blocks (console error) | **Open: Cloudflare setting** |

Already good before: canonical addresses, sitemap, hreflang with return links, real 404 status, trailing-slash redirects, unique titles, compression, fonts, no broken internal links.

## Keyword map

One page per intent, so that pages do not compete with each other.

| Page | Main phrase | Also covers |
|---|---|---|
| `/` | random video chat with strangers | random chat, stranger video chat, talk to strangers online, no sign up, brand |
| `/video/` | free random video chat, one on one | video chat with strangers, start random video chat |
| `/text/` | random text chat with strangers | free text chat, chat without a camera |
| `/guides/random-video-chat-bangladesh/` | random video chat Bangladesh | stranger chat Bangladesh, video chat Bangladesh |
| `/bn/` | অপরিচিতদের সাথে র‍্যান্ডম ভিডিও চ্যাট | টেক্সট চ্যাট |
| `/bn/random-video-chat-bangladesh/` | বাংলাদেশে র‍্যান্ডম ভিডিও চ্যাট | ডেটা খরচ, নিরাপত্তা, সাহায্য |
| `/guides/video-chat-vs-text-chat/` | video chat vs text chat | |
| `/meet-new-people/` | meet new people online | without a dating app |
| `/talk-to-strangers/` | how to talk to strangers online | conversation starters |
| `/guides/questions-to-ask/` | questions to ask a stranger | |
| `/guides/nervous-before-a-video-chat/` | nervous about video chat | |
| `/guides/practice-a-language/` | practice a language with strangers | talking to other countries |
| `/guides/stay-safe-from-scams/` | random chat scams | sextortion help |
| `/guides/how-video-calls-connect/` | how random video chat works | WebRTC, IP address |
| `/guides/camera-or-microphone-not-working/` | camera not working in video chat | |
| `/guides/look-and-sound-good-on-video/` | look good on video chat | |
| `/safety/` | stay safe chatting with strangers | |
| `/alternatives/` | OmeTV and Omegle alternatives | |
| `/ometv-alternative/` and nine translations | OmeTV alternative | |
| `/omegle-alternative/` | Omegle alternative | |
| `/about/` | brand | matching, moderation, limits |

Search volumes were not measured: that needs Search Console or Keyword Planner data.

## Privacy claims checked against the code

| Claim | Where | Result |
|---|---|---|
| Video, voice and text go device to device | `assets/js/rtc.js` | True. Only call set-up passes through the server |
| Encrypted | WebRTC | True, in transit |
| Chats are not stored | `rtc.js`, `setup.sql` | True. Exception, and stated: a chat that a user attaches to a report |
| The other person can record | home, safety, about, guides | Stated |
| Staff join only if both agree | `staff_join_answer` | True. Emergency speaking is one-way and is stated |
| Paused after several reports | `auto_suspend_reports` | True: 5 people in 24 hours by default |
| Connection details deleted after 30 days | `private.housekeeping` | True, except banned accounts, as stated |
| 18 and over | `update_profile` | Stated age is checked. Nobody's real age is verified, and the site says so |

If a TURN relay is switched on, encrypted video passes through that relay. The privacy notice already covers it.

## Cloudflare

1. **SSL/TLS → Edge Certificates → Always Use HTTPS: on.** Then `curl -I http://twostrangersbd.cv/` must answer 301 with `location: https://…`.
2. **Analytics & Logs → Web Analytics:** switch off automatic setup for this site (Google Analytics is already in use), or allow the script in the policy and mention it in the privacy notice.

## Google Search Console, by hand

1. Open https://search.google.com/search-console, **Add property → Domain**, enter `twostrangersbd.cv`.
2. Copy the `google-site-verification=…` text. In Cloudflare: **DNS → Add record**, type `TXT`, name `@`, paste it, save. Back in Search Console press **Verify**. This can take from minutes to a day. Keep the record.
3. **Sitemaps:** submit `https://twostrangersbd.cv/sitemap.xml`. It should show "Success" and 42 pages.
4. **URL inspection:** enter the home page, press **Test live URL**, and check that the page can be indexed and the screenshot looks right.
5. Press **Request indexing** for `/`, `/video/`, `/text/`, `/bn/` and the Bangladesh guide. There is a small daily limit. The sitemap covers the rest.
6. Weekly: **Pages** (why pages are not indexed), **Performance** (queries with many impressions and few clicks need a better title), **Core Web Vitals** (needs weeks of visitors).

"Crawled, currently not indexed" is normal for a new site. Bing, Yandex and others are told by `scripts/indexnow.mjs` after each publish.

## Checks

`node scripts/seo-check.mjs [address]` runs after every publish: status, unique titles and descriptions, one H1, canonical, JSON-LD, language links, robots.txt, `noindex` on private pages, and a warning while HTTP does not redirect.
