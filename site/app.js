/* SMS as a Medium: interactive demo of the proposed TA1 v0 wire format.
 * Everything runs locally in the browser: deflate-raw, HMAC-SHA256 (demo key), CRC-16/CCITT-FALSE.
 */
(() => {
  'use strict';

  // ---------- contents rail: collapsed on small screens, marks the section being read ----------
  const tocBox = document.querySelector('.toc-box');
  if (tocBox && window.matchMedia('(max-width: 960px)').matches) tocBox.open = false;
  tocBox?.addEventListener('click', e => { if (e.target.tagName === 'A' && window.matchMedia('(max-width: 960px)').matches) tocBox.open = false; });
  const tocLinks = new Map([...document.querySelectorAll('.toc a')].map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id));
      const current = [...tocLinks.keys()].find(id => visible.has(id));
      if (current) tocLinks.forEach((a, id) => a.classList.toggle('active', id === current));
    }, { rootMargin: '-10% 0px -70% 0px' });
    tocLinks.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // ---------- cost calculator ----------
  const $ = id => document.getElementById(id);
  const PKR_PER_USD = 280;
  const fmt = n => 'Rs ' + Math.round(n).toLocaleString('en-US');
  const usd = n => 'about $' + Math.round(n / PKR_PER_USD).toLocaleString('en-US');
  function calcCost() {
    const v = id => Math.max(0, parseFloat($(id).value) || 0);
    const day = v('c-rec') * v('c-parts') * v('c-msgs') * v('c-price');
    const month = day * v('c-days');
    const set = (id, n) => { $(id).innerHTML = `${fmt(n)}<small>${usd(n)}</small>`; };
    set('c-day', day); set('c-month', month); set('c-year', month * 12);
    drawCostChart(v('c-rec') * v('c-msgs') * v('c-price') * v('c-days'), Math.round(v('c-parts')));
  }
  function drawCostChart(perPartMonth, chosen) {
    const svg = $('cost-chart'); if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    [...svg.querySelectorAll(':scope > :not(title)')].forEach(n => n.remove());
    const x0 = 120, W = 440, max = Math.max(perPartMonth * 5, 1);
    const el = (tag, attrs, text) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; svg.append(n); return n; };
    const nice = m => { const p = Math.pow(10, Math.floor(Math.log10(m))); return [1, 2, 2.5, 5, 10].map(f => f * p).find(s => m / s <= 5); };
    const step = nice(max);
    for (let t = 0; t <= max + 1e-9; t += step) {
      const x = x0 + (t / max) * W;
      el('line', { x1: x, y1: 8, x2: x, y2: 182, stroke: '#e3dfd5' });
      el('text', { x, y: 200, 'text-anchor': 'middle', class: 't3' }, t === 0 ? 'Rs 0' : t >= 1e6 ? `Rs ${(t / 1e6).toLocaleString('en-US')}M` : `Rs ${Math.round(t / 1e3).toLocaleString('en-US')}k`);
    }
    for (let p = 1; p <= 5; p++) {
      const y = 16 + (p - 1) * 34, val = perPartMonth * p, w = (val / max) * W;
      const g = el('g', {});
      const t = document.createElementNS(NS, 'title'); t.textContent = `${p} ${p === 1 ? 'part' : 'parts'}: ${fmt(val)} a month`; g.append(t);
      const lab = document.createElementNS(NS, 'text'); lab.setAttribute('x', x0 - 12); lab.setAttribute('y', y + 14); lab.setAttribute('text-anchor', 'end'); if (p === chosen) lab.setAttribute('class', 'b'); lab.textContent = `${p} ${p === 1 ? 'part' : 'parts'}`; g.append(lab);
      const r = Math.min(4, w), path = document.createElementNS(NS, 'path');
      path.setAttribute('d', w > 0 ? `M${x0},${y} h${w - r} a${r},${r} 0 0 1 ${r},${r} v${20 - 2 * r} a${r},${r} 0 0 1 -${r},${r} h-${w - r} z` : '');
      path.setAttribute('fill', p === chosen ? '#257de0' : '#a9cbf3'); g.append(path);
      const vt = document.createElementNS(NS, 'text'); vt.setAttribute('x', x0 + w + 8); vt.setAttribute('y', y + 15); vt.setAttribute('class', p === chosen ? 'b' : 't2'); vt.textContent = fmt(val); g.append(vt);
      svg.append(g);
    }
  }
  ['c-rec', 'c-parts', 'c-msgs', 'c-days', 'c-price'].forEach(id => $(id).addEventListener('input', calcCost));
  calcCost();

  // ---------- encoding helpers ----------
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const B62 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function b64url(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 3) {
      const rem = bytes.length - i;
      const n = (bytes[i] << 16) | ((rem > 1 ? bytes[i + 1] : 0) << 8) | (rem > 2 ? bytes[i + 2] : 0);
      s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63];
      if (rem > 1) s += B64[(n >> 6) & 63];
      if (rem > 2) s += B64[n & 63];
    }
    return s;
  }
  function unb64url(s) {
    const out = [];
    let buf = 0, bits = 0;
    for (const c of s) {
      const v = B64.indexOf(c);
      if (v < 0) throw new Error('bad character in data');
      buf = (buf << 6) | v; bits += 6;
      if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); }
      buf &= (1 << bits) - 1;
    }
    return new Uint8Array(out);
  }
  function crc16(str) {
    let c = 0xFFFF;
    for (let i = 0; i < str.length; i++) {
      c ^= str.charCodeAt(i) << 8;
      for (let k = 0; k < 8; k++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF;
    }
    return c;
  }
  const crc3 = str => { const c = crc16(str); return B64[(c >> 12) & 63] + B64[(c >> 6) & 63] + B64[c & 63]; };
  const concat = (...arrs) => {
    const out = new Uint8Array(arrs.reduce((a, b) => a + b.length, 0));
    let o = 0; for (const a of arrs) { out.set(a, o); o += a.length; }
    return out;
  };
  async function streamBytes(bytes, transform) {
    const s = new Blob([bytes]).stream().pipeThrough(transform);
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  const deflate = b => streamBytes(b, new CompressionStream('deflate-raw'));
  const inflate = b => streamBytes(b, new DecompressionStream('deflate-raw'));

  // Public demo key 00 11 22 … ff (a production app uses a private per-device key in Android Keystore).
  const DEMO_KEY = new Uint8Array(16).map((_, i) => i * 0x11);
  let hmacKeyPromise = null;
  async function hmac8(data) {
    hmacKeyPromise ||= crypto.subtle.importKey('raw', DEMO_KEY, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await hmacKeyPromise, data));
    return sig.slice(0, 8);
  }
  const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');

  // ---------- plain SMS segment counting ----------
  const GSM_BASIC = '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà';
  const GSM_EXT = '^{}\\[~]|€\f';
  function plainSegments(text) {
    let septets = 0, gsm = true;
    for (const ch of text) {
      if (GSM_BASIC.includes(ch)) septets += 1;
      else if (GSM_EXT.includes(ch)) septets += 2;
      else { gsm = false; break; }
    }
    if (gsm) return { mode: 'GSM-7, English letters', n: septets <= 160 ? 1 : Math.ceil(septets / 153) };
    const units = text.length; // UTF-16 code units = UCS-2 characters
    return { mode: 'Unicode, because of Urdu letters', n: units <= 70 ? 1 : Math.ceil(units / 67) };
  }

  // ---------- TA1 v0 encoder ----------
  const CHUNK = 140;
  let counter = 0;
  async function encodeMessage(text) {
    const fields = text.split(/\s*\|\s*|\n+/).map(s => s.trim()).filter(Boolean);
    const utf8 = enc.encode(fields.join('\x1F'));
    const payload = await deflate(utf8);
    const msgid = Array.from({ length: 4 }, () => B62[Math.floor(Math.random() * 62)]).join('');
    counter = (counter + 1) & 0xFFFF;
    const issuedAt = Math.floor(Date.now() / 1000) >>> 0;
    const header = new Uint8Array(8);
    const dv = new DataView(header.buffer);
    dv.setUint8(0, 1);            // schema version
    dv.setUint8(1, 1);            // key id
    dv.setUint32(2, issuedAt);    // issued at (seconds)
    dv.setUint16(6, counter);     // replay counter
    const body = concat(header, payload);
    const tag = await hmac8(concat(enc.encode('TA1' + msgid), body));
    const wire = b64url(concat(body, tag));
    const chunks = [];
    for (let i = 0; i < wire.length; i += CHUNK) chunks.push(wire.slice(i, i + CHUNK));
    const lines = chunks.map((c, i) => {
      const pre = `#TA1.${msgid}.${i + 1}/${chunks.length}.R.${c}`;
      return `${pre}.${crc3(pre)}`;
    });
    return { msgid, lines, utf8Len: utf8.length, deflLen: payload.length, tag: hex(tag), fields };
  }

  // ---------- receiver / compiler ----------
  const LINE_RE = /^#TA1\.([0-9A-Za-z]{4})\.(\d{1,2})\/(\d{1,2})\.([RNAKP])\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]{3})$/;

  class Receiver {
    constructor(ui) { this.ui = ui; this.reset(); }
    reset() { this.msgid = null; this.total = 0; this.parts = new Map(); this.bad = new Set(); this.done = false; }
    receive(line) {
      if (!line.startsWith('#TA1.')) { this.ui.log('Ordinary SMS without our label, ignored.'); return; }
      const m = LINE_RE.exec(line);
      if (!m) { this.ui.log('Label found but the layout is broken, ignored.', 'err'); return; }
      const [, msgid, seqS, totS, , chunk, crc] = m;
      const seq = +seqS, total = +totS;
      const pre = line.slice(0, line.lastIndexOf('.'));
      if (crc3(pre) !== crc) {
        this.bad.add(seq); this.ui.log(`Part ${seq}: checksum wrong, so the part was damaged. Treated as missing.`, 'err');
        this.ui.parts(this); return;
      }
      if (this.done && msgid === this.msgid) { this.ui.log(`Part ${seq}: message already complete, extra copy ignored.`); return; }
      if (!this.msgid) { this.msgid = msgid; this.total = total; }
      if (this.parts.has(seq)) { this.ui.log(`Part ${seq} of ${total}: second copy, ignored.`); return; }
      this.parts.set(seq, chunk); this.bad.delete(seq);
      this.ui.log(`Part ${seq} of ${total} (message ${msgid}): checksum correct, saved.`, 'ok');
      this.ui.parts(this);
      if (this.parts.size === this.total) return this.compile();
    }
    missing() { const out = []; for (let i = 1; i <= this.total; i++) if (!this.parts.has(i)) out.push(i); return out; }
    async compile() {
      this.done = true;
      try {
        const joined = [...this.parts.keys()].sort((a, b) => a - b).map(k => this.parts.get(k)).join('');
        this.ui.log(`All ${this.total} parts present, joined in order.`);
        const blob = unb64url(joined);
        if (blob.length < 16) throw new Error('too short');
        const body = blob.slice(0, -8), tag = blob.slice(-8);
        const expect = await hmac8(concat(enc.encode('TA1' + this.msgid), body));
        if (hex(expect) !== hex(tag)) {
          this.ui.log('Signature does not match: the message is fake or was altered. Rejected.', 'err');
          this.ui.reject(); return;
        }
        const dv = new DataView(body.buffer, body.byteOffset, body.byteLength);
        this.ui.log(`Signature correct (${hex(tag)}). Sent at ${new Date(dv.getUint32(2) * 1000).toLocaleTimeString()}, counter ${dv.getUint16(6)}.`, 'ok');
        const text = dec.decode(await inflate(body.slice(8)));
        const fields = text.split('\x1F');
        this.ui.log(`Decompressed ${body.length - 8} bytes into ${enc.encode(text).length} bytes, ${fields.length} ${fields.length === 1 ? 'field' : 'fields'}.`, 'ok');
        this.ui.show(fields);
      } catch (e) {
        this.ui.log('Could not decode: ' + e.message, 'err'); this.ui.reject();
      }
    }
  }

  // ---------- demo UI: sender, Messages app, Lesson Plans app, keypad phone ----------
  const PRESETS = {
    'lp-maths': [
      'Title: Adding two-digit numbers with carrying',
      'Class: Grade 3, Maths',
      'Time: 35 minutes',
      'Objective: Students add two-digit numbers where the ones make a new ten.',
      'Materials: Bundles of 10 sticks; Loose sticks; Chalkboard; Textbook page 42',
      'Step 5: Warm-up. Count in tens to 100 together, then back.',
      'Step 10: Show 27 + 15 with stick bundles. 7 + 5 = 12 ones, so tie 10 into a new bundle and carry it.',
      'Step 10: Write it on the board in columns. Two students come up and solve 36 + 18 and 49 + 23.',
      'Step 7: Pairs solve 3 sums from page 42 with sticks, then without.',
      'Step 3: Check answers. Ask one child to explain where the extra ten came from.',
      'Homework: Textbook page 43, questions 1 to 4.',
      'Quiz: What is 38 + 25?',
      'Options: 53; 63; 513',
      'Answer: 2',
    ].join('\n'),
    'lp-urdu': [
      'Title: حرف "ب" سے شروع ہونے والے الفاظ',
      'Class: Grade 1, Urdu',
      'Time: 30 minutes',
      'Objective: طلبہ "ب" کی آواز پہچانیں اور تین الفاظ لکھیں۔',
      'Materials: حروف کا چارٹ؛ چاک؛ تختی؛ کتاب صفحہ 12',
      'Step 5: سب مل کر "ب" کی آواز بولیں اور ہاتھ سے ہوا میں لکھیں۔',
      'Step 10: بکری، بلی، بستہ: تصویریں دکھا کر الفاظ پڑھیں۔',
      'Step 10: طلبہ تختی پر تین الفاظ لکھیں، استاد گھوم کر دیکھے۔',
      'Step 5: دو طلبہ اپنے الفاظ پڑھ کر سنائیں۔',
      'Homework: "ب" سے شروع ہونے والے پانچ الفاظ لکھیں۔',
      'Quiz: کون سا لفظ "ب" سے شروع ہوتا ہے؟',
      'Options: کتاب؛ بکری؛ گھر',
      'Answer: 2',
    ].join('\n'),
    quiz: [
      'Title: Weekly self-check, week 14',
      'Class: All teachers',
      'Quiz: A child writes 27 + 15 = 312. What is the best next step?',
      'Options: Mark it wrong and move on; Use stick bundles to show the carried ten; Give more homework',
      'Answer: 2',
    ].join('\n'),
    notice: [
      'Title: اطلاع: کلسٹر میٹنگ',
      'Class: All teachers, Cluster 7',
      'Note: جمعرات کو صبح 10 بجے GBPS-1123 میں کلسٹر میٹنگ ہوگی۔',
      'Note: اگلے مہینے کے سبق کے منصوبے اور تصویریں اپنے فون میں لوڈ کروانے کے لیے فون ساتھ لائیں۔',
      'Note: Bring this term\'s attendance register.',
    ].join('\n'),
  };

  const $$ = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const isUrdu = s => /[؀-ۿ]/.test(s || '');
  const msg = $('msg'), stats = $('stats'), partsEl = $('parts'), logEl = $('log');
  const sendBtn = $('send'), presetSel = $('preset');
  const convosEl = $('convos'), threadEl = $('thread'), vList = $('v-list'), vThread = $('v-thread'), banner = $('banner');
  const lpBody = $('lp-body'), lpBack = $('lp-back'), kpText = $('kp-text'), kpNote = $('kp-note');
  const supported = 'CompressionStream' in window && 'DecompressionStream' in window && window.crypto && crypto.subtle;
  const SHORT_CODE = '8xxx';
  const clock = () => { const d = new Date(); return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
  document.querySelectorAll('.sb-time').forEach(el => { el.textContent = clock(); });

  // ----- parse "Key: value" lines into a lesson plan object
  function parseLP(fields) {
    const lp = { title: '', cls: '', time: '', objective: '', materials: [], steps: [], homework: '', quiz: '', options: [], answer: 0, notes: [], other: [] };
    const split = v => v.split(/\s*[;؛]\s*/).filter(Boolean);
    for (const f of fields) {
      const m = /^([A-Za-z]+)(?:\s+(\d+))?\s*:\s*(.*)$/.exec(f);
      if (!m) { lp.other.push(f); continue; }
      const [, k, n, v] = m; const key = k.toLowerCase();
      if (key === 'title') lp.title = v;
      else if (key === 'class') lp.cls = v;
      else if (key === 'time') lp.time = v;
      else if (key === 'objective') lp.objective = v;
      else if (key === 'materials') lp.materials = split(v);
      else if (key === 'step') lp.steps.push({ min: n ? +n : null, text: v });
      else if (key === 'homework') lp.homework = v;
      else if (key === 'quiz') lp.quiz = v;
      else if (key === 'options') lp.options = split(v);
      else if (key === 'answer') lp.answer = +v || 0;
      else if (key === 'note') lp.notes.push(v);
      else lp.other.push(f);
    }
    return lp;
  }
  const kind = lp => lp.steps.length ? 'Lesson plan' : lp.quiz ? 'Quiz' : 'Notice';

  // ----- readable keypad version: one short SMS
  function keypadText(lp, id) {
    if (kind(lp) === 'Lesson plan') {
      const ur = isUrdu(lp.title);
      return ur ? `سبق ${id}: ${lp.title}۔ ${lp.time.replace('minutes', 'منٹ')}۔ مکمل منصوبہ کلسٹر پیک میں۔ پڑھا دیا تو DONE ${id} لکھ کر ${SHORT_CODE} پر بھیجیں`
                : `LP ${id}: ${lp.title} (${lp.cls}, ${lp.time}). Full plan in your term pack, p.42. Reply DONE ${id} to ${SHORT_CODE}`;
    }
    if (kind(lp) === 'Quiz') return `Quiz ${id}: ${lp.quiz} ` + lp.options.map((o, i) => `${'ABC'[i]}) ${o}`).join(' ') + ` Reply ${id} A/B/C to ${SHORT_CODE}`;
    return [lp.title, ...lp.notes].join(' ');
  }

  // ----- Messages app
  const OTHER_CHATS = [
    { name: 'Ammi', av: 'A', text: 'Khana kha liya?', time: '8:02 AM' },
    { name: 'Jazz', av: 'J', text: 'Your remaining balance is Rs 112.40. Dial *111#…', time: 'Yesterday' },
    { name: 'Head Teacher', av: 'H', text: 'Kal register le aana', time: 'Mon' },
    { name: '8171', av: '8', text: 'Aap ki darkhwast mosool ho gayi hai…', time: 'Sun' },
  ];
  let sender = { unread: 0, last: '', time: '', exists: false };
  function renderConvos() {
    convosEl.innerHTML = '';
    const rows = [];
    if (sender.exists) rows.push({ name: 'TALEEM', av: 'T', text: sender.last, time: sender.time, unread: sender.unread, me: true });
    rows.push(...OTHER_CHATS);
    for (const r of rows) {
      const li = $$('li', 'convo' + (r.unread ? ' unread' : '') + (r.me ? ' me' : ''));
      li.append($$('span', 'avatar' + (r.me ? ' av-sender' : ''), r.av));
      const mid = $$('span', 'c-mid'); mid.append($$('b', 'c-name', r.name), $$('span', 'c-text', r.text)); li.append(mid);
      const right = $$('span', 'c-right'); right.append($$('small', 'c-time', r.time));
      if (r.unread) right.append($$('span', 'badge', String(r.unread)));
      li.append(right);
      if (r.me) { li.tabIndex = 0; li.setAttribute('role', 'button'); li.addEventListener('click', openThread); li.addEventListener('keydown', e => { if (e.key === 'Enter') openThread(); }); }
      convosEl.append(li);
    }
  }
  function openThread() { vList.hidden = true; vThread.hidden = false; sender.unread = 0; renderConvos(); threadEl.scrollTop = threadEl.scrollHeight; }
  function closeThread() { vThread.hidden = true; vList.hidden = false; }
  $('back').addEventListener('click', closeThread);

  function bubble(text, cls = 'in', meta = '') {
    const ph = threadEl.querySelector('.placeholder'); if (ph) ph.remove();
    const b = $$('div', `bubble ${cls}`);
    b.append($$('span', 'b-text', text));
    const m = $$('span', 'meta', (meta ? meta + ' · ' : '') + clock() + (cls.startsWith('out') ? ' · Sent' : ''));
    b.append(m);
    threadEl.append(b); threadEl.scrollTop = threadEl.scrollHeight;
    if (cls.startsWith('in')) { sender.exists = true; sender.last = text; sender.time = clock(); if (vThread.hidden) sender.unread++; }
    else { sender.last = 'You: ' + text; }
    renderConvos();
  }
  let bannerTimer = 0;
  function notify(title, text) {
    banner.innerHTML = '';
    const ic = $$('span', 'bn-icon', 'LP');
    const body = $$('span', 'bn-body'); body.append($$('b', '', title), $$('span', '', text));
    banner.append(ic, body); banner.hidden = false;
    clearTimeout(bannerTimer); bannerTimer = setTimeout(() => { banner.hidden = true; }, 4500);
  }

  // ----- Lesson Plans app
  const library = [
    { title: 'Fractions: halves and quarters', meta: 'Grade 3, Maths · Week 13', done: true },
    { title: 'Reading a short story aloud', meta: 'Grade 2 · English · Week 13', done: true },
  ];
  function lpHome(extra) {
    lpBack.hidden = true;
    lpBody.innerHTML = '';
    if (extra) lpBody.append(extra);
    lpBody.append($$('p', 'lp-section', 'This week'));
    if (!library.some(x => x.fresh)) lpBody.append($$('p', 'lp-empty', 'Waiting for new lesson plans from TALEEM by SMS. No internet needed.'));
    for (const item of library.filter(x => x.fresh)) lpBody.append(lpRow(item));
    lpBody.append($$('p', 'lp-section', 'Earlier'));
    for (const item of library.filter(x => !x.fresh)) lpBody.append(lpRow(item));
  }
  function lpRow(item) {
    const row = $$('button', 'lp-row' + (item.fresh ? ' fresh' : ''));
    row.type = 'button';
    const t = $$('span', 'lp-row-title', item.title); t.dir = 'auto';
    row.append(t, $$('span', 'lp-row-meta', item.meta + (item.done ? ' · Taught' : item.fresh ? ' · New' : '')));
    if (item.lp) row.addEventListener('click', () => lpDetail(item)); else row.disabled = true;
    return row;
  }
  function chip(text, cls = '') { return $$('span', 'chip ' + cls, text); }
  function lpDetail(item) {
    const { lp, id } = item;
    lpBack.hidden = false;
    lpBody.innerHTML = '';
    const head = $$('div', 'lp-head');
    head.append($$('span', 'lp-kind', kind(lp) + ' · ' + id));
    const h = $$('h4', 'lp-title', lp.title || kind(lp)); h.dir = 'auto'; head.append(h);
    const chips = $$('div', 'chips');
    if (lp.cls) chips.append(chip(lp.cls)); if (lp.time) chips.append(chip(lp.time));
    chips.append(chip('Signature checked', 'ok'));
    head.append(chips); lpBody.append(head);

    const block = (label, node) => { const s = $$('div', 'lp-block'); s.append($$('p', 'lp-label', label), node); lpBody.append(s); };
    const para = t => { const p = $$('p', 'lp-text', t); p.dir = 'auto'; return p; };
    if (lp.objective) block('Objective', para(lp.objective));
    if (lp.materials.length) { const ul = $$('ul', 'lp-materials'); lp.materials.forEach(m => { const li = $$('li', '', m); li.dir = 'auto'; ul.append(li); }); block('Materials', ul); }
    if (lp.steps.length) {
      const ol = $$('ol', 'lp-steps');
      lp.steps.forEach(s => { const li = $$('li'); if (s.min) li.append($$('span', 'min', s.min + ' min')); const t = $$('span', 'st', s.text); t.dir = 'auto'; li.append(t); ol.append(li); });
      const total = lp.steps.reduce((a, s) => a + (s.min || 0), 0);
      block(`Steps${total ? ` · ${total} min` : ''}`, ol);
    }
    if (lp.homework) block('Homework', para(lp.homework));
    lp.notes.forEach(n => block('Note', para(n)));
    lp.other.forEach(n => block('Other', para(n)));
    if (lp.quiz) {
      const q = $$('div', 'lp-quiz');
      q.append(para(lp.quiz));
      const opts = $$('div', 'quiz-opts');
      const fb = $$('p', 'quiz-fb');
      lp.options.forEach((o, i) => {
        const b = $$('button', 'quiz-opt'); b.type = 'button';
        b.append($$('span', 'q-letter', 'ABC'[i] || String(i + 1)), Object.assign($$('span', '', o), { dir: 'auto' }));
        b.disabled = item.answered != null;
        if (item.answered === i) b.classList.add(i + 1 === lp.answer ? 'right' : 'wrong');
        b.addEventListener('click', () => {
          item.answered = i;
          opts.querySelectorAll('button').forEach(x => { x.disabled = true; });
          b.classList.add(i + 1 === lp.answer ? 'right' : 'wrong');
          const reply = `${id} ${'ABC'[i]}`;
          bubble(reply, 'out', 'to ' + SHORT_CODE);
          ui.log(`Teacher answered ${'ABC'[i]}. Reply SMS "${reply}" sent to ${SHORT_CODE} (free for teachers if the short code is zero-rated).`);
          fb.textContent = i + 1 === lp.answer ? 'Correct. Your answer was sent by SMS.' : `Not quite: the answer is ${'ABC'[lp.answer - 1]}. Your answer was sent by SMS.`;
        });
        opts.append(b);
      });
      q.append(opts, fb);
      block('Quiz · answer to reply by SMS', q);
    }
    if (kind(lp) === 'Lesson plan') {
      const done = $$('button', 'button lp-done', item.done ? 'Marked as taught' : 'Mark as taught');
      done.type = 'button'; done.disabled = !!item.done;
      done.addEventListener('click', () => {
        item.done = true; done.disabled = true; done.textContent = 'Marked as taught';
        bubble(`DONE ${id}`, 'out', 'to ' + SHORT_CODE);
        ui.log(`Teacher marked the lesson as taught. Reply SMS "DONE ${id}" sent.`);
      });
      lpBody.append(done);
    }
    lpBody.scrollTop = 0;
  }
  lpBack.addEventListener('click', () => lpHome());

  // ----- the receiver's view inside the app
  let receivingCard = null;
  const ui = {
    log(text, cls) { const li = $$('li', cls || '', text); logEl.append(li); logEl.scrollTop = logEl.scrollHeight; },
    parts(r) {
      partsEl.innerHTML = '';
      const strip = $$('div', 'rc-parts');
      for (let i = 1; i <= r.total; i++) {
        const st = r.parts.has(i) ? 'got' : r.bad.has(i) ? 'bad' : '';
        partsEl.append($$('span', 'part ' + st, `Part ${i} ${r.parts.has(i) ? 'received' : r.bad.has(i) ? 'damaged' : 'waiting'}`));
        strip.append($$('span', 'rc-dot ' + st, String(i)));
      }
      if (!receivingCard) { receivingCard = $$('div', 'rc'); lpHome(receivingCard); }
      receivingCard.innerHTML = '';
      receivingCard.append($$('b', '', 'Receiving a message from TALEEM'), $$('span', 'rc-sub', `${r.parts.size} of ${r.total} parts`), strip);
    },
    show(fields) {
      const lp = parseLP(fields);
      const item = { title: lp.title || kind(lp), meta: [lp.cls, kind(lp)].filter(Boolean).join(' · '), lp, id: receiver.msgid, fresh: true };
      library.unshift(item);
      receivingCard = null;
      notify('Lesson Plans', `New ${kind(lp).toLowerCase()} ready: ${item.title}`);
      lpDetail(item);
      bubbleAck(item);
    },
    reject() {
      receivingCard = null;
      const card = $$('div', 'rc bad');
      card.append($$('b', '', 'Message rejected'), $$('span', 'rc-sub', 'The signature did not match, so this was altered or fake. Nothing is shown, and the attempt is recorded.'));
      lpHome(card);
    },
  };
  function bubbleAck(item) { ui.log(`Lesson plan saved on the phone. It can be opened any time, offline.`, 'ok'); }
  const receiver = new Receiver(ui);

  // ----- sender side
  function setPreset(name) { msg.value = PRESETS[name]; presetSel.value = name; updateStats(); }
  presetSel.addEventListener('change', () => setPreset(presetSel.value));
  let statsTimer = 0;
  function updateStats() {
    clearTimeout(statsTimer);
    statsTimer = setTimeout(async () => {
      const text = msg.value.trim();
      if (!text) { stats.textContent = 'Type a message.'; return; }
      const p = plainSegments(text);
      if (!supported) { stats.innerHTML = `As plain text: <b>${p.n} SMS</b>.<br><span class="bad">This browser lacks the features the demo needs. Please try a newer browser.</span>`; return; }
      const e = await encodeMessage(text); counter = (counter - 1) & 0xFFFF;
      const s = n => n === 1 ? '1 SMS' : `${n} SMS`;
      stats.innerHTML = `As plain text: <b>${s(p.n)}</b> (${p.mode}).<br>In TA1 format for the app: <b>${s(e.lines.length)}</b>, about Rs ${(e.lines.length * 3.5).toFixed(2)} at Rs 3.50 per SMS.`;
    }, 150);
  }
  msg.addEventListener('input', updateStats);

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let run = 0;
  async function deliver(list, myRun) {
    for (const item of list) {
      await sleep(700);
      if (myRun !== run) return false;
      bubble(item.line, item.fake ? 'in fake' : 'in', item.note || '');
      await receiver.receive(item.line);
    }
    return true;
  }

  sendBtn.addEventListener('click', async () => {
    const text = msg.value.trim();
    if (!text || !supported) return;
    const myRun = ++run;
    sendBtn.disabled = true;
    logEl.innerHTML = ''; partsEl.innerHTML = ''; receivingCard = null;
    receiver.reset();
    lpHome();
    const e = await encodeMessage(text);
    const lp = parseLP(e.fields);
    const kp = keypadText(lp, e.msgid);
    kpText.textContent = kp; kpText.dir = isUrdu(kp) ? 'rtl' : 'ltr';
    const kpn = plainSegments(kp).n;
    kpNote.textContent = `Keypad phones cannot run the app, so they get this one readable SMS (${kpn} SMS when sent) and use the printed term pack for the full plan.`;
    ui.log(`Sender: ${kind(lp).toLowerCase()} ${e.msgid} compressed and signed, then split into ${e.lines.length} ${e.lines.length === 1 ? 'SMS' : 'SMS'}.`);
    openThread();
    let list = e.lines.map((line, i) => ({ line, seq: i + 1 }));

    if ($('opt-tamper').checked) {
      const i = list.length > 1 ? 1 : 0;
      const m = LINE_RE.exec(list[i].line);
      const chunk = m[5], pos = Math.min(10, chunk.length - 1);
      const flipped = chunk.slice(0, pos) + (chunk[pos] === 'A' ? 'B' : 'A') + chunk.slice(pos + 1);
      const pre = `#TA1.${m[1]}.${m[2]}/${m[3]}.${m[4]}.${flipped}`;
      list[i] = { line: `${pre}.${crc3(pre)}`, seq: list[i].seq, fake: true, note: 'altered on the way' };
    }
    let lost = null;
    if ($('opt-lose').checked) {
      const i = list.length > 1 ? 1 : 0;
      lost = list[i]; list.splice(i, 1);
      ui.log(`Network: part ${lost.seq} was lost on the way.`, 'err');
    }
    if ($('opt-dup').checked && list.length) list.push({ ...list[0], note: 'second copy' });
    if ($('opt-shuffle').checked) {
      for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
      if (list.length > 1 && list.every((x, k) => k === 0 || x.seq >= list[k - 1].seq)) list.reverse();
    }

    if (!(await deliver(list, myRun))) return;

    if (lost && !receiver.done) {
      if (!receiver.msgid) { ui.log('Nothing arrived, so the app cannot know the message exists. The sender resends when no acknowledgement comes back.', 'err'); sendBtn.disabled = false; return; }
      await sleep(500);
      if (myRun !== run) return;
      const miss = receiver.missing();
      const nack = `#TA1.${receiver.msgid}.N.${miss.join(',')}`;
      ui.log(`Waited long enough: part ${miss.join(', ')} still missing.`, 'err');
      const card = $$('div', 'rc warn');
      card.append($$('b', '', `Part ${miss.join(', ')} is missing`), $$('span', 'rc-sub', 'The app can ask the sender for just that part with one short SMS.'));
      const btn = $$('button', 'button', 'Ask for the missing part'); btn.type = 'button';
      card.append(btn);
      receivingCard = null; lpHome(card);
      btn.addEventListener('click', async () => {
        btn.disabled = true;
        bubble(nack, 'out', 'sent by the app');
        ui.log(`App to sender: ${nack}`);
        await sleep(800);
        if (myRun !== run) return;
        await deliver(miss.map(s => ({ line: e.lines[s - 1], seq: s, note: 'sent again' })), myRun);
        sendBtn.disabled = false;
      });
      return;
    }
    sendBtn.disabled = false;
  });

  renderConvos();
  lpHome();
  setPreset('lp-maths');
})();
