// Owner → staff accounts: open, block, change the role or password, delete. Only an Owner may use it; the database checks that.
import { h, fill, act, icon, select, field, toast, confirmBox, dialog, when } from '../lib.js';
import { admin, rpc, ROLES } from './core.js';
import { initial, empty } from './empty.js';
const WHAT = { moderator: 'Uses the whole Control room: switches, bans, reports and conversations.', support: 'Talks to people and sees who is online. No switches and no bans.', super_admin: 'Everything a Moderator does, and the settings of the site.' };
const roleOptions = [['moderator', 'Moderator'], ['support', 'Support Admin'], ['super_admin', 'Super Admin']];
const password = () => { const set = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789', out = []; while (out.length < 14) { const n = crypto.getRandomValues(new Uint8Array(1))[0]; if (n < 256 - 256 % set.length) out.push(set[n % set.length]); } return out.join(''); };
// The password is shown this once; the database keeps only a scrambled form.
function handOver(title, { email, pass }) {
  const text = `${location.origin}/owner/\nEmail: ${email}\nPassword: ${pass}`;
  dialog({ title, body: h('div', h('p', 'Give these to the person yourself. The password is not shown again.'), h('pre.handover', text)), actions: [{ label: 'Close' }, { label: 'Copy', cls: 'primary', run: async () => { await navigator.clipboard.writeText(text); toast('Copied.'); return false; } }] });
}
const did = a => ({ 'user.status': 'Changed an account’s status', 'user.control': 'Used a switch in the Control room', 'user.speaker': 'Changed someone’s sound', 'user.ask_device': 'Asked someone to turn on a device', 'session.speak': 'Spoke in a chat', 'session.end': 'Ended a chat', 'session.join_ask': 'Asked to join a chat', 'user.edit': 'Edited a profile', 'user.unblock': 'Lifted a block', 'match.manual': 'Connected two people' }[a] ?? a.replace(/[._]/g, ' '));

admin('Owner', 'owner', async (body, head) => {
  head.lastChild.append(h('a.button.primary', { href: '/owner/' }, icon('live'), 'Open Control room'));
  const list = h('div.crew'), title = h('h2'), email = h('input#new-email', { type: 'email', required: true, autocomplete: 'off' }), name = h('input#new-name', { required: true, minlength: 2, maxlength: 40 }), hint = h('small'), role = select(roleOptions, 'moderator', { id: 'new-role', onchange: () => { hint.textContent = WHAT[role.value]; } }), pass = h('input#new-pass', { required: true, minlength: 10, maxlength: 72, autocomplete: 'new-password', spellcheck: 'false' });
  pass.value = password(); hint.textContent = WHAT.moderator;
  fill(body, h('p', 'Accounts for the people who work with you. They sign in at ', h('code', location.host + '/owner'), '.'), h('form.panel.form', { onsubmit: act(async () => {
    const made = { email: email.value.trim(), pass: pass.value }; await rpc('admin_create_staff', { p_email: made.email, p_password: made.pass, p_role: role.value, p_name: name.value }); email.value = name.value = ''; pass.value = password(); await load(); handOver('Account ready', made);
  }) }, h('h2', 'Open a staff account'), h('div.cols', field('Email', email), field('Name shown to users', name)), h('div.cols', h('label.field', h('span', 'Role'), role, hint), field('Password', pass, 'At least 10 characters. A strong one is filled in for you.')), h('div', h('button.primary', { type: 'submit' }, icon('user'), 'Open account'))), h('section.panel', title, list));
  async function load() {
    const staff = await rpc('admin_staff_accounts'); title.textContent = `Staff (${staff.filter(s => s.role !== 'owner').length})`;
    const mine = staff.filter(s => s.role !== 'owner');
    fill(list, mine.length ? mine.map(s => h('article.mate', h('div.mate-top', initial(s.display_name), h('div.grow', h('strong', s.display_name), h('small', s.email)), h('span.pill', { class: s.blocked_at ? 'bad' : 'ok' }, s.blocked_at ? 'Blocked' : 'Active')), h('div.facts', h('span', ROLES[s.role]), h('span', 'Last sign-in: ' + when(s.last_sign_in_at)), h('span', `${s.actions} ${s.actions === 1 ? 'action' : 'actions'} in 7 days`)),
      h('div.mate-act', s.blocked_at ? h('button.small.primary', { type: 'button', onclick: act(async () => { await rpc('admin_staff_block', { p_user: s.id, p_blocked: false }); toast(`${s.display_name} can work again.`); await load(); }) }, 'Unblock') : h('button.small', { type: 'button', onclick: () => confirmBox(`Block ${s.display_name}?`, 'They are signed out at once and cannot get back in until you unblock them.', 'Block', async () => { await rpc('admin_staff_block', { p_user: s.id, p_blocked: true }); toast(`${s.display_name} is blocked.`); await load(); }) }, icon('ban'), 'Block'),
        h('button.small', { type: 'button', onclick: () => change(s) }, 'Name and role'), h('button.small', { type: 'button', onclick: () => newPassword(s) }, icon('key'), 'New password'), h('button.small', { type: 'button', onclick: () => activity(s) }, icon('log'), 'Activity'),
        h('button.small.danger', { type: 'button', onclick: () => confirmBox(`Delete ${s.display_name}’s account?`, 'The login is removed for good. What they did stays in the activity log. To stop someone for a while, use Block.', 'Delete account', async () => { await rpc('admin_staff_delete', { p_user: s.id }); toast('Account deleted.'); await load(); }) }, icon('trash'), 'Delete')))) : empty('user', 'No staff yet', 'Open the first account above.'));
  }
  function change(s) {
    const n = h('input#ch-name', { value: s.display_name, minlength: 2, maxlength: 40 }), r = select(roleOptions, s.role, { id: 'ch-role' });
    dialog({ title: `Change ${s.display_name}`, body: h('div.form', field('Name shown to users', n), field('Role', r)), actions: [{ label: 'Cancel' }, { label: 'Save', cls: 'primary', run: async () => { await rpc('admin_assign_role', { p_email: s.email, p_role: r.value, p_name: n.value }); toast('Saved.'); await load(); } }] });
  }
  function newPassword(s) {
    const p = h('input#reset-pass', { minlength: 10, maxlength: 72, autocomplete: 'new-password', spellcheck: 'false', value: password() });
    dialog({ title: `New password for ${s.display_name}`, body: h('div.form', h('p', 'The old password stops working and they are signed out everywhere.'), field('Password', p, 'At least 10 characters.')), actions: [{ label: 'Cancel' }, { label: 'Save', cls: 'primary', run: async () => { await rpc('admin_staff_password', { p_user: s.id, p_password: p.value }); handOver('Password changed', { email: s.email, pass: p.value }); } }] });
  }
  const activity = s => dialog({ title: `What ${s.display_name} did last`, body: s.recent.length ? h('div', s.recent.map(x => h('p', did(x.action), ' ', h('small', when(x.at))))) : h('p', 'Nothing yet.'), actions: [{ label: 'Close' }] });
  await load();
});
