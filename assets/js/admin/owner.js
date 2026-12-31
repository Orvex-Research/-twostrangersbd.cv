// Control room (/owner/). On one side everyone who is here right now, on the other the person staff are helping:
// writing, voice and video calls, and switches. The database checks the role on every call and logs every action.
import { h, fill, act, icon, duration, dialog, toast, field, select } from '../lib.js';
import { admin, battery, blockList, live, rpc, sb, can, me, openUser, place, browserName } from './core.js';
import { count, empty, initial } from './empty.js';
import { supportCall, supportThread } from '../support-video.js';

const KEYS = [['chat', 'Chat', 'Write messages', 'text'], ['photo', 'Photos', 'Send photos', 'photo'], ['voice', 'Voice messages', 'Send voice messages', 'mic2'], ['mic', 'Microphone', 'Be heard in calls', 'mic'], ['cam', 'Camera', 'Be seen in calls', 'video']];
const BRANDS = [[/^SM-|^GT-|^SC-/i, 'Samsung'], [/^(Redmi|POCO|Mi |M\d{4}|2\d{3}[A-Z0-9]{4,})/i, 'Xiaomi'], [/^CPH|^OPPO/i, 'Oppo'], [/^RMX/i, 'Realme'], [/^V\d{4}|^vivo/i, 'Vivo'], [/^Infinix/i, 'Infinix'], [/^TECNO/i, 'Tecno'], [/^Pixel/i, 'Google']];
const phone = (model, ua = '') => { const os = ua.match(/iPhone OS (\d+)/); if (os) return `iPhone, iOS ${os[1]}`; const m = model ?? ua.match(/Android [\d.]+; ([^;)]+?)(?: Build|\))/)?.[1]; if (!m || m === 'K') return browserName(ua).split(',')[0]; const b = BRANDS.find(x => x[0].test(m))?.[1]; return b && !m.toLowerCase().startsWith(b.toLowerCase()) ? `${b} ${m}` : m; };

admin('Control room', 'live.view', async (body, head) => {
  const mod = can('users.moderate'), talks = can('support.handle');
  const tiles = h('div.stats.tiles'), meet = h('div.meet'), pairBar = h('div'), list = h('ul.folk'), side = h('section.panel.side-list'), top = h('div'), dock = h('div.dock'), offer = h('div.offer-talk'), knobs = h('div.knobs'), thread = supportThread({ rpc, side: 'admin' }), main = h('section.panel.talk');
  let d = { online: [], queue: [], sessions: [] }, extra = {}, box = { requests: [], conversations: [] }, sel = null, find = '', doing = '', call = null, wanted = null, joining = false, drawn = null, refreshKnobs = null; const picked = new Set();
  const search = h('input', { type: 'search', placeholder: 'Search by name', 'aria-label': 'Search by name', oninput: e => { find = e.target.value.trim().toLowerCase(); drawList(); } });
  const filter = select([['', 'Everyone'], ['waiting', 'Waiting'], ['in_session', 'In a chat'], ['idle', 'Browsing']], '', { 'aria-label': 'Activity', onchange: e => { doing = e.target.value; drawList(); } });
  fill(side, talks && meet, h('div.filters', search, filter), pairBar, list); fill(main, dock, top, offer, thread.el, knobs); fill(body, tiles, h('div.desk.room-desk', side, main));

  const chatOf = id => d.sessions.find(c => c.user_a === id || c.user_b === id), convOf = id => box.conversations.find(c => c.user_id === id && c.status === 'active'), waits = id => d.queue.find(q => q.id === id);
  const pill = u => { const c = chatOf(u.id), t = convOf(u.id); return t ? h('span.pill.ok', icon('shield'), t.admin_id === me.id ? 'With you' : `With ${t.admin_name}`) : c ? h('span.pill', { class: c.mode === 'video' ? 'live' : 'ok' }, icon(c.mode === 'video' ? 'video' : 'text'), `${c.mode === 'video' ? 'Video' : 'Text'} with ${c.user_a === u.id ? c.name_b : c.name_a}`) : waits(u.id) ? h('span.pill.warn', icon('match'), `Waiting for ${waits(u.id).mode === 'video' ? 'video' : 'text'}`) : !u.online ? h('span.pill', 'Offline') : h('span.pill', 'Browsing'); };
  const states = x => { const s = x?.state ?? {}, c = chip => h('span.dev', { class: chip[1] ? '' : 'off', title: chip[2] }, icon(chip[0]), chip[3]); return s.mic === undefined && s.cam === undefined ? null : h('div.devs', c([s.mic ? 'mic' : 'micoff', s.mic, s.mic ? 'Microphone on' : 'Microphone off']), c([s.cam ? 'video' : 'camoff', s.cam, s.cam ? 'Camera on' : 'Camera off']), c([s.volume ? 'speaker' : 'quiet', s.volume, 'Sound', (s.volume ?? 0) + '%'])); };
  const facts = u => [u.country && place(u.country), (x => x !== 'Unknown' && x)(phone(extra[u.id]?.model, u.user_agent)), u.battery != null && battery(u)].filter(Boolean).map(x => h('span', x));
  // Everyone online, and people who are gone but still have an open conversation or a question.
  function folk() {
    const all = new Map(d.online.map(u => [u.id, { ...u, online: true }]));
    for (const x of [...box.requests.filter(r => r.origin === 'user'), ...box.conversations.filter(c => c.status === 'active')]) if (!all.has(x.user_id)) all.set(x.user_id, { id: x.user_id, display_name: x.display_name, gender: x.gender, online: false, activity: 'idle' });
    const rank = u => box.requests.some(r => r.origin === 'user' && r.user_id === u.id) ? 0 : convOf(u.id)?.unread ? 1 : waits(u.id) ? 2 : u.online ? 3 : 4;
    return [...all.values()].map(u => [rank(u), u]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  }
  const person = id => folk().find(u => u.id === id);

  function draw() {
    const inside = m => d.sessions.filter(c => c.mode === m).length * 2, tile = (n, label, ic) => h('div', h('i.glyph', icon(ic)), h('div', count(label, n), h('span', label)));
    fill(tiles, tile(d.online.length, 'Live now', 'live'), tile(d.queue.length, 'Looking for a match', 'match'), tile(inside('video'), 'In video calls', 'video'), tile(inside('text'), 'In text chats', 'text')); drawList(); drawTalk();
  }
  function drawList() {
    for (const id of picked) if (!waits(id)) picked.delete(id);
    const pairs = mod && d.queue.length > 1, rows = folk().filter(u => (!doing || (doing === 'waiting' ? waits(u.id) : doing === 'in_session' ? chatOf(u.id) : !waits(u.id) && !chatOf(u.id))) && (!find || u.display_name.toLowerCase().includes(find)));
    fill(pairBar, pairs && h('div.pair-bar', h('small', 'Tick two people who wait'), h('button.small', { type: 'button', disabled: picked.size !== 2, onclick: act(connect) }, icon('link'), 'Connect the two')));
    fill(list, rows.length ? rows.map(u => { const asks = box.requests.find(r => r.origin === 'user' && r.user_id === u.id), n = convOf(u.id)?.unread;
      return h('li', { class: sel === u.id ? 'on' : '' }, pairs && waits(u.id) && h('input', { type: 'checkbox', checked: picked.has(u.id), 'aria-label': `Choose ${u.display_name}`, onchange: e => { if (e.target.checked) { if (picked.size === 2) picked.delete([...picked][0]); picked.add(u.id); } else picked.delete(u.id); drawList(); } }),
        h('button', { type: 'button', 'aria-current': sel === u.id ? 'true' : null, onclick: () => choose(u.id) }, initial(u.display_name, u.online), h('span.grow', h('span.split', h('strong', u.display_name), n > 0 ? h('span.badge', n) : asks ? h('span.pill.bad', 'Asks for help') : u.reports > 0 && h('span.pill.bad', icon('flag'), u.reports)), h('span.facts', pill(u), facts(u))))); }) : h('li.none', d.online.length ? 'No one matches.' : 'No one is online right now.'));
  }
  function choose(id) { sel = id; document.body.classList.toggle('talking', !!id); drawList(); drawTalk(); if (id && innerWidth < 900) scrollTo(0, 0); }

  function drawTalk() {
    const u = sel && person(sel); if (sel && !u && !call) { sel = null; document.body.classList.remove('talking'); }
    if (!u) { thread.el.hidden = knobs.hidden = true; thread.id = null; drawn = null; refreshKnobs = null; fill(offer); return fill(top, empty('text', 'Choose a person', talks ? 'Pick anyone on the list, or press Start matching to meet the next person.' : 'Pick anyone on the list.')); }
    const c = convOf(u.id), mine = c?.admin_id === me.id, chat = chatOf(u.id), asks = box.requests.find(r => r.origin === 'user' && r.user_id === u.id);
    if (call && (box.conversations.find(x => x.id === call.id)?.video_status !== 'accepted')) { call.close(); call = null; }
    fill(top, h('div.talk-head', h('button.square.back', { type: 'button', 'aria-label': 'Back to the list', onclick: () => choose(null) }, icon('back')), initial(u.display_name, u.online), h('div.grow', h('button.link', { type: 'button', onclick: act(() => openUser(u.id, run)) }, u.display_name), h('small', [u.gender, u.online ? null : 'offline'].filter(Boolean).join(', ') || 'Gender not set')),
      mine && h('button.small', { type: 'button', onclick: act(async () => { await rpc('support_close', { p_conv: c.id }); await run(); }) }, 'End chat'), mine && h('button.small.primary', { type: 'button', onclick: act(async () => { await rpc('support_close', { p_conv: c.id }); choose(null); seek(true); }) }, icon('next'), 'Next'), can('users.ban') && h('button.small.danger', { type: 'button', onclick: () => ban(u) }, icon('ban'), 'Ban')), h('div.facts', pill(u), facts(u), states(extra[u.id])));
    const go = (kind, ic, label, cls) => h('button', { type: 'button', class: cls ?? '', onclick: act(() => begin(u, kind)) }, icon(ic), label);
    fill(offer, asks ? h('div.request', h('strong', asks.subject), h('p', asks.message), talks && h('button.primary', { type: 'button', onclick: act(async () => { await rpc('admin_support_accept', { p_request: asks.id }); await run(); }) }, 'Answer'))
      : chat && !c ? [h('p', `${u.display_name} is in a ${chat.mode === 'video' ? 'video call' : 'text chat'} with ${chat.user_a === u.id ? chat.name_b : chat.name_a}.`), mod && h('div.row', h('a.button.primary', { href: `/owner/join/?speak=1&s=${chat.id}` }, icon('mic'), 'Speak in their chat'), h('a.button', { href: `/owner/join/?s=${chat.id}` }, 'Ask to see and hear'), h('button', { type: 'button', onclick: act(async () => { await rpc('admin_end_session', { p_session: chat.id, p_reason: 'Ended from the Control room' }); toast('Chat ended.'); await run(); }) }, 'End their chat'))]
      : !talks ? null : !c ? u.online ? [h('p', waits(u.id) ? 'Starts at once. They see that you are from the team.' : 'Opens by itself on their screen, within half a minute. They see that you are from the team.'), h('div.row', go(null, 'text', 'Chat', 'primary'), go('audio', 'mic', 'Voice call'), go('video', 'video', 'Video call'))] : h('p', 'Not online right now.')
      : !mine ? [h('p', `${c.admin_name} is talking with ${u.display_name}.`), h('button', { type: 'button', onclick: act(async () => { await rpc('admin_support_join', { p_conv: c.id }); await run(); }) }, 'Take over')]
      : call ? null : c.video_status === 'invited' ? h('div.ringing', h('span.seek', { 'aria-hidden': 'true' }, h('i'), h('i'), icon(c.call_kind === 'audio' ? 'mic' : 'video')), h('p', `Calling ${u.display_name}… They have to accept.`), h('button', { type: 'button', onclick: act(async () => { wanted = null; await rpc('support_video', { p_conv: c.id, p_action: 'end' }); await run(); }) }, 'Cancel'))
      : c.video_status === 'accepted' ? h('button.primary', { type: 'button', disabled: joining, onclick: act(() => join(c)) }, 'Join the call') : h('div.row', go('audio', 'mic', 'Voice call'), go('video', 'video', 'Video call')));
    thread.el.hidden = !c; if (c) { thread.id = c.id; thread.form.hidden = !mine; thread.load().catch(() => {}); }
    knobs.hidden = !mod || !u.online; if (!knobs.hidden) { if (drawn !== u.id) { drawn = u.id; refreshKnobs = control(u); } refreshKnobs(); }
    if (mine && c.video_status === 'accepted' && wanted === c.id && !call && !joining) join(c);
  }
  async function begin(u, kind) {
    const m = await rpc('admin_match_user', { p_user: u.id, ...(kind && { p_call: kind }) }); if (kind) wanted = m.conversation_id; await run(); if (!kind) thread.form.querySelector('input')?.focus();
  }
  async function join(c) {
    joining = true; wanted = null; const end = () => rpc('support_video', { p_conv: c.id, p_action: 'end' }).catch(() => {});
    try { call = await supportCall({ client: sb, rpc, conversation: c.id, caller: true, kind: c.call_kind, mount: dock, themLabel: c.display_name, onend: async () => { call = null; await end(); await run(); } }); call.id = c.id; } catch (e) { toast(e.message, 'bad'); await end(); } finally { joining = false; }
    await run();
  }
  function ban(u) {
    const why = h('input#ban-why', { maxlength: 300, value: 'Broke the rules' });
    dialog({ title: `Ban ${u.display_name} now?`, body: h('div.form', h('p', 'Their chat ends and they lose access at once.'), field('Reason', why, 'The person sees this.')), actions: [{ label: 'Cancel' }, { label: 'Ban', cls: 'danger', run: async () => { await rpc('admin_set_user_status', { p_user: u.id, p_status: 'banned', p_reason: why.value, p_hours: null }); toast(`${u.display_name} is banned.`); await run(); } }] });
  }
  // Switches for the chosen person. They work at once, and the person is told about each change.
  function control(u) {
    const id = u.id, boxes = {}, level = h('output'), slide = h('input', { type: 'range', min: 0, max: 100, step: 5, 'aria-label': 'Speaker volume' }); let moving = false;
    const set = async (k, on) => { extra[id] = { ...extra[id], ...await rpc('admin_control', { p_user: id, p_key: k, p_on: on }) }; };
    const rows = KEYS.map(([k, label, hint, ic]) => {
      const box = boxes[k] = h('input', { type: 'checkbox', 'aria-label': label, onchange: async () => { box.disabled = true; try { await set(k, box.checked); toast(`${label} ${box.checked ? 'on' : 'off'} for ${u.display_name}.`); } catch (e) { box.checked = !box.checked; toast(e.message, 'bad'); } box.disabled = false; } });
      return h('div.ctl', icon(ic), h('div.grow', h('strong', label), h('small', hint)), ['mic', 'cam'].includes(k) && h('button.small', { type: 'button', title: 'Nothing opens by itself: they press the button', onclick: act(async () => { if (!box.checked) { box.checked = true; await set(k, true); } await rpc('admin_ask_device', { p_user: id, p_kind: k }); toast(`${u.display_name} was asked to turn it on.`); }) }, 'Ask to turn on'), h('span.switch', box, h('span')));
    });
    slide.oninput = () => { moving = true; level.textContent = slide.value + '%'; }; slide.onchange = act(async () => { await rpc('admin_speaker', { p_user: id, p_volume: +slide.value }); setTimeout(() => { moving = false; }, 6000); });
    const set100 = v => act(async () => { slide.value = v; slide.oninput(); await slide.onchange(); });
    fill(knobs, h('h2', 'Switches'), rows, h('div.ctl.sound', icon('speaker'), h('div.grow', h('strong', 'Speaker'), h('small', 'How loud they hear the call. On an iPhone only on and off work.'), slide), level, h('div.row', h('button.small', { type: 'button', onclick: set100(0) }, 'Off'), h('button.small', { type: 'button', onclick: set100(100) }, 'Full'))));
    return () => { const x = extra[id]; if (!x) return; for (const [k] of KEYS) if (!boxes[k].disabled) boxes[k].checked = x[k]; if (!moving && document.activeElement !== slide) { slide.value = x.state?.volume ?? 100; level.textContent = x.state?.volume == null ? '' : x.state.volume + '%'; } };
  }
  // Matching for staff: whoever presses Start next comes here before anyone else.
  let seeking = 0, tries;
  function drawMeet() {
    fill(meet, seeking > 0 && h('span.seek', { 'aria-hidden': 'true' }, h('i'), h('i'), icon('match')), h('div.grow', h('strong', seeking ? 'Looking for someone…' : 'Match with me'), h('small', seeking ? 'The next person who presses Start comes to you.' : 'Meet the next person who presses Start.')), h('button', { type: 'button', class: seeking ? '' : 'primary', onclick: () => seek(!seeking) }, seeking ? 'Stop' : 'Start matching'));
  }
  function seek(on) { clearTimeout(tries); const was = seeking; seeking = on ? Date.now() : 0; drawMeet(); if (on) attempt(seeking); else if (was) rpc('admin_match_stop').catch(() => {}); }
  async function attempt(id) {
    try { const m = await rpc('admin_match_user'); if (m) { seeking = 0; drawMeet(); if (m.call) wanted = m.conversation_id; sel = m.user_id; document.body.classList.add('talking'); await run(); toast(`You are connected with ${person(sel)?.display_name ?? 'someone'}.`); thread.form.querySelector('input')?.focus(); return; } } catch (e) { if (!['NETWORK', 'UNKNOWN'].includes(e.code)) { seek(false); return toast(e.message, 'bad'); } }
    if (seeking === id) tries = setTimeout(() => attempt(id), 2000);
  }
  async function connect() {
    const [a, b] = picked, m = await rpc('admin_introduce', { p_a: a, p_b: b }).catch(async e => { if (e.code !== 'BLOCKED_PAIR') throw e; const box = await blockList(a, b, () => { dlg.close(); toast('Now press Connect the two again.'); }), dlg = dialog({ title: 'They cannot meet: there is a block', body: box, actions: [{ label: 'Close' }] }); });
    if (!m) return; picked.clear(); toast(m === 'video' ? 'Connected in a video call.' : 'Connected in a text chat.'); await run();
  }
  drawMeet();
  // Last, because the first load draws with everything above.
  const run = await live(['video_queue', 'video_sessions', 'reports', 'support_requests', 'support_conversations', 'support_messages', 'staff_joins'], async () => {
    [d, extra, box] = await Promise.all([rpc('admin_live'), mod ? rpc('admin_people') : {}, talks ? rpc('admin_support_inbox') : box]); draw();
  });
  setInterval(() => document.querySelectorAll('[data-since]').forEach(e => { e.textContent = duration(e.dataset.since); }), 1000);
});
