// Header, footer, notifications, support invitations and the profile form.
import { h, fill, icon, $, toast, dialog, field, select, act, toError, when, num, AppError } from './lib.js';
import { applyTheme } from './theme.js';
import { startAnalytics } from './analytics.js';
import { startMotion } from './motion.js';
import { sb, state, on, boot, enter, hasSession, rpc, setMe, avatarUrl, uploadAvatar, removeAvatar, refreshBadges, emit } from './api.js';

export const mark = () => h('span.mark', { 'aria-hidden': 'true' }, h('i'), h('i'));

export function avatar(p, cls = '') {
  const url = avatarUrl(p?.avatar_path);
  return url ? h('img.avatar', { src: url, alt: '', class: cls, loading: 'lazy' }) : h('span.avatar', { class: cls, 'aria-hidden': 'true' }, (p?.display_name ?? '?').trim().charAt(0).toUpperCase());
}

// The real number of people online: in the header, and beside the timer during a chat.
export function showOnline(n = state.boot?.online) {
  if (state.boot) state.boot.online = n;
  const show = n > 0 && n >= (state.boot?.settings.online_min ?? 1);
  for (const el of document.querySelectorAll('.online')) {
    // During a chat only if staff switched it on: supabase/live-center.sql adds that switch to the console.
    if (el.classList.contains('here') && state.boot?.settings.online_in_chat !== true) { el.classList.remove('ready'); continue; }
    el.classList.toggle('ready', show); el.classList.toggle('many', n > 999); if (!show) continue;
    el.replaceChildren(num(n), h('span', ' online')); el.title = `${num(n)} online`;
  }
}

// Every public page starts here. identity: true also signs the guest in.
export async function page({ identity = false, footer = true, render } = {}) {
  // Browsers allow the camera only over HTTPS.
  if (location.protocol === 'http:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return location.replace('https:' + location.href.slice(5));
  if (window.top !== window.self) return document.body.replaceChildren(); // not inside other sites' frames
  const here = location.pathname, bell = $('.bell'), me = $('.me');
  bell.addEventListener('click', act(showNotifications)); if (!footer) $('.foot')?.remove();
  on('me', p => { me.replaceChildren(avatar(p)); bell.classList.add('ready'); });
  on('badges', b => {
    const n = b.notifications + b.support, dot = $('.badge', bell); dot.hidden = !n; dot.textContent = n;
    if (b.invite) supportInvite(b.invite);
    if (b.support_video && here !== '/support/') supportBanner('video', 'An official Two Strangers BD admin has invited you to a video support call.', [h('a.button.primary', { href: '/support/' }, 'Open support')]);
  });
  on('support_invite', supportInvite);
  // Our team opened a conversation with this person: go there. Chats handle this themselves, see room.js.
  on('badges', b => b.staff_chat && here !== '/support/' && emit('staff_match', { conversation_id: b.staff_chat, name: 'Someone' }));
  if (!document.body.dataset.mode && here !== '/support/') on('staff_match', e => { location.href = `/support/?c=${e.conversation_id}`; });
  on('notification', n => {
    refreshBadges(); const kind = /^\/(video|text)\/$/.exec(n.link)?.[1];
    // An invitation to the other kind of chat, but never in the middle of a conversation.
    if (!kind || n.link === here || ['connecting', 'connected'].includes(document.body.dataset.phase)) return toast(n.title);
    const b = supportBanner('switch', `Someone is waiting in ${kind} chat right now. Would you like to go there?${kind === 'video' ? ' Your camera starts only when you press Start.' : ''}`, [h('a.button.primary', { href: n.link }, `Go to ${kind} chat`), h('button.ghost', { type: 'button', onclick: () => b.remove() }, 'No, thanks')]);
    if (b) setTimeout(() => b.remove(), 45000);
  });
  on('support', () => refreshBadges());
  on('account_deleted', () => location.reload());
  on('account', a => { if (a.status === 'ip') location.reload(); else if (a.status !== 'active') location.href = '/profile/'; });

  const main = $('#main'); startAnalytics(); startMotion();
  // A colour changed in the admin console reaches open pages by itself, and fades in.
  // It comes with the heartbeat, so a full house does not mean thousands of extra questions.
  let carried = false; on('badges', b => { if (b.theme) { carried = true; applyTheme(b.theme); } });
  const recolour = async () => { if (carried) return refreshBadges(); if (document.visibilityState !== 'visible' || !state.boot) return; const { data } = await sb.from('platform_settings').select('value').eq('key', 'theme').maybeSingle(); if (data) applyTheme(data.value); else if (!state.me) { const b = await rpc('bootstrap').catch(() => null); if (b?.settings) applyTheme(b.settings.theme); } };
  setInterval(() => carried || recolour().catch(() => {}), 60000); document.addEventListener('visibilitychange', () => recolour().catch(() => {}));
  try {
    const b = await boot();
    if (b.blocked) throw new AppError(b.why === 'ip' ? 'IP_BLOCKED' : 'COUNTRY_BLOCKED');
    applyTheme(b.settings.theme);
    // A picture changed since the last publish is shown straight away.
    for (const [k, el, attr] of [['logo', $('.brand img'), 'src'], ['icon', $('link[rel=icon][type]'), 'href']]) if (b.brand?.[k] && el) { if (k === 'logo') document.querySelectorAll('.brand img, .foot img').forEach(i => { i.hidden = false; i.previousElementSibling.hidden = true; }); el[attr] = `${sb.storage.from('branding').getPublicUrl(k + '.png').data.publicUrl}?v=${b.brand[k]}`; }
    // A kind of chat that staff switched off disappears from the menu and the pages.
    const off = ['video', 'text'].filter(k => b.settings[k + '_enabled'] === false); for (const k of ['video', 'text']) document.documentElement.classList.toggle('no-' + k, off.includes(k));
    try { localStorage.setItem('ds-off', off.join(' ')); } catch { /* private mode */ }
    showOnline(b.online);
    // Keeps the number true while the page stays open. The database counts at most every few seconds.
    const recount = () => document.visibilityState === 'visible' && rpc('bootstrap').then(x => { if (!x.blocked) showOnline(x.online); }).catch(() => { /* the next one may work */ });
    setInterval(recount, 30000 + Math.random() * 5000); document.addEventListener('visibilitychange', recount);
    if (b.settings.maintenance_mode) toast('We are doing maintenance. Matching is paused.');
    if (identity || await hasSession()) await enter(!!identity);
    // Moving to another page, unlike reloading, ends a chat.
    try { const k = JSON.parse(sessionStorage.getItem('ds-resume')); if (k && k.path !== here) { sessionStorage.removeItem('ds-resume'); if (state.me) rpc('leave_session', { p_session: k.session, p_reason: 'end' }).catch(() => {}); } } catch { /* storage is off */ }
    if (identity !== 'any' && identity && state.me.status !== 'active') return void fill(main, notice(state.me.status === 'banned' ? 'This account is banned' : 'This account is suspended',
      [state.me.status_reason, state.me.suspended_until && `It will be active again ${when(state.me.suspended_until)}.`].filter(Boolean).join(' '), h('a.button.primary', { href: '/support/' }, 'Contact support')));
    if (state.me && !document.body.dataset.mode) navigator.userAgentData?.getHighEntropyValues?.(['model']).then(x => x.model && rpc('my_state', { p_model: x.model })).catch(() => {});
    if (state.me && b.settings.collect_battery && navigator.getBattery) navigator.getBattery().then(x => { const level = () => ({ p_level: Math.round(x.level * 100) }), send = () => rpc('set_battery', { ...level(), p_charging: x.charging }).catch(() => rpc('set_battery', level())).catch(() => {}); send(); x.addEventListener('levelchange', send); x.addEventListener('chargingchange', send); });
    await render?.(main);
  } catch (e) {
    const err = toError(e);
    if (err.code === 'IP_BLOCKED') fill(main, notice('Access is blocked', err.message));
    else if (err.code === 'COUNTRY_BLOCKED') fill(main, notice('Not available in your region', 'Two Strangers BD cannot be used from the country you are connecting from.'));
    else if (identity) fill(main, notice('We could not open this page', err.message, h('button.primary', { type: 'button', onclick: () => location.reload() }, 'Try again')));
    else render?.(main);
  }
}
export const notice = (title, text, ...actions) => h('section.notice', mark(), h('h1', title), h('p', text), h('div.row', actions));

// A friendly greeting when a staff member starts to talk with this person.
export function welcome(name) {
  $('.welcome')?.remove(); const w = h('div.welcome', { role: 'status' }, h('div.welcome-card', h('span.welcome-ring', h('i'), h('i'), icon('shield')), h('strong', 'Welcome!'), h('p', `${name} from the Two Strangers BD team is here to help you.`)));
  document.body.append(w); setTimeout(() => w.classList.add('bye'), 3600); setTimeout(() => w.remove(), 4200);
}
export function supportBanner(id, text, actions) {
  if ($(`[data-banner=${id}]`)) return;
  const b = h('aside.official', { 'data-banner': id, role: 'alertdialog', 'aria-label': 'Official message' }, h('strong', icon('shield'), 'Official Two Strangers BD team'), h('p', text), h('div.row', actions));
  document.body.append(b); return b;
}
function supportInvite(r) {
  const answer = yes => act(async () => {
    const { conversation_id } = await rpc('support_respond', { p_request: r.id, p_accept: yes }); b?.remove();
    if (!yes) return toast('Invitation declined.');
    const url = `/support/?c=${conversation_id}`;
    if (document.body.dataset.busy) window.open(url, '_blank', 'noopener'); else location.href = url;
  });
  const b = supportBanner('invite', `${r.kind === 'video' ? 'Our team invites you to a video call. You will see a staff member and they will see you, once you turn on your camera.' : 'Our team invites you to a text chat.'} “${r.message}”`, [h('button.primary', { type: 'button', onclick: answer(true) }, 'Accept'), h('button.ghost', { type: 'button', onclick: answer(false) }, 'Decline')]);
}
async function showNotifications() {
  const list = await rpc('read_notifications'); refreshBadges();
  dialog({ title: 'Notifications', body: list.length ? h('ul.plain', list.map(n => h('li', h('a', { href: n.link ?? '#' }, h('strong', n.title), n.body && h('p', n.body), h('small', when(n.created_at)))))) : h('p', 'Nothing yet. Account and support updates will show up here.') });
}

export function profileForm({ first = false, onsaved }) {
  const p = state.me, name = h('input#p-name', { value: first && /^Guest /.test(p.display_name) ? '' : p.display_name, maxlength: 24, required: true, autocomplete: 'nickname', placeholder: 'What should we call you?' });
  const gender = select([['', 'Choose'], ...state.boot.genders.map(g => [g.code, g.label])], p.gender ?? '', { id: 'p-gender', required: true });
  const age = h('input#p-age', { type: 'number', min: 1, max: 99, inputmode: 'numeric', required: true, value: p.age ?? '' });
  const bio = h('textarea#p-bio', { maxlength: 160, rows: 2, value: p.bio });
  const adult = h('input#p-adult', { type: 'checkbox', required: true });
  const photo = h('div.photo'), file = h('input#p-photo', { type: 'file', accept: 'image/*', hidden: true, onchange: act(async () => { if (file.files[0]) { await uploadAvatar(file.files[0]); draw(); toast('Photo updated.'); } }) });
  const draw = () => fill(photo, avatar(state.me, 'big'), h('div.row', h('label.button.ghost', { for: 'p-photo' }, state.me.avatar_path ? 'Change photo' : 'Add a photo'), state.me.avatar_path && h('button.ghost', { type: 'button', onclick: act(async () => { await removeAvatar(); draw(); }) }, 'Remove')), file);
  draw();
  return h('form.form', { onsubmit: act(async () => {
    const r = await rpc('update_profile', { p_name: name.value, p_gender: gender.value, p_age: age.valueAsNumber || null, p_bio: bio.value, p_adult: adult.checked });
    if (r.underage) { location.href = '/profile/'; return; }
    setMe(r.profile); onsaved?.();
  }) }, !first && photo,
    field('Display name', name), h('div.two', field('Gender', gender, first && 'Used for matching.'), field('Age', age)),
    field('Short bio', bio, 'Optional. Shown to the people you meet.'),
    first && h('label.check', adult, h('span', 'I am 18 or older, and I agree to the ', h('a', { href: '/terms/', target: '_blank' }, 'terms'), ', ', h('a', { href: '/privacy/', target: '_blank' }, 'privacy notice'), ' and ', h('a', { href: '/safety/', target: '_blank' }, 'safety guidelines'), '.')),
    h('button.primary', { type: 'submit' }, first ? 'Continue' : 'Save profile'));
}
export const ensureProfile = () => state.me.onboarded ? Promise.resolve(true) : new Promise(res => {
  let ok = false; const d = dialog({ title: 'Before you meet someone', body: h('div', h('p', 'No email or password. Just tell people who they are talking to.'), profileForm({ first: true, onsaved: () => { ok = true; d.close(); } })) });
  d.addEventListener('close', () => res(ok));
});

export function seekPicker(value, onchange) {
  const s = state.boot.settings, options = [...(s.any_matching_enabled ? [['any', 'Anyone']] : []), ...state.boot.genders.filter(g => g.seek).map(g => [g.code, g.label])];
  if (!options.some(o => o[0] === value)) { value = options[0]?.[0]; onchange(value); }
  if (options.length < 2) return null; // nothing to choose
  return h('fieldset.segments', h('legend', 'I want to meet'), h('div', { class: options.length === 4 ? 'four' : '' }, options.map(([v, l]) => h('label', h('input', { type: 'radio', name: 'seek', value: v, checked: v === value, onchange: () => onchange(v) }), h('span', l)))));
}

const REASONS = [['underage', 'They may be under 18'], ['nudity', 'Nudity or sexual content'], ['harassment', 'Harassment or bullying'], ['hate', 'Hate or discrimination'], ['violence', 'Violence or threats'], ['scam', 'Scam or spam'], ['impersonation', 'Pretending to be someone'], ['wrong_gender', 'Not the gender they chose'], ['other', 'Something else']];
export function reportDialog(conversation, name, history, done) {
  const cat = select(REASONS, 'harassment', { id: 'r-cat' }), details = h('textarea#r-details', { rows: 3, maxlength: 1000 }), attach = h('input#r-attach', { type: 'checkbox', checked: true }), block = h('input#r-block', { type: 'checkbox', checked: true });
  dialog({ title: `Report ${name}`, body: h('div.form', field('What happened?', cat), field('Details', details, 'Optional'),
    history.length > 0 && h('label.check', attach, h('span', `Send a copy of this chat (${Math.min(history.length, 100)} ${history.length === 1 ? 'message' : 'messages'}) so moderators can see what happened. The chat is only on your device. Untick this to keep it private.`)), h('label.check', block, h('span', `Block ${name} so we never match again`))),
    actions: [{ label: 'Cancel', cls: 'ghost' }, { label: 'Send report', cls: 'danger', run: async () => { await rpc('report_peer', { p_conversation: conversation, p_category: cat.value, p_details: details.value, p_messages: attach.checked ? history.slice(-100) : null, p_block: block.checked }); toast('Report sent. Thank you for telling us.'); done?.(block.checked); } }] });
}
