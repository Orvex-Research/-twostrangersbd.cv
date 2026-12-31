import { h, fill, $, act, toast, field, when } from './lib.js';
import { sb, rpc, on, state, refreshBadges } from './api.js';
import { page, welcome, supportBanner } from './layout.js';
import { supportCall, supportThread } from './support-video.js';

const thread = supportThread({ rpc, side: 'user' }), box = h('div'); const voice = () => view?.call_kind === 'audio'; let view = null, call = null, starting = false;
page({ identity: 'any', async render(main) {
  const mail = state.boot.settings.contact_email;
  fill(main, h('div.narrow', h('h1', 'Contact and support'), h('p.lead', 'Talk to the Two Strangers BD team. Our staff always appear with a shield and the words “Two Strangers BD staff”. They never ask for passwords, codes or money.'), box, mail && h('p', 'You can also email ', h('a', { href: 'mailto:' + mail }, mail), '.')));
  await load(new URLSearchParams(location.search).get('c'));
} });
async function load(want = view?.id) {
  const s = await rpc('support_state'), open = s.conversations.find(c => c.status === 'active'); view = s.conversations.find(c => c.id === want) ?? open ?? null;
  const past = s.conversations.filter(c => c.status === 'closed');
  if (call && view?.video_status !== 'accepted') { call.close(); call = null; }
  const keepCall = $('.support-call');
  fill(box, keepCall, view && h('section.card.support-card', h('header.split', h('div', h('h2', view.subject), h('small', view.status === 'active' ? `With ${view.admin_name}, Two Strangers BD staff` : 'Closed ' + when(view.closed_at))), view.status !== 'active' && h('a.button.small', { href: '/text/' }, 'Meet someone new'), view.status === 'active' && h('button.ghost.small', { type: 'button', onclick: act(async () => { await rpc('support_close', { p_conv: view.id }); await load(); }) }, 'End conversation')),
      view.video_status === 'invited' && h('div.consent', h('h3', `${view.admin_name} from our team is calling you${voice() ? '' : ' with video'}`), h('p', voice() ? 'Only your microphone is used, and only if you accept. Nothing is recorded, and you can end it at any time.' : 'You will see each other. Your camera and microphone start only if you accept. Nothing is recorded, and you can end it at any time.'), h('div.row', h('button.primary', { type: 'button', onclick: act(() => video('accept')) }, voice() ? 'Accept the call' : 'Accept and turn on camera'), h('button.ghost', { type: 'button', onclick: act(() => video('decline')) }, 'Decline'))),
      view.video_status === 'accepted' && !call && !starting && h('div.consent', h('p', voice() ? 'Your call with our team is ready. Your microphone starts when you join. Nothing is recorded.' : 'Your video call with our team is ready. Your camera and microphone start when you join. Nothing is recorded.'), h('div.row', h('button.primary', { type: 'button', onclick: act(join) }, voice() ? 'Join the call' : 'Join with camera'), h('button.ghost', { type: 'button', onclick: act(() => video('end')) }, 'End call'))), thread.el),
    s.pending && h('section.card', h('h2', 'Waiting for our team'), h('p', h('strong', s.pending.subject)), h('p', s.pending.message), h('p', 'We will reply here. You can keep using the site, and a notification will tell you.'), h('button.ghost', { type: 'button', onclick: act(async () => { await rpc('support_cancel', { p_request: s.pending.id }); await load(); }) }, 'Cancel request')),
    !s.pending && !open && ask(), past.length > 0 && h('section.card', h('h2', 'Earlier conversations'), h('ul.plain', past.map(c => h('li', h('button.link', { type: 'button', onclick: act(() => load(c.id)) }, c.subject), ' ', h('small', when(c.closed_at)))))));
  keepCall?.querySelectorAll('video').forEach(v => v.play().catch(() => {})); // moving a video pauses it
  if (view?.status === 'active') { try { const k = 'ds-welcomed-' + view.id; if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, 1); welcome(view.admin_name); } } catch { /* storage is off */ } }
  if (view) { thread.id = view.id; thread.form.hidden = view.status !== 'active'; await thread.load(); refreshBadges(); }
}
function ask() {
  const subject = h('input#s-subject', { maxlength: 80, minlength: 3, required: true }), message = h('textarea#s-message', { rows: 5, maxlength: 1000, required: true });
  return h('form.card.form', { onsubmit: act(async () => { await rpc('support_ask', { p_subject: subject.value, p_message: message.value }); toast('Sent. We will reply on this page.'); await load(); }) }, h('h2', 'Send us a message'), field('Subject', subject), field('How can we help?', message, 'To report someone you met, use Report inside the chat instead.'), h('button.primary', { type: 'submit' }, 'Send'));
}
async function video(action) { await rpc('support_video', { p_conv: view.id, p_action: action }); if (action === 'accept') await join(); else await load(); }
async function join() {
  starting = true;
  try { call = await supportCall({ client: sb, rpc, conversation: view.id, caller: false, mount: box, kind: voice() ? 'audio' : 'video', onstate: tellState, themLabel: `${view.admin_name}, Two Strangers BD staff`, onend: async () => { call = null; await rpc('support_video', { p_conv: view.id, p_action: 'end' }).catch(() => {}); await load(); } }); setControls(ctl); }
  catch (e) { toast(e.message, 'bad'); await rpc('support_video', { p_conv: view.id, p_action: 'end' }).catch(() => {}); }
  finally { starting = false; } await load();
}
let t; on('support', () => { clearTimeout(t); t = setTimeout(() => load().catch(() => {}), 150); }); on('resync', () => load().catch(() => {}));
on('notification', () => load().catch(() => {}));
on('staff_match', e => load(e.conversation_id).catch(() => {}));
// Staff can switch these off, change the sound, or ask to switch something on. The person is always told.
let ctl = null, stateTimer; const NAMES = { mic: 'your microphone', cam: 'your camera' }, KIND = { mic: 'audio', cam: 'video' };
function setControls(c) { ctl = c; if (c && call) for (const k of ['mic', 'cam']) call.allow(KIND[k], c[k] !== false); }
function tellState(s) { clearTimeout(stateTimer); stateTimer = setTimeout(() => rpc('my_state', { p_state: s }).then(c => { ctl ?? setControls(c); }, () => {}), 600); }
on('controls', e => { setControls(e.controls); if (NAMES[e.key]) toast(`Our team switched ${e.on ? 'on' : 'off'} ${NAMES[e.key]} for you.${e.on ? ' Press the button when you want to use it.' : ''}`, e.on ? '' : 'bad'); });
on('speaker', e => { if (!call) return; call.volume(e.volume); toast(e.volume ? `Our team set your sound to ${e.volume}%.` : 'Our team switched off your sound. Press Sound on to hear again.'); });
on('device_ask', e => { if (!call || call.isOn(KIND[e.kind])) return; const b = supportBanner('device', `${e.name} asks you to turn on ${NAMES[e.kind]}.`, [h('button.primary', { type: 'button', onclick: () => { b.remove(); call?.turnOn(KIND[e.kind]); } }, 'Turn on'), h('button.ghost', { type: 'button', onclick: () => b.remove() }, 'Not now')]); });
