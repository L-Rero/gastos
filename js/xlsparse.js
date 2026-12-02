/* Lectura LOCAL de extractos en Excel (.xlsx), CSV o tablas HTML guardadas como .xls (el archivo nunca sale del móvil).
 * Busca la fila de cabecera (Fecha, Concepto, Importe o Cargo/Abono, Saldo) y, si no la hay, deduce las columnas
 * por su contenido. Devuelve lo mismo que el lector de PDF: { rows: [{date, concept, amount}], text, bal, balDate }. */
const XLSP = (() => {
  const u16 = (b, o) => b[o] | b[o + 1] << 8, u32 = (b, o) => (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0;
  const err = (code, message) => Object.assign(new Error(message), { code });
  async function inflate(data) {
    if (!window.DecompressionStream) throw err('nozip', 'Este navegador no puede abrir archivos Excel. Guarda el extracto como CSV o actualiza el sistema.');
    const s = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  /* Lector mínimo de ZIP (un .xlsx es un ZIP con archivos XML) */
  function unzip(buf) {
    const b = new Uint8Array(buf); let e = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) if (u32(b, i) === 0x06054b50) { e = i; break; }
    if (e < 0) throw err('bad', 'El archivo no es un Excel válido.');
    const n = u16(b, e + 10), files = {}; let p = u32(b, e + 16);
    for (let k = 0; k < n && u32(b, p) === 0x02014b50; k++) {
      const nl = u16(b, p + 28), name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl));
      files[name] = { meth: u16(b, p + 10), csz: u32(b, p + 20), lo: u32(b, p + 42) };
      p += 46 + nl + u16(b, p + 30) + u16(b, p + 32);
    }
    const get = async name => {
      const f = files[name]; if (!f) return null;
      const st = f.lo + 30 + u16(b, f.lo + 26) + u16(b, f.lo + 28), raw = b.subarray(st, st + f.csz);
      if (f.meth !== 0 && f.meth !== 8) throw err('bad', 'Formato de compresión no compatible.');
      return new TextDecoder().decode(f.meth === 0 ? raw : await inflate(raw));
    };
    return { names: Object.keys(files), get };
  }
  const xml = s => new DOMParser().parseFromString(s, 'application/xml');
  const tags = (d, t) => [...d.getElementsByTagNameNS('*', t)];
  const colIdx = r => { const m = /^([A-Z]+)/.exec(r || ''); if (!m) return -1; let n = 0; for (const ch of m[1]) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  async function xlsx(buf) {
    const z = unzip(buf), ss = await z.get('xl/sharedStrings.xml');
    const SS = ss ? tags(xml(ss), 'si').map(si => tags(si, 't').map(t => t.textContent).join('')) : [];
    let sheet = null;
    try {   // la primera hoja del libro
      const wb = xml(await z.get('xl/workbook.xml')), first = tags(wb, 'sheet')[0];
      const rid = first && [...first.attributes].find(a => a.localName === 'id' && a.prefix).value;
      const rel = tags(xml(await z.get('xl/_rels/workbook.xml.rels')), 'Relationship').find(r => r.getAttribute('Id') === rid);
      if (rel) { const t = rel.getAttribute('Target'); sheet = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, ''); }
    } catch (e) {}
    if (!sheet || !z.names.includes(sheet)) sheet = z.names.filter(n => /^xl\/worksheets\/[^/]+\.xml$/.test(n)).sort()[0];
    if (!sheet) throw err('bad', 'El Excel no tiene ninguna hoja.');
    const grid = [];
    tags(xml(await z.get(sheet)), 'row').forEach(r => {
      const rn = parseInt(r.getAttribute('r'), 10), row = []; let ci = 0;
      [...r.children].filter(c => c.localName === 'c').forEach(c => {
        const x = colIdx(c.getAttribute('r')); if (x >= 0) ci = x;
        const t = c.getAttribute('t'), v = tags(c, 'v')[0], vt = v ? v.textContent : '';
        row[ci++] = t === 's' ? (SS[+vt] ?? '') : t === 'inlineStr' ? tags(c, 't').map(e => e.textContent).join('') : t === 'str' || t === 'e' || t === 'd' ? vt : t === 'b' ? vt === '1' : vt === '' ? '' : +vt;
      });
      grid[rn > 0 ? rn - 1 : grid.length] = Array.from(row, x => x ?? '');
    });
    return Array.from(grid, r => r || []);
  }
  function csv(text) {
    const head = text.split(/\r?\n/).slice(0, 8).join('\n'), d = [';', '\t', ','].map(c => [c, head.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
    const out = []; let row = [], f = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
      else if (ch === '"') q = true;
      else if (ch === d) { row.push(f); f = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); out.push(row); row = []; f = ''; }
      else f += ch;
    }
    if (f || row.length) { row.push(f); out.push(row); }
    return out;
  }
  /* Muchos bancos exportan como «.xls» una tabla HTML */
  function html(text) {
    const d = new DOMParser().parseFromString(text, 'text/html'), T = [...d.querySelectorAll('table')].sort((a, b) => b.rows.length - a.rows.length)[0];
    if (!T) throw err('bad', 'No se ha encontrado ninguna tabla en el archivo.');
    return [...T.rows].map(r => [...r.cells].map(c => c.textContent.replace(/\s+/g, ' ').trim()));
  }
  const decode = buf => { try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch (e) { return new TextDecoder('windows-1252').decode(buf); } };

  const iso = (y, m, d) => m >= 1 && m <= 12 && d >= 1 && d <= 31 && y > 1990 && y < 2200 ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null;
  function pDate(v) {
    if (typeof v === 'number') { if (v > 20000 && v < 80000) return new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 864e5).toISOString().slice(0, 10); return null; }
    const s = String(v ?? '').trim(); let m;
    if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return iso(+m[1], +m[2], +m[3]);
    if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4}|\d{2})(?!\d)/))) return iso(m[3].length === 2 ? 2000 + +m[3] : +m[3], +m[2], +m[1]);
    return null;
  }
  function pAmt(v) {
    if (typeof v === 'number') return isFinite(v) ? v : null;
    let s = String(v ?? '').replace(/[€\s ]|EUR/gi, ''); if (!s) return null;
    const neg = /^\(.*\)$/.test(s) || /^[-−]/.test(s) || /[-−]$/.test(s); s = s.replace(/[()+\-−]/g, '');
    if (!/^\d[\d.,']*$/.test(s)) return null;
    const lc = Math.max(s.lastIndexOf(','), s.lastIndexOf('.')), n = lc >= 0 && s.length - lc - 1 <= 2 ? +(s.slice(0, lc).replace(/[.,']/g, '') + '.' + s.slice(lc + 1)) : +s.replace(/[.,']/g, '');
    return isFinite(n) ? (neg ? -n : n) : null;
  }
  const nrm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  /* Columnas a partir de la cabecera */
  function header(row) {
    const h = row.map(nrm), used = new Set(), pick = (re, not) => { const i = h.findIndex((x, k) => !used.has(k) && re.test(x) && !(not && not.test(x))); if (i >= 0) used.add(i); return i; };
    const c = {};
    c.date = pick(/fecha|^f\.? ?(oper|op|contable|mov)|^date$/, /valor/); if (c.date < 0) c.date = pick(/fecha|^f\.? ?valor/);
    c.bal = pick(/^saldo|balance/);
    c.amt = pick(/importe|cantidad|amount|^euros?$/);
    c.deb = pick(/^(cargos?|debe|gastos?|salidas?|reintegros?|debito)\b/);
    c.cre = pick(/^(abonos?|haber|ingresos?|entradas?|credito)\b/);
    c.con = pick(/concepto|descripcion|detalle|movimiento|observaciones|referencia|beneficiario|comercio/);
    c.extra = h.map((x, k) => k).filter(k => !used.has(k) && /concepto|descripcion|detalle|observaciones|mas datos|informacion/.test(h[k]));
    return c.date >= 0 && (c.amt >= 0 || c.deb >= 0 || c.cre >= 0) ? c : null;
  }
  /* Sin cabecera: la columna con más fechas, la primera numérica como importe, la siguiente como saldo y la de más texto como concepto */
  function guess(grid) {
    const W = Math.max(0, ...grid.map(r => r.length)), score = f => Array.from({ length: W }, (_, k) => grid.filter(r => f(r[k])).length);
    const ds = score(v => pDate(v)), date = ds.indexOf(Math.max(...ds)); if (date < 0 || !ds[date]) return null;
    const ns = score(v => pAmt(v) != null && String(v).trim() !== ''), num = ns.map((n, k) => [n, k]).filter(([n, k]) => k !== date && n >= ds[date] * .6).map(x => x[1]);
    if (!num.length) return null;
    const ts = Array.from({ length: W }, (_, k) => k === date || num.includes(k) ? -1 : grid.reduce((a, r) => a + String(r[k] ?? '').length, 0));
    return { date, amt: num[0], bal: num.length > 1 ? num[1] : -1, deb: -1, cre: -1, con: ts.indexOf(Math.max(...ts)), extra: [] };
  }
  function fromGrid(grid) {
    grid = grid.filter(r => r.some(v => String(v ?? '').trim() !== ''));
    let hi = -1, c = null;
    for (let i = 0; i < Math.min(grid.length, 40) && !c; i++) { c = header(grid[i]); if (c) hi = i; }
    if (!c) c = guess(grid);
    if (!c) throw err('nocols', 'No se han reconocido las columnas de fecha e importe.');
    const rows = [];
    grid.slice(hi + 1).forEach(r => {
      const date = pDate(r[c.date]); if (!date) return;
      let amount = c.amt >= 0 ? pAmt(r[c.amt]) : null;
      if (amount == null && (c.deb >= 0 || c.cre >= 0)) { const d = c.deb >= 0 ? pAmt(r[c.deb]) : null, h = c.cre >= 0 ? pAmt(r[c.cre]) : null; if (d != null || h != null) amount = Math.abs(h || 0) - Math.abs(d || 0); }
      if (amount == null || Math.abs(amount) < .005) return;
      let concept = c.con >= 0 ? String(r[c.con] ?? '').trim() : '';
      const ex = c.extra.map(k => String(r[k] ?? '').trim()).filter(x => x && x !== concept); if (ex.length) concept = [concept, ...ex].filter(Boolean).join(' · ');
      rows.push({ date, concept: concept.replace(/\s+/g, ' ') || 'Movimiento', amount: Math.round(amount * 100) / 100, guess: false, bal: c.bal >= 0 ? pAmt(r[c.bal]) : null });
    });
    // El saldo final es el del movimiento más reciente (el primero si el archivo va de más nuevo a más antiguo)
    let bal = null, balDate = null;
    if (rows.length) { const last = rows[0].date > rows[rows.length - 1].date ? rows[0] : rows[rows.length - 1]; if (last.bal != null) { bal = last.bal; balDate = last.date; } }
    rows.forEach(r => delete r.bal);
    return { rows, text: grid.map(r => r.map(v => String(v ?? '')).join(' | ')).join('\n'), bal, balDate };
  }
  async function read(file) {
    const buf = await file.arrayBuffer(), b = new Uint8Array(buf.slice(0, 4));
    if (b[0] === 0xD0 && b[1] === 0xCF) throw err('oldxls', 'Este archivo usa el formato antiguo de Excel (.xls). Ábrelo y guárdalo como .xlsx o .csv, o descarga el extracto en PDF.');
    const grid = b[0] === 0x50 && b[1] === 0x4B ? await xlsx(buf) : (t => /^\s*</.test(t) ? html(t) : csv(t))(decode(buf).replace(/^﻿/, ''));
    return fromGrid(grid);
  }
  return { read, fromGrid, parseDate: pDate, parseAmount: pAmt };
})();
