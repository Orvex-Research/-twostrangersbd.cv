// Control room (/owner/): everyone who is here right now, and quick help for each of them.
// The database checks the role on every call, and every action is kept in the activity log.
import { h, fill, act, icon, duration, dialog, toast, select } from '../lib.js';
import { admin, battery, blockList, live, rpc, can, me, openUser, inviteUser, place, browserName } from './core.js';
import { count, empty, initial } from './empty.js';
import { reportList } from './reports.js';

const KEYS = [['chat', 'Chat', 'Write messages', 'text'], ['photo', 'Photos', 'Send photos', 'photo'], ['voice', 'Voice messages', 'Send voice messages', 'mic2'], ['mic', 'Microphone', 'Be heard in calls', 'mic'], ['cam', 'Camera', 'Be seen in calls', 'video']];
const BRANDS = [[/^SM-|^GT-|^SC-/i, 'Samsung'], [/^(Redmi|POCO|Mi |M\d{4}|2\d{3}[A-Z0-9]{4,})/i, 'Xiaomi'], [/^CPH|^OPPO/i, 'Oppo'], [/^RMX/i, 'Realme'], [/^V\d{4}|^vivo/i, 'Vivo'], [/^Infinix/i, 'Infinix'], [/^TECNO/i, 'Tecno'], [/^Pixel/i, 'Google']];
const phone = (model, ua = '') => { const os = ua.match(/iPhone OS (\d+)/); if (os) return `iPhone, iOS ${os[1]}`; const m = model ?? ua.match(/Android [\d.]+; ([^;)]+?)(?: Build|\))/)?.[1]; if (!m || m === 'K') return browserName(ua).split(',')[0]; const b = BRANDS.find(x => x[0].test(m))?.[1]; return b && !m.toLowerCase().startsWith(b.toLowerCase()) ? `${b} ${m}` : m; };

admin('Control room', 'live.view', async (body, head) => {
  const act_ = can('users.moderate'), tiles = h('div.stats.tiles'), chats = h('section.panel'), meet = h('section.panel.meet'), queue = h('section.panel'), people = h('div.crew'), title = h('h2'), reports = h('section.panel'); let d, extra = {}, open = null, find = '', doing = ''; const invited = new Set();
  const search = h('input', { type: 'search', placeholder: 'Search by name', 'aria-label': 'Search by name', oninput: e => { find = e.target.value.trim().toLowerCase(); draw(); } });
  const filter = select([['', 'Everyone'], ['in_session', 'In a chat'], ['waiting', 'Waiting'], ['idle', 'Browsing']], '', { 'aria-label': 'Activity', onchange: e => { doing = e.target.value; draw(); } });
  if (can('support.handle')) head.lastChild.append(h('a.button', { href: '/admin/support/' }, icon('text'), 'Conversations'));
  if (can('owner')) head.lastChild.append(h('a.button', { href: '/admin/owner/' }, icon('user'), 'Staff accounts'));
  fill(body, h('p', `Hello ${me.display_name}. Everyone who is on the site right now, with quick help for each of them.`), tiles, can('support.handle') && meet, queue, h('section.panel', title, h('div.filters', search, filter), people), chats, can('reports.manage') && reports);
  const chatOf = u => d.sessions.find(c => c.user_a === u.id || c.user_b === u.id);
  const pill = u => { const c = chatOf(u); return c ? h('span.pill', { class: c.mode === 'video' ? 'live' : 'ok' }, icon(c.mode === 'video' ? 'video' : 'text'), `${c.mode === 'video' ? 'Video' : 'Text'} with ${c.user_a === u.id ? c.name_b : c.name_a}`) : u.activity === 'waiting' ? h('span.pill.warn', icon('match'), 'Looking for a match') : h('span.pill', 'Browsing'); };
  const states = x => { const s = x?.state ?? {}, c = chip => h('span.dev', { class: chip[1] ? '' : 'off', title: chip[2] }, icon(chip[0]), chip[3]); return s.mic === undefined && s.cam === undefined ? null : h('div.devs', c([s.mic ? 'mic' : 'micoff', s.mic, s.mic ? 'Microphone on' : 'Microphone off']), c([s.cam ? 'video' : 'camoff', s.cam, s.cam ? 'Camera on' : 'Camera off']), c([s.volume ? 'speaker' : 'quiet', s.volume, 'Sound', (s.volume ?? 0) + '%'])); };
  const facts = u => [place(u.country), (x => x !== 'Unknown' && x)(phone(extra[u.id]?.model, u.user_agent)), u.battery != null && battery(u)].filter(Boolean).map(x => h('span', x));

  function draw() {
    const inside = m => d.sessions.filter(c => c.mode === m).length * 2, tile = (n, label, ic) => h('div', h('i.glyph', icon(ic)), count(label, n), h('span', label));
    fill(tiles, tile(d.online.length, 'Live now', 'live'), tile(d.queue.length, 'Looking for a match', 'match'), tile(inside('video'), 'In video calls', 'video'), tile(inside('text'), 'In text chats', 'text'));
    const list = d.online.filter(u => (!doing || u.activity === doing) && (!find || u.display_name.toLowerCase().includes(find)));
    drawQueue();
    title.textContent = `People (${list.length})`;
    fill(people, list.length ? list.map(u => h('article.mate', h('div.mate-top', initial(u.display_name, true), h('div.grow', h('button.link', { type: 'button', onclick: act(() => openUser(u.id, run)) }, u.display_name), h('small', u.gender ?? 'Gender not set')), u.reports > 0 && h('span.pill.bad', icon('flag'), u.reports)), h('div', pill(u)), h('div.facts', facts(u)), states(extra[u.id]),
      h('div.mate-act', act_ && h('button.small.primary', { type: 'button', onclick: () => control(u.id) }, icon('gear'), 'Control'), can('support.handle') && talk(u), can('users.ban') && h('button.small.danger', { type: 'button', onclick: () => ban(u) }, icon('ban'), 'Ban')))) : empty('live', d.online.length ? 'No one matches' : 'No one is online', d.online.length ? '' : 'Visitors appear here as soon as they open the site.'));
    fill(chats, h('h2', `Chats right now (${d.sessions.length})`), d.sessions.length ? h('div.crew', d.sessions.map(s => h('article.mate', h('strong', `${s.name_a} and ${s.name_b}`), h('div.facts', h('span.pill', { class: s.mode === 'video' ? 'live' : 'ok' }, icon(s.mode === 'video' ? 'video' : 'text'), s.mode === 'video' ? 'Video call' : 'Text chat'), h('span', { 'data-since': s.connected_at ?? s.created_at }, duration(s.connected_at ?? s.created_at)), s.status !== 'connected' && h('span.pill.warn', 'Connecting')),
      act_ && h('div.mate-act', s.staff ? h('span.pill.live', 'Staff in chat') : [h('a.button.small.primary', { href: `/admin/join/?speak=1&from=owner&s=${s.id}` }, icon('mic'), 'Speak now'), h('a.button.small', { href: `/admin/join/?from=owner&s=${s.id}` }, icon('video'), 'Ask to join')], h('button.small', { type: 'button', onclick: act(async () => { await rpc('admin_end_session', { p_session: s.id, p_reason: 'Ended from the Control room' }); toast('Chat ended.'); await run(); }) }, 'End'))))) : empty('text', 'No chats right now', 'Calls and text chats appear here the moment they start.'));
  }
  // Matching for staff: the next person who waits comes into an official conversation.
  let seeking = 0, tries;
  function drawMeet() {
    fill(meet, h('div.grow', h('h2', seeking ? 'Looking for someone…' : 'Match with someone'), h('p', seeking ? 'The next person who presses Start comes to you. Keep this page open.' : 'You are connected with someone who is waiting for a chat right now. They see that you are from the team.')), seeking > 0 && h('span.seek', { 'aria-hidden': 'true' }, h('i'), h('i'), icon('match')), h('button', { type: 'button', class: seeking ? '' : 'primary', onclick: () => seek(!seeking) }, seeking ? 'Stop' : [icon('match'), 'Start matching']));
  }
  function seek(on) { clearTimeout(tries); seeking = on ? Date.now() : 0; drawMeet(); if (on) attempt(seeking); }
  async function attempt(id) {
    try { const m = await rpc('admin_match_user'); if (m) return enter(m); } catch (e) { if (!['NETWORK', 'UNKNOWN'].includes(e.code)) { seek(false); return toast(e.message, 'bad'); } }
    if (seeking === id) tries = setTimeout(() => attempt(id), 2000);
  }
  const enter = m => { seeking = 0; location.href = `/admin/support/?m=1&c=${m.conversation_id}`; };
  // Everyone in the queue: talk with one of them, or bring two of them together.
  const picked = new Set();
  function drawQueue() {
    for (const id of picked) if (!d.queue.some(q => q.id === id)) picked.delete(id);
    const pick = q => h('input', { type: 'checkbox', checked: picked.has(q.id), 'aria-label': `Choose ${q.display_name}`, onchange: e => { if (e.target.checked) { if (picked.size === 2) picked.delete([...picked][0]); picked.add(q.id); } else picked.delete(q.id); drawQueue(); } });
    fill(queue, h('div.split', h('h2', `Waiting for a match (${d.queue.length})`), act_ && d.queue.length > 1 && h('button.primary', { type: 'button', disabled: picked.size !== 2, onclick: act(connect) }, icon('link'), 'Connect the two')), d.queue.length ? h('div.crew', d.queue.map(q => h('article.mate', { class: picked.has(q.id) ? 'chosen' : '' }, h('label.mate-top', act_ && d.queue.length > 1 && pick(q), initial(q.display_name, true), h('div.grow', h('strong', q.display_name), h('small', `${q.gender}, ${q.mode === 'video' ? 'video call' : 'text chat'}, `, h('span', { 'data-since': q.joined_at }, duration(q.joined_at))))),
      can('support.handle') && h('div.mate-act', h('button.small.primary', { type: 'button', onclick: act(async () => enter(await rpc('admin_match_user', { p_user: q.id }))) }, icon('text'), 'Match with me'))))) : h('p.quiet', icon('match'), 'Nobody is waiting. People appear here when they press Start.'));
  }
  async function connect() {
    const [a, b] = picked, m = await rpc('admin_introduce', { p_a: a, p_b: b }).catch(async e => { if (e.code !== 'BLOCKED_PAIR') throw e; const box = await blockList(a, b, () => { dlg.close(); toast('Now press Connect the two again.'); }), dlg = dialog({ title: 'They cannot meet: there is a block', body: box, actions: [{ label: 'Close' }] }); });
    if (!m) return; picked.clear(); toast(m === 'video' ? 'Connected in a video call.' : 'Connected in a text chat.'); await run();
  }
  const talk = u => u.support_active ? h('button.small', { type: 'button', onclick: act(() => goTo(u.id)) }, icon('text'), 'Open chat') : u.support_pending ? h('span.pill.warn', 'Invited') : [['text', 'Text'], ['video', 'Video']].map(([k, l]) => h('button.small', { type: 'button', onclick: () => inviteUser(u.id, u.display_name, () => { invited.add(u.id); run(); }, k) }, icon(k), l));
  async function goTo(id) { const c = (await rpc('admin_support_inbox')).conversations.find(x => x.user_id === id && x.status === 'active'); if (c) location.href = '/admin/support/?c=' + c.id; else toast('That conversation has ended.', 'bad'); }
  function accepted(u) { dialog({ title: `${u.display_name} said yes`, body: h('p', 'They are waiting to talk with you.'), actions: [{ label: 'Later' }, { label: 'Open conversation', cls: 'primary', run: () => goTo(u.id) }] }); }
  function ban(u) {
    const why = h('input#ban-why', { maxlength: 300, value: 'Broke the rules' });
    dialog({ title: `Ban ${u.display_name} now?`, body: h('div.form', h('p', 'Their chat ends and they lose access at once. You can lift the ban under Users.'), h('label.field', h('span', 'Reason'), why, h('small', 'The person sees this.'))), actions: [{ label: 'Cancel' }, { label: 'Ban', cls: 'danger', run: async () => { await rpc('admin_set_user_status', { p_user: u.id, p_status: 'banned', p_reason: why.value, p_hours: null }); toast(`${u.display_name} is banned.`); await run(); } }] });
  }
  // Switches for one person. They work at once, and the person is told about each change.
  function control(id) {
    const u = d.online.find(x => x.id === id), info = h('div.facts'), now = h('div'), boxes = {}, level = h('output'), slide = h('input', { type: 'range', min: 0, max: 100, step: 5, 'aria-label': 'Speaker volume' }); let moving = false;
    const rows = KEYS.map(([k, label, hint, ic]) => {
      const box = boxes[k] = h('input', { type: 'checkbox', 'aria-label': label, onchange: async () => { box.disabled = true; try { extra[id] = { ...extra[id], ...await rpc('admin_control', { p_user: id, p_key: k, p_on: box.checked }) }; toast(`${label} ${box.checked ? 'on' : 'off'} for ${u.display_name}.`); } catch (e) { box.checked = !box.checked; toast(e.message, 'bad'); } box.disabled = false; } });
      return h('div.ctl', icon(ic), h('div.grow', h('strong', label), h('small', hint)), ['mic', 'cam'].includes(k) && h('button.small', { type: 'button', title: 'Nothing opens by itself: they press the button', onclick: act(async () => { if (!box.checked) { box.checked = true; extra[id] = { ...extra[id], ...await rpc('admin_control', { p_user: id, p_key: k, p_on: true }) }; } await rpc('admin_ask_device', { p_user: id, p_kind: k }); toast(`${u.display_name} was asked to turn it on.`); }) }, 'Ask to turn on'), h('span.switch', box, h('span')));
    });
    slide.oninput = () => { moving = true; level.textContent = slide.value + '%'; }; slide.onchange = act(async () => { await rpc('admin_speaker', { p_user: id, p_volume: +slide.value }); setTimeout(() => { moving = false; }, 6000); });
    const louder = v => act(async () => { slide.value = v; slide.oninput(); await slide.onchange(); });
    const speaker = h('div.ctl.sound', icon('speaker'), h('div.grow', h('strong', 'Speaker'), h('small', 'How loud they hear the other person. On an iPhone only on and off work.'), slide), level, h('div.row', h('button.small', { type: 'button', onclick: louder(0) }, 'Off'), h('button.small', { type: 'button', onclick: louder(100) }, 'Full')));
    const refresh = () => {
      const n = d.online.find(x => x.id === id), x = extra[id]; if (!n) return fill(now, h('span.pill', 'Not online any more')); fill(now, pill(n)); fill(info, facts(n), n.ip && h('code', n.ip)); if (!x) return;
      for (const [k] of KEYS) if (!boxes[k].disabled) boxes[k].checked = x[k]; if (!moving && document.activeElement !== slide) { slide.value = x.state?.volume ?? 100; level.textContent = x.state?.volume == null ? '' : x.state.volume + '%'; } const s = states(x); if (s) now.append(s);
    };
    const box = dialog({ title: u.display_name, cls: 'control-box', body: h('div', now, info, rows, speaker, h('div.row', can('support.handle') && talk(u), h('button.small', { type: 'button', onclick: act(() => openUser(id, run)) }, 'Full profile'), can('users.ban') && h('button.small.danger', { type: 'button', onclick: () => ban(u) }, icon('ban'), 'Ban'))) });
    box.addEventListener('close', () => { open = null; }); open = refresh; refresh();
  }
  drawMeet();
  // Last, because the first load draws with everything above.
  const run = await live(['video_queue', 'video_sessions', 'reports', 'support_requests', 'support_conversations', 'staff_joins'], async () => {
    [d, extra] = await Promise.all([rpc('admin_live'), act_ ? rpc('admin_people') : {}]); draw(); open?.();
    for (const u of d.online) if (u.support_active && invited.delete(u.id)) accepted(u);
  });
  if (can('reports.manage')) { const box = h('div'); fill(reports, h('h2', 'Reports'), box); await reportList(box, true); }
  if (new URLSearchParams(location.search).has('match') && can('support.handle')) { history.replaceState(null, '', '/owner/'); seek(true); }
  setInterval(() => document.querySelectorAll('[data-since]').forEach(e => { e.textContent = duration(e.dataset.since); }), 1000);
});
