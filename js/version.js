/* Versión de la app, notas de cada actualización y preferencias de este dispositivo (tema, colores, panel).
 * Al publicar: sube APP_V (1.0 → 1.1 → 1.2…; el salto a 2.0 solo cuando se pida), añade sus notas
 * al principio de NOTES y cambia VERSION en sw.js. */
const APP_V = '1.0';
const NOTES = [
  { v: '1.0', d: '2026-12-02', items: [
    'Novedades de cada actualización: se muestran la primera vez que abres la app y puedes consultarlas en Ajustes › Preferencias.',
    'Panel personalizable: con el botón del engranaje eliges qué indicadores y gráficos ver, su orden y tamaño, los colores y el estilo.',
    'Movimientos: filtros más ordenados y movimientos agrupados por día.',
    'Añadir: ahora puedes subir extractos en Excel (.xlsx) o CSV, además de en PDF. Los campos vacíos indican qué escribir.',
    'Previsión: lista más compacta. Toca una partida para editarla.',
    'Ajustes: secciones desplegables y edición de cuentas más clara. La copia de seguridad sirve para pasar los datos entre el modo local y un hogar en la nube.',
    'Nuevos temas (claro, oscuro, sepia y noche) y colores principales.',
    'Las instalaciones nuevas empiezan vacías: sin cuentas ni categorías. Hay categorías sugeridas por si quieres usarlas.',
  ] },
];

/* Preferencias de este dispositivo (no se sincronizan: cada persona elige su tema y su panel) */
const PREF = (() => { try { return JSON.parse(localStorage.getItem('gastos-prefs')) || {}; } catch (e) { return {}; } })();
const prefSave = () => { try { localStorage.setItem('gastos-prefs', JSON.stringify(PREF)); } catch (e) {} };
/* Color principal: [modo claro, modo oscuro, nombre] */
const ACCENTS = { azul: ['#007AFF', '#0A84FF', 'Azul'], indigo: ['#5856D6', '#5E5CE6', 'Índigo'], verde: ['#248A3D', '#30D158', 'Verde'], menta: ['#0C8F87', '#40C8C0', 'Menta'], naranja: ['#C93400', '#FF9F0A', 'Naranja'], frambuesa: ['#D30F45', '#FF375F', 'Frambuesa'], grafito: ['#48484A', '#AEAEB2', 'Grafito'] };
const THEMES = [['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro'], ['sepia', 'Sepia'], ['midnight', 'Noche']];
function applyTheme() {
  const r = document.documentElement, t = PREF.theme || 'auto', a = ACCENTS[PREF.accent] || ACCENTS.azul;
  if (t === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', t);
  r.style.setProperty('--acl', a[0]); r.style.setProperty('--acd', a[1]);
  const bg = getComputedStyle(document.body || r).backgroundColor;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { if (t === 'auto') { if (m.dataset.c) { m.content = m.dataset.c; m.media = m.dataset.m; } } else { if (!m.dataset.c) { m.dataset.c = m.content; m.dataset.m = m.media; } m.content = bg || m.content; m.removeAttribute('media'); } });
}
applyTheme();
