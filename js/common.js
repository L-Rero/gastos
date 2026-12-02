/* Utilidades compartidas por las apps del hogar (Gastos y Tareas). */
/* Fecha de hoy «YYYY-MM-DD» en la hora local del dispositivo (no en UTC). */
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b => (b % 36).toString(36)).join('');
const dc = o => JSON.parse(JSON.stringify(o));
const sj = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((a, x) => (a[x] = v[x], a), {}) : v);
const noU = x => JSON.stringify(x, (k, v) => k === 'u' ? undefined : v);
const byId = (a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const toast = (m, ms) => { const e = $('#ts'); if (!e) return; e.textContent = m; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, ms || 3500); };

/* Une dos listas de elementos {id, u}: gana la versión más reciente y se respetan los borrados. */
function mergeList(a, b, del) {
  const m = new Map();
  (a||[]).forEach(x => m.set(x.id, x));
  (b||[]).forEach(y => { const x = m.get(y.id); if (!x || (y.u||0) > (x.u||0)) m.set(y.id, y); });
  return [...m.values()].filter(x => !(del[x.id] && del[x.id] >= (x.u||0)));
}

/* ───── Ventanas modales sencillas ───── */
function modal(html, onClose) {
  closeModal(); const w = document.createElement('div'); w.className = 'mdw'; w.id = 'mdw';
  w.innerHTML = `<div class="md" role="dialog" aria-modal="true">${html}</div>`;
  w.addEventListener('mousedown', e => { if (e.target === w) { closeModal(); onClose && onClose(); } });
  document.body.appendChild(w); lockBg(true); rubber(w);
  const f = w.querySelector('input,textarea,button'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 30); return w;
}
const closeModal = () => { const w = $('#mdw'); if (w) w.remove(); lockBg(false); };
/* Con una ventana abierta, el fondo no se desliza (iOS ignora overflow:hidden, así que se fija el body y se recuerda la posición) */
function lockBg(on) {
  const b = document.body;
  if (on && !b.classList.contains('mdo')) { const y = window.scrollY; b.dataset.sy = y; b.classList.add('mdo'); b.style.top = -y + 'px'; }
  else if (!on && b.classList.contains('mdo')) { const y = +b.dataset.sy || 0; b.classList.remove('mdo'); b.style.top = ''; window.scrollTo(0, y); }
}
/* Efecto rebote de goma en las ventanas: al deslizar más allá del principio o del final, la ventana se estira y vuelve */
function rubber(w) {
  const md = w.querySelector('.md'); let y0 = null, d = 0;
  const end = () => { if (y0 == null) return; y0 = null; if (d) { md.style.transition = 'transform .45s cubic-bezier(.2,.9,.3,1.2)'; md.style.transform = ''; d = 0; } };
  w.addEventListener('touchstart', e => { if (e.touches.length !== 1) return; y0 = e.touches[0].clientY; d = 0; md.style.transition = ''; }, { passive: true });
  w.addEventListener('touchmove', e => {
    if (y0 == null || e.touches.length !== 1) return;
    const sc = md.contains(e.target) ? (e.target.closest('.md, [data-scroll]') || md) : null, dy = e.touches[0].clientY - y0;
    const top = !sc || sc.scrollTop <= 0, bot = !sc || sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 1;
    if ((dy > 0 && top) || (dy < 0 && bot) || d) {
      if (e.cancelable) e.preventDefault();
      if (!d && sc) y0 = e.touches[0].clientY - (dy > 0 ? 1 : -1);   // empieza a estirar desde el borde, no desde donde empezó el gesto
      const r = e.touches[0].clientY - y0; d = r; md.style.transform = 'translateY(' + (Math.sign(r) * Math.min(90, Math.sqrt(Math.abs(r)) * 6)).toFixed(1) + 'px)';
      if ((r > 0 && !top) || (r < 0 && !bot)) { d = 0; md.style.transform = ''; }
    }
  }, { passive: false });
  w.addEventListener('touchend', end); w.addEventListener('touchcancel', end);
}
function askText(title, o) {
  o = o || {};
  return new Promise(res => {
    const w = modal(`<h3>${esc(title)}</h3>${o.text ? `<p class="st">${o.text}</p>` : ''}<input id="mq" class="w" type="${o.pw ? 'password' : 'text'}" autocomplete="${o.pw ? (o.newpw ? 'new-password' : 'current-password') : 'off'}" placeholder="${esc(o.ph||'')}">${o.confirm ? '<input id="mq2" class="w" type="password" autocomplete="new-password" placeholder="Repítela" style="margin-top:8px">' : ''}<p class="st" id="mqe"></p><div class="bar" style="justify-content:flex-end"><button class="bt g" id="mqc">Cancelar</button><button class="bt" id="mqo">${esc(o.ok||'Aceptar')}</button></div>`, () => res(null));
    const ok = () => { const v = w.querySelector('#mq').value;
      if (o.min && v.length < o.min) return w.querySelector('#mqe').textContent = 'Mínimo ' + o.min + ' caracteres.';
      if (o.confirm && v !== w.querySelector('#mq2').value) return w.querySelector('#mqe').textContent = 'Las contraseñas no coinciden.';
      closeModal(); res(v); };
    w.querySelector('#mqo').onclick = ok; w.querySelector('#mqc').onclick = () => { closeModal(); res(null); };
    w.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); }));
  });
}
function askChoice(title, text, opts) {
  return new Promise(res => {
    const w = modal(`<h3>${esc(title)}</h3><p class="st">${text}</p><div class="bar" style="justify-content:flex-end">${opts.map((o, i) => `<button class="bt ${o.cls||''}" data-i="${i}">${esc(o.label)}</button>`).join('')}</div>`, () => res(null));
    w.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { closeModal(); res(opts[+b.dataset.i].v); });
  });
}
async function downloadFile(name, text, type) {
  const blob = new Blob([text], { type: type || 'application/json' });
  try { const f = new File([blob], name, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

