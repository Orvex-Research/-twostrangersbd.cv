// The chat with the current stranger. Everything goes straight to their browser and is
// kept only in this page: gone when a new stranger arrives or the page closes. A reload keeps
// it for a few seconds in this tab's own storage so that the chat can continue.
import { h, icon, act, time, toast } from './lib.js';
import { findBadWord } from './words.js';

const MAX = 1000, MAX_FILE = 3e6, TYPES = { photo: ['image/jpeg'], voice: ['audio/webm', 'audio/mp4', 'audio/ogg'] };
const clean = t => String(t).replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '').trim().slice(0, MAX);
const STARTERS = ['What made you smile today?', 'What are you listening to lately?', 'Tea or coffee?', 'What is the best thing you ate this week?', 'What are you strangely good at?', 'Beach or mountains?', 'What did you want to be as a kid?', 'Which film can you watch again and again?', 'What is a word everyone should learn in your language?', 'What are you looking forward to?', 'Early bird or night owl?', 'What is on your mind right now?'];
export class Thread {
  // filter: { list, hit(word) } — hit() reports the word and returns what to tell the person
  constructor() {
    this.history = []; this.link = null; this.items = new Map(); this.reply = this.editing = null; this.peer = 'Them'; this.sent = []; this.visible = true; this.share = {}; this.filter = null; this.sources = new Map(); this.urls = [];
    this.list = h('ol.bubbles', { 'aria-live': 'polite', 'aria-label': 'Messages' });
    this.input = h('input.message-input', { type: 'text', maxlength: MAX, placeholder: 'Message', 'aria-label': 'Message', autocomplete: 'off', enterkeyhint: 'send', oninput: () => { const n = Date.now(); if (n - (this.typed ?? 0) > 2000) { this.typed = n; this.link?.tell({ t: 'typing' }); } } });
    const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: act(async () => { const f = file.files[0]; file.value = ''; if (f) await this.sendPhoto(f); }) });
    this.photoBtn = h('button.round', { type: 'button', hidden: true, 'aria-label': 'Send a photo', title: 'Send a photo', onclick: () => file.click() }, icon('photo'));
    this.voiceBtn = h('button.round', { type: 'button', hidden: true, 'aria-label': 'Record a voice note', title: 'Record a voice note', onclick: act(() => this.recorder ? this.stopVoice(true) : this.startVoice()) }, icon('mic'));
    this.form = h('form.composer', { onsubmit: act(() => this.send()) }, this.photoBtn, file, this.voiceBtn, this.input, h('button.primary.round', { type: 'submit', 'aria-label': 'Send', onmousedown: e => e.preventDefault() }, icon('up')));
    this.bar = h('div.reply-bar', { hidden: true }); this.hint = h('p.hint', { hidden: true }); this.starters = h('div.starters', { hidden: true, role: 'group', 'aria-label': 'Conversation starters' }); this.el = h('div.thread', this.list, this.hint, this.starters, this.bar, this.form);
    this.input.addEventListener('keydown', e => { if (e.key === 'Escape' && (this.reply || this.editing)) { e.preventDefault(); this.cancel(); } });
    document.addEventListener('visibilitychange', () => this.read());
  }
  setSharing({ photo, voice }) { this.share = { photo, voice: voice && !!window.MediaRecorder }; this.photoBtn.hidden = !photo; this.voiceBtn.hidden = !this.share.voice; }
  clear() { this.stopVoice(false); this.history = []; this.items.clear(); this.cancel(); this.sent = []; this.sources.clear(); this.list.replaceChildren(); this.urls.splice(0).forEach(u => URL.revokeObjectURL(u)); this.showTyping(false); this.link = null; }
  // Three questions to break the ice, until someone has written.
  suggest() { this.starters.replaceChildren(...[...STARTERS].sort(() => Math.random() - .5).slice(0, 3).map(q => h('button', { type: 'button', onclick: act(async () => { this.input.value = q; await this.send(); }) }, q))); this.starters.hidden = this.history.length > 0; }
  open(link) { this.link = link; this.form.hidden = false; this.input.disabled = false; this.hint.hidden = true; }
  close(text) { this.cancel(); this.starters.hidden = true; this.stopVoice(false); this.link = null; this.showTyping(false); this.form.hidden = this.input.disabled = true; this.hint.textContent = text; this.hint.hidden = !text; }

  // The other browser is not trusted: size, rate, type and shape are checked here.
  // who: { name, staff } labels a third person in the chat.
  receive(raw, who) {
    const key = who?.name ?? '', s = this.sources.get(key) ?? { got: [], file: null }; this.sources.set(key, s);
    if (raw instanceof ArrayBuffer) return this.piece(s, raw, who);
    if (typeof raw !== 'string' || raw.length > 5000) return; let m; try { m = JSON.parse(raw); } catch { return; }
    if (m?.t === 'typing') return who || this.showTyping(true);
    if (m?.t === 'read') return who || this.list.querySelectorAll('.mine .tick').forEach(x => { x.textContent = 'Read'; });
    const n = Date.now(); s.got = s.got.filter(x => n - x < 10000); if (s.got.push(n) > 20) return;
    if (m?.t === 'file') { s.file = TYPES[m.kind]?.includes(m.mime) && this.share[m.kind] && m.size > 0 && m.size <= MAX_FILE ? { kind: m.kind, mime: m.mime, size: m.size, have: 0, parts: [] } : null; return; }
    if (!['msg', 'edit'].includes(m?.t) || !clean(m.body)) return; const mid = /^[\w-]{1,40}$/.test(m.id) ? key + ':' + m.id : null;
    let body = clean(m.body); if (this.filter && !who?.staff && findBadWord(body, this.filter.list)) body = '(hidden: bad language)';
    // Only the person who wrote a message can change it.
    if (m.t === 'edit') return mid && this.change(mid, body);
    this.push(false, body, who, { id: mid, wire: m.id, re: this.find(m.re) }); this.onincoming?.(); this.read();
  }
  piece(s, buf, who) {
    const f = s.file; if (!f) return; f.have += buf.byteLength; if (f.have > f.size) { s.file = null; return; }
    f.parts.push(buf); if (f.have === f.size) { s.file = null; this.attach(false, f.kind, new Blob(f.parts, { type: f.mime }), who); this.onincoming?.(); this.read(); }
  }
  tooFast() { const n = Date.now(); this.sent = this.sent.filter(x => n - x < 10000); if (this.sent.length >= 12) { toast('That was a bit fast. Wait a moment and try again.', 'bad'); return true; } this.sent.push(n); return false; }
  async send() {
    const body = clean(this.input.value); if (!body) return;
    const bad = this.filter && findBadWord(body, this.filter.list);
    if (bad) { this.input.value = ''; const text = await this.filter.hit(bad); if (text) toast(text, 'bad'); return; }
    if (this.tooFast()) return;
    const off = () => toast('Not connected right now. Try again in a moment.', 'bad'), old = this.editing;
    if (old) {
      if (body !== old.text) { if (!this.link?.tell({ t: 'edit', id: old.wire, body })) return off(); this.change(old.id, body); }
      this.cancel(); return this.input.focus();
    }
    const wire = crypto.randomUUID().slice(0, 13), re = this.reply;
    if (!this.link?.tell({ t: 'msg', id: wire, body, ...(re && { re: re.wire }) })) return off();
    this.input.value = ''; this.push(true, body, undefined, { id: 'me:' + wire, wire, re }); this.cancel(); this.input.focus();
  }
  async sendFile(kind, blob) {
    if (blob.size > MAX_FILE) return toast('That is too large to send.', 'bad'); if (this.tooFast()) return;
    const mime = blob.type.split(';')[0], ok = await this.link?.sendFile({ t: 'file', kind, mime, size: blob.size }, await blob.arrayBuffer());
    if (ok) this.attach(true, kind, new Blob([blob], { type: mime })); else toast('It could not be sent. Try again.', 'bad');
  }
  async sendPhoto(file) {
    const img = await createImageBitmap(file).catch(() => null); if (!img) return toast('That photo could not be read.', 'bad');
    const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = h('canvas', { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); // redrawing removes the place and time stored in the photo
    await this.sendFile('photo', await new Promise(r => c.toBlob(r, 'image/jpeg', .85)));
  }
  async startVoice() {
    const live = this.micTrack?.(), stream = live ? new MediaStream([live.clone()]) : await navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => null);
    if (!stream) return toast('Allow the microphone to record a voice note.', 'bad');
    stream.getTracks().forEach(t => { t.enabled = true; });
    const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported(t)), rec = this.recorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 32000 }), parts = [];
    rec.ondataavailable = e => parts.push(e.data); rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (rec.keep && parts.length) this.sendFile('voice', new Blob(parts, { type: rec.mimeType })); };
    rec.start(); this.voiceBtn.classList.add('recording'); this.voiceBtn.setAttribute('aria-label', 'Stop and send'); this.input.placeholder = 'Recording… tap the mic to send'; this.recTimer = setTimeout(() => this.stopVoice(true), 60000);
  }
  stopVoice(keep) { const r = this.recorder; if (!r) return; this.recorder = null; clearTimeout(this.recTimer); r.keep = keep; if (r.state !== 'inactive') r.stop(); this.voiceBtn.classList.remove('recording'); this.voiceBtn.setAttribute('aria-label', 'Record a voice note'); this.input.placeholder = 'Message'; }

  attach(mine, kind, blob, who) {
    const url = URL.createObjectURL(blob); this.urls.push(url); const ext = { 'image/jpeg': 'jpg', 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg' }[blob.type];
    const view = kind === 'voice' ? h('audio', { src: url, controls: true }) : mine ? h('img', { src: url, alt: 'Photo you sent' })
      : h('button.veil', { type: 'button', onclick: e => e.currentTarget.classList.add('open') }, h('img', { src: url, alt: 'Photo from the other person' }), h('span', 'Tap to view'));
    this.row(mine, [h('div.media', view)], `[${kind === 'voice' ? 'voice note' : 'photo'}]`, who, h('a', { href: url, download: `twostrangersbd-${Date.now()}.${ext}`, title: 'Keep a copy on this device' }, 'Save'));
  }
  // Finds the message a reply points to, by the number both sides know it under.
  find(wire) { return typeof wire === 'string' ? [...this.items.values()].find(x => x.wire === wire) : null; }
  name(x) { return x.mine ? 'You' : x.who?.name ?? this.peer; }
  start(kind, item) {
    this.cancel(); this[kind] = item; if (kind === 'editing') this.input.value = item.text;
    this.bar.replaceChildren(h('div', h('b', kind === 'editing' ? 'Edit your message' : 'Reply to ' + (item.mine ? 'yourself' : this.name(item))), h('span', item.text)), h('button.ghost.square', { type: 'button', 'aria-label': 'Cancel', onclick: () => { this.cancel(); this.input.focus(); } }, icon('close')));
    this.bar.hidden = false; this.input.focus();
  }
  // Pull a message to either side, with a finger or the mouse, to reply to it.
  swipe(li, item) {
    let x0 = 0, y0 = 0, id = null, on = false; const FAR = 48, MAX_PULL = 72;
    const end = go => { if (id === null) return; id = null; if (!on) return; on = false; li.classList.remove('pulled', 'far'); li.style.transform = ''; if (go) this.start('reply', item); };
    li.addEventListener('pointerdown', e => { if (!this.link || e.button || !e.isPrimary || e.target.closest('button, a, audio')) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; });
    li.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return; const x = e.clientX - x0, y = e.clientY - y0;
      if (!on) { if (Math.abs(y) > 10 && Math.abs(y) > Math.abs(x)) { id = null; return; } if (Math.abs(x) < 10) return; on = true; li.setPointerCapture(id); li.classList.add('pulled'); li.style.animation = 'none'; getSelection()?.removeAllRanges(); }
      e.preventDefault(); li.dataset.side = x > 0 ? 'right' : 'left'; li.style.transform = `translateX(${Math.max(-MAX_PULL, Math.min(MAX_PULL, x))}px)`; li.classList.toggle('far', Math.abs(x) >= FAR);
    });
    li.addEventListener('pointerup', () => end(li.classList.contains('far'))); li.addEventListener('pointercancel', () => end(false));
  }
  cancel() { if (this.editing) this.input.value = ''; this.reply = this.editing = null; this.bar.hidden = true; }
  // The first wording stays in the copy that a report can carry, so nobody can edit abuse away.
  change(id, body) {
    const x = this.items.get(id); if (!x || !x.p || x.text === body) return; x.first ??= x.text; x.text = body;
    x.p.lastChild.textContent = body; x.li.querySelector('.edited').textContent = ' edited'; x.row.text = body; x.row.body = `${x.who ? x.who.name + ': ' : ''}${body} (edited, first: ${x.first})`.slice(0, MAX);
    for (const q of this.list.querySelectorAll('.quote')) if (q.dataset.of === id) q.lastChild.textContent = body;
  }
  push(mine, body, who, more) { this.row(mine, [h('p', who && h('b', { class: who.staff ? 'staff' : '' }, who.staff && icon('shield'), who.staff ? `${who.name}, Two Strangers BD staff` : who.name), document.createTextNode(body))], body, who, null, more); }
  row(mine, nodes, body, who, extra, more = {}) {
    this.starters.hidden = true; this.onrow?.(mine, body, who); const at = new Date().toISOString(), row = { mine, body: who ? `${who.name}: ${body}` : body, at }; this.history.push(row);
    const re = more.re, item = more.id && { id: more.id, wire: more.wire, mine, text: body, who, row, p: nodes[0] }; if (item) { this.items.set(item.id, item); Object.assign(row, { id: item.id, wire: item.wire, text: body, re: re?.wire }); }
    const tool = (text, kind) => h('button.tool', { type: 'button', onmousedown: e => e.preventDefault(), onclick: () => this.link && this.start(kind, item) }, text), li = h('li', { class: mine ? 'mine' : 'theirs' }, re && h('div.quote', { 'data-of': re.id }, h('b', this.name(re)), h('span', re.text)), nodes, h('small', time(at), item && h('span.edited'), extra && [' ', extra], item && [' ', tool('Reply', 'reply'), mine && tool('Edit', 'editing')], mine && [' ', h('span.tick')])); if (item) { item.li = li; this.swipe(li, item); }
    if (this.history.length > 500) { this.history.shift(); this.list.firstChild?.remove(); }
    this.showTyping(false); this.list.append(li); this.end();
  }
  // Puts back a message kept while this page reloaded.
  restore(m) { const f = this.onrow; this.onrow = null; this.push(!!m.mine, String(m.text ?? m.body), undefined, m.id ? { id: m.id, wire: m.wire, re: this.find(m.re) } : {}); this.onrow = f; if (m.text && m.body !== m.text) { this.history.at(-1).body = m.body; this.list.lastChild.querySelector('.edited').textContent = ' edited'; } this.history.at(-1).at = m.at; this.list.lastChild.querySelector('small').firstChild.textContent = time(m.at); }
  note(text) { this.list.append(h('li.note', text)); this.end(); }
  end() { this.list.scrollTop = this.list.scrollHeight; }
  read() { if (this.visible && document.visibilityState === 'visible' && this.history.at(-1)?.mine === false) this.link?.tell({ t: 'read' }); }
  showTyping(v) { clearTimeout(this.timer); this.list.querySelector('.typing')?.remove(); if (v) { this.list.append(h('li.theirs.typing', { 'aria-label': 'Typing' }, h('p', h('i'), h('i'), h('i')))); this.end(); this.timer = setTimeout(() => this.showTyping(false), 3500); } }
}
