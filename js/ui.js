/* Interfaz de la app (sin datos personales en el código). */
const M = () => document.getElementById('m');
/* Iconos (trazo de 24 px, mismo estilo que la barra de pestañas) */
const SV = (d, w) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  chev: SV('<path d="m9 6 6 6-6 6"/>', 2.2), upc: SV('<path d="m6 15 6-6 6 6"/>', 2.2), dnc: SV('<path d="m6 9 6 6 6-6"/>', 2.2),
  plus: SV('<path d="M12 5v14M5 12h14"/>', 2.4), x: SV('<path d="M6 6l12 12M18 6 6 18"/>', 2.2), check: SV('<path d="m5 12 5 5 9-10"/>', 2.6),
  more: SV('<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>'),
  edit: SV('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'), trash: SV('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  swap: SV('<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'), note: SV('<path d="M5 4h14v12l-4 4H5z"/><path d="M9 9h6M9 13h4"/>'),
  filter: SV('<path d="M4 6h16M7 12h10M10 18h4"/>', 2.2), gear: SV('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3 1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  bank: SV('<path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'), tag: SV('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>'),
  cloud: SV('<path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.5A3.8 3.8 0 0 1 17.5 18z"/>'), lock: SV('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  box: SV('<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>'), sliders: SV('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
  up: SV('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'), down: SV('<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>'), doc: SV('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),
  spark: SV('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>'), wand: SV('<path d="M4 20 15 9M14 4v2M19 9h2M17.5 5.5l1.5-1.5M18 13l1 1"/>'),
  chart: SV('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'), list: SV('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
};
const APP = {
  name: 'Gastos', desc: 'Tus cuentas, movimientos y notas', stateKey: 'state',
  ownDoc: id => !id.startsWith('t-'),          // los documentos «t-…» son de la app Tareas
  start() { render(); checkNotes(); },
  clear() { cpClose(); charts.forEach(c => c.destroy()); charts = []; const m = M(); if (m) m.innerHTML = ''; },
  goSettings() { go('aj'); },
  refreshSettings() { if (V === 'aj') vAj(); },
  afterRelogin() { V = 'aj'; },
};
let Y = Y0, V = ['panel', 'mov', 'imp', 'plan', 'notas'].includes(PREF.start) ? PREF.start : 'panel', H = 5, Q = '', F3 = '', F4 = '', charts = [], imp = null, lastPdfText = '';
const pad2 = n => String(n).padStart(2, '0');
const tgl = k => { const e = $('#n' + k); if (e) e.hidden = !e.hidden; };
const color = n => { const i = S.cats.findIndex(c => c.n === n), c = S.cats[i]; return c && /^#[0-9a-f]{6}$/i.test(c.col||'') ? c.col : COL[Math.max(0, i) % COL.length]; };
const color_ = n => S.cats.some(c => c.n === n) ? color(n) : '#8E8E93';
const ink = h => { const n = parseInt(String(h).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (r*299 + g*587 + b*114) / 1000 > 175 ? '#1C1C1E' : '#fff'; };
const subColor = (cn, sn) => { const c = S.cats.find(x => x.n === cn); return c && c.sc && /^#[0-9a-f]{6}$/i.test(c.sc[sn]||'') ? c.sc[sn] : color(cn); };
const tint = (hx, a) => { const n = parseInt(hx.slice(1), 16), f = s => Math.round(((n >> s) & 255) + (255 - ((n >> s) & 255)) * a); return 'rgb(' + f(16) + ',' + f(8) + ',' + f(0) + ')'; };
const resv = a => (a && +a.res) || 0;

/* ───── Selector de categorías (del prototipo) ───── */
const CHV = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
function cpLabel(v, only, blank) { const [c, s] = only ? [v||'', ''] : String(v||'|').split('|'); if (!c) return `<span class="pl pl0">${esc(blank||'Elegir categoría')}</span>${CHV}`; const bg = s ? subColor(c, s) : color(c); return `<span class="pl" style="background:${bg};color:${ink(bg)}">${esc(c + (s ? ' › ' + s : ''))}</span>${CHV}`; }
/* o.fl: selector de filtro (categoría o subcategoría; el botón vacío es «Todas…» en vez de «Sin categoría») */
function cpick(id, v, sg, o) { o = o || {}; return `<span class="cpk" data-sg="${sg||0}" data-bl="${esc(o.blank||'')}" data-on="${o.only?1:0}" data-fl="${o.fl?1:0}"><input type="hidden" id="${id}" value="${esc(v||(o.only?'':'|'))}"${o.onch?` onchange="${o.onch}"`:''}><button type="button" class="cpb" onclick="cpOpen(this)">${cpLabel(v, o.only, o.blank)}</button></span>`; }
const cpDef = sg => { const c = S.cats.find(c => (sg > 0) === (c.t === 'i')); return c ? c.n + '|' + (c.s[0]||'') : '|'; };
function cpSet(id, v, sg) { const el = $('#' + id); if (!el) return; el.value = v; const w = el.parentElement; if (sg != null) w.dataset.sg = sg; w.querySelector('button').innerHTML = cpLabel(v, w.dataset.on === '1', w.dataset.bl); }
let CPX = null;
function cpListen() { setTimeout(() => { document.addEventListener('mousedown', cpOut, true); document.addEventListener('touchstart', cpOut, true); window.addEventListener('scroll', cpOutS, true); window.addEventListener('resize', cpClose); document.addEventListener('keydown', cpKey); }, 0); }
function cpOpen(btn) { cpClose(); const w = btn.parentElement; CPX = { w, btn, inp: w.querySelector('input'), sg: +w.dataset.sg, only: w.dataset.on === '1', fl: w.dataset.fl === '1', bl: w.dataset.bl, exp: null }; const p = document.createElement('div'); p.className = 'cpp'; p.id = 'cpp'; p.addEventListener('click', cpClick); p.addEventListener('mouseover', cpHover); document.body.appendChild(p); cpDraw(); cpPos(); cpListen(); }
function cpDraw() {
  const X = CPX, p = document.getElementById('cpp'); if (!X || !p) return;
  const cats = S.cats.map((c, i) => ({ c, i })).filter(x => !X.sg || (X.sg > 0) === (x.c.t === 'i'));
  let h = '<div class="cpr">';
  if (X.bl) h += `<button type="button" class="pl pl0" data-k="clr">${X.only || X.fl ? esc(X.bl) : 'Sin categoría'}</button>`;
  h += cats.map(({ c, i }) => { const bg = color(c.n), sub = !X.only && c.s.length; return `<button type="button" class="pl cpc${X.exp === i ? ' on' : ''}" data-i="${i}" style="background:${bg};color:${ink(bg)}">${esc(c.n)}${sub ? ' ›' : ''}</button>`; }).join('') + '</div>';
  if (!cats.length) h += `<p class="st" style="margin:8px 4px 0">Aún no hay categorías${X.sg ? (X.sg > 0 ? ' de ingresos' : ' de gastos') : ''}. <button type="button" class="lnk" onclick="cpClose();closeModal();AJO.add('cat');go('aj')">Crearlas en Ajustes</button></p>`;
  if (!X.only) {
    const ec = X.exp != null && S.cats[X.exp], big = cats.reduce((b, x) => x.c.s.join('').length > (b ? b.c.s.join('').length : -1) ? x : b, null);
    if (big && big.c.s.length) {
      const row = (c, i, vis) => '<div class="cpr cpsr" style="grid-area:1/1;' + (vis ? '' : 'visibility:hidden;pointer-events:none') + '">' + c.s.map((n, j) => { const bg = subColor(c.n, n); return `<button type="button" class="pl cps" tabindex="${vis ? 0 : -1}" data-i="${i}" data-j="${j}" style="background:${bg};color:${ink(bg)}">${esc(n)}</button>`; }).join('') + '</div>';
      h += '<div class="cpsw">' + (ec && ec.s.length ? row(ec, X.exp, 1) : '<div class="cpr cpsr" style="grid-area:1/1"><span class="st" style="margin:6px 4px">Pulsa una categoría con › para ver sus subcategorías</span></div>') + row(big.c, big.i, 0) + '</div>';
    }
  }
  p.innerHTML = h;
}
function cpPos() { const X = CPX, p = document.getElementById('cpp'); if (!X || !p) return; const r = X.btn.getBoundingClientRect(), W = window.innerWidth, H2 = window.innerHeight; p.style.left = Math.max(8, Math.min(r.left, W - p.offsetWidth - 8)) + 'px'; const below = H2 - r.bottom, top = below < p.offsetHeight + 12 && r.top > below ? Math.max(8, r.top - p.offsetHeight - 6) : r.bottom + 6; p.style.top = top + 'px'; }
function cpHover(e) { const b = e.target.closest && e.target.closest('.cpc'); if (!b || !CPX || CPX.only || CPX.kind) return; const i = +b.dataset.i, ne = S.cats[i] && S.cats[i].s.length ? i : null; if (CPX.exp === ne) return; CPX.exp = ne; cpDraw(); }
function cpClick(e) { const b = e.target.closest && e.target.closest('button'); if (!b || !CPX) return; if (CPX.kind === 'c') return b.dataset.c ? clPick(b.dataset.c) : 0; if (b.dataset.k === 'clr') return cpPick(CPX.only ? '' : '|'); const i = +b.dataset.i, c = S.cats[i]; if (!c) return; if (b.classList.contains('cps')) return cpPick(c.n + '|' + c.s[+b.dataset.j]); if (CPX.only || !c.s.length) return cpPick(CPX.only ? c.n : c.n + '|'); if (CPX.exp === i) return cpPick(c.n + '|'); CPX.exp = i; cpDraw(); cpPos(); }
function cpPick(v) { const X = CPX; cpClose(); X.inp.value = v; X.btn.innerHTML = cpLabel(v, X.only, X.bl); X.inp.dispatchEvent(new Event('change', { bubbles: true })); }
function cpClose() { const p = document.getElementById('cpp'); if (p) p.remove(); CPX = null; document.removeEventListener('mousedown', cpOut, true); document.removeEventListener('touchstart', cpOut, true); window.removeEventListener('scroll', cpOutS, true); window.removeEventListener('resize', cpClose); document.removeEventListener('keydown', cpKey); }
function cpOut(e) { const p = document.getElementById('cpp'); if (p && !p.contains(e.target) && !(CPX && CPX.w.contains(e.target))) cpClose(); }
function cpOutS(e) { const p = document.getElementById('cpp'); if (p && e.target && p.contains(e.target)) return; cpClose(); }
function cpKey(e) { if (e.key === 'Escape') cpClose(); }
const h2x = (h, sa, l) => { sa /= 100; l /= 100; const k = n => (n + h/30) % 12, a = sa * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); };
const PAL = (() => { const hu = [355,25,48,85,140,170,195,215,245,275,320], L = [92,84,76,68,60,52,44,36,28,20], o = []; for (let r = 0; r < 10; r++) { o.push(h2x(0, 0, Math.round(100 - r*100/9))); hu.forEach(h => o.push(h2x(h, r < 2 ? 85 : 90, L[r]))); } return o; })();
function cswatch(id, v, on) { return `<span class="csw"><input type="hidden" id="${id}" value="${v}" oninput="${on}"><button type="button" class="swb" style="--c:${v}" title="Elegir color" aria-label="Elegir color" onclick="clOpen(this)"></button></span>`; }
function clOpen(btn) { cpClose(); const w = btn.parentElement; CPX = { w, btn, inp: w.querySelector('input'), kind: 'c' }; const p = document.createElement('div'); p.className = 'cpp clp'; p.id = 'cpp'; p.addEventListener('click', cpClick); document.body.appendChild(p); clDraw(); cpPos(); cpListen(); }
function clDraw() { const X = CPX, p = document.getElementById('cpp'); if (!X || !p) return; const cur = (X.inp.value||'').toLowerCase(); p.innerHTML = `<div class="clg">${PAL.map(c => `<button type="button" data-c="${c}" style="background:${c}" aria-label="${c}"${c === cur ? ' class="on"' : ''}></button>`).join('')}</div><div class="clf"><span class="pv" style="background:${cur}"></span><code>${cur.toUpperCase()}</code><label class="clc"><i></i>Personalizado<input type="color" value="${cur}"></label></div>`; const ci = p.querySelector('.clc input'); ci.addEventListener('input', e => { p.querySelector('.pv').style.background = e.target.value; }); ci.addEventListener('change', e => clPick(e.target.value)); }
function clPick(v) { const X = CPX; if (!X) return; X.inp.value = v; X.btn.style.setProperty('--c', v); cpClose(); X.inp.dispatchEvent(new Event('input', { bubbles: true })); }
const accOpts = sel => S.acc.map(a => `<option value="${a.id}"${a.id === sel ? ' selected' : ''}>${esc(a.name)}</option>`).join('');

/* ───── Gráficos ───── */
const gr = (c, al = .42) => x => { const a = x.chart.chartArea; if (!a) return c + '22'; const g = x.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, c + Math.round(al * 255).toString(16).padStart(2, '0')); g.addColorStop(1, c + '00'); return g; };
const vg = c => x => { const e = x.element; if (!e || !isFinite(e.y) || !isFinite(e.base) || e.y === e.base) return c; const g = x.chart.ctx.createLinearGradient(0, Math.min(e.y, e.base), 0, Math.max(e.y, e.base)); g.addColorStop(0, tint(c, .5)); g.addColorStop(1, c); return g; };
const dg = c => x => { const e = x.element; if (!e || !(e.outerRadius > 0) || !isFinite(e.innerRadius)) return c; const g = x.chart.ctx.createRadialGradient(e.x, e.y, e.innerRadius, e.x, e.y, e.outerRadius); g.addColorStop(0, c); g.addColorStop(1, tint(c, .45)); return g; };
const gl = ch => ((ch.config.type === 'doughnut' && Chart.overrides && Chart.overrides.doughnut ? Chart.overrides.doughnut.plugins.legend.labels.generateLabels : Chart.defaults.plugins.legend.labels.generateLabels)(ch)).map(l => { const t = ch.config.type, ds = ch.data.datasets[l.datasetIndex||0]; if (t === 'doughnut') { const c = ds.cols && ds.cols[l.index]; return c ? { ...l, fillStyle: c, strokeStyle: c, lineWidth: 0 } : l; } return t === 'line' ? { ...l, fillStyle: l.strokeStyle, lineWidth: 0 } : l; });
function mk(id, cfg) {
  const cs = getComputedStyle(document.documentElement), Vv = k => cs.getPropertyValue(k).trim(), dn = cfg.type === 'doughnut', o = cfg.options || {}, many = cfg.type === 'line' && cfg.data.labels.length > 6;
  Chart.defaults.color = Vv('--mu'); Chart.defaults.font.family = Vv('--f') || 'system-ui,sans-serif'; Chart.defaults.font.size = 12;
  const tt = { backgroundColor: 'rgba(28,28,30,.94)', titleColor: '#fff', bodyColor: '#fff', padding: 12, cornerRadius: 12, usePointStyle: true, boxPadding: 5, titleFont: { weight: '600' }, callbacks: { label: dn ? cfg.tcb : c => ' ' + c.dataset.label + ': ' + eur(c.parsed.y) } };
  if (cfg.type === 'line') cfg.data.datasets.forEach(d => { d.pointBackgroundColor = Vv('--sf'); d.pointBorderColor = d.borderColor; });
  cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false, interaction: { mode: dn ? 'nearest' : 'index', intersect: dn } }, dn ? {} : { scales: { x: { grid: { display: false }, border: { display: false } }, y: { border: { display: false }, grid: { color: Vv('--ln') }, ticks: { maxTicksLimit: 6, callback: v => Math.abs(v) >= 1000 ? (v/1000).toLocaleString('es-ES') + ' k€' : v + ' €' } } }, elements: { line: { tension: .4, borderWidth: 2.5 }, point: { radius: many ? 0 : 3.5, hoverRadius: 6, borderWidth: 2 }, bar: { borderRadius: 7, borderSkipped: false } }, datasets: { bar: { maxBarThickness: 26, categoryPercentage: .7 } } }, o, { plugins: Object.assign({ legend: { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 7, boxHeight: 7, padding: 16, generateLabels: gl } }, tooltip: tt }, o.plugins || {}) });
  charts.push(new Chart(document.getElementById(id), cfg));
}

/* ───── Navegación ───── */
function yp(d) { if (V === 'panel') { const L = ryrs(), n = d < 0 ? L.filter(y => y < Y).pop() : L.find(y => y > Y); if (n != null) Y = n; } else Y += d; render(); }
function render() {
  cpClose(); charts.forEach(c => c.destroy()); charts = [];
  if (V === 'panel') { const L = ryrs(); if (L.length && !L.includes(Y)) Y = L.reduce((b, y) => Math.abs(y - Y) < Math.abs(b - Y) ? y : b); }
  const L = ryrs(), pn = V === 'panel', fr = pn || V === 'plan';
  $('#yrw').hidden = !fr; $('#yb0').disabled = pn && !L.some(y => y < Y); $('#yb1').disabled = pn && !L.some(y => y > Y);
  $('#yr').textContent = Y; const hg = $('#hgear'); if (hg) { if (!hg.innerHTML) hg.innerHTML = ICO.gear; hg.hidden = !pn; }
  document.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === V));
  $('#ttl').textContent = { panel: 'Panel', mov: 'Movimientos', imp: 'Añadir', plan: 'Previsión', notas: 'Notas', aj: 'Ajustes' }[V];
  ({ panel: vPanel, mov: vMov, imp: vImp, plan: vPlan, aj: vAj, notas: vNotas })[V]();
}
const go = v => { V = v; render(); window.scrollTo(0, 0); };

/* ───── Panel ───── */
/* Personalización (botón del engranaje): se guarda en este dispositivo */
const KPIS = [['ing', 'Ingresos del año'], ['gas', 'Gastos del año'], ['aho', 'Ahorro del año'], ['pat', 'Patrimonio actual'], ['tas', 'Tasa de ahorro'], ['med', 'Gasto medio al mes']];
const CHS = { c1: 'Gastos vs ingresos por mes', c2: 'Ingresos vs gastos por año', c4: 'División de gastos del año', c3: 'Evolución de gastos', c5: 'Ahorro real vs previsto', c6: 'Previsión de ahorros a largo plazo' };
const PNPAL = { clasica: ['Clásica', { i: '#30D158', g: '#FF375F', r: '#0A84FF', p: '#FF9F0A' }], suave: ['Suave', { i: '#7BD3A8', g: '#F59AA8', r: '#8AB6F5', p: '#F5C27A' }], intensa: ['Intensa', { i: '#00A86B', g: '#E5004F', r: '#3A3AFF', p: '#FF6A00' }], tierra: ['Tierra', { i: '#6B8E23', g: '#B5523B', r: '#2F6F8F', p: '#C8963E' }], mono: ['Monocromo', { i: '#636366', g: '#1C1C1E', r: '#0A84FF', p: '#AEAEB2' }] };
const PN_DEF = () => ({ kpi: ['ing', 'gas', 'aho', 'pat'], ch: ['c1', 'c2', 'c4', 'c3', 'c5', 'c6'].map(id => ({ id, on: 1, w: { c1: 12, c2: 5, c4: 7, c3: 6, c5: 6, c6: 12 }[id], t: 'bar' })), col: Object.assign({}, PNPAL.clasica[1]), sty: 'grad' });
function pnP() {
  const d = PN_DEF(), p = PREF.panel || {}, ch = (p.ch || []).filter(c => CHS[c.id]);
  d.ch.forEach(c => { if (!ch.some(x => x.id === c.id)) ch.push(c); });
  return { kpi: Array.isArray(p.kpi) ? p.kpi : d.kpi, ch, col: Object.assign(d.col, p.col), sty: p.sty || d.sty };
}
const pnSet = f => { const P = pnP(); f(P); PREF.panel = P; prefSave(); render(); pnDraw(); };
function pnCfg() { modal('<div id="pnc"></div>'); pnDraw(); }
function pnDraw() {
  const e = $('#pnc'); if (!e) return; const P = pnP(), sw = (on, js) => `<input type="checkbox" class="sw" ${on ? 'checked' : ''} onchange="${js}">`;
  e.innerHTML = `<h3>Personalizar el panel</h3><p class="st" style="margin-top:0">Los cambios se ven al momento y se guardan en este dispositivo.</p>
  <h4 class="mh">Estilo</h4><div class="chips">${[['grad', 'Degradado'], ['flat', 'Sólido'], ['line', 'Minimalista']].map(([k, l]) => `<button class="chip${P.sty === k ? ' on' : ''}" onclick="pnSet(P=>P.sty='${k}')">${l}</button>`).join('')}</div>
  <h4 class="mh">Colores</h4><div class="chips">${Object.entries(PNPAL).map(([k, [l, c]]) => `<button class="chip pal${['i', 'g', 'r', 'p'].every(x => P.col[x].toLowerCase() === c[x].toLowerCase()) ? ' on' : ''}" onclick="pnSet(P=>P.col=Object.assign({},PNPAL.${k}[1]))">${['i', 'g', 'r', 'p'].map(x => `<i style="background:${c[x]}"></i>`).join('')}${l}</button>`).join('')}</div>
  <div class="pcol">${[['i', 'Ingresos'], ['g', 'Gastos'], ['r', 'Ahorro real'], ['p', 'Previsión']].map(([k, l]) => `<span class="pcl">${cswatch('pc' + k, P.col[k], `pnSet(P=>P.col.${k}=this.value)`)}${l}</span>`).join('')}</div>
  <h4 class="mh">Indicadores</h4><div class="lst">${KPIS.map(([k, l]) => `<label class="swr"><span class="lt"><b>${l}</b></span>${sw(P.kpi.includes(k), `pnSet(P=>P.kpi=this.checked?KPIS.map(x=>x[0]).filter(x=>x==='${k}'||P.kpi.includes(x)):P.kpi.filter(x=>x!=='${k}'))`)}</label>`).join('')}</div>
  <h4 class="mh">Gráficos</h4><div class="lst">${P.ch.map((c, i) => `<div class="pcr${c.on ? '' : ' off'}"><div class="row" style="margin:0">${sw(c.on, `pnSet(P=>P.ch[${i}].on=this.checked?1:0)`)}<b class="pct">${CHS[c.id]}</b><span class="pmv"><button class="ic" aria-label="Subir" ${i ? '' : 'disabled'} onclick="pnSet(P=>P.ch.splice(${i - 1},0,P.ch.splice(${i},1)[0]))">${ICO.upc}</button><button class="ic" aria-label="Bajar" ${i < P.ch.length - 1 ? '' : 'disabled'} onclick="pnSet(P=>P.ch.splice(${i + 1},0,P.ch.splice(${i},1)[0]))">${ICO.dnc}</button></span></div>
  ${c.on ? `<div class="row pco"><div class="seg sm">${[[12, 'Ancho completo'], [6, 'Mitad']].map(([w, l]) => `<button class="${(c.w === 12) === (w === 12) ? 'on' : ''}" onclick="pnSet(P=>P.ch[${i}].w=${w})">${l}</button>`).join('')}</div>${c.id === 'c1' || c.id === 'c2' ? `<div class="seg sm">${[['bar', 'Barras'], ['line', 'Líneas']].map(([t, l]) => `<button class="${(c.t || 'bar') === t ? 'on' : ''}" onclick="pnSet(P=>P.ch[${i}].t='${t}')">${l}</button>`).join('')}</div>` : ''}</div>` : ''}</div>`).join('')}</div>
  <div class="bar end mdf"><button class="bt g" style="margin-right:auto" onclick="delete PREF.panel;prefSave();render();pnDraw()">Restablecer</button><button class="bt" onclick="closeModal()">Listo</button></div>`;
}
function vPanel() {
  const r = real(Y), I = r.reduce((a, m) => a + m.i, 0), G = r.reduce((a, m) => a + m.g, 0);
  if (!S.acc.length && !S.tx.length) {
    const st = [[S.acc.length, 'Añade tus cuentas', 'Las cuentas de las que vas a subir extractos.', "AJO.add('acc');go('aj')"], [S.cats.length, 'Crea tus categorías', 'Para clasificar gastos e ingresos (hay unas sugeridas).', "AJO.add('cat');go('aj')"], [S.tx.length, 'Sube tu primer extracto', 'En PDF, Excel o CSV. Se lee en este dispositivo.', "go('imp')"]];
    { const hg = $("#hgear"); if (hg) hg.hidden = true; } return M().innerHTML = `<div class="cd emp"><span class="empi">${ICO.chart}</span><h2>Empecemos</h2><p>Tres pasos para ver aquí el resumen de tu año.</p><div class="lst steps">${st.map(([d, t, s, js], i) => `<button class="lrow${d ? ' done' : ''}" onclick="${js}"><span class="stp">${d ? ICO.check : i + 1}</span><span class="lt"><b>${t}</b><small>${s}</small></span><span class="cv">${ICO.chev}</span></button>`).join('')}</div></div>`;
  }
  const P = pnP(), C = P.col, sty = P.sty, nm = r.filter(m => m.i || m.g).length;
  const KV = { ing: ['Ingresos del año', eur(I), 'ps'], gas: ['Gastos del año', eur(G), 'ng'], aho: ['Ahorro del año', eur(I - G), I - G < 0 ? 'ng' : ''], pat: ['Patrimonio actual', eur(cur()), ''], tas: ['Tasa de ahorro', I ? Math.round((I - G) / I * 100) + ' %' : '—', I - G < 0 ? 'ng' : ''], med: ['Gasto medio al mes', eur(nm ? G / nm : 0), ''] };
  const ys0 = ryrs(), CH = P.ch.filter(c => c.on);
  M().innerHTML = `${ys0.length > 1 ? `<div class="pnh"><div class="sg">${ys0.map(y => `<button class="${y === Y ? 'on' : ''}" onclick="Y=${y};render()">${y}</button>`).join('')}</div></div>` : ''}
  ${P.kpi.length ? `<div class="kp">${P.kpi.filter(k => KV[k]).map(k => `<div class="cd"><span>${KV[k][0]}</span><b class="${KV[k][2]}">${KV[k][1]}</b></div>`).join('')}</div>` : ''}
  <div class="gr">${CH.map(c => `<div class="cd s${c.w === 12 ? 12 : c.w}"><h3>${CHS[c.id]}</h3>${c.id == 'c3' || c.id == 'c4' ? `<div class="bar" style="margin:0 0 8px">${cpick('f' + c.id, c.id == 'c3' ? F3 : F4, -1, { only: 1, blank: 'Todas las categorías', onch: (c.id == 'c3' ? 'F3' : 'F4') + '=this.value;render()' })}</div>` : ''}${c.id == 'c6' ? `<div class="sg">${[5, 10, 20, 30].map(n => `<button class="${n == H ? 'on' : ''}" onclick="H=${n};render()">${n} años</button>`).join('')}</div>` : ''}<div class="ch"><canvas id="${c.id}"></canvas></div></div>`).join('') || '<div class="cd s12 emp"><p>No hay gráficos visibles. Pulsa el engranaje para elegirlos.</p></div>'}</div>`;
  if (!window.Chart) return toast('No se pudo cargar la librería de gráficos');
  const on = id => !!$('#' + id);
  // Estilo elegido: degradado (el de siempre), sólido o minimalista (solo contornos)
  const barBg = c => sty === 'grad' ? vg(c) : sty === 'flat' ? c : c + '40', barX = c => sty === 'line' ? { borderColor: c, borderWidth: 1.5, borderRadius: 5 } : {};
  const area = (c, a) => sty === 'grad' ? gr(c, a) : c + '24', fill = sty !== 'line';
  const ds = (t, label, data, c, x) => Object.assign(t === 'line' ? { label, data, borderColor: c, backgroundColor: area(c, .3), fill } : Object.assign({ label, data, backgroundColor: barBg(c) }, barX(c)), x || {});
  const tyOf = id => (P.ch.find(c => c.id === id) || {}).t === 'line' ? 'line' : 'bar';
  const g = S.cats.filter(c => c.t === 'g'), ys = [...new Set([...S.tx.map(t => +t.date.slice(0, 4)), Y0])].sort(), sm = (a, k) => a.reduce((x, m) => x + m[k], 0);
  const ix = r.map((m, k) => k).filter(k => r[k].i || r[k].g), rr = ix.map(k => r[k]);
  if (on('c1')) { const t = tyOf('c1'); mk('c1', { type: t, data: { labels: ix.map(k => MS[k]), datasets: [ds(t, 'Ingresos', rr.map(m => m.i), C.i), ds(t, 'Gastos', rr.map(m => m.g), C.g)] } }); }
  if (on('c2')) { const t = tyOf('c2'); mk('c2', { type: t, data: { labels: ys, datasets: [ds(t, 'Ingresos', ys.map(y => sm(real(y), 'i')), C.i), ds(t, 'Gastos', ys.map(y => sm(real(y), 'g')), C.g)] } }); }
  const fm = Math.max(0, r.findIndex(m => m.i || m.g));
  // Filtro de «Evolución de gastos» (F3) y «División de gastos del año» (F4): al elegir una categoría, la gráfica muestra todas sus subcategorías
  const f3c = F3, f4c = F4, NSUB = 'Sin subcategoría', scol = (c, s) => s === NSUB ? '#8E8E93' : subColor(c, s);
  const subM = c => { const a = Array.from({ length: 12 }, () => ({})); txY(Y).forEach(t => { if (t.tr || hidAcc(t.acc) || t.amount >= 0 || (t.cat || 'Sin categoría') !== c) return; const k = t.sub || NSUB, m = +t.date.slice(5, 7) - 1; a[m][k] = (a[m][k] || 0) - t.amount; }); return a; };
  const subsOf = (c, a) => { const d = (S.cats.find(x => x.n === c) || { s: [] }).s.slice(); a.forEach(m => Object.keys(m).forEach(k => { if (!d.includes(k)) d.push(k); })); return d; };
  const ser = (m, k, v) => (m.i || m.g) ? v : null;
  if (on('c3')) {
    let s3;
    if (f3c) { const a = subM(f3c); s3 = subsOf(f3c, a).map(s => ({ label: s, data: r.slice(fm).map((m, k) => ser(m, k, a[fm + k][s] || 0)), col: scol(f3c, s) })).filter(d => d.data.some(v => v)); }
    else s3 = g.map(c => ({ label: c.n, data: r.slice(fm).map(m => ser(m, 0, m.c[c.n] || 0)), col: color(c.n) }));
    mk('c3', { type: 'line', data: { labels: MS.slice(fm), datasets: s3.map(d => ({ label: d.label, data: d.data, borderColor: d.col, backgroundColor: area(d.col, .22), fill, spanGaps: true })) } });
  }
  if (on('c4')) {
    const a4 = f4c ? subM(f4c) : null;
    const cd = (f4c ? subsOf(f4c, a4).map(s => [s, a4.reduce((x, m) => x + (m[s] || 0), 0), scol(f4c, s)]) : g.map(c => [c.n, r.reduce((a, m) => a + (m.c[c.n] || 0), 0), color(c.n)])).filter(x => x[1] > 0);
    const ct = cd.reduce((a, x) => a + x[1], 0), pc4 = v => (v / ct * 100).toFixed(1).replace('.', ',') + ' %', css = getComputedStyle(document.documentElement);
    const c4L = f4c || 'Gastos del año';
    mk('c4', { type: 'doughnut', data: { labels: cd.map(x => x[0] + ' · ' + pc4(x[1])), datasets: [{ data: cd.map(x => x[1]), cols: cd.map(x => x[2]), backgroundColor: c => { const x = cd[c.dataIndex]; return x ? (sty === 'grad' ? dg(x[2])(c) : sty === 'line' ? x[2] + '40' : x[2]) : '#888'; }, borderColor: c => { const x = cd[c.dataIndex]; return sty === 'line' && x ? x[2] : css.getPropertyValue('--sf').trim(); }, borderWidth: sty === 'line' ? 1.5 : 3, borderRadius: 8, spacing: 2, hoverOffset: 6 }] }, tcb: c => ' ' + eur(c.parsed) + ' (' + pc4(c.parsed) + ')', options: { cutout: sty === 'line' ? '74%' : '66%' }, plugins: [{ id: 'pct', afterDatasetsDraw(ch) { const a = ch.getDatasetMeta(0).data, d = ch.data.datasets[0].data, t = d.reduce((x, y) => x + y, 0), x = ch.ctx, A = ch.chartArea, F = css.getPropertyValue('--f').trim(), cx = (A.left + A.right) / 2, cy = (A.top + A.bottom) / 2; x.save(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = sty === 'line' ? css.getPropertyValue('--ink').trim() : '#fff'; x.font = '600 11px ' + F; a.forEach((e, i) => { if (d[i] / t < .05) return; const p = e.tooltipPosition(); x.fillText(Math.round(d[i] / t * 100) + ' %', p.x, p.y); }); x.fillStyle = css.getPropertyValue('--mu').trim(); x.font = '500 12px ' + F; x.fillText(c4L.length > 22 ? c4L.slice(0, 21) + '…' : c4L, cx, cy - 13); x.fillStyle = css.getPropertyValue('--ink').trim(); x.font = '700 22px ' + F; x.fillText(eur(t), cx, cy + 10); x.restore(); } }] });
  }
  // Ahorro real (patrimonio a fin de cada mes) frente a la previsión.
  // Empieza cuando se empezó a usar la app (el saldo base más antiguo de las cuentas); en años anteriores, en el primer mes con movimientos.
  // El primer año, las dos líneas salen del mismo saldo; la previsión suma cada mes el ahorro previsto (ingresos previstos − gastos previstos).
  if (on('c5')) {
    const finMes = m => Y + '-' + pad2(m + 1) + '-31', known = me => me >= base() && S.acc.length;
    const { d0, y: y0, m: m0 } = appStart(), f = Y === y0 ? m0 : Y > y0 ? 0 : fm;
    // Los traspasos no mueven el ahorro: se descuentan los que entran o salen de las cuentas del panel (p. ej. hacia una cuenta oculta)
    const trc = me => S.tx.reduce((x, t) => x + (t.tr && t.date >= Y + '-01-01' && t.date <= me && ownAcc(t.acc) && !hidAcc(t.acc) ? t.amount : 0), 0);
    const wl = me => wealthAt(me) - trc(me);
    let rc = openY(Y); for (let m = 0; m < f; m++) rc += r[m].i - r[m].g;
    const ini = f > 0 && known(finMes(f - 1)) ? wl(finMes(f - 1)) : Y === y0 && S.acc.length ? wl(d0) : rc; let pc = Y > y0 ? prevY(Y - 1) : ini; const pl = [pc], rl = [ini];   // en los años siguientes, la previsión sigue desde la de diciembre del año anterior
    for (let m = f; m < 12; m++) {
      const p = pm(Y, m); pc += p.i - p.g; pl.push(pc); rc += r[m].i - r[m].g;
      const past = Y < Y0 || (Y === Y0 && m <= cm);
      rl.push(!past ? null : known(finMes(m)) ? wl(finMes(m)) : rc);
    }
    mk('c5', { type: 'line', data: { labels: ['1 ' + MS[f].toLowerCase()].concat(MS.slice(f)), datasets: [ds('line', 'Ahorro real', rl, C.r), { label: 'Previsión', data: pl, borderColor: C.p, borderDash: [6, 5] }] } });
  }
  if (on('c6')) {
    const y1 = Math.min(...ys), yy = Array.from({ length: Y0 + H - y1 }, (_, k) => y1 + k), rcl = y => y > Y0 ? null : y === Y0 ? cur() : openY(y + 1);
    mk('c6', { type: 'line', data: { labels: yy, datasets: [ds('line', 'Ahorro real', yy.map(rcl), C.r), ds('line', 'Previsión', yy.map(prevY), C.p, { borderDash: [6, 5], backgroundColor: area(C.p, .18) })] } });
  }
}

/* ───── Movimientos ───── */
let TF = '', D1 = '', D2 = '', CF = '', A1 = '', A2 = '', AF = '', FO = false, EM = 0, SELS = new Set(), BC = '|', TXD = null, LV = [];
const nFil = () => [D1 || D2, CF && CF !== '|', AF, A1 !== '' || A2 !== '', TF === 'a'].filter(Boolean).length;
function vMov() {
  EM = 0; SELS.clear(); const nf = nFil();
  M().innerHTML = `<div class="mvf"><label class="srch">${SRCH}<input type="search" placeholder="Buscar concepto o comentario" value="${esc(Q)}" oninput="Q=this.value;lst()"></label>
  <div class="mvt"><div class="seg">${[['', 'Todos'], ['g', 'Gastos'], ['i', 'Ingresos'], ['t', 'Traspasos']].map(([k, l]) => `<button class="${TF === k || (k === '' && TF === 'a') ? 'on' : ''}" onclick="TF='${k}';${k === 'i' || k === 'g' ? "if(CF&&!S.cats.some(c=>c.n===CF.split('|')[0]&&(c.t==='i')===(TF==='i')))CF='';" : ''}vMov()">${l}</button>`).join('')}</div>
  <button class="fbt${FO ? ' on' : ''}" onclick="FO=!FO;vMov()" aria-expanded="${FO}">${ICO.filter}<span>Filtros</span>${nf ? `<span class="badge">${nf}</span>` : ''}</button></div>
  ${FO ? `<div class="cd fpan"><div class="fgrid">
    <div class="fld full"><span>Categoría</span>${cpick('cf', CF, TF === 'i' ? 1 : TF === 'g' ? -1 : 0, { fl: 1, blank: 'Todas las categorías', onch: 'CF=this.value;vMov()' })}</div>
    <label class="fld"><span>Cuenta</span><select onchange="AF=this.value;vMov()"><option value="">Todas</option>${S.acc.map(a => `<option value="${a.id}"${AF === a.id ? ' selected' : ''}>${esc(a.name)}</option>`).join('')}</select></label>
    <div class="fld"><span>Importe (€)</span><div class="rng"><input type="number" inputmode="decimal" step="0.01" min="0" placeholder="Mínimo" value="${A1}" onchange="A1=this.value;vMov()"><i>–</i><input type="number" inputmode="decimal" step="0.01" min="0" placeholder="Máximo" value="${A2}" onchange="A2=this.value;vMov()"></div></div>
    <label class="fld"><span>Desde</span><span class="phw" data-ph="Fecha inicial"><input type="date" required value="${D1}" onchange="D1=this.value;vMov()"></span></label>
    <label class="fld"><span>Hasta</span><span class="phw" data-ph="Fecha final"><input type="date" required value="${D2}" onchange="D2=this.value;vMov()"></span></label></div>
    ${TF === '' || TF === 'a' ? `<label class="swr"><span class="lt"><b>Incluir traspasos</b><small>Movimientos entre tus propias cuentas (no cuentan como gasto ni ingreso)</small></span><input type="checkbox" class="sw" ${TF === 'a' ? 'checked' : ''} onchange="TF=this.checked?'a':'';vMov()"></label>` : ''}
    <div class="bar end" style="margin:10px 0 0"><button class="bt g" ${nf ? '' : 'disabled'} onclick="D1=D2=CF=AF=A1=A2='';if(TF==='a')TF='';vMov()">Limpiar filtros</button><button class="bt" onclick="FO=false;vMov()">Ver resultados</button></div></div>` : ''}</div><div id="ls"></div>`;
  lst();
}
/* Fechas legibles: «Hoy», «Ayer», «Lunes, 2 dic» (con el año si no es el actual) */
const MSS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], DOW = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const fdS = d => +d.slice(8) + ' ' + MSS[+d.slice(5, 7) - 1] + (d.slice(0, 4) !== today().slice(0, 4) ? ' ' + d.slice(0, 4) : '');
const dayL = d => { const t = today(), y = new Date(Date.parse(t + 'T12:00:00') - 864e5), ys = y.getFullYear() + '-' + pad2(y.getMonth() + 1) + '-' + pad2(y.getDate()); return d === t ? 'Hoy' : d === ys ? 'Ayer' : DOW[new Date(d + 'T12:00:00').getDay()] + ', ' + fdS(d); };
function lst() {
  const q = Q.toLowerCase(), rg = D1 || D2;
  // Categoría o «categoría|subcategoría»; importe en valor absoluto (sirve igual para gastos e ingresos)
  const [fc, fs] = String(CF || '').split('|'), lo = A1 === '' ? null : +A1, hi = A2 === '' ? null : +A2;
  const F = t => (rg ? (!D1 || t.date >= D1) && (!D2 || t.date <= D2) : t.date.startsWith(String(Y))) && (!fc || t.cat === fc) && (!fs || t.sub === fs) && (lo == null || Math.abs(t.amount) >= lo - .005) && (hi == null || Math.abs(t.amount) <= hi + .005) && (!AF || t.acc === AF) && (!q || (t.concept + ' ' + (t.note || '')).toLowerCase().includes(q));
  const sg = t => !TF || TF === 'a' || TF === 't' || (TF === 'i') === (t.amount > 0);
  // Los traspasos entre cuentas propias no son gastos ni ingresos: solo se listan con «Traspasos» o con «Incluir traspasos»
  const L = S.tx.filter(t => F(t) && sg(t) && (TF === 'a' || (TF === 't' ? !!t.tr : !t.tr))).sort((a, b) => b.date.localeCompare(a.date));
  const I = L.reduce((a, t) => a + (t.amount > 0 && !t.tr ? t.amount : 0), 0), G = L.reduce((a, t) => a - (t.amount < 0 && !t.tr ? t.amount : 0), 0), nt = TF === 'a' || TF === 't' ? 0 : S.tx.filter(t => t.tr && F(t) && sg(t)).length;
  LV = L.map(t => t.id);
  const days = []; L.forEach(t => { const d = days[days.length - 1]; if (d && d.d === t.date) d.L.push(t); else days.push({ d: t.date, L: [t] }); });
  const many = S.acc.length > 1;
  const row = t => `<div class="mvr${t.tr ? ' trf' : ''}${EM && SELS.has(t.id) ? ' sel' : ''}" data-id="${t.id}">${EM ? `<input type="checkbox" class="ck" aria-label="Seleccionar" ${SELS.has(t.id) ? 'checked' : ''} onchange="bkTog('${t.id}',this.checked)">` : ''}<div class="mvm"><div class="mvc">${esc(t.concept)}</div><div class="mvs">${t.tr ? `<span class="tag">${ICO.swap}Traspaso</span>` : cpick('mv' + t.id, t.cat + '|' + (t.sub || ''), t.amount > 0 ? 1 : -1, { blank: 'Sin categoría', onch: `setCat('${t.id}',this.value)` })}${many ? `<small>${esc(accName(t.acc))}</small>` : ''}${t.note ? `<small class="mvn">${ICO.note}${esc(t.note)}</small>` : ''}</div></div><div class="mva ${t.tr ? '' : t.amount < 0 ? 'ng' : 'ps'}">${eur2(t.amount)}</div>${EM ? '' : `<button class="ic" title="Comentario y opciones" aria-label="Comentario y opciones" onclick="tgl('${t.id}')">${ICO.more}</button>`}</div>
  <div class="mvx" id="n${t.id}" hidden><input class="w" placeholder="Comentario (opcional)" value="${esc(t.note || '')}" onchange="txSet('${t.id}','note',this.value)"><label class="fld"><span>Cuenta</span><select onchange="txSet('${t.id}','acc',this.value)"><option value="">Sin cuenta</option>${accOpts(t.acc)}</select></label><label class="swr"><span class="lt"><b>Traspaso entre cuentas propias</b><small>No cuenta como gasto ni ingreso</small></span><input type="checkbox" class="sw" ${t.tr ? 'checked' : ''} onchange="txSet('${t.id}','tr',this.checked?1:0)"></label></div>`;
  $('#ls').innerHTML = L.length ? `${TXD ? `<p class="und">${TXD.length} movimiento${TXD.length === 1 ? '' : 's'} eliminado${TXD.length === 1 ? '' : 's'} <button class="lnk" onclick="bkUndo()">Deshacer</button></p>` : ''}
  <div class="mvk"><div><span>Ingresos</span><b class="ps">${eur(I)}</b></div><div><span>Gastos</span><b class="ng">${eur(G)}</b></div><div><span>Balance</span><b>${eur(I - G)}</b></div></div>
  <p class="mvh">${L.length} movimiento${L.length === 1 ? '' : 's'}${rg ? '' : ' en ' + Y}${nt ? ` · ${nt} traspaso${nt === 1 ? '' : 's'} oculto${nt === 1 ? '' : 's'} <button class="lnk" onclick="TF='t';vMov()">Ver</button>` : ''}</p>
  <div class="bk${EM ? ' on' : ''}" id="bk"></div>
  ${days.map(d => { const s = d.L.reduce((a, t) => a + (t.tr ? 0 : t.amount), 0); return `<div class="mvd"><span>${dayL(d.d)}</span>${d.L.some(t => !t.tr) ? `<small>${eur2(s)}</small>` : ''}</div><div class="mvg">${d.L.map(row).join('')}</div>`; }).join('')}`
    : `${TXD ? `<p class="und">${TXD.length} movimiento${TXD.length === 1 ? '' : 's'} eliminado${TXD.length === 1 ? '' : 's'} <button class="lnk" onclick="bkUndo()">Deshacer</button></p>` : ''}<div class="nemp">${ICO.list}<p>${S.tx.length ? 'No hay movimientos con estos filtros.' : 'Aún no hay movimientos. Súbelos desde «Añadir».'}</p>${S.tx.length ? '' : `<button class="bt" onclick="go('imp')">Añadir movimientos</button>`}</div>`;
  bkUI();
}
function txSet(id, k, v) {
  const t = S.tx.find(x => x.id === id); if (!t) return; t[k] = v;
  // Al marcar (o desmarcar) un traspaso, su contrapartida en la otra cuenta cambia también
  if (k === 'tr') { const o = trPair(t, t.acc, null, !v); if (o) { o.tr = v; toast('También ' + (v ? 'marcada' : 'desmarcada') + ' la contrapartida en «' + accName(o.acc) + '»'); } }
  save(); if (k !== 'note') lst();
}
const accName = id => { const a = S.acc.find(x => x.id === id); return a ? a.name : 'Sin cuenta'; };
/* Busca en lo ya guardado movimientos que parecen traspasos y aún cuentan como gasto o ingreso */
async function trScan() {
  const used = new Set(), hits = [];
  [...S.tx].filter(t => !t.tr).sort((a, b) => a.date.localeCompare(b.date)).forEach(t => {
    if (used.has(t.id)) return;
    const o = ownAcc(t.acc) ? trPair(t, t.acc, used, 0) : null;
    if (o) { used.add(t.id); used.add(o.id); hits.push(t, o); }
    else if (TRW.test(norm(t.concept))) { used.add(t.id); hits.push(t); }
  });
  if (!hits.length) return toast('No hay traspasos sin marcar');
  const li = hits.map(t => `<li>${fdS(t.date)} ·${esc(t.concept)} · <b class="${t.amount < 0 ? 'ng' : 'ps'}">${eur2(t.amount)}</b> · ${esc(accName(t.acc))}</li>`).join('');
  const ok = await askChoice('Traspasos encontrados', `${hits.length} movimiento${hits.length === 1 ? ' parece' : 's parecen'} traspasos entre vuestras cuentas (mismo importe con signo contrario en otra cuenta en ±3 días, o la palabra «traspaso» en el concepto). Al marcarlos dejan de contar como gasto o ingreso; podrás desmarcarlos en «Solo traspasos».<ul style="max-height:40vh;overflow:auto;padding-left:18px;margin:10px 0 0">${li}</ul>`, [{ label: 'Cancelar', cls: 'g', v: null }, { label: 'Marcar como traspasos', v: 1 }]);
  if (!ok) return;
  hits.forEach(t => t.tr = 1); save(); lst(); toast(hits.length + ' movimientos marcados como traspaso');
}
function setCat(id, v) { const t = S.tx.find(x => x.id === id), [c, s] = v.split('|'); t.cat = c; t.sub = s || ''; if (c) S.rules[norm(t.concept)] = { cat: c, sub: s || '' }; save(); }
const bkN = () => LV.filter(id => SELS.has(id)).length;
function bkUI() {
  const e = $('#bk'); if (!e) return; const n = bkN(), pl = (a, b) => n === 1 ? a : b; let h = '';
  if (!EM) h = `<button class="bt g" onclick="bkGo(1)">${ICO.check} Seleccionar</button><button class="bt g" title="Busca movimientos entre tus propias cuentas que aún cuentan como gasto o ingreso" onclick="trScan()">${ICO.swap} Detectar traspasos</button>`;
  else if (EM === 1) h = `<span class="st" style="margin:0">${n} seleccionado${pl('', 's')}</span><button class="bt g" onclick="bkAll()">${n && n === LV.length ? 'Quitar selección' : 'Seleccionar todo'}</button><button class="bt t" ${n ? '' : 'disabled'} onclick="bkGo('cat')">Cambiar categoría</button>${TF === 't' ? `<button class="bt t" ${n ? '' : 'disabled'} onclick="bkGo('ntr')">No es traspaso</button>` : `<button class="bt t" ${n ? '' : 'disabled'} onclick="bkGo('tr')">Marcar como traspaso</button>`}<button class="bt d" ${n ? '' : 'disabled'} onclick="bkGo('del')">Eliminar</button><button class="bt g" onclick="bkGo(0)">Cancelar</button>`;
  else if (EM === 'cat') h = `<span class="st" style="margin:0">Nueva categoría para ${n} movimiento${pl('', 's')}:</span>${cpick('bcat', BC, 0, { blank: 'Elegir categoría', onch: 'BC=this.value;bkUI()' })}${BC && BC !== '|' ? '<button class="bt" onclick="bkOk()">Confirmar cambios</button>' : ''}<button class="bt g" onclick="bkGo(1)">Atrás</button>`;
  else if (EM === 'tr') h = `<span class="st" style="margin:0">${n} movimiento${pl('', 's')} (y su contrapartida en la otra cuenta, si la hay) dejarán de contar como gasto o ingreso.</span><button class="bt" onclick="bkOk()">Confirmar cambios</button><button class="bt g" onclick="bkGo(1)">Atrás</button>`;
  else if (EM === 'ntr') h = `<span class="st" style="margin:0">${n} movimiento${pl('', 's')} volverán a contar como gasto o ingreso.</span><button class="bt" onclick="bkOk()">Confirmar cambios</button><button class="bt g" onclick="bkGo(1)">Atrás</button>`;
  else h = `<span class="st" style="margin:0">Se eliminarán ${n} movimiento${pl('', 's')}.</span><button class="bt d" onclick="bkOk()">Confirmar cambios</button><button class="bt g" onclick="bkGo(1)">Atrás</button>`;
  e.innerHTML = h;
}
function bkGo(m) { if (m === 1 && EM === 0) TXD = null; if (m === 0) SELS.clear(); if (m === 'cat') BC = '|'; EM = m; if (m === 1 || m === 0) lst(); else bkUI(); }
function bkTog(id, on) { on ? SELS.add(id) : SELS.delete(id); bkUI(); }
function bkAll() { const all = bkN() === LV.length; LV.forEach(id => all ? SELS.delete(id) : SELS.add(id)); lst(); }
function bkOk() {
  const ids = new Set(LV.filter(id => SELS.has(id))); if (!ids.size) return;
  if (EM === 'cat') { const [c, sb] = BC.split('|'); if (!c) return; S.tx.forEach(t => { if (ids.has(t.id)) { t.cat = c; t.sub = sb || ''; S.rules[norm(t.concept)] = { cat: c, sub: sb || '' }; } }); toast(ids.size + ' movimiento' + (ids.size === 1 ? '' : 's') + ' recategorizado' + (ids.size === 1 ? '' : 's')); }
  else if (EM === 'tr' || EM === 'ntr') { const v = EM === 'tr' ? 1 : 0; S.tx.filter(t => ids.has(t.id)).forEach(t => { t.tr = v; if (v) { const o = trPair(t, t.acc, null, 0); if (o) o.tr = 1; } }); }
  else if (EM === 'del') { TXD = S.tx.filter(t => ids.has(t.id)); S.tx = S.tx.filter(t => !ids.has(t.id)); }
  EM = 0; SELS.clear(); save(); lst();
}
function bkUndo() { if (!TXD) return; S.tx.push(...TXD); TXD = null; save(); lst(); }

/* ───── Añadir: extracto en PDF, Excel o CSV (se lee en el propio móvil) o movimientos a mano ───── */
const accSel = (id, sel, js, ph) => `<select id="${id}" required${js ? ` onchange="${js}"` : ''}><option value="" disabled${sel ? '' : ' selected'} hidden>${ph || 'Cuenta'}</option>${accOpts(sel)}</select>`;
function vImp() {
  if (!S.acc.length) return M().innerHTML = `<div class="cd emp"><span class="empi">${ICO.bank}</span><h2>Primero, una cuenta</h2><p>Necesitas al menos una cuenta para indicar de cuál es el extracto.</p><button class="bt" onclick="AJO.add('acc');go('aj')">Añadir cuenta</button></div>`;
  M().innerHTML = `<div class="cd"><h3>Subir un extracto</h3><p class="st" style="margin-top:-6px">PDF, Excel (.xlsx) o CSV. Se lee en este dispositivo: no se envía a ningún sitio y revisarás los movimientos antes de guardarlos.</p>
  <div class="fgrid"><label class="fld"><span>Cuenta</span>${accSel('pa', imp && imp.acc, 'if(imp){imp.acc=this.value;trDetect();rv()}', '¿De qué cuenta es?')}</label>
  <label class="fld"><span>Archivo</span><label class="fpick fl">${ICO.doc}<span id="pfn">Elegir archivo…</span><input type="file" id="pf" accept=".pdf,.xlsx,.xls,.csv,.txt,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv" onchange="const f=this.files[0];$('#pfn').textContent=f?f.name:'Elegir archivo…';this.parentElement.classList.toggle('on',!!f)"></label></label></div>
  <div class="bar end" style="margin:12px 0 0"><button class="bt" onclick="readFile()">Leer extracto</button></div><div class="st" id="is"></div></div>
  <div class="cd"><h3>Añadir un movimiento a mano</h3><div class="fgrid man">
  <span class="phw" data-ph="Fecha"><input type="date" id="md" required aria-label="Fecha"></span>
  <input id="mc" placeholder="Concepto" aria-label="Concepto">
  <select id="mt" required aria-label="Tipo" onchange="cpSet('mk','|',this.value==='a'?1:-1)"><option value="" disabled selected hidden>Tipo (cargo o abono)</option><option value="c">Cargo (gasto)</option><option value="a">Abono (ingreso)</option></select>
  <span class="am"><input id="mi" type="number" inputmode="decimal" step="0.01" min="0" placeholder="Importe" aria-label="Importe"><span>€</span></span>
  <div class="mcat">${cpick('mk', '|', 0, { blank: 'Categoría (opcional)' })}</div></div>
  <div class="bar end" style="margin:12px 0 0"><button class="bt t" onclick="addMan()">${ICO.plus} Añadir a la revisión</button></div></div><div id="rv"></div>`;
  if (imp) rv();
}
async function readFile() {
  const f = $('#pf').files[0], acc = $('#pa').value;
  if (!acc) return toast('Elige de qué cuenta es el extracto');
  if (!f) return toast('Elige un archivo');
  const isPdf = /\.pdf$/i.test(f.name) || f.type === 'application/pdf';
  $('#is').textContent = 'Leyendo el extracto…'; let pw, res;
  if (isPdf) for (;;) {
    try { res = await PDFP.read(f, pw); break; }
    catch (e) {
      if (e && e.code === 'password') { pw = await askText(e.retry ? 'Contraseña incorrecta' : 'Este PDF está protegido', { pw: 1, text: 'Escribe la contraseña del PDF. Solo se usa para abrirlo en este dispositivo.' }); if (pw == null) { $('#is').textContent = ''; return; } continue; }
      $('#is').textContent = e && e.code === 'scanned' ? 'Este PDF no contiene texto (parece escaneado). Añade los movimientos a mano.' : 'No se pudo leer el PDF: ' + ((e && e.message) || 'error desconocido');
      return;
    }
  }
  else try { res = await XLSP.read(f); }
  catch (e) { $('#is').textContent = (e && e.code ? '' : 'No se pudo leer el archivo: ') + ((e && e.message) || 'error desconocido'); return; }
  lastPdfText = res.text;
  const rows = res.rows.map(r => { const k = matchCat(r.concept, r.amount), dup = S.tx.some(t => t.acc === acc && t.date === r.date && t.concept === r.concept && Math.abs(t.amount - r.amount) < .005); return { date: r.date, concept: r.concept, amount: r.amount, guess: r.guess, cat: k ? k.cat : '', sub: k ? k.sub : '', auto: !!k, from: k && k.sim < 1 ? k.from : '', dup, on: !dup, note: '' }; });
  imp = { acc, rows: (imp ? imp.rows.filter(r => r.man) : []).concat(rows), bal: res.bal, balDate: res.balDate };
  batchFill(); trDetect();
  const ntr = imp.rows.filter(r => r.tr).length, nd = rows.filter(r => r.dup).length;
  $('#is').innerHTML = rows.length ? `<b>${rows.length} movimientos encontrados.</b> ${nd ? nd + ' ya estaba' + (nd === 1 ? '' : 'n') + ' guardado' + (nd === 1 ? '' : 's') + ' y no se marcan. ' : ''}${ntr ? ntr + ' parece' + (ntr === 1 ? '' : 'n') + ' traspaso' + (ntr === 1 ? '' : 's') + ' entre tus cuentas. ' : ''}${rows.some(r => r.guess) ? '<b>Revisa el signo</b> de los marcados con ⚠︎. ' : ''}<button class="lnk" onclick="showPdfText()">Ver el texto leído</button>` : `No se han encontrado movimientos en este archivo. <button class="lnk" onclick="showPdfText()">Ver el texto leído</button>`;
  rv();
}
function showPdfText() { modal(`<h3>Texto leído del archivo</h3><p class="st">Es lo que la app ha podido leer. Si los movimientos no salen bien, copia un fragmento <b>tapando tus datos</b> para ajustar el lector.</p><textarea readonly style="min-height:300px;font:12px ui-monospace,Menlo,monospace">${esc(lastPdfText)}</textarea><div class="bar end" style="margin-top:10px"><button class="bt" onclick="closeModal()">Cerrar</button></div>`); }
function rv() {
  const ac = S.acc.find(a => a.id === ($('#pa') || { value: imp.acc }).value), ad = resv(ac), n = imp.rows.filter(r => r.on).length;
  const row = (r, i) => `<div class="mvr${r.tr ? ' trf' : ''}${r.on ? '' : ' off'}"><input type="checkbox" class="ck" aria-label="Guardar este movimiento" ${r.on ? 'checked' : ''} onchange="imp.rows[${i}].on=this.checked;this.closest('.mvr').classList.toggle('off',!this.checked);rvBtn()"><div class="mvm"><div class="mvc">${esc(r.concept)}${r.dup ? ' <em>ya guardado</em>' : ''}</div><div class="mvs"><small>${fdS(r.date)}</small>${r.tr ? `<span class="tag">${ICO.swap}Traspaso${r.pair ? ' con «' + esc(accName((S.tx.find(t => t.id === r.pair) || {}).acc)) + '»' : ''}</span>` : cpick('ip' + i, r.cat + '|' + r.sub, r.amount > 0 ? 1 : -1, { blank: 'Elegir categoría', onch: `pk(${i},this.value)` }) + (r.auto ? '<small>' + (r.from ? 'auto · parecido a «' + esc(r.from) + '»' : 'auto') + '</small>' : '') + (r.exc ? `<small>solo este movimiento · <button class="lnk" title="Usar esta categoría también para los parecidos y para los próximos extractos" onclick="pkSpread(${i})">aplicar a los parecidos</button></small>` : '')}${r.note ? `<small class="mvn">${ICO.note}${esc(r.note)}</small>` : ''}</div></div><button class="mva ${r.amount < 0 ? 'ng' : 'ps'}" title="Pulsa para cambiar el signo" onclick="flip(${i})">${r.guess ? '⚠︎ ' : ''}${eur2(r.amount)}</button><button class="ic${r.tr ? ' act' : ''}" title="${r.tr ? 'Es un traspaso entre cuentas propias. Pulsa si no lo es' : 'Marcar como traspaso entre cuentas propias'}" aria-label="Traspaso" onclick="rtr(${i})">${ICO.swap}</button><button class="ic" title="Comentario" aria-label="Comentario" onclick="tgl('i${i}')">${ICO.more}</button></div><div class="mvx" id="ni${i}" hidden><input class="w" placeholder="Comentario (opcional)" value="${esc(r.note)}" onchange="imp.rows[${i}].note=this.value;rv()"></div>`;
  $('#rv').innerHTML = imp.rows.length ? `<div class="cd"><h3>Revisa y categoriza</h3>
  <div class="fgrid"><label class="fld"><span>Saldo tras el último movimiento</span><span class="am"><input id="ib" type="number" inputmode="decimal" step="0.01" value="${imp.bal == null ? '' : imp.bal}" placeholder="Saldo (opcional)" oninput="imp.bal=this.value===''?null:+this.value"><span>€</span></span></label>
  <label class="fld"><span>A fecha de</span><span class="phw" data-ph="Fecha del saldo"><input type="date" required value="${imp.balDate || imp.rows.map(r => r.date).sort().pop() || ''}" onchange="imp.balDate=this.value"></span></label></div>
  <p class="hint">Se rellena si el extracto lo indica. Con este saldo se actualiza el patrimonio de la cuenta.${ad ? ` <b>${esc(ac.name)}</b> tiene ${eur(ad)} que ya cuentas en otra cuenta: se restarán del saldo.${imp.bal != null && isFinite(imp.bal) ? ' Saldo que se guardará: <b>' + eur2(imp.bal - ad) + '</b>.' : ''}` : ''}</p>
  <p class="hint">Pulsa un importe para cambiarle el signo si sale al revés. ${ICO.swap} marca un traspaso entre tus cuentas.</p>
  <div class="mvg">${imp.rows.map(row).join('')}</div>
  <div class="bar end" style="margin:14px 0 0"><button class="bt d" style="margin-right:auto" onclick="disImp()">Descartar todo</button><button class="bt" id="okb" onclick="okImp()"${n ? '' : ' disabled'}>Guardar ${n} movimiento${n === 1 ? '' : 's'}</button></div></div>` : '';
}
const rvBtn = () => { const b = $('#okb'), n = imp.rows.filter(r => r.on).length; if (b) { b.textContent = 'Guardar ' + n + ' movimiento' + (n === 1 ? '' : 's'); b.disabled = !n; } };
function flip(i) { const r = imp.rows[i]; r.amount = -r.amount; r.guess = false; const k = matchCat(r.concept, r.amount); if (r.auto || !r.cat) { r.cat = k ? k.cat : ''; r.sub = k ? k.sub : ''; r.auto = !!k; } trDetect(); rv(); }
/* Marca como traspaso lo que tiene contrapartida en otra cuenta propia o lo parece por el concepto (salvo lo que hayas cambiado a mano) */
function trDetect() {
  if (!imp) return; const acc = imp.acc || ($('#pa') || {}).value, used = new Set(imp.rows.filter(r => r.trSet && r.pair).map(r => r.pair));
  imp.rows.forEach(r => { if (r.trSet) return; const p = r.dup ? null : trPair({ id: '', amount: r.amount, date: r.date }, acc, used, 0); if (p) used.add(p.id); r.pair = p ? p.id : ''; r.tr = !!p || trLike(r.concept, r.amount); });
}
function rtr(i) {
  const r = imp.rows[i]; r.tr = !r.tr; r.trSet = true; r.pair = '';
  if (r.tr) { const used = new Set(imp.rows.filter(o => o !== r && o.pair).map(o => o.pair)), p = trPair({ id: '', amount: r.amount, date: r.date }, imp.acc || $('#pa').value, used, 0); if (p) r.pair = p.id; }
  rv();
}
function disImp() { imp = null; $('#rv').innerHTML = ''; const f = $('#pf'); if (f) f.value = ''; const fn = $('#pfn'); if (fn) { fn.textContent = 'Elegir archivo…'; fn.parentElement.classList.remove('on'); } $('#is').textContent = 'Movimientos descartados. No se ha guardado nada.'; toast('Descartado'); }
/* Movimientos del mismo extracto: si uno sin categoría se parece ≥ 90 % a otro que la tiene, toma la misma */
function batchFill() {
  imp.rows.forEach(r => {
    if (r.cat) return;
    const o = imp.rows.find(o => o !== r && o.cat && (o.amount > 0) === (r.amount > 0) && simConcept(o.concept, r.concept) >= SIM_MIN);
    if (o) { r.cat = o.cat; r.sub = o.sub; r.auto = true; r.from = o.concept; }
  });
}
/* Al elegir una categoría a mano en un movimiento sin categoría, se aplica también a los parecidos que no hayas tocado.
 * Si el movimiento ya venía categorizado automáticamente, el cambio es una excepción: solo afecta a ese movimiento
 * y no cambia la regla aprendida (los próximos extractos seguirán usando la categoría habitual). */
function pk(i, v) {
  const [c, s] = v.split('|'), r = imp.rows[i], wasAuto = r.auto && !!r.cat;
  r.cat = c; r.sub = s || ''; r.auto = false; r.from = ''; r.set = true;
  if (wasAuto || r.exc) { r.exc = !!c; rv(); return; }
  if (c) pkSpread(i, 1);
}
function pkSpread(i, quiet) {
  const r = imp.rows[i], c = r.cat; r.exc = false; let n = 0;
  if (c) imp.rows.forEach(o => { if (o !== r && !o.set && (o.amount > 0) === (r.amount > 0) && (o.cat !== c || o.sub !== r.sub) && simConcept(o.concept, r.concept) >= SIM_MIN) { o.cat = c; o.sub = r.sub; o.auto = true; o.from = r.concept; n++; } });
  if (n || !quiet) rv();
  if (n) toast('Aplicada también a ' + n + ' movimiento' + (n === 1 ? '' : 's') + ' parecido' + (n === 1 ? '' : 's'));
  else if (!quiet) toast('Se guardará como categoría habitual para este concepto');
}
function okImp() {
  const L = imp.rows.filter(r => r.on), accId = ($('#pa') || { value: imp.acc }).value;
  L.forEach(r => {
    S.tx.push(Object.assign({ id: uid(), date: r.date, concept: r.concept, amount: r.amount, acc: accId, cat: r.tr ? '' : r.cat, sub: r.tr ? '' : r.sub, note: r.note, tr: r.tr ? 1 : 0 }, r.exc && !r.tr ? { exc: 1 } : {}));
    if (r.tr) { const o = r.pair && S.tx.find(t => t.id === r.pair); if (o) o.tr = 1; }   // la contrapartida en la otra cuenta tampoco cuenta
    else if (r.cat && !r.exc) S.rules[norm(r.concept)] = { cat: r.cat, sub: r.sub };      // las excepciones no cambian la regla
  });
  if (L[0]) Y = +L[0].date.slice(0, 4);
  const ac = S.acc.find(a => a.id === accId), bd = imp.balDate || L.map(r => r.date).sort().pop(); let sv = false;
  if (ac && imp.bal != null && isFinite(imp.bal) && bd) { ac.snaps = (ac.snaps || []).filter(s => s.d !== bd).concat([{ d: bd, b: +imp.bal - resv(ac) }]).sort((a, b) => a.d.localeCompare(b.d)); sv = true; }
  imp = null; save(); toast(L.length + ' movimientos guardados' + (sv ? ' · saldo de la cuenta actualizado' : '')); go('mov');
}
function addMan() {
  const v = id => $('#' + id).value, a = Math.abs(+v('mi')), c = v('mc').trim();
  if (!v('md') || !c || !a) return toast('Rellena fecha, concepto e importe');
  if (!v('mt')) return toast('Elige si es un cargo o un abono');
  if (!$('#pa').value) return toast('Elige la cuenta arriba, en «Subir un extracto»');
  const acc = $('#pa').value, amount = v('mt') === 'c' ? -a : a, dup = S.tx.some(t => t.acc === acc && t.date === v('md') && t.concept === c && t.amount === amount), ch = v('mk'), k = ch && ch !== '|' ? { cat: ch.split('|')[0], sub: ch.split('|')[1] || '' } : matchCat(c, amount);
  if (!imp) imp = { acc, rows: [] };
  imp.rows.push({ date: v('md'), concept: c, amount, cat: k ? k.cat : '', sub: k ? k.sub : '', auto: !!k && !(ch && ch !== '|'), from: '', dup, on: !dup, note: '', man: true });
  $('#mc').value = ''; $('#mi').value = ''; cpSet('mk', '|'); trDetect(); rv(); toast('Añadido a la revisión de abajo');
}

/* ───── Previsión ───── */
const FQL = { m: 'Cada mes', d: 'Total repartido mes a mes entre dos fechas', p: '14 pagas (extras en junio y diciembre)', s: 'Al año, repartido en 12 meses', y: 'Una vez al año', o: 'Una sola vez' };
const FQS = { m: 'al mes', d: 'en total, repartido', p: 'al mes · 14 pagas', s: 'al año, en 12 meses', y: 'una vez al año', o: 'una sola vez' };
let PA = false, SC = 'y', PE = null, lastDel = null;
function ep(id, k, v) { const p = S.plan.find(x => x.id === id); if (!p) return; if (k === 'amount' && SC === 'y') return splitAmt(p, v); if (k === 'cat') { const [c, s] = v.split('|'); p.cat = c; p.sub = s || ''; } else p[k] = v; save(); render(); if (k === 'freq' && v === 'd' && !p.end) toast('Indica la fecha final para repartir el total'); }
function splitAmt(p, v) {
  const i = S.plan.indexOf(p), sy = +p.start.slice(0, 4), ey = p.end ? +p.end.slice(0, 4) : Infinity;
  if (p.freq === 'o' || p.freq === 'd' || (sy === Y && ey === Y) || Y < sy || Y > ey) { p.amount = v; save(); render(); return; }
  const mm = p.freq === 'y' ? p.start.slice(5, 7) : '01', g = 1 + (p.inc || 0) / 100, parts = [];
  if (sy < Y) parts.push(Object.assign({}, p, { id: uid(), end: (Y - 1) + '-12' }));
  parts.push(Object.assign({}, p, { amount: v, start: sy < Y ? Y + '-' + mm : p.start, end: ey > Y ? Y + '-12' : p.end }));
  if (ey > Y) parts.push(Object.assign({}, p, { id: uid(), amount: +(p.amount * Math.pow(g, Y + 1 - sy)).toFixed(2), start: (Y + 1) + '-' + mm }));
  S.plan.splice(i, 1, ...parts); save(); render(); toast('Importe cambiado solo para ' + Y);
}
function dp(id) { const i = S.plan.findIndex(x => x.id === id); if (i < 0) return toast('No se encontró la previsión'); lastDel = { p: S.plan[i], i }; S.plan.splice(i, 1); PE = null; save(); render(); toast('Previsión eliminada', 2500); }
function pconf(id, c) { const e = $('#pd' + id); if (e) e.innerHTML = c ? `<button type="button" class="bt d" onclick="pconf('${id}')">${ICO.trash} Borrar</button>` : `<span class="st" style="margin:0">¿Borrar esta partida?</span><button type="button" class="bt g" onclick="pconf('${id}',1)">No</button><button type="button" class="bt d" onclick="dp('${id}')">Sí, borrar</button>`; }
function undoDel() { if (!lastDel) return; S.plan.splice(Math.min(lastDel.i, S.plan.length), 0, lastDel.p); lastDel = null; save(); render(); }
const pOpen = id => { PE = PE === id ? null : id; vPlan(); };
const prow = (p, tot) => {
  const an = pan(p, Y), col = p.t === 'i' ? '#30D158' : color_(p.cat), on = an > 0, op = PE === p.id, multi = !p.end || +p.end.slice(0, 4) > +p.start.slice(0, 4);
  return `<div class="prw${op ? ' on' : ''}${on ? '' : ' off'}" id="pr${p.id}"><button class="pit" onclick="pOpen('${p.id}')" aria-expanded="${op}"><span class="dot" style="background:${col}"></span><span class="lt"><b>${esc(p.name)}</b><small>${eur(p.amount)} ${FQS[p.freq] || ''}${p.sub ? ' · ' + esc(p.sub) : ''}</small></span><span class="pam"><b>${on ? eur(an) : '—'}</b><small>${on ? 'en ' + Y : 'sin efecto en ' + Y}</small></span><span class="cv">${ICO.chev}</span></button>
  <div class="pbar"><div style="width:${tot ? Math.min(100, an / tot * 100) : 0}%;background:${col}"></div></div>
  ${op ? `<div class="ped"><div class="fgrid">
   <label class="fld full"><span>Nombre</span><input value="${esc(p.name)}" placeholder="Nombre" onchange="if(this.value.trim())ep('${p.id}','name',this.value.trim())"></label>
   <label class="fld"><span>Importe</span><span class="am"><input type="number" inputmode="decimal" step="any" min="0" value="${p.amount}" onchange="ep('${p.id}','amount',+this.value||0)"><span>€</span></span></label>
   <label class="fld"><span>Frecuencia</span><select onchange="ep('${p.id}','freq',this.value)">${Object.entries(FQL).map(([k, l]) => `<option value="${k}"${p.freq === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
   <div class="fld"><span>Categoría</span>${cpick('pc' + p.id, p.cat + '|' + (p.sub || ''), p.t === 'i' ? 1 : -1, { blank: 'Sin categoría', onch: `ep('${p.id}','cat',this.value)` })}</div>
   <label class="fld"><span>Subida anual</span><span class="am"><input type="number" inputmode="decimal" step="0.1" value="${p.inc || ''}" placeholder="0" onchange="ep('${p.id}','inc',+this.value||0)"><span>%</span></span></label>
   <label class="fld"><span>Desde</span><input type="month" value="${p.start}" onchange="if(this.value)ep('${p.id}','start',this.value)"></label>
   <label class="fld"><span>Hasta</span><span class="phw" data-ph="Sin fecha final"><input type="month" required value="${p.end || ''}" onchange="ep('${p.id}','end',this.value)"></span></label></div>
   ${multi && p.freq !== 'o' && p.freq !== 'd' ? `<label class="fld"><span>Al cambiar el importe, aplicarlo</span><select onchange="SC=this.value"><option value="y"${SC === 'y' ? ' selected' : ''}>Solo a ${Y}</option><option value="all"${SC === 'all' ? ' selected' : ''}>A todos los años de la partida</option></select></label>` : ''}
   <div class="bar end" id="pd${p.id}" style="margin:12px 0 0"><button type="button" class="bt d" onclick="pconf('${p.id}')">${ICO.trash} Borrar</button></div></div>` : ''}</div>`;
};
function psec(t, title, clr) {
  const L = S.plan.filter(p => p.t === t && (PA || pan(p, Y) > 0 || p.id === PE)), T = L.reduce((a, p) => a + pan(p, Y), 0); let body;
  if (!L.length) body = `<p class="st">No hay ${t === 'i' ? 'ingresos' : 'gastos'} previstos para ${Y}.</p>`;
  else if (t === 'i') body = L.map(p => prow(p, T)).join('');
  else { const cs = [...new Set(L.map(p => p.cat || 'Sin categoría'))].sort((a, b) => S.cats.findIndex(c => c.n === a) - S.cats.findIndex(c => c.n === b)); body = cs.map(c => { const G = L.filter(p => (p.cat || 'Sin categoría') === c), gt = G.reduce((a, p) => a + pan(p, Y), 0); return `<div class="cg"><span><span class="cdot" style="background:${color_(c)}"></span>${esc(c)}</span><span>${eur(gt / 12)}/mes</span></div>` + G.map(p => prow(p, T)).join(''); }).join(''); }
  return `<div class="cd pls"><div class="sh"><h3 style="margin:0">${title}</h3><span class="st" style="margin:0"><b style="color:${clr}">${eur(T)}</b> · ${eur(T / 12)}/mes</span></div>${body}</div>`;
}
function vPlan() {
  const a = Array.from({ length: 12 }, (_, m) => pm(Y, m)), sm = k => a.reduce((x, m) => x + m[k], 0), sv = sm('i') - sm('g');
  M().innerHTML = `<div class="kp k3"><div class="cd"><span>Ingresos ${Y}</span><b class="ps">${eur(sm('i'))}</b><small>${eur(sm('i') / 12)}/mes</small></div><div class="cd"><span>Gastos ${Y}</span><b class="ng">${eur(sm('g'))}</b><small>${eur(sm('g') / 12)}/mes</small></div><div class="cd"><span>Ahorro previsto</span><b class="${sv < 0 ? 'ng' : ''}">${eur(sv)}</b><small>${eur(sv / 12)}/mes</small></div></div>
  <div class="pnh"><button class="bt" onclick="plNew()">${ICO.plus} Nueva partida</button><label class="tg"><input type="checkbox" class="sw sm" ${PA ? 'checked' : ''} onchange="PA=this.checked;render()"> Ver también las que no afectan a ${Y}</label></div>
  ${lastDel ? `<p class="und">«${esc(lastDel.p.name)}» borrada <button class="lnk" onclick="undoDel()">Deshacer</button></p>` : ''}
  ${psec('i', 'Ingresos previstos', 'var(--ps)')}${psec('g', 'Gastos previstos', 'var(--ng)')}`;
}
function plNew() {
  modal(`<h3>Nueva partida</h3><div class="fgrid">
  <input id="pn" class="full" placeholder="Nombre (p. ej. Alquiler)" aria-label="Nombre">
  <select id="pt" required aria-label="Tipo" onchange="cpSet('pk','|',this.value==='i'?1:-1)"><option value="" disabled selected hidden>Gasto o ingreso</option><option value="g">Gasto</option><option value="i">Ingreso</option></select>
  <span class="am"><input id="pa2" type="number" inputmode="decimal" step="0.01" min="0" placeholder="Importe" aria-label="Importe" oninput="pdHint()"><span>€</span></span>
  <div class="mcat full">${cpick('pk', '|', 0, { blank: 'Categoría (opcional)' })}</div>
  <select id="pq" class="full" required aria-label="Frecuencia" onchange="pdHint()"><option value="" disabled selected hidden>Frecuencia</option>${Object.entries(FQL).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
  <span class="phw" data-ph="Fecha inicial"><input id="ps" type="month" required aria-label="Fecha inicial" onchange="pdHint()"></span>
  <span class="phw" data-ph="Fecha final (opcional)"><input id="pe" type="month" required aria-label="Fecha final" onchange="pdHint()"></span>
  <span class="am full"><input id="pi" type="number" inputmode="decimal" step="0.1" placeholder="Subida anual (opcional)" aria-label="Subida anual"><span>%</span></span></div>
  <p class="hint" id="pdh"></p><div class="bar end mdf"><button class="bt g" onclick="closeModal()">Cancelar</button><button class="bt" onclick="addPl()">Añadir</button></div>`);
}
function pdHint() { const v = id => $('#' + id).value, e = $('#pdh'); if (!e) return; if (v('pq') !== 'd') { e.textContent = ''; return; } const a = +v('pa2'); if (!v('ps') || !v('pe') || v('pe') < v('ps') || !a) { e.textContent = 'Indica el importe total y los meses de inicio y fin: se repartirá a partes iguales mes a mes.'; return; } const n = nm({ start: v('ps'), end: v('pe') }); e.textContent = eur(a) + ' en total entre ' + v('ps').replace('-', '/') + ' y ' + v('pe').replace('-', '/') + ' → ' + n + ' meses de ' + eur2(a / n); }
function addPl() {
  const v = id => $('#' + id).value, [c, s] = v('pk').split('|'), a = +v('pa2');
  if (!v('pn').trim()) return toast('Escribe un nombre'); if (!v('pt')) return toast('Elige si es un gasto o un ingreso'); if (!a) return toast('Escribe el importe');
  if (!v('pq')) return toast('Elige la frecuencia'); if (!v('ps')) return toast('Elige la fecha inicial');
  if (v('pe') && v('pe') < v('ps')) return toast('La fecha final no puede ser anterior a la inicial');
  if (v('pq') === 'd' && !v('pe')) return toast('Para repartir el total, elige una fecha final');
  const p = { id: uid(), name: v('pn').trim(), t: v('pt'), cat: c, sub: s || '', amount: a, freq: v('pq'), start: v('ps'), end: v('pe'), inc: +v('pi') || 0 };
  S.plan.push(p); closeModal(); save(); render(); toast('Partida añadida');
}

/* ───── Notas ───── */
let NS = null, NQ = '', ND = null, ntm = null;
const nsort = () => { const q = NQ.trim().toLowerCase(); return S.nts.filter(n => !q || ((n.title || '') + ' ' + (n.body || '')).toLowerCase().includes(q)).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || (a.created || 0) - (b.created || 0)); };
const PIN = (sl, fill, sz) => `<svg width="${sz || 18}" height="${sz || 18}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3-1-6z"/><path d="M12 14v7"/>${sl ? '<path d="M4 4l16 16" stroke-width="2.2"/>' : ''}</svg>`;
const SRCH = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const PLUS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
function nrow(n) { const on = n.id === NS; return `<div class="nrow" id="nr${n.id}"><button class="nit${on ? ' on' : ''}" onclick="nsel('${n.id}')">${n.pin ? `<span class="np" title="Fijada">${PIN(0, 1, 16)}</span>` : ''}<b id="nh${n.id}">${esc(n.title || 'Sin título')}</b><svg class="cv" width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg></button>${on ? `<div class="nbd"><input id="ntt" class="nti" placeholder="Título" value="${esc(n.title)}" oninput="nu('title',this.value)">${n.rep ? resHtml(n.rep) : ''}<textarea class="ntx${n.rep ? ' sm' : ''}" placeholder="${n.rep ? 'Tus comentarios sobre el mes…' : 'Escribe aquí…'}" oninput="nu('body',this.value)">${esc(n.body)}</textarea><div class="nft"><button class="npin" title="${n.pin ? 'Desfijar' : 'Fijar'}" aria-label="${n.pin ? 'Desfijar' : 'Fijar'}" onclick="npin()">${PIN(n.pin, 0)}</button><button class="bt d" onclick="ndel()">Borrar</button></div></div>` : ''}</div>`; }
function nlist() { const e = $('#nlist'); if (!e) return; const L = nsort(); e.innerHTML = L.length ? `<div class="nls">${L.map(nrow).join('')}</div>` : `<div class="nemp">${PIN(0, 0, 44)}<p>${NQ.trim() ? 'No hay notas que coincidan.' : 'Aún no hay notas. Pulsa + para escribir la primera.'}</p></div>`; }
function nsel(id) { if (ntm) { clearTimeout(ntm); ntm = null; save(); } NS = NS === id ? null : id; vNotas(); }
function nnew() { const n = { id: uid(), title: '', body: '', pin: false, created: Date.now() }; S.nts.push(n); NS = n.id; NQ = ''; save(); vNotas(); setTimeout(() => { const r = $('#nr' + n.id), e = $('#ntt'); if (r && r.scrollIntoView) r.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (e && e.focus) e.focus({ preventScroll: true }); }, 0); }
function nu(k, v) { const n = S.nts.find(x => x.id === NS); if (!n) return; n[k] = v; if (k === 'title') { const h = $('#nh' + NS); if (h) h.textContent = v || 'Sin título'; } clearTimeout(ntm); ntm = setTimeout(() => { ntm = null; save(); }, 500); }
function npin() { const n = S.nts.find(x => x.id === NS); if (!n) return; n.pin = !n.pin; save(); vNotas(); }
function ndel() { const i = S.nts.findIndex(x => x.id === NS); if (i < 0) return; ND = S.nts[i]; S.nts.splice(i, 1); NS = null; save(); vNotas(); }
function nundo() { if (!ND) return; S.nts.push(ND); NS = ND.id; ND = null; save(); vNotas(); }
function vNotas() {
  if (ntm) { clearTimeout(ntm); ntm = null; save(); }
  if (NS && !S.nts.some(n => n.id === NS)) NS = null;
  M().innerHTML = `${ND ? `<p class="st">«${esc(ND.title || 'Sin título')}» borrada · <button class="bt g" onclick="nundo()">Deshacer</button></p>` : ''}<div class="nsr"><label class="srch">${SRCH}<input id="nq" type="search" placeholder="Buscar en notas" value="${esc(NQ)}" oninput="NQ=this.value;nlist()"></label><button class="nadd" title="Nueva nota" aria-label="Nueva nota" onclick="nnew()">${PLUS}</button></div>${resBar()}<div id="nlist"></div>${syncBadge()}`;
  nlist();
}

/* ───── Resumen mensual ───── */
function resBar() {
  const p = resPending(), mx = ymAdd(today().slice(0, 7), -1);
  if (!S.tx.length) return '';
  return `<div class="rsb">${p ? `<button class="bt" onclick="resMake('${p.ym}')">Hacer el resumen de ${mesL(p.ym)}</button>${p.miss.length ? `<span class="st">Antes, revisa que hayas subido el extracto completo de: ${p.miss.map(esc).join(', ')}.</span>` : ''}` : ''}<label class="st">${p ? 'O de otro mes' : 'Resumen de un mes'} <input type="month" max="${mx}" onchange="if(this.value)resMake(this.value)"></label></div>`;
}
function resMake(ym) {
  const ex = S.nts.find(n => n.rep === ym);
  if (ex) { NS = ex.id; NQ = ''; vNotas(); return toast('Ya tenías el resumen de ' + mesL(ym)); }
  if (!txM(ym).length) return toast('No hay movimientos en ' + mesL(ym));
  const n = { id: uid(), title: 'Resumen de ' + mesL(ym), body: '', pin: false, created: Date.now(), rep: ym };
  S.nts.push(n); NS = n.id; NQ = ''; save(); vNotas();
  setTimeout(() => { const r = $('#nr' + n.id); if (r && r.scrollIntoView) r.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 0);
}
function resHtml(ym) {
  const R = monthSum(ym), pc = (v, t) => t ? (v / t * 100).toFixed(1).replace('.', ',') + ' %' : '', fd = t => t.date.slice(8) + '/' + t.date.slice(5, 7);
  if (!R.G.length && !R.I.length) return '<div class="rsm"><p class="st">No hay movimientos en este mes.</p></div>';
  const md = (s, g) => g ? `<small>${s.avg == null ? 'sin meses anteriores con gasto' : 'media ' + eur(s.avg) + (s.hi ? ' · +' + eur(s.v - s.avg) : '')}</small>` : '';
  // Una categoría sin subcategorías se muestra en una sola fila (con su media)
  const tab = (A, tot, g) => `<table>${A.map(c => { const one = c.s.length === 1 && c.s[0].n === NOSUB, s0 = c.s[0]; return `<tr class="rc${one && s0.hi ? ' hi' : ''}"><td><span class="dot" style="background:${g ? color_(c.n) : '#30D158'}"></span>${esc(c.n)}${one ? md(s0, g) : ''}</td><td class="r">${eur(c.v)}</td><td class="r">${pc(c.v, tot)}</td></tr>` + (one ? '' : c.s.map(s => `<tr class="rs${s.hi ? ' hi' : ''}"><td>${esc(s.n)}${md(s, g)}</td><td class="r">${eur(s.v)}</td><td class="r">${pc(s.v, tot)}</td></tr>`).join('')); }).join('')}</table>`;
  const hi = []; R.G.forEach(c => c.s.forEach(s => { if (s.hi) hi.push({ c: c.n, s }); })); hi.sort((a, b) => (b.s.v - b.s.avg) - (a.s.v - a.s.avg));
  const top = []; R.G.forEach(c => c.s.forEach(s => top.push({ c: c.n, s }))); top.sort((a, b) => b.s.v - a.s.v);
  const ex = new Set(R.exc.map(t => t.id)), txl = L => L.map(t => `${esc(t.concept)} <b>${eur(-t.amount)}</b> <small>(${fd(t)}${R.why[t.id] ? ' · ' + esc(R.why[t.id]) : ''})</small>`).join(', ');
  const nm = s => (s.c + (s.s.n === NOSUB ? '' : ' › ' + s.s.n));
  const lines = hi.map(h => { const e = h.s.tx.filter(t => ex.has(t.id)); return `<li><b>${esc(nm(h))}</b>: ${eur(h.s.v)} frente a una media de ${eur(h.s.avg)} (+${eur(h.s.v - h.s.avg)}). ${e.length > 1 ? 'Lo explican:<ul class="dots">' + e.map(t => '<li>' + txl([t]) + '</li>').join('') + '</ul>' : e.length ? 'Lo explica: ' + txl(e) + '.' : 'No hay un cargo excepcional: la subida viene de varios gastos.'}</li>`; });
  const inHi = new Set(hi.flatMap(h => h.s.tx.map(t => t.id))), other = R.exc.filter(t => !inHi.has(t.id));
  return `<div class="rsm"><div class="rsk"><div><span>Ingresos</span><b class="ps">${eur(R.ti)}</b></div><div><span>Gastos</span><b class="ng">${eur(R.tg)}</b></div><div><span>Ahorro</span><b>${eur(R.ti - R.tg)}</b></div></div>
${top.length ? `<h4>Dónde se ha gastado más</h4><ol>${top.slice(0, 3).map(t => `<li>${esc(nm(t))}: <b>${eur(t.s.v)}</b> <small>(${pc(t.s.v, R.tg)} del gasto)</small></li>`).join('')}</ol>` : ''}
<h4>Gastos excepcionales</h4>${lines.length || other.length ? `${lines.length ? `<ul>${lines.join('')}</ul>` : '<p class="st">Ninguna subcategoría supera su media.</p>'}${other.length ? `<p style="margin-bottom:0">${lines.length ? 'Otros cargos excepcionales' : 'Cargos excepcionales'}:</p><ul class="dots">${other.map(t => '<li>' + txl([t]) + ` <small>· ${esc(cOf(t) + (t.sub ? ' › ' + t.sub : ''))}</small></li>`).join('')}</ul>` : ''}` : '<p class="st">Nada fuera de lo normal este mes.</p>'}
${R.G.length ? `<h4>Gastos por categoría</h4><div class="tw">${tab(R.G, R.tg, 1)}</div>` : ''}${R.I.length ? `<h4>Ingresos por categoría</h4><div class="tw">${tab(R.I, R.ti, 0)}</div>` : ''}
<p class="st"><span class="ng">En rojo</span>: subcategorías que superan en más de un ${Math.round(RES_MG * 100)} % su media mensual ${R.refL} (${R.pm ? R.pm + ' mes' + (R.pm === 1 ? '' : 'es') + ' con datos' : 'aún no hay meses anteriores'}; en cada subcategoría solo cuentan los meses con gasto en ella). Si el año anterior tiene menos de ${RES_YM} meses con datos, se usan los 12 meses anteriores. Excepcional: cargo no recurrente de ${RES_MIN} € o más que supera el ${RES_PCT * 100} % del gasto no recurrente del mes (${eur(R.tn)}) o que, él solo, ${RES_X === 2 ? 'duplica' : 'multiplica por ' + RES_X} o más la media mensual de su subcategoría, o que es ${RES_T} veces o más el importe medio de los demás cargos de su subcategoría. Recurrente: concepto que se repite en ${RES_REC} o más de los 12 meses anteriores con un importe parecido (hasta ${String(RES_UP).replace('.', ',')} veces el habitual).</p></div>`;
}

/* ───── Ajustes: secciones plegadas que se despliegan al pulsar su título ───── */
let EC = null; const AJO = new Set();
const sec = (id, ico, title, sub, body) => { const on = AJO.has(id); return `<section class="sec${on ? ' on' : ''}" id="sx-${id}"><button class="sech" onclick="ajT('${id}')" aria-expanded="${on}"><span class="seci">${ico}</span><span class="lt"><b>${title}</b><small>${sub}</small></span><span class="cv">${ICO.chev}</span></button>${on ? `<div class="secb">${body()}</div>` : ''}</section>`; };
function ajT(id) { AJO.has(id) ? AJO.delete(id) : AJO.add(id); if (id === 'cat' && !AJO.has(id)) EC = null; vAj(); }
const SYNC_TXT = () => { const st = DEV.d && DEV.d.mode === 'sync' ? SYNC.status : 'local'; return { local: 'Solo en este dispositivo', ok: 'Sincronizado con «' + esc(((DEV.d || {}).hh || {}).name || 'el hogar') + '»', busy: 'Sincronizando…', off: 'Sin conexión', err: 'Error de sincronización', auth: 'Hay que iniciar sesión de nuevo', rekey: 'La contraseña del hogar ha cambiado' }[st] || ''; };
function vAj() {
  const nc = S.cats.length, ns = S.cats.reduce((a, c) => a + c.s.length, 0), pl = (n, a, b) => n + ' ' + (n === 1 ? a : b);
  M().innerHTML = `<div class="secs">
  ${sec('acc', ICO.bank, 'Cuentas', S.acc.length ? pl(S.acc.length, 'cuenta', 'cuentas') + ' · ' + eur(wealthAll('9999-12-31')) : 'Aún no hay cuentas', accBody)}
  ${sec('cat', ICO.tag, 'Categorías', nc ? pl(nc, 'categoría', 'categorías') + ' · ' + pl(ns, 'subcategoría', 'subcategorías') : 'Aún no hay categorías', catBody)}
  ${sec('sync', ICO.cloud, 'Hogar y sincronización', SYNC_TXT(), syncBody)}
  ${sec('lock', ICO.lock, 'Seguridad', DEV.d && DEV.d.lock ? 'Face ID activado' : 'Face ID desactivado', lockBody)}
  ${sec('bak', ICO.box, 'Copia de seguridad', 'Exportar o importar tus datos', bakBody)}
  ${sec('pref', ICO.sliders, 'Preferencias', 'Tema, colores, notas de la versión y más', prefBody)}
  </div><p class="vfoot">Gastos · versión ${APP_V}</p>`;
  if (AJO.has('acc')) accChart();
}
/* Cuentas */
function accBody() {
  const L = S.acc.map((a, i) => `<button class="lrow" onclick="accEd('${a.id}')"><span class="dot" style="background:${isHid(a) ? '#8E8E93' : COL[i % COL.length]}"></span><span class="lt"><b>${esc(a.name)}</b><small>${isHid(a) ? 'No se muestra en el panel' : 'En el panel'}${resv(a) ? ' · ' + eur(resv(a)) + ' contados en otra cuenta' : ''}</small></span><b class="${accAt(a, '9999-12-31') < 0 ? 'ng' : ''}">${eur(accAt(a, '9999-12-31'))}</b><span class="cv">${ICO.chev}</span></button>`).join('');
  return `${S.acc.length ? `<div class="ch" style="height:200px;margin-bottom:6px"><canvas id="ca"></canvas></div><div class="kv"><div><span>Patrimonio total</span><b>${eur(wealthAll('9999-12-31'))}</b></div><div><span>En el panel</span><b>${eur(cur())}</b></div></div>` : '<p class="st">Añade las cuentas de las que vayas a subir extractos (por ejemplo, la cuenta nómina o una cuenta conjunta).</p>'}
  <div class="lst">${L}<button class="lrow add" onclick="accEd('')">${ICO.plus}<span class="lt"><b>Añadir cuenta</b></span></button></div>
  ${S.acc.some(isHid) ? '<p class="hint">El patrimonio total incluye las cuentas que no se muestran en el panel.</p>' : ''}`;
}
function accChart() {
  if (!$('#ca') || !window.Chart) return;
  const L = S.acc.map((a, i) => ({ n: a.name + (isHid(a) ? ' (oculta)' : ''), v: accAt(a, '9999-12-31'), c: isHid(a) ? '#8E8E93' : COL[i % COL.length] })), u = unas('9999-12-31');
  if (Math.abs(u) >= .005) L.push({ n: 'Sin asignar', v: u, c: '#8E8E93' });
  mk('ca', { type: 'bar', data: { labels: L.map(x => x.n), datasets: [{ label: 'Saldo', data: L.map(x => x.v), backgroundColor: c => { const x = L[c.dataIndex]; return x ? vg(x.v < 0 ? '#FF453A' : x.c)(c) : '#888'; } }] }, options: { plugins: { legend: { display: false } } } });
}
function accEd(id) {
  const a = S.acc.find(x => x.id === id) || { name: '', bal: '', bd: '', hid: false, res: 0 }, n = id ? S.tx.filter(t => t.acc === id).length : 0;
  modal(`<h3>${id ? 'Editar cuenta' : 'Nueva cuenta'}</h3>
  <div class="fgrid"><label class="fld full"><span>Nombre</span><input id="ean" value="${esc(a.name)}" placeholder="p. ej. Cuenta nómina" maxlength="60"></label>
  <label class="fld"><span>Saldo inicial</span><span class="am"><input id="eab" type="number" inputmode="decimal" step="0.01" value="${id ? a.bal : ''}" placeholder="0,00"><span>€</span></span></label>
  <label class="fld"><span>A fecha de</span><span class="phw" data-ph="Fecha del saldo"><input id="ead" type="date" required value="${id ? accFrom(a) : ''}"></span></label></div>
  <p class="hint">Lo que había en la cuenta ese día. A partir de ahí la app suma los movimientos. Cuando subes un extracto con saldo, se usa el saldo del banco.</p>
  <label class="swr"><span class="lt"><b>Mostrar en el panel</b><small>Si la desactivas, esta cuenta no cuenta en el patrimonio ni en las gráficas del panel (útil, por ejemplo, para la cuenta de un tercero).</small></span><input type="checkbox" class="sw" id="eah" ${a.hid ? '' : 'checked'}></label>
  <details class="adv"${resv(a) ? ' open' : ''}><summary>Dinero que ya cuentas en otra cuenta</summary>
  <p class="hint">A veces el banco muestra en esta cuenta un dinero que tú llevas apuntado en otra cuenta de la app (por ejemplo, una hucha o unos ahorros que controlas aparte). Escribe aquí esa cantidad: se restará del saldo de los extractos de esta cuenta para no contar ese dinero dos veces. Si no es tu caso, déjalo vacío.</p>
  <label class="fld"><span>Cantidad</span><span class="am"><input id="ear" type="number" inputmode="decimal" step="0.01" min="0" value="${resv(a) || ''}" placeholder="0,00"><span>€</span></span></label></details>
  <div class="bar end mdf">${id ? `<button class="bt d" style="margin-right:auto" onclick="accDel('${id}',${n})">Eliminar</button>` : ''}<button class="bt g" onclick="closeModal()">Cancelar</button><button class="bt" onclick="accOk('${id}')">Guardar</button></div>`);
}
function accOk(id) {
  const name = $('#ean').value.trim(); if (!name) return toast('Pon un nombre a la cuenta');
  if (S.acc.some(a => a.id !== id && a.name.toLowerCase() === name.toLowerCase())) return toast('Ya hay una cuenta con ese nombre');
  const a = S.acc.find(x => x.id === id) || (S.acc.push({ id: uid(), snaps: [] }), S.acc[S.acc.length - 1]);
  Object.assign(a, { name, bal: +$('#eab').value || 0, bd: $('#ead').value || a.bd || today(), hid: !$('#eah').checked, res: Math.abs(+$('#ear').value || 0) });
  closeModal(); save(); toast(id ? 'Cuenta guardada' : 'Cuenta añadida'); render();
}
async function accDel(id, n) {
  const a = S.acc.find(x => x.id === id); if (!a) return;
  const ok = await askChoice('Eliminar «' + a.name + '»', n ? `Sus ${n} movimientos no se borran: quedarán sin cuenta (los puedes asignar a otra desde Movimientos).` : 'La cuenta no tiene movimientos.', [{ label: 'Cancelar', cls: 'g', v: 0 }, { label: 'Eliminar', cls: 'd', v: 1 }]);
  if (!ok) return; S.acc = S.acc.filter(x => x.id !== id); save(); toast('Cuenta eliminada'); render();
}
/* Categorías: solo se ven al modificarlas */
function catBody() {
  if (EC) return catEd();
  if (!S.cats.length) return `<p class="st">Las categorías sirven para clasificar los movimientos y las previsiones. Puedes crear las tuyas o empezar con unas sugeridas y adaptarlas.</p><div class="bar"><button class="bt" onclick="catSug()">Usar categorías sugeridas</button><button class="bt g" onclick="catEdit()">Crear las mías</button></div>`;
  return `<p class="st" style="margin-top:0">${S.cats.map(c => `<span class="cdot" style="background:${color(c.n)}"></span>${esc(c.n)}`).join(' · ')}</p><div class="bar"><button class="bt g" onclick="catEdit()">${ICO.edit} Modificar categorías</button></div>`;
}
function catSug() { S.cats = dc(CAT0); save(); catEdit(); toast('Categorías sugeridas añadidas: cámbialas a tu gusto'); }
function catEdit() { EC = S.cats.map(c => ({ o: c.n, n: c.n, t: c.t, col: color(c.n), s: c.s.map(x => ({ o: x, n: x, col: (c.sc && c.sc[x]) || undefined })) })); AJO.add('cat'); vAj(); }
function catEd() {
  const box = (c, i) => `<div class="cbx"><div class="row">${cswatch('cc' + i, c.col, `EC[${i}].col=this.value`)}<input value="${esc(c.n)}" placeholder="Nombre" oninput="EC[${i}].n=this.value" style="font-weight:600;flex:1 1 140px"><select onchange="EC[${i}].t=this.value" title="Tipo"><option value="g"${c.t === 'g' ? ' selected' : ''}>Gasto</option><option value="i"${c.t === 'i' ? ' selected' : ''}>Ingreso</option></select><button class="ic" title="Quitar categoría" aria-label="Quitar categoría" onclick="EC.splice(${i},1);vAj()">${ICO.x}</button></div>
  <div class="csub">${c.s.map((s, j) => `<div class="row">${cswatch('cs' + i + '_' + j, s.col || c.col, `EC[${i}].s[${j}].col=this.value`)}<input value="${esc(s.n)}" placeholder="Subcategoría" oninput="EC[${i}].s[${j}].n=this.value" style="flex:1 1 120px"><button class="ic" title="Quitar subcategoría" aria-label="Quitar subcategoría" onclick="EC[${i}].s.splice(${j},1);vAj()">${ICO.x}</button></div>`).join('')}<div class="row"><input id="es${i}" placeholder="Nueva subcategoría" style="flex:1 1 120px" onkeydown="if(event.key==='Enter')addSub(${i})"><button class="bt g" onclick="addSub(${i})">Añadir</button></div></div></div>`;
  return `${EC.map(box).join('') || '<p class="st">Aún no hay categorías.</p>'}<div class="cbx add"><div class="row"><input id="nc" placeholder="Nueva categoría" style="flex:1 1 140px" onkeydown="if(event.key==='Enter')addCat()"><select id="nct" required><option value="" disabled selected hidden>Tipo</option><option value="g">Gasto</option><option value="i">Ingreso</option></select><button class="bt g" onclick="addCat()">Añadir</button></div></div>
  <div class="bar end"><button class="bt g" onclick="EC=null;vAj()">Cancelar</button><button class="bt" onclick="saveCat()">Guardar cambios</button></div><p class="hint">Al renombrar, los movimientos, previsiones y reglas se actualizan. No se puede quitar una categoría que se esté usando.</p>`;
}
function addSub(i) { const v = $('#es' + i).value.trim(); if (!v) return toast('Escribe el nombre de la subcategoría'); EC[i].s.push({ o: null, n: v }); vAj(); setTimeout(() => { const e = $('#es' + i); if (e) e.focus(); }, 0); }
function addCat() { const v = $('#nc').value.trim(), t = $('#nct').value; if (!v) return toast('Escribe el nombre de la categoría'); if (!t) return toast('Elige si es de gasto o de ingreso'); const ii = EC.findIndex(c => c.t === 'i'); EC.splice(t === 'g' && ii >= 0 ? ii : EC.length, 0, { o: null, n: v, t, col: COL[EC.length % COL.length], s: [] }); vAj(); }
/* Hogar, sincronización y seguridad: ver setup.js (syncBody, lockBody) */
/* Copia de seguridad */
function bakBody() {
  return `<p class="st" style="margin-top:0">Guarda una copia de tus datos en un archivo o recupera una. Sirve también para pasar los datos de un dispositivo a otro, o del modo local a un hogar en la nube (y al revés): exporta en uno e importa en el otro.</p>
  <div class="lst"><button class="lrow" onclick="expB()">${ICO.up}<span class="lt"><b>Exportar copia</b><small>Archivo cifrado con una contraseña que eliges tú</small></span><span class="cv">${ICO.chev}</span></button>
  <label class="lrow fl">${ICO.down}<span class="lt"><b>Importar copia</b><small>Desde un archivo exportado por esta app. Podrás unirla a tus datos o reemplazarlos</small></span><span class="cv">${ICO.chev}</span><input type="file" accept=".json,application/json" onchange="impB(this.files[0]);this.value=''"></label></div>`;
}
/* Preferencias */
const setPref = (k, v) => { PREF[k] = v; prefSave(); if (k === 'theme' || k === 'accent') applyTheme(); render(); };
function prefBody() {
  const nr = Object.keys(S.rules).length;
  return `<div class="fld"><span>Tema</span><div class="chips">${THEMES.map(([k, l]) => `<button class="chip${(PREF.theme || 'auto') === k ? ' on' : ''}" onclick="setPref('theme','${k}')">${l}</button>`).join('')}</div></div>
  <div class="fld"><span>Color principal</span><div class="acs">${Object.entries(ACCENTS).map(([k, a]) => `<button class="acb${(PREF.accent || 'azul') === k ? ' on' : ''}" style="--c:${a[0]}" onclick="setPref('accent','${k}')" title="${a[2]}" aria-label="${a[2]}"><i></i><small>${a[2]}</small></button>`).join('')}</div></div>
  <div class="fgrid"><label class="fld"><span>Pestaña al abrir la app</span><select onchange="setPref('start',this.value)">${[['panel', 'Panel'], ['mov', 'Movimientos'], ['imp', 'Añadir'], ['plan', 'Previsión'], ['notas', 'Notas']].map(([k, l]) => `<option value="${k}"${(PREF.start || 'panel') === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
  <label class="fld"><span>Inicio de las cuentas</span><input type="date" value="${base()}" onchange="if(this.value){S.cfg=Object.assign({},S.cfg,{base:this.value});save();render()}"></label></div>
  <p class="hint">Inicio de las cuentas: fecha desde la que se cuentan los movimientos de las cuentas sin saldo inicial propio.</p>
  <div class="lst"><button class="lrow" onclick="showNotes(1)">${ICO.spark}<span class="lt"><b>Notas de la versión</b><small>Novedades de cada actualización · versión ${APP_V}</small></span><span class="cv">${ICO.chev}</span></button>
  <button class="lrow" onclick="pnCfg()">${ICO.gear}<span class="lt"><b>Personalizar el panel</b><small>Indicadores, gráficos, colores y estilo</small></span><span class="cv">${ICO.chev}</span></button>
  <button class="lrow"${nr ? '' : ' disabled'} onclick="rulesForget()">${ICO.wand}<span class="lt"><b>Olvidar las reglas aprendidas</b><small>${nr ? nr + ' concepto' + (nr === 1 ? '' : 's') + ' con categoría recordada al importar' : 'No hay reglas guardadas'}</small></span></button></div>`;
}
async function rulesForget() {
  const ok = await askChoice('Olvidar reglas', 'Se borran las categorías recordadas para cada concepto. La app seguirá sugiriendo categorías a partir de los movimientos ya categorizados.', [{ label: 'Cancelar', cls: 'g', v: 0 }, { label: 'Olvidar', cls: 'd', v: 1 }]);
  if (ok) { S.rules = {}; save(); render(); toast('Reglas olvidadas'); }
}
/* Notas de la versión: se muestran solas la primera vez que se abre la app tras actualizarla */
function showNotes(all) {
  const L = all ? NOTES : NOTES.slice(0, 1), fd = d => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  modal(`<div class="vnt">${all ? '<h3>Notas de la versión</h3>' : `<span class="vnb">${ICO.spark}</span><h3>Novedades de la versión ${APP_V}</h3>`}${L.map(n => `<div class="vn">${all ? `<p class="vnh"><b>Versión ${n.v}</b><small>${fd(n.d)}</small></p>` : ''}<ul>${n.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div><div class="bar end mdf"><button class="bt" onclick="notesOk()">Entendido</button></div>`, all ? null : notesSeen);
}
/* Las novedades solo se dan por vistas al cerrarlas («Entendido» o tocando fuera). Antes se marcaban al mostrarlas y,
 * como el service worker recarga la app al instalar la versión nueva, la ventana desaparecía nada más abrirse. */
const notesSeen = () => { PREF.seenN = APP_V; prefSave(); };
function notesOk() { if ($('.vnb')) notesSeen(); closeModal(); }
function checkNotes() {
  if (PREF.seenN === APP_V || ($('#mdw') && $('.vnb'))) return;
  const used = S.tx.length || S.acc.length || S.plan.length || S.nts.length;   // quien estrena la app no ha «actualizado»
  if (used) showNotes(); else notesSeen();
}
function saveCat() {
  const pend = $('#nc') && $('#nc').value.trim(), pt = ($('#nct') && $('#nct').value) || 'g'; if (pend) { const ii = EC.findIndex(c => c.t === 'i'); EC.splice(pt === 'g' && ii >= 0 ? ii : EC.length, 0, { o: null, n: pend, t: pt, col: COL[EC.length % COL.length], s: [] }); }
  EC.forEach((c, i) => { const e = $('#es' + i), v = e && e.value.trim(); if (v) c.s.push({ o: null, n: v }); });   // subcategorías escritas sin pulsar «Añadir»
  EC.forEach(c => { c.n = String(c.n).trim(); c.s.forEach(x => x.n = String(x.n).trim()); });
  if (EC.some(c => !c.n || c.s.some(x => !x.n))) return toast('Hay categorías o subcategorías sin nombre');
  if (new Set(EC.map(c => c.n.toLowerCase())).size !== EC.length) return toast('Hay dos categorías con el mismo nombre');
  if (EC.some(c => new Set(c.s.map(x => x.n.toLowerCase())).size !== c.s.length)) return toast('Hay subcategorías repetidas dentro de una categoría');
  const mp = new Map(), used = (c, s) => S.tx.some(t => t.cat === c && (t.sub || '') === s) || S.plan.some(p => p.cat === c && (p.sub || '') === s);
  for (const oc of S.cats) {
    const nc = EC.find(c => c.o === oc.n);
    if (!nc) { if (S.tx.some(t => t.cat === oc.n) || S.plan.some(p => p.cat === oc.n)) return toast('«' + oc.n + '» se está usando y no se puede quitar'); continue; }
    mp.set(oc.n + '|', [nc.n, '']);
    for (const os of oc.s) { const ns = nc.s.find(x => x.o === os); if (!ns) { if (used(oc.n, os)) return toast('«' + os + '» se está usando y no se puede quitar'); continue; } mp.set(oc.n + '|' + os, [nc.n, ns.n]); }
  }
  const mv = o => { const m = mp.get(o.cat + '|' + (o.sub || '')); if (m) { o.cat = m[0]; o.sub = m[1]; } };
  S.tx.forEach(mv); S.plan.forEach(mv);
  const nr = {}; Object.keys(S.rules).forEach(k => { const r = S.rules[k], m = mp.get(r.cat + '|' + (r.sub || '')); if (m) nr[k] = { cat: m[0], sub: m[1] }; }); S.rules = nr;
  S.cats = EC.map(c => { const o = { n: c.n, t: c.t, col: c.col, s: c.s.map(x => x.n) }, sc = {}; c.s.forEach(x => { if (x.col && x.col.toLowerCase() !== String(c.col).toLowerCase()) sc[x.n] = x.col; }); if (Object.keys(sc).length) o.sc = sc; return o; });
  EC = null; save(); toast('Categorías guardadas'); render();
}
async function expB() {
  const pw = await askText('Contraseña para la copia', { pw: 1, newpw: 1, confirm: 1, min: 8, ok: 'Exportar', text: 'La copia se guardará cifrada. Necesitarás esta contraseña para recuperarla: guárdala en un lugar seguro.' });
  if (!pw) return;
  toast('Cifrando…');
  const f = await CR.sealBackup(pw, S);
  await downloadFile('gastos-copia-' + today() + '.json', JSON.stringify(f));
}
async function impB(file) {
  if (!file) return; let o;
  try { o = JSON.parse(await file.text()); } catch (e) { return toast('Archivo no válido'); }
  if (o && o.app === 'gastos' && o.data) {
    const pw = await askText('Contraseña de la copia', { pw: 1, text: 'La que elegiste al exportar la copia.' }); if (!pw) return;
    try { o = await CR.openBackup(pw, o); } catch (e) { return toast('Contraseña incorrecta o archivo dañado'); }
  }
  if (!o || !(Array.isArray(o.tx) || Array.isArray(o.acc))) return toast('El archivo no contiene datos de la app');
  const data = migrate(o);
  const how = await askChoice('Importar copia', `La copia tiene ${data.tx.length} movimientos, ${data.acc.length} cuentas, ${data.plan.length} previsiones y ${data.nts.length} notas.`, [{ label: 'Cancelar', cls: 'g', v: null }, { label: 'Unir con lo actual', cls: 't', v: 'merge' }, { label: 'Reemplazar lo actual', cls: 'd', v: 'replace' }]);
  if (!how) return;
  if (how === 'replace') { const now = Date.now(); lists(data).forEach(L => L.forEach(x => x.u = now)); Object.values(data.rules).forEach(r => r.u = now); data.catsU = data.cfgU = now; data.del = Object.assign({}, S.del); S = data; }
  else { const noCats = !S.cats.length; S = merge(S, data); if (noCats && data.cats.length) { S.cats = data.cats; S.catsU = Date.now(); } }   // un hogar recién creado toma las categorías de la copia
  save(); render(); toast('Datos importados: ' + data.tx.length + ' movimientos');
}
