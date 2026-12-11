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

  // ---------- demo UI ----------
  const PRESETS = {
    urdu: 'اطلاع: کل اسکول صبح 8 بجے کھلے گا۔ براہ کرم جماعت پنجم کے ٹیسٹ کے نتائج اور حاضری رجسٹر ساتھ لائیں۔ ہیڈ ٹیچر سے ملاقات 10 بجے ہوگی۔',
    card: 'Result card, Class 5-B | GBPS-1123 | عائشہ خان | Math 78, English 71, Urdu 85 | Position 2 of 32 | استاد کا تبصرہ: محنتی طالبہ ہے، ریاضی میں مزید مشق کی ضرورت ہے۔ | Parent-teacher meeting 18-12-2026',
    att: 'Attendance report | GBPS-1123 | 2026-12-11 | Class 5-B | Enrolled 32 | Present 29 | Absent 3',
  };
  const msg = $('msg'), stats = $('stats'), inbox = $('inbox'), partsEl = $('parts'), logEl = $('log'), resultEl = $('result');
  const sendBtn = $('send');
  const supported = 'CompressionStream' in window && 'DecompressionStream' in window && window.crypto && crypto.subtle;

  const presetSel = $('preset');
  function setPreset(name) {
    msg.value = PRESETS[name];
    presetSel.value = name;
    updateStats();
  }
  presetSel.addEventListener('change', () => setPreset(presetSel.value));

  let statsTimer = 0;
  function updateStats() {
    clearTimeout(statsTimer);
    statsTimer = setTimeout(async () => {
      const text = msg.value.trim();
      if (!text) { stats.textContent = 'Type a message.'; return; }
      const p = plainSegments(text);
      if (!supported) {
        stats.innerHTML = `Sent as plain text: <b>${p.n} SMS</b> (${p.mode}).<br><span class="bad">This browser lacks the compression and signing features the demo needs. Please try a newer browser.</span>`;
        return;
      }
      const e = await encodeMessage(text); counter = (counter - 1) & 0xFFFF; // preview only
      const s = n => n === 1 ? '1 SMS' : `${n} SMS`;
      stats.innerHTML = `Sent as plain text: <b>${s(p.n)}</b> (${p.mode}, ${text.length} characters).<br>` +
        `Sent in TA1 format: <b>${s(e.lines.length)}</b> (${e.utf8Len} bytes compressed to ${e.deflLen}, plus 8 bytes of header and 8 of signature).`;
    }, 150);
  }
  msg.addEventListener('input', updateStats);

  const ui = {
    log(text, cls) { const li = document.createElement('li'); li.textContent = text; if (cls) li.className = cls; logEl.append(li); logEl.scrollTop = logEl.scrollHeight; },
    parts(r) {
      partsEl.innerHTML = '';
      for (let i = 1; i <= r.total; i++) {
        const s = document.createElement('span');
        s.className = 'part' + (r.parts.has(i) ? ' got' : r.bad.has(i) ? ' bad' : '');
        s.textContent = `Part ${i} ${r.parts.has(i) ? 'received' : r.bad.has(i) ? 'damaged' : 'waiting'}`;
        partsEl.append(s);
      }
    },
    show(fields) {
      const [title, ...rest] = fields.length > 1 ? fields : ['Message', ...fields];
      resultEl.innerHTML = '';
      const card = document.createElement('div'); card.className = 'result-card';
      const h = document.createElement('h4'); h.textContent = title; h.dir = 'auto'; card.append(h);
      rest.forEach(f => { const d = document.createElement('span'); d.className = 'field'; d.dir = /[\u0600-\u06FF]/.test(f[0] || '') ? 'rtl' : 'auto'; d.textContent = f; card.append(d); });
      resultEl.append(card);
    },
    reject() {
      resultEl.innerHTML = '<div class="notice reject"><b>Message rejected.</b> Nothing is shown to the user. The app records the attempt and can alert the sender.</div>';
    },
  };
  const receiver = new Receiver(ui);

  function bubble(text, cls = 'in', meta = '') {
    const ph = inbox.querySelector('.placeholder'); if (ph) ph.remove();
    const b = document.createElement('div');
    b.className = `bubble ${cls}`;
    b.textContent = text;
    if (meta) { const m = document.createElement('span'); m.className = 'meta'; m.textContent = meta; b.append(m); }
    inbox.append(b); inbox.scrollTop = inbox.scrollHeight;
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let run = 0;

  async function deliver(list, myRun) {
    for (const item of list) {
      await sleep(650);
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
    inbox.innerHTML = ''; logEl.innerHTML = ''; resultEl.innerHTML = ''; partsEl.innerHTML = '';
    receiver.reset();

    const e = await encodeMessage(text);
    ui.log(`Sender: message ${e.msgid} split into ${e.lines.length} ${e.lines.length === 1 ? 'part' : 'parts'}.`);
    let list = e.lines.map((line, i) => ({ line, seq: i + 1 }));

    if ($('opt-tamper').checked) {
      const i = list.length > 1 ? 1 : 0;
      const orig = list[i].line;
      const m = LINE_RE.exec(orig);
      const chunk = m[5];
      const pos = Math.min(10, chunk.length - 1);
      const flipped = chunk.slice(0, pos) + (chunk[pos] === 'A' ? 'B' : 'A') + chunk.slice(pos + 1);
      const pre = `#TA1.${m[1]}.${m[2]}/${m[3]}.${m[4]}.${flipped}`;
      list[i] = { line: `${pre}.${crc3(pre)}`, seq: list[i].seq, fake: true, note: 'altered on the way, checksum recalculated to hide it' };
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
      if (!receiver.msgid) {
        ui.log('Nothing arrived, so the app cannot know this message exists. The sender resends when no acknowledgement comes back.', 'err');
        sendBtn.disabled = false; return;
      }
      await sleep(500);
      if (myRun !== run) return;
      const miss = receiver.missing();
      const nack = `#TA1.${receiver.msgid}.N.${miss.join(',')}`;
      ui.log(`Waited long enough: part ${miss.join(', ')} still missing.`, 'err');
      resultEl.innerHTML = '';
      const box = document.createElement('div'); box.className = 'notice';
      box.innerHTML = `<b>Part ${miss.join(', ')} is missing.</b><br>The app can reply with a short SMS that asks only for that part:<br><code></code><br>`;
      box.querySelector('code').textContent = nack;
      const btn = document.createElement('button'); btn.className = 'button secondary'; btn.type = 'button'; btn.textContent = 'Request the missing part';
      box.append(btn); resultEl.append(box);
      btn.addEventListener('click', async () => {
        btn.disabled = true;
        bubble(nack, 'out', 'sent by the app to the sender');
        ui.log(`App to sender: ${nack}`);
        await sleep(700);
        if (myRun !== run) return;
        resultEl.innerHTML = '';
        const resend = miss.map(s => ({ line: e.lines[s - 1], seq: s, note: 'sent again' }));
        await deliver(resend, myRun);
        sendBtn.disabled = false;
      });
      return;
    }
    sendBtn.disabled = false;
  });

  setPreset('card');
})();
