// The chat with the current stranger. Everything goes straight to their browser and is
// kept only in this page: gone when a new stranger arrives or the page closes. A reload keeps
// it for a few seconds in this tab's own storage so that the chat can continue.
import { h, icon, act, time, toast } from './lib.js';
import { findBadWord } from './words.js';

const MAX = 1000, MAX_FILE = 3e6, TYPES = { photo: ['image/jpeg'], voice: ['audio/webm', 'audio/mp4', 'audio/ogg'] };
const clean = t => String(t).replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '').trim().slice(0, MAX);
const STARTERS = ['What made you smile today?', 'What are you listening to lately?', 'Tea or coffee?', 'What is the best thing you ate this week?', 'What are you strangely good at?', 'Beach or mountains?', 'What did you want to be as a kid?', 'Which film can you watch again and again?', 'What is a word everyone should learn in your language?', 'What are you looking forward to?', 'Early bird or night owl?', 'What is on your mind right now?'];
const EMOJI = ['❤️', '😂', '👍', '😮', '😢', '🔥'];
// A photo over the whole screen. Another tap makes it larger; drag to look around.
function zoom(url) {
  const img = h('img', { src: url, alt: 'Photo', onclick: () => { const big = d.classList.toggle('big'); if (big) requestAnimationFrame(() => { d.scrollLeft = (d.scrollWidth - d.clientWidth) / 2; d.scrollTop = (d.scrollHeight - d.clientHeight) / 2; }); } });
  const d = h('dialog.lightbox', { 'aria-label': 'Photo', onclick: e => { if (e.target === d) d.close(); } }, img, h('button.round.shut', { type: 'button', 'aria-label': 'Close', onclick: () => d.close() }, icon('close')));
  d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
}
export class Thread {
  // filter: { list, hit(word) } — hit() reports the word and returns what to tell the person
  constructor() {
    this.history = []; this.link = null; this.items = new Map(); this.reply = this.editing = null; this.peer = 'Them'; this.sent = []; this.visible = true; this.share = {}; this.filter = null; this.sources = new Map(); this.urls = [];
    this.list = h('ol.bubbles', { 'aria-live': 'polite', 'aria-label': 'Messages' });
    this.input = h('input.message-input', { type: 'text', maxlength: MAX, placeholder: 'Message', 'aria-label': 'Message', autocomplete: 'off', enterkeyhint: 'send', oninput: () => { const n = Date.now(); if (n - (this.typed ?? 0) > 2000) { this.typed = n; this.link?.tell({ t: 'typing' }); } } });
    const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: act(async () => { const f = file.files[0]; file.value = ''; if (f) await this.sendPhoto(f); }) });
    this.photoBtn = h('button.round', { type: 'button', hidden: true, 'aria-label': 'Send a photo', title: 'Send a photo', onclick: () => file.click() }, icon('photo'));
    this.voiceBtn = h('button.round', { type: 'button', hidden: true, 'aria-label': 'Record a voice note', title: 'Record a voice note', onclick: act(() => this.startVoice()) }, icon('mic'));
    this.recTime = h('span.rec-time', '0:00');
    // Recording: one tap starts, Send sends, the bin or a pull to the left deletes.
    this.recBar = h('div.rec-bar', { hidden: true, role: 'group', 'aria-label': 'Voice message' }, h('button.round.bin', { type: 'button', 'aria-label': 'Delete the recording', title: 'Delete', onclick: () => { this.stopVoice(false); toast('Recording deleted.'); } }, icon('trash')), h('i.rec-dot'), this.recTime, h('span.rec-hint', '‹ Slide to delete'), h('button.primary.round', { type: 'button', 'aria-label': 'Send the voice message', onclick: () => this.stopVoice(true) }, icon('up')));
    this.slideAway(this.recBar);
    this.form = h('form.composer', { onsubmit: act(() => this.send()) }, this.recBar, this.photoBtn, file, this.voiceBtn, this.input, h('button.primary.round', { type: 'submit', 'aria-label': 'Send', onmousedown: e => e.preventDefault() }, icon('up')));
    this.bar = h('div.reply-bar', { hidden: true }); this.hint = h('p.hint', { hidden: true }); this.starters = h('div.starters', { hidden: true, role: 'group', 'aria-label': 'Conversation starters' }); this.el = h('div.thread', this.list, this.hint, this.starters, this.bar, this.form);
    this.input.addEventListener('keydown', e => { if (e.key === 'Escape' && (this.reply || this.editing)) { e.preventDefault(); this.cancel(); } });
    document.addEventListener('visibilitychange', () => this.read());
  }
  setSharing({ photo, voice }) { this.share = { photo, voice: voice && !!window.MediaRecorder }; this.photoBtn.hidden = !photo; this.voiceBtn.hidden = !this.share.voice; }
  clear() { this.stopVoice(false); this.history = []; this.items.clear(); this.cancel(); this.sent = []; this.sources.clear(); this.list.replaceChildren(); this.urls.splice(0).forEach(u => URL.revokeObjectURL(u)); this.showTyping(false); this.link = null; }
  // Three questions to break the ice, until someone has written.
  suggest() { this.starters.replaceChildren(...[...STARTERS].sort(() => Math.random() - .5).slice(0, 3).map(q => h('button', { type: 'button', onclick: act(async () => { this.input.value = q; await this.send(); }) }, q))); this.starters.hidden = !!this.locked || this.history.length > 0; }
  open(link) { this.link = link; this.gate(); }
  // A reason in `locked` keeps the person from writing while the chat goes on.
  gate() { if (!this.link) return; const l = this.locked; if (l) { this.cancel(); this.stopVoice(false); } this.form.hidden = this.input.disabled = !!l; this.starters.hidden ||= !!l; this.hint.textContent = l ?? ''; this.hint.hidden = !l; }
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
    if (m?.t === 'file') { s.file = TYPES[m.kind]?.includes(m.mime) && this.share[m.kind] && m.size > 0 && m.size <= MAX_FILE ? { kind: m.kind, mime: m.mime, size: m.size, have: 0, parts: [], wire: /^[\w-]{1,40}$/.test(m.id) ? m.id : null } : null; return; }
    if (m?.t === 'react') { const x = this.find(m.id); return x && this.mark(x, who?.name ?? 'them', EMOJI.includes(m.e) ? m.e : ''); }
    if (!['msg', 'edit'].includes(m?.t) || !clean(m.body)) return; const mid = /^[\w-]{1,40}$/.test(m.id) ? key + ':' + m.id : null;
    let body = clean(m.body); if (this.filter && !who?.staff && findBadWord(body, this.filter.list)) body = '(hidden: bad language)';
    // Only the person who wrote a message can change it.
    if (m.t === 'edit') return mid && this.change(mid, body);
    this.push(false, body, who, { id: mid, wire: m.id, re: this.find(m.re) }); this.onincoming?.(); this.read();
  }
  piece(s, buf, who) {
    const f = s.file; if (!f) return; f.have += buf.byteLength; if (f.have > f.size) { s.file = null; return; }
    f.parts.push(buf); if (f.have === f.size) { s.file = null; this.attach(false, f.kind, new Blob(f.parts, { type: f.mime }), who, f.wire && { id: (who?.name ?? '') + ':' + f.wire, wire: f.wire }); this.onincoming?.(); this.read(); }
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
    const wire = crypto.randomUUID().slice(0, 13), mime = blob.type.split(';')[0], ok = await this.link?.sendFile({ t: 'file', id: wire, kind, mime, size: blob.size }, await blob.arrayBuffer());
    if (ok) this.attach(true, kind, new Blob([blob], { type: mime }), undefined, { id: 'me:' + wire, wire }); else toast('It could not be sent. Try again.', 'bad');
  }
  async sendPhoto(file) {
    const img = await createImageBitmap(file).catch(() => null); if (!img) return toast('That photo could not be read.', 'bad');
    if (await this.photoCheck?.(img)) return toast('That photo looks like nudity, which is not allowed here. It was not sent.', 'bad');
    const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = h('canvas', { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); // redrawing removes the place and time stored in the photo
    await this.sendFile('photo', await new Promise(r => c.toBlob(r, 'image/jpeg', .85)));
  }
  async startVoice() {
    if (this.recorder || this.asking) return; this.asking = true; try { await this.record(); } finally { this.asking = false; }
  }
  async record() {
    const link = this.link;
    const live = this.micTrack?.(), stream = live ? new MediaStream([live.clone()]) : await navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => null);
    if (!stream) return toast('Allow the microphone to record a voice note.', 'bad');
    if (!link || link !== this.link) return stream.getTracks().forEach(t => t.stop()); // the chat ended while the browser asked
    stream.getTracks().forEach(t => { t.enabled = true; });
    const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported(t)), rec = this.recorder = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 32000 }), parts = [];
    rec.ondataavailable = e => parts.push(e.data); rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (rec.keep && parts.length) this.sendFile('voice', new Blob(parts, { type: rec.mimeType })); };
    rec.start(); this.form.classList.add('recording'); this.recBar.hidden = false; const from = Date.now(), tick = () => { const n = Math.floor((Date.now() - from) / 1000); this.recTime.textContent = `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; if (n >= 60) this.stopVoice(true); }; tick(); this.recTimer = setInterval(tick, 250);
  }
  stopVoice(keep) { const r = this.recorder; if (!r) return; this.recorder = null; clearInterval(this.recTimer); r.keep = keep; if (r.state !== 'inactive') r.stop(); this.form.classList.remove('recording'); this.recBar.hidden = true; this.recBar.style.transform = ''; }
  slideAway(bar) {
    let id = null, x0 = 0, x = 0; const back = () => { id = null; bar.style.transform = ''; };
    bar.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button')) return; id = e.pointerId; x0 = e.clientX; x = 0; bar.setPointerCapture(id); });
    bar.addEventListener('pointermove', e => { if (e.pointerId !== id) return; x = Math.min(0, e.clientX - x0); bar.style.transform = `translateX(${Math.max(-140, x)}px)`; });
    bar.addEventListener('pointerup', () => { if (id === null) return; const go = x < -90; back(); if (go) { this.stopVoice(false); toast('Recording deleted.'); } }); bar.addEventListener('pointercancel', back);
  }

  attach(mine, kind, blob, who, more) {
    const url = URL.createObjectURL(blob); this.urls.push(url); const ext = { 'image/jpeg': 'jpg', 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg' }[blob.type];
    const view = kind === 'voice' ? h('audio', { src: url, controls: true }) 
      : h('button.veil', { type: 'button', class: mine ? 'open' : '', 'aria-label': 'Open the photo', onclick: e => { e.currentTarget.classList.add('open'); zoom(url); } }, h('img', { src: url, alt: mine ? 'Photo you sent' : 'Photo from the other person' }), h('span', 'Tap to view'));
    this.row(mine, [h('div.media', view)], `[${kind === 'voice' ? 'voice note' : 'photo'}]`, who, h('a', { href: url, download: `twostrangersbd-${Date.now()}.${ext}`, title: 'Keep a copy on this device' }, 'Save'), { ...more, media: true });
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
    let x0 = 0, y0 = 0, id = null, on = false, hold; const FAR = 48, MAX_PULL = 72;
    const end = go => { clearTimeout(hold); if (id === null) return; id = null; if (!on) return; on = false; li.classList.remove('pulled', 'far'); li.style.transform = ''; if (go) this.start('reply', item); };
    li.addEventListener('pointerdown', e => { if (!this.link || e.button || !e.isPrimary || e.target.closest('button, a, audio')) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; clearTimeout(hold); if (e.pointerType !== 'mouse') hold = setTimeout(() => { if (id !== null && !on) { id = null; this.picker(item); } }, 450); });
    li.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return; const x = e.clientX - x0, y = e.clientY - y0; if (Math.abs(x) + Math.abs(y) > 8) clearTimeout(hold);
      if (!on) { if (Math.abs(y) > 10 && Math.abs(y) > Math.abs(x)) { id = null; return; } if (Math.abs(x) < 10) return; on = true; li.setPointerCapture(id); li.classList.add('pulled'); li.style.animation = 'none'; getSelection()?.removeAllRanges(); }
      e.preventDefault(); li.dataset.side = x > 0 ? 'right' : 'left'; li.style.transform = `translateX(${Math.max(-MAX_PULL, Math.min(MAX_PULL, x))}px)`; li.classList.toggle('far', Math.abs(x) >= FAR);
    });
    li.addEventListener('pointerup', () => end(li.classList.contains('far'))); li.addEventListener('pointercancel', () => end(false));
  }
  // One reaction per person and message; the same one again takes it back.
  picker(item) {
    const old = this.list.querySelector('.picker'), same = old && item.li.contains(old); old?.remove(); if (same) return;
    const box = h('div.picker', { role: 'group', 'aria-label': 'React' }, EMOJI.map(e => h('button', { type: 'button', 'aria-label': 'React with ' + e, 'aria-pressed': String(item.reacts.me === e), onmousedown: ev => ev.preventDefault(), onclick: () => { box.remove(); const v = item.reacts.me === e ? '' : e; if (this.tooFast()) return; if (this.link?.tell({ t: 'react', id: item.wire, e: v })) this.mark(item, 'me', v); } }, e)));
    item.li.append(box); box.scrollIntoView({ block: 'nearest' });
    setTimeout(() => document.addEventListener('pointerdown', function out(ev) { if (box.contains(ev.target)) return; box.remove(); document.removeEventListener('pointerdown', out); }));
  }
  mark(item, who, e) {
    if (e) item.reacts[who] = e; else delete item.reacts[who];
    const all = Object.values(item.reacts), low = this.list.scrollHeight - this.list.scrollTop - this.list.clientHeight < 40; item.li.querySelector('.reacts')?.remove();
    if (all.length) item.li.insertBefore(h('div.reacts', { 'aria-label': 'Reactions' }, [...new Set(all)].map(x => h('span', x, all.filter(y => y === x).length > 1 && h('small', all.filter(y => y === x).length)))), item.li.querySelector(':scope > small'));
    if (low) this.end();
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
    const re = more.re, item = more.id && { id: more.id, wire: more.wire, mine, text: more.media ? (body.includes('voice') ? '🎤 Voice message' : '📷 Photo') : body, who, row, p: more.media ? null : nodes[0], reacts: row.reacts = {} }; if (item) { this.items.set(item.id, item); Object.assign(row, { id: item.id, wire: item.wire, text: item.text, re: re?.wire, media: !!more.media }); }
    const tool = (text, kind) => h('button.tool', { type: 'button', onmousedown: e => e.preventDefault(), onclick: () => this.link && this.start(kind, item) }, text), li = h('li', { class: mine ? 'mine' : 'theirs' }, re && h('div.quote', { 'data-of': re.id }, h('b', this.name(re)), h('span', re.text)), nodes, h('small', time(at), item && h('span.edited'), extra && [' ', extra], item && [' ', h('button.tool.smile', { type: 'button', 'aria-label': 'React', title: 'React', onmousedown: e => e.preventDefault(), onclick: () => this.link && this.picker(item) }, '☺'), tool('Reply', 'reply'), mine && !more.media && tool('Edit', 'editing')], mine && [' ', h('span.tick')])); if (item) { item.li = li; this.swipe(li, item); }
    if (this.history.length > 500) { this.history.shift(); this.list.firstChild?.remove(); }
    this.showTyping(false); this.list.append(li); this.end();
  }
  // Puts back a message kept while this page reloaded.
  restore(m) { const f = this.onrow; this.onrow = null; this.push(!!m.mine, String(m.text ?? m.body), undefined, m.id ? { id: m.id, wire: m.wire, re: this.find(m.re), media: m.media } : {}); { const x = this.items.get(m.id); if (x && m.reacts) for (const [k, e] of Object.entries(m.reacts)) this.mark(x, k, e); } this.onrow = f; if (m.text && m.body !== m.text) { this.history.at(-1).body = m.body; this.list.lastChild.querySelector('.edited').textContent = ' edited'; } this.history.at(-1).at = m.at; this.list.lastChild.querySelector('small').firstChild.textContent = time(m.at); }
  note(text) { this.list.append(h('li.note', text)); this.end(); }
  end() { this.list.scrollTop = this.list.scrollHeight; }
  read() { if (this.visible && document.visibilityState === 'visible' && this.history.at(-1)?.mine === false) this.link?.tell({ t: 'read' }); }
  showTyping(v) { clearTimeout(this.timer); this.list.querySelector('.typing')?.remove(); if (v) { this.list.append(h('li.theirs.typing', { 'aria-label': 'Typing' }, h('p', h('i'), h('i'), h('i')))); this.end(); this.timer = setTimeout(() => this.showTyping(false), 3500); } }
}
