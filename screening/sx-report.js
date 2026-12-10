'use strict';
// Módulo del informe Sportax: todo va dentro de una función para no chocar con los nombres de la herramienta.
(function(){
try {
const st0 = document.createElement('style'); st0.textContent = "/* ---------- Informe Sportax ---------- */\ndialog.sxdlg{width:min(1060px,calc(100% - 24px))}\n.sx-sec{display:flex;flex-direction:column;gap:12px;padding-bottom:18px;border-bottom:1px solid var(--line)}\n.sx-sec:last-child{border-bottom:0}\n.sx-sec h3{font-size:18px;color:var(--azul)}\n:root[data-theme=\"dark\"] .sx-sec h3{color:var(--celeste)}\n@media (prefers-color-scheme: dark){ :root:not([data-theme=\"light\"]) .sx-sec h3{color:var(--celeste)} }\n.sx-more summary{cursor:pointer;font:700 15px var(--f-title);padding:6px 0}\n.sx-thumbs{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}\n.sx-thumb{flex:none;width:150px;display:flex;flex-direction:column;gap:6px;text-align:left;background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:6px;color:inherit;font:inherit;font-size:13px;cursor:pointer}\n.sx-thumb[aria-pressed=\"true\"]{border-color:var(--celeste);box-shadow:-6px 6px 0 var(--celeste-30)}\n.sx-thumb img,.sx-ti{display:block;width:100%;height:96px;object-fit:cover;border-radius:8px;background:var(--surface-2)}\n.sx-ti img{width:100%;height:96px;object-fit:cover;border-radius:8px}\n.sx-checks{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}\n.sx-group{border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--surface)}\n.sx-ghead{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.sx-gtitle{flex:2 1 220px;font-weight:700}\n.sx-gsrc{flex:1 1 180px}\n.sx-tbl{overflow-x:auto}\n.sx-tbl table{border-collapse:collapse;width:100%;min-width:720px}\n.sx-tbl th{font:700 12.5px var(--f-title);color:var(--muted);text-align:left;padding:4px}\n.sx-tbl td{padding:3px}\n.sx-tbl input{width:100%;min-height:40px;padding:6px 8px;font-size:14.5px}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n.sx-sess{display:flex;flex-direction:column;gap:10px;margin-top:6px}\n.sx-sess h3{font-size:16px;color:var(--muted)}\n.sx-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}\n.sx-pitem{display:grid;grid-template-columns:22px 84px minmax(0,1fr);gap:10px;align-items:center;padding:10px;border:1.5px solid var(--line);border-radius:12px;background:var(--surface);cursor:pointer}\n.sx-pitem:has(input:checked){border-color:var(--celeste);box-shadow:-6px 6px 0 var(--celeste-30)}\n.sx-pitem input{width:22px;height:22px;min-height:0;accent-color:var(--azul)}\n.sx-pitem .sx-ti{width:84px;height:64px}\n.sx-pitem .sx-ti img{width:84px;height:64px}\n.sx-pl{display:flex;flex-direction:column;gap:6px;align-items:flex-start;min-width:0}\n.sx-pl b{font:700 15px/1.25 var(--f-title)}\n"; document.head.appendChild(st0);
// =================== Informe Sportax para el paciente ===================
// Junta los tests de la sesión (con sus fotos y mediciones), los datos de otras herramientas
// (Kinvent, apps de ADM y fuerza…) leídos de capturas con IA y revisados a mano, unas conclusiones
// y la firma del profesional, y lo guarda como PDF con la imagen corporativa de Sportax.
// La lectura con IA solo funciona abriendo la herramienta desde Claude; fuera de Claude los datos
// de otras herramientas se escriben a mano.
const SX = { W:1240, H:1754, M:112, azul:'#144C5A', celeste:'#2BA9C7', ink:'#0B1F25', muted:'#3C4F55', line:'#C8DCE1', tint:'rgba(43,169,199,0.12)', tint2:'rgba(43,169,199,0.2)' };
const SX_LOGO = 'data:image/png;base64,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';
const SX_PROS_DEFAULT = [
  { id:'apm', name:'Antoni Pajuelo Molina', col:'62980', firma:null },
  { id:'sm', name:'Sara Mora', col:'', firma:null },
  { id:'smz', name:'Sergi Martínez', col:'', firma:null }
];
const SX_CENTER_DEFAULT = { line1:'Sportax · Centro de salud, entrenamiento y readaptación', line2:'C/ Antón Franch, 5 · sportaxplus21@gmail.com · 678 023 806' };
const SX_STATUS = { ok:'Correcto', warn:'Revisar', bad:'Prioritario' };
const sxAviso = name => `Este es un informe informativo: recoge los resultados de las pruebas realizadas en Sportax. En ningún caso pretende alterar o cambiar el plan del equipo ni la intervención de sus miembros con ${name || 'el paciente'}. No sustituye un diagnóstico médico.`;
const sxUid = () => Math.random().toString(36).slice(2, 10);


// Dentro de Claude el visor no deja descargar con un enlace: se guarda con la capacidad «downloads».
// Fuera de Claude (copia en la web, app de iOS) se usa el guardado de siempre.
const sxOrigSaveFile = saveFile;
saveFile = async function(blob, name){
  if (!Native.is && window.claude && typeof window.claude.use === 'function'){
    let dl = null;
    try { dl = await Promise.race([window.claude.use('downloads'), new Promise(r => setTimeout(() => r(null), 5000))]); } catch (e) { dl = null; }
    if (dl){
      try { await dl.save({ filename:name, data:blob }); toast('Archivo guardado.'); return 'saved'; }
      catch (e){ if (e && e.code === 'declined') return 'cancelled'; if (e && e.code === 'rate_limited'){ toast('Hay otra descarga pendiente. Inténtalo de nuevo en un momento.', true); return 'cancelled'; } console.error(e); }
    }
  }
  return sxOrigSaveFile(blob, name);
};

function sxLoadImg(src){
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('No se pudo abrir la imagen')); i.src = src; });
}
// Reduce una imagen (archivo o blob) a JPEG de como mucho `max` px de lado
async function sxShrink(blob, max = 1600, q = 0.88){
  const url = URL.createObjectURL(blob);
  try {
    const im = await sxLoadImg(url);
    const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    const dataURL = c.toDataURL('image/jpeg', q);
    const out = await new Promise(r => c.toBlob(r, 'image/jpeg', q));
    return { dataURL, blob:out, w:c.width, h:c.height };
  } finally { URL.revokeObjectURL(url); }
}
// Páginas de un PDF como imágenes (pdf.js desde el CDN; si no carga, se pide una captura)
let sxPdfjs = null;
async function sxPdfPages(file, maxPages = 4){
  if (!sxPdfjs){
    const base = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/';
    const lib = await import(base + 'pdf.min.mjs');
    lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
    sxPdfjs = lib;
  }
  const doc = await sxPdfjs.getDocument({ data:new Uint8Array(await file.arrayBuffer()) }).promise;
  const out = [];
  for (let p = 1; p <= Math.min(doc.numPages, maxPages); p++){
    const page = await doc.getPage(p), vp = page.getViewport({ scale:2 });
    const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
    await page.render({ canvasContext:c.getContext('2d'), viewport:vp }).promise;
    out.push(await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)));
  }
  return out;
}
let sxSamplePromise = null;
function sxGetSample(){
  if (!sxSamplePromise){
    sxSamplePromise = (async () => {
      try { if (!window.claude || typeof window.claude.use !== 'function') return null; return await window.claude.use('sample'); }
      catch (e) { return null; }
    })();
  }
  return sxSamplePromise;
}
async function sxGetPros(){ const p = await DB.kvGet('sxPros', null); return Array.isArray(p) && p.length ? p : JSON.parse(JSON.stringify(SX_PROS_DEFAULT)); }
async function sxGetCenter(){ return Object.assign({}, SX_CENTER_DEFAULT, await DB.kvGet('sxCenter', {}) || {}); }

// ---------- Lectura de capturas con IA ----------
const SX_READ_PROMPT = `Transcribe los resultados de pruebas de valoración física que aparecen en esta imagen (captura de pantalla o informe de Kinvent, de una app de amplitud de movimiento o de fuerza, etc.).
Devuelve SOLO un objeto JSON con esta forma exacta:
{"grupos":[{"titulo":"nombre de la prueba tal como aparece","fuente":"app o dispositivo, si se ve","fecha":"fecha de la medición, si se ve","filas":[{"parametro":"","derecha":"","izquierda":"","asimetria":"","antes":"","nota":""}]}]}
Reglas:
- Copia los números exactamente como aparecen, con coma decimal y con su unidad (kg, °, s, kg/s, %…). No calcules ni redondees nada.
- Un grupo por prueba. La primera fila de cada grupo es el valor principal (fuerza máxima, grados…).
- "asimetria": el % de asimetría si la imagen lo da. "antes": el valor previo o el cambio (por ejemplo "+20 %") si la imagen lo muestra; si no, vacío.
- "nota": solo si la imagen da un estado o referencia (por ejemplo "Normal", "Alta", "Retroceso").
- Si un valor no se ve con claridad, deja la cadena vacía. No inventes pruebas ni valores.`;
async function sxReadImage(sample, blob){
  const r = await sample.json(SX_READ_PROMPT, { images:[blob], modelTier:'complex' });
  const grupos = (r && Array.isArray(r.grupos)) ? r.grupos : [];
  return grupos.map(g => ({
    id:sxUid(), title:String(g.titulo || 'Prueba'), source:[g.fuente, g.fecha].filter(Boolean).join(' · '),
    rows:(Array.isArray(g.filas) ? g.filas : []).map(f => ({ id:sxUid(), p:String(f.parametro || ''), d:String(f.derecha || ''), i:String(f.izquierda || ''), a:String(f.asimetria || ''), prev:String(f.antes || ''), note:String(f.nota || '') }))
  }));
}

// ---------- Texto con los datos, para redactar las conclusiones ----------
function sxDataText(src, st){
  const lines = [];
  for (const e of src.entries){
    if (!entryDone(e) || !st.include[e.id]) continue;
    lines.push('Prueba: ' + src.label(e));
    for (const r of summaryRowsOf(e)) lines.push(`- ${r.name}: ${r.value}${r.status && SX_STATUS[r.status] ? ' [' + SX_STATUS[r.status] + ']' : ''}${r.text ? ' (' + r.text + ')' : ''}`);
    if (e.notes) lines.push('- Observaciones del profesional: ' + e.notes);
  }
  for (const g of st.ext){
    lines.push('Prueba: ' + g.title + (g.source ? ' (' + g.source + ')' : ''));
    for (const r of g.rows) lines.push(`- ${r.p}: derecha ${r.d || '—'}, izquierda ${r.i || '—'}${r.a ? ', asimetría ' + r.a : ''}${r.prev ? ', antes ' + r.prev : ''}${r.note ? ' [' + r.note + ']' : ''}`);
  }
  if ((src.notes || '').trim()) lines.push('Observaciones generales del profesional: ' + src.notes.trim());
  return lines.join('\n');
}
async function sxDraftConclusions(sample, src, st){
  const prompt = `Eres un readaptador deportivo que redacta un informe de valoración para el paciente y su equipo. Con estos resultados, escribe en castellano de España:
1) "hallazgo": el hallazgo principal en 1 o 2 frases.
2) "conclusiones": entre 3 y 5 frases cortas, cada una sobre un bloque (fuerza, movilidad, postura, patrón de movimiento…), nombrando el lado (derecho o izquierdo) y los valores clave.
Reglas: describe solo lo que muestran los datos; no propongas ejercicios, plan de trabajo ni tratamiento; no hagas diagnósticos médicos; usa coma decimal; tono claro y profesional.
Devuelve SOLO JSON: {"hallazgo":"...","conclusiones":["...","..."]}

Paciente: ${src.person || ''}

Resultados:
${sxDataText(src, st)}`;
  const r = await sample.json(prompt, { modelTier:'default' });
  return { hallazgo:String((r && r.hallazgo) || ''), conclusiones:(r && Array.isArray(r.conclusiones) ? r.conclusiones : []).map(String) };
}

// ---------- Dibujo del PDF ----------
function sxFit(ctx, text, maxW, size, min, fontFn){ let f = size; ctx.font = fontFn(f); while (f > min && ctx.measureText(text).width > maxW){ f -= 2; ctx.font = fontFn(f); } return f; }
function sxWrap(ctx, text, maxW){ return String(text || '').split('\n').flatMap(p => wrapLines(ctx, p, maxW)); }
function sxRound(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function sxPill(ctx, x, y, status){
  const label = SX_STATUS[status]; if (!label) return 0;
  ctx.font = RF.body(19, true); const w = ctx.measureText(label).width + 34, h = 36;
  if (status === 'bad'){ ctx.fillStyle = SX.azul; sxRound(ctx, x, y, w, h, 18); ctx.fill(); ctx.fillStyle = '#fff'; }
  else if (status === 'warn'){ ctx.fillStyle = SX.tint2; sxRound(ctx, x, y, w, h, 18); ctx.fill(); ctx.fillStyle = SX.azul; }
  else { ctx.strokeStyle = SX.celeste; ctx.lineWidth = 2.5; sxRound(ctx, x + 1, y + 1, w - 2, h - 2, 17); ctx.stroke(); ctx.fillStyle = SX.azul; }
  ctx.fillText(label, x + 17, y + 25);
  return w;
}
class SxDoc {
  constructor(meta){ this.meta = meta; this.pages = []; }
  get ctx(){ return this.c.getContext('2d'); }
  bottom(){ return SX.H - 170; }
  blank(){
    const c = document.createElement('canvas'); c.width = SX.W; c.height = SX.H;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, SX.W, SX.H); x.textBaseline = 'alphabetic';
    this.c = c; this.pages.push(c); return x;
  }
  corner(ctx, big){
    const a = big ? 360 : 188, b = big ? 220 : 110;
    ctx.fillStyle = SX.azul; ctx.beginPath(); ctx.moveTo(SX.W - a, 0); ctx.lineTo(SX.W, 0); ctx.lineTo(SX.W, a); ctx.closePath(); ctx.fill();
    ctx.fillStyle = SX.celeste; ctx.beginPath(); ctx.moveTo(SX.W - b, 0); ctx.lineTo(SX.W, 0); ctx.lineTo(SX.W, b); ctx.closePath(); ctx.fill();
  }
  page(num, title){
    const ctx = this.blank(); this.corner(ctx, false);
    this.cur = { num, title };
    ctx.fillStyle = SX.celeste; ctx.font = RF.display(34); ctx.fillText(num, SX.M, 122);
    ctx.fillStyle = SX.azul;
    const maxW = SX.W - 2 * SX.M - 120; let t = title.toUpperCase(), fs = sxFit(ctx, t, maxW, 62, 40, RF.display);
    ctx.font = RF.display(fs); while (ctx.measureText(t).width > maxW && t.length > 6) t = t.slice(0, -2).trim() + '…';
    ctx.fillText(t, SX.M, 196);
    ctx.fillStyle = SX.celeste; ctx.fillRect(SX.M, 220, SX.W - 2 * SX.M, 3);
    this.y = 254;
    return ctx;
  }
  ensure(h){ if (this.y + h > this.bottom()) this.page(this.cur.num, this.cur.title + ' (continuación)'); }
  text(t, o = {}){
    const size = o.size || 22, lh = Math.round(size * (o.lh || 1.5)), maxW = o.maxW || SX.W - 2 * SX.M, x = o.x || SX.M;
    const ctx = this.ctx; ctx.font = o.bold ? RF.body(size, true) : RF.body(size);
    for (const l of sxWrap(ctx, t, maxW)){
      this.ensure(lh); const c = this.ctx; c.font = o.bold ? RF.body(size, true) : RF.body(size); c.fillStyle = o.color || SX.ink;
      c.fillText(l, x, this.y + size); this.y += lh;
    }
    this.y += o.after ?? 10;
  }
  h3(t){ this.ensure(110); const c = this.ctx; c.fillStyle = SX.azul; c.font = RF.title(30); c.fillText(t, SX.M, this.y + 30); this.y += 50; }
  image(img, maxH, shadow = 'rgba(43,169,199,.35)'){
    const W = SX.W - 2 * SX.M - 16, iw = img.width || img.naturalWidth, ih = img.height || img.naturalHeight;
    let w = W, h = W * ih / iw; if (h > maxH){ h = maxH; w = h * iw / ih; }
    this.ensure(h + 30);
    const c = this.ctx, x = SX.M + (W - w) / 2;
    c.fillStyle = shadow; c.fillRect(x + 16, this.y + 16, w, h);
    c.drawImage(img, x, this.y, w, h);
    this.y += h + 46;
  }
  // tabla: cols [{t, w (fracción), align}], rows [{cells:[...], sub, status, bold}]
  table(cols, rows, o = {}){
    const full = SX.W - 2 * SX.M, xs = []; let acc = SX.M; cols.forEach(cl => { xs.push(acc); acc += cl.w * full; });
    const fs = o.size || 21, pillCol = o.pillCol ?? -1;
    const head = () => {
      this.ensure(60 + 60); const c = this.ctx; c.font = RF.title(19); c.fillStyle = SX.azul;
      cols.forEach((cl, i) => { const w = cl.w * full; const tx = cl.align === 'right' ? xs[i] + w - 10 - c.measureText(cl.t).width : xs[i] + 10; c.fillText(cl.t, tx, this.y + 28); });
      c.fillStyle = SX.azul; c.fillRect(SX.M, this.y + 42, full, 3); this.y += 48;
    };
    head();
    for (const r of rows){
      let c = this.ctx;
      const cells = r.cells.map((v, i) => { c.font = (i === 0 && r.bold) || (i > 0 && r.bold) ? RF.body(fs, true) : RF.body(fs); return i === pillCol ? [] : sxWrap(c, v, cols[i].w * full - 20); });
      c.font = RF.body(fs - 3); const sub = r.sub ? sxWrap(c, r.sub, cols[0].w * full - 20) : [];
      const lines = Math.max(1, ...cells.map(l => l.length));
      const h = Math.max(lines * (fs + 9) + sub.length * (fs + 4) + 22, pillCol >= 0 ? 58 : 0);
      if (this.y + h > this.bottom()){ this.page(this.cur.num, this.cur.title + ' (continuación)'); head(); }
      c = this.ctx;
      cells.forEach((ls, i) => {
        const w = cols[i].w * full; c.font = r.bold ? RF.body(fs, true) : RF.body(fs); c.fillStyle = SX.ink;
        ls.forEach((l, k) => { const tx = cols[i].align === 'right' ? xs[i] + w - 10 - c.measureText(l).width : xs[i] + 10; c.fillText(l, tx, this.y + fs + 10 + k * (fs + 9)); });
      });
      if (sub.length){ c.font = RF.body(fs - 3); c.fillStyle = SX.muted; sub.forEach((l, k) => c.fillText(l, xs[0] + 10, this.y + fs + 10 + cells[0].length * (fs + 9) + k * (fs + 4))); }
      if (pillCol >= 0 && r.status) sxPill(c, xs[pillCol] + 10, this.y + 11, r.status);
      c.fillStyle = SX.line; c.fillRect(SX.M, this.y + h - 1.5, full, 1.5);
      this.y += h;
    }
    this.y += 26;
  }
  box(label, text, dark){
    const c0 = this.ctx, W = SX.W - 2 * SX.M, pad = 30; c0.font = RF.body(23);
    const lines = sxWrap(c0, text, W - 2 * pad), h = pad * 2 + 34 + lines.length * 35;
    this.ensure(h + 20); const c = this.ctx, y = this.y;
    if (dark){ c.fillStyle = 'rgba(43,169,199,.35)'; c.fillRect(SX.M + 12, y + 12, W, h); c.fillStyle = SX.azul; c.fillRect(SX.M, y, W, h); }
    else { c.fillStyle = SX.tint; c.fillRect(SX.M, y, W, h); c.strokeStyle = SX.celeste; c.lineWidth = 2.5; c.strokeRect(SX.M, y, W, h); }
    c.fillStyle = dark ? SX.celeste : SX.azul; c.font = RF.title(21); c.fillText(label.toUpperCase(), SX.M + pad, y + pad + 20);
    c.fillStyle = dark ? '#fff' : SX.ink; c.font = RF.body(23);
    lines.forEach((l, k) => c.fillText(l, SX.M + pad, y + pad + 62 + k * 35));
    this.y += h + 36;
  }
  footers(logo){
    const n = this.pages.length;
    this.pages.forEach((p, i) => {
      if (i === 0) return;
      const c = p.getContext('2d'), y = SX.H - 120;
      c.fillStyle = SX.line; c.fillRect(SX.M, y, SX.W - 2 * SX.M, 2);
      c.fillStyle = SX.muted; c.font = RF.body(19);
      c.fillText(`${this.meta.patient} · Valoración ${this.meta.date} · Página ${i + 1} de ${n}`, SX.M, y + 48);
      if (logo){ const w = 234, h = w * logo.naturalHeight / logo.naturalWidth; c.drawImage(logo, SX.W - SX.M - w, y + 14, w, h); }
    });
    return this.pages;
  }
}
async function sxCover(doc, m, logo, photo, center){
  const ctx = doc.blank(); doc.corner(ctx, true);
  ctx.fillStyle = 'rgba(43,169,199,0.3)'; ctx.beginPath(); ctx.moveTo(0, SX.H - 140 - 340); ctx.lineTo(0, SX.H - 140); ctx.lineTo(340, SX.H - 140); ctx.closePath(); ctx.fill();
  if (logo){ const w = 620, h = w * logo.naturalHeight / logo.naturalWidth; ctx.drawImage(logo, (SX.W - w) / 2, 100, w, h); }
  const top = 390, M = SX.M;
  const portrait = photo && (photo.height || photo.naturalHeight) > (photo.width || photo.naturalWidth);
  const textW = portrait ? SX.W - 2 * M - 500 - 60 : SX.W - 2 * M;
  let y = top;
  ctx.fillStyle = SX.azul;
  if (!portrait){ ctx.font = RF.display(sxFit(ctx, 'INFORME DE VALORACIÓN', textW, 92, 48, RF.display)); ctx.fillText('INFORME DE VALORACIÓN', M, y + 86); y += 110; }
  else { ctx.font = RF.display(sxFit(ctx, 'VALORACIÓN', textW, 82, 40, RF.display)); ['INFORME DE', 'VALORACIÓN'].forEach((t, k) => ctx.fillText(t, M, y + 80 + k * 86)); y += 196; }
  if (photo && !portrait){
    const W = SX.W - 2 * M, iw = photo.width || photo.naturalWidth, ih = photo.height || photo.naturalHeight; let h = W * ih / iw; const w = h > 560 ? 560 * iw / ih : W; h = Math.min(h, 560);
    ctx.fillStyle = 'rgba(43,169,199,0.35)'; ctx.fillRect(M + (W - w) / 2 + 20, y + 30, w, h);
    ctx.drawImage(photo, M + (W - w) / 2, y + 10, w, h); y += h + 60;
  }
  if (photo && portrait){
    const w = 500, iw = photo.width || photo.naturalWidth, ih = photo.height || photo.naturalHeight, h = Math.min(800, w * ih / iw), sw = Math.min(iw, ih * w / h);
    ctx.fillStyle = 'rgba(43,169,199,0.35)'; ctx.fillRect(SX.W - M - w + 22, top + 22, w, h);
    ctx.drawImage(photo, (iw - sw) / 2, 0, sw, sw * h / w, SX.W - M - w, top, w, h);
  }
  ctx.fillStyle = SX.celeste; ctx.fillRect(M, y + 10, textW, 3); y += 52;
  ctx.font = RF.title(20); ctx.fillStyle = SX.celeste; ctx.fillText('PACIENTE', M, y); y += 14;
  ctx.font = RF.title(50); ctx.fillStyle = SX.azul;
  sxWrap(ctx, m.patient, textW).forEach(l => { ctx.fillText(l, M, y + 50); y += 60; }); y += 26;
  const fields = [['FECHA DE VALORACIÓN', m.date]];
  if (m.birth) fields.unshift(['FECHA DE NACIMIENTO', m.birth]);
  if (m.ref) fields.push(['VALORACIÓN DE REFERENCIA', m.ref]);
  fields.push(['PROFESIONAL', m.pro, m.col ? 'Col. nº ' + m.col : '']);
  const cols = portrait ? 1 : 2, cw = textW / cols;
  fields.forEach((f, k) => {
    const x = M + (k % cols) * cw, yy = y + Math.floor(k / cols) * 96;
    ctx.fillStyle = SX.azul; ctx.font = RF.body(19, true); ctx.fillText(f[0], x, yy);
    ctx.fillStyle = SX.ink; ctx.font = RF.body(25); ctx.fillText(f[1] || '', x, yy + 34);
    if (f[2]){ ctx.fillStyle = SX.muted; ctx.font = RF.body(20); ctx.fillText(f[2], x, yy + 62); }
  });
  ctx.fillStyle = SX.azul; ctx.fillRect(0, SX.H - 140, SX.W, 140);
  ctx.fillStyle = '#fff'; ctx.font = RF.title(sxFit(ctx, center.line1 || '', SX.W - 2 * M, 24, 16, RF.title)); ctx.fillText(center.line1 || '', M, SX.H - 80);
  ctx.font = RF.body(sxFit(ctx, center.line2 || '', SX.W - 2 * M, 21, 14, RF.body)); ctx.fillText(center.line2 || '', M, SX.H - 42);
}

async function sxBuildPdf(src, st){
  toast('Preparando el informe Sportax…');
  const pros = await sxGetPros(), center = await sxGetCenter();
  const pro = pros.find(p => p.id === st.proId) || pros[0];
  const logo = await sxLoadImg(SX_LOGO).catch(() => (App.settings.pro && App.settings.pro.logo) ? sxLoadImg(App.settings.pro.logo).catch(() => null) : null);
  const entries = src.entries.filter(e => entryDone(e) && st.include[e.id]);
  let photo = null;
  if (st.cover) photo = await sxLoadImg(st.cover).catch(() => null);
  else if (st.coverEntry){ const e = src.entries.find(x => x.id === st.coverEntry); if (e) photo = await entryImage(e, 1600).catch(() => null); }
  const dISO = st.date || src.date;
  const meta = { patient:(src.person || '').trim(), date:fmtDate(dISO), birth:(st.birth || '').trim(), ref:(st.ref || '').trim(), pro:pro ? pro.name : '', col:pro ? pro.col : '' };
  const doc = new SxDoc(meta);
  await sxCover(doc, meta, logo, photo, center);
  let sec = 0; const num = () => String(++sec).padStart(2, '0');

  // Resumen
  doc.page(num(), 'Resumen de resultados');
  doc.text(`Valoración realizada el ${meta.date} en Sportax.${meta.ref ? ' Valoración de referencia: ' + meta.ref + '.' : ''}`, { size:21, color:SX.muted, after:22 });
  if ((st.hallazgo || '').trim()) doc.box('Hallazgo principal', st.hallazgo.trim(), true);
  const sumRows = [];
  for (const e of entries) for (const r of summaryRowsOf(e)) if (r.status === 'warn' || r.status === 'bad') sumRows.push({ cells:[src.label(e) + ' · ' + r.name, r.value, ''], status:r.status });
  for (const g of st.ext){ const r = g.rows[0]; if (r) sumRows.push({ cells:[g.title + (r.p ? ' · ' + r.p : ''), [r.d && 'D ' + r.d, r.i && 'I ' + r.i].filter(Boolean).join(' · ') + (r.a ? ' (' + r.a + ')' : ''), ''], status:null }); }
  if (sumRows.length){ doc.h3(entries.length ? 'Puntos a revisar y otras mediciones' : 'Mediciones'); doc.table([{ t:'Prueba', w:0.46 }, { t:'Valor', w:0.36, align:'right' }, { t:'Estado', w:0.18 }], sumRows, { pillCol:2 }); }
  else if (entries.length) doc.text('Todas las mediciones de la herramienta están dentro de referencia.', { size:22 });

  // Un test por página, con la foto entera
  if (entries.length){
    const n = num();
    for (const e of entries){
      doc.page(n, src.label(e));
      const rows = summaryRowsOf(e), img = await entryImage(e, 1600).catch(() => null);
      const rowsH = 60 + rows.length * 76 + (e.notes ? 120 : 0);
      if (img) doc.image(img, Math.max(520, Math.min(860, doc.bottom() - doc.y - rowsH - 60)));
      if (rows.length) doc.table([{ t:'Medida', w:0.55 }, { t:'Valor', w:0.22, align:'right' }, { t:'Estado', w:0.23 }], rows.map(r => ({ cells:[r.name, r.value, ''], sub:r.text, status:SX_STATUS[r.status] ? r.status : null })), { pillCol:2 });
      if (e.notes) doc.box('Observaciones', e.notes, false);
    }
  }
  // Datos de otras herramientas
  if (st.ext.length){
    doc.page(num(), entries.length ? 'Otras mediciones' : 'Mediciones');
    for (const g of st.ext){
      doc.h3(g.title);
      if (g.source) doc.text(g.source, { size:19, color:SX.muted, after:6 });
      doc.table([{ t:'Parámetro', w:0.3 }, { t:'Derecha', w:0.16, align:'right' }, { t:'Izquierda', w:0.16, align:'right' }, { t:'Asimetría', w:0.14, align:'right' }, { t:'Antes / cambio', w:0.24, align:'right' }],
        g.rows.map((r, k) => ({ cells:[r.p, r.d, r.i, r.a, r.prev], sub:r.note, bold:k === 0 })), { size:20 });
    }
  }
  // Conclusiones, aviso y firma
  doc.page(num(), 'Conclusiones');
  const concl = String(st.conclusiones || '').split('\n').map(x => x.replace(/^[-–•\s]+/, '').trim()).filter(Boolean);
  for (const l of concl){
    const c0 = doc.ctx; c0.font = RF.body(23); const lines = sxWrap(c0, l, SX.W - 2 * SX.M - 34);
    doc.ensure(lines.length * 35 + 18); const c = doc.ctx;
    c.fillStyle = SX.celeste; c.font = RF.title(26); c.fillText('–', SX.M, doc.y + 25);
    c.fillStyle = SX.ink; c.font = RF.body(23); lines.forEach((t, k) => c.fillText(t, SX.M + 34, doc.y + 25 + k * 35));
    doc.y += lines.length * 35 + 18;
  }
  doc.y += 20;
  doc.box('Carácter de este informe', (st.aviso || '').trim() || sxAviso(sxFirstName(src.person)), false);
  doc.ensure(230);
  { const c = doc.ctx, x = SX.W - SX.M - 470; let y = doc.y + 20;
    if (pro && pro.firma){ const f = await sxLoadImg(pro.firma).catch(() => null); if (f){ const h = 110, w = Math.min(420, h * f.naturalWidth / f.naturalHeight); doc.ctx.drawImage(f, x, y, w, h); } }
    y += 120; const cc = doc.ctx; cc.fillStyle = SX.azul; cc.fillRect(x, y, 470, 2);
    cc.font = RF.body(24, true); cc.fillText(meta.pro, x, y + 40);
    if (meta.col){ cc.fillStyle = SX.muted; cc.font = RF.body(20); cc.fillText('Col. nº ' + meta.col, x, y + 70); }
    doc.y = y + 90; }
  const pages = doc.footers(logo);
  const blob = pdfFromCanvases(pages);
  const r = await saveFile(blob, `informe_sportax_${slug(meta.patient || 'paciente')}_${dISO}.pdf`);
  if (r === 'downloaded') toast('Informe guardado en tu carpeta de descargas.');
}
function sxFirstName(n){ const p = String(n || '').trim().split(/\s+/); return p[0] || ''; }

// ---------- Pantalla del informe ----------
// Origen del informe a partir de una sesión (botón del resumen)
function sxFromSession(s){
  return { person:s.person || '', date:s.date, notes:s.notes || '', entries:s.entries, label:e => e.label,
    state:s.sxReport || null, save:st => { s.sxReport = st; saveSession(); } };
}
async function sportaxReportDialog(src){
  if (!src.label){
    const s = src; src = sxFromSession(s);
    if (!(s.person || '').trim()){ toast('Escribe el nombre de la persona antes de hacer el informe.', true); const f = $('#sPerson'); if (f){ f.focus(); f.scrollIntoView({ block:'center' }); } return; }
  }
  const done = src.entries.filter(entryDone);
  const st = Object.assign({ proId:'apm', cover:null, coverEntry:null, birth:'', ref:'', date:'', include:{}, ext:[], hallazgo:'', conclusiones:'', aviso:'' }, src.state || {});
  st.date = '';
  if (src.birth && !st.birth) st.birth = src.birth;
  done.forEach(e => { if (st.include[e.id] == null) st.include[e.id] = true; });
  if (st.coverEntry && !done.find(e => e.id === st.coverEntry)) st.coverEntry = null;
  if (!st.cover && !st.coverEntry && done[0]) st.coverEntry = done[0].id;
  if (!st.aviso) st.aviso = sxAviso(sxFirstName(src.person));
  let pros = await sxGetPros(), center = await sxGetCenter();
  if (!pros.find(p => p.id === st.proId)) st.proId = pros[0].id;
  const save = () => src.save(st);
  const d = $('#formDlg'); d.className = 'wide sxdlg';
  let sample = null, busy = false;
  const thumbs = new Map();
  const extHTML = () => st.ext.length ? st.ext.map(g => `<div class="sx-group" data-g="${g.id}">
      <div class="sx-ghead"><input class="sx-gtitle" data-gf="title" value="${esc(g.title)}" aria-label="Nombre de la prueba"><input class="sx-gsrc" data-gf="source" value="${esc(g.source || '')}" placeholder="Fuente y fecha" aria-label="Fuente y fecha"><button class="linkbtn danger" data-gdel="${g.id}">Quitar</button></div>
      <div class="sx-tbl"><table><thead><tr><th>Parámetro</th><th>Derecha</th><th>Izquierda</th><th>Asimetría</th><th>Antes / cambio</th><th>Nota</th><th><span class="sr">Quitar</span></th></tr></thead><tbody>
      ${g.rows.map(r => `<tr data-r="${r.id}">${['p','d','i','a','prev','note'].map(k => `<td><input data-rf="${k}" value="${esc(r[k] || '')}" aria-label="${k}"></td>`).join('')}<td><button class="btn secondary small icon" data-rdel="${r.id}" aria-label="Quitar fila">×</button></td></tr>`).join('')}
      </tbody></table></div><button class="linkbtn" data-radd="${g.id}">+ Añadir fila</button></div>`).join('') : '<p class="small">Todavía no hay datos de otras herramientas.</p>';
  const prosHTML = () => pros.map(p => `<div class="ed-row" data-pro="${p.id}"><input class="grow" data-pf="name" value="${esc(p.name)}" placeholder="Nombre y apellidos" aria-label="Nombre"><input data-pf="col" value="${esc(p.col || '')}" placeholder="Nº colegiado" aria-label="Número de colegiado" style="width:150px">
      ${p.firma ? `<img src="${p.firma}" alt="Firma de ${esc(p.name)}" style="height:40px;background:#fff;border-radius:6px">` : ''}<label class="btn secondary small">${p.firma ? 'Cambiar firma' : 'Subir firma'}<input type="file" accept="image/*" data-pfirma="${p.id}" hidden></label>
      ${pros.length > 1 ? `<button class="linkbtn danger" data-pdel="${p.id}">Quitar</button>` : ''}</div>`).join('');
  const paint = () => {
    const sc = d.querySelector('.dlg-body') ? d.querySelector('.dlg-body').scrollTop : 0;
    d.innerHTML = `<div class="dlg"><div class="dlg-head"><h2>Informe Sportax · ${esc(src.person)}</h2><button class="btn secondary icon" data-close aria-label="Cerrar">${I.close}</button></div>
    <div class="dlg-body">
      <section class="sx-sec"><h3>1. Datos del informe</h3>
        <div class="form">
          <label>Profesional que firma<select id="sxPro">${pros.map(p => `<option value="${p.id}"${p.id === st.proId ? ' selected' : ''}>${esc(p.name)}${p.col ? ' · Col. ' + esc(p.col) : ''}</option>`).join('')}</select></label>
          <label>Fecha de nacimiento<input id="sxBirth" value="${esc(st.birth)}" placeholder="03/02/2005 (21 años)"></label>
          <label>Fecha de la valoración<input type="date" id="sxDate" value="${esc(st.date || src.date || '')}"></label>
          <label class="full">Valoración de referencia (opcional)<input id="sxRef" value="${esc(st.ref)}" placeholder="Junio – julio de 2026"></label>
        </div>
        <details class="sx-more"><summary>Profesionales, firmas y pie de portada</summary>
          <div class="ed-list" style="margin-top:10px">${prosHTML()}</div>
          <button class="linkbtn" data-padd>+ Añadir profesional</button>
          <div class="form" style="margin-top:10px"><label class="full">Pie de portada (línea 1)<input id="sxC1" value="${esc(center.line1)}"></label><label class="full">Pie de portada (línea 2)<input id="sxC2" value="${esc(center.line2)}"></label></div>
        </details>
      </section>
      <section class="sx-sec"><h3>2. Foto de portada</h3>
        <div class="sx-thumbs">
          ${st.cover ? `<button class="sx-thumb" aria-pressed="true"><img src="${st.cover}" alt="Foto subida"><span>Foto subida</span></button>` : ''}
          ${done.map(e => `<button class="sx-thumb" data-cov="${e.id}" aria-pressed="${!st.cover && st.coverEntry === e.id}"><span class="sx-ti" data-thumb="${e.id}"></span><span>${esc(src.label(e))}</span></button>`).join('')}
        </div>
        <label class="btn secondary small" style="align-self:flex-start">${I.upload}Subir otra foto<input type="file" accept="image/*" id="sxCoverFile" hidden></label>
      </section>
      <section class="sx-sec"${done.length ? '' : ' hidden'}><h3>3. Tests que salen en el informe</h3>
        ${done.length ? `<div class="sx-checks">${done.map(e => `<label class="check"><input type="checkbox" data-inc="${e.id}"${st.include[e.id] ? ' checked' : ''}>${esc(src.label(e))}</label>`).join('')}</div><p class="small">Cada test sale en su propia página con la foto completa y sus mediciones.</p>` : '<p class="small">No hay tests hechos.</p>'}
      </section>
      <section class="sx-sec"><h3>4. Datos de otras herramientas</h3>
        <p class="small" id="sxAiNote">Sube capturas o PDF de Kinvent, de la app de ADM y fuerza, etc. La IA lee los valores y tú los revisas antes de generar el informe.</p>
        <div class="toolbar-row"><label class="btn small" id="sxUpBtn">${I.upload}Subir capturas o PDF<input type="file" accept="image/*,application/pdf" multiple id="sxExtFiles" hidden></label><button class="btn secondary small" data-gadd>+ Añadir prueba a mano</button><span class="small" id="sxStatus" role="status"></span></div>
        <div id="sxExt">${extHTML()}</div>
      </section>
      <section class="sx-sec"><h3>5. Conclusiones</h3>
        <div class="toolbar-row"><button class="btn secondary small" id="sxDraft">Redactar con IA</button><span class="small">Revísalas siempre antes de generar el informe.</span></div>
        <label class="field">Hallazgo principal<textarea id="sxHall" rows="3">${esc(st.hallazgo)}</textarea></label>
        <label class="field">Conclusiones (una por línea)<textarea id="sxConc" rows="6">${esc(st.conclusiones)}</textarea></label>
        <label class="field">Aviso: carácter del informe<textarea id="sxAviso" rows="3">${esc(st.aviso)}</textarea></label>
      </section>
    </div>
    <div class="dlg-foot"><button class="btn secondary" data-close>Cerrar</button><button class="btn" id="sxMake">${I.doc}Generar PDF</button></div></div>`;
    const body = d.querySelector('.dlg-body'); if (body) body.scrollTop = sc;
    d.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { save(); d.close(); d.className = ''; });
    for (const e of done){
      const box = d.querySelector(`[data-thumb="${e.id}"]`); if (!box) continue;
      if (thumbs.has(e.id)) box.appendChild(thumbs.get(e.id).cloneNode(true));
      else entryImage(e, 360).then(im => { if (!im) return; let node = im; if (im.tagName === 'CANVAS'){ const i2 = new Image(); i2.src = im.toDataURL('image/jpeg', 0.8); node = i2; } node.alt = ''; thumbs.set(e.id, node); if (box.isConnected) box.appendChild(node.cloneNode(true)); }).catch(() => {});
    }
    if (sample === null) { $('#sxDraft').disabled = true; }
    wire();
  };
  const setStatus = t => { const el = $('#sxStatus'); if (el) el.textContent = t; };
  const findG = id => st.ext.find(g => g.id === id);
  const wire = () => {
    $('#sxPro').onchange = ev => { st.proId = ev.target.value; save(); };
    $('#sxBirth').oninput = ev => { st.birth = ev.target.value; save(); };
    $('#sxDate').onchange = ev => { st.date = ev.target.value; save(); };
    $('#sxRef').oninput = ev => { st.ref = ev.target.value; save(); };
    $('#sxHall').oninput = ev => { st.hallazgo = ev.target.value; save(); };
    $('#sxConc').oninput = ev => { st.conclusiones = ev.target.value; save(); };
    $('#sxAviso').oninput = ev => { st.aviso = ev.target.value; save(); };
    $('#sxC1').oninput = ev => { center.line1 = ev.target.value; DB.kvSet('sxCenter', center); };
    $('#sxC2').oninput = ev => { center.line2 = ev.target.value; DB.kvSet('sxCenter', center); };
    d.querySelectorAll('[data-inc]').forEach(b => b.onchange = () => { st.include[b.dataset.inc] = b.checked; save(); });
    d.querySelectorAll('[data-cov]').forEach(b => b.onclick = () => { st.cover = null; st.coverEntry = b.dataset.cov; save(); paint(); });
    $('#sxCoverFile').onchange = async ev => { const f = ev.target.files[0]; if (!f) return; const r = await sxShrink(f, 1400); st.cover = r.dataURL; save(); paint(); };
    // profesionales
    d.querySelectorAll('[data-pro]').forEach(row => {
      const p = pros.find(x => x.id === row.dataset.pro);
      row.querySelectorAll('[data-pf]').forEach(inp => inp.oninput = () => { p[inp.dataset.pf] = inp.value; DB.kvSet('sxPros', pros); });
      row.querySelectorAll('[data-pf]').forEach(inp => inp.onchange = () => paint());
    });
    d.querySelectorAll('[data-pfirma]').forEach(inp => inp.onchange = async () => { const f = inp.files[0]; if (!f) return; const p = pros.find(x => x.id === inp.dataset.pfirma); const c = await sxShrink(f, 900, 0.92); p.firma = c.dataURL; await DB.kvSet('sxPros', pros); paint(); });
    d.querySelectorAll('[data-pdel]').forEach(b => b.onclick = async () => { if (!await ask('¿Quitar a este profesional de la lista?', 'Quitar', true)) return paint(); pros = pros.filter(p => p.id !== b.dataset.pdel); await DB.kvSet('sxPros', pros); if (!pros.find(p => p.id === st.proId)) st.proId = pros[0].id; paint(); });
    const padd = d.querySelector('[data-padd]'); if (padd) padd.onclick = async () => { pros.push({ id:sxUid(), name:'', col:'', firma:null }); await DB.kvSet('sxPros', pros); paint(); };
    // datos externos
    d.querySelectorAll('[data-g]').forEach(gEl => {
      const g = findG(gEl.dataset.g);
      gEl.querySelectorAll('[data-gf]').forEach(inp => inp.oninput = () => { g[inp.dataset.gf] = inp.value; save(); });
      gEl.querySelectorAll('[data-r]').forEach(tr => { const r = g.rows.find(x => x.id === tr.dataset.r); tr.querySelectorAll('[data-rf]').forEach(inp => inp.oninput = () => { r[inp.dataset.rf] = inp.value; save(); }); });
      gEl.querySelectorAll('[data-rdel]').forEach(b => b.onclick = () => { g.rows = g.rows.filter(r => r.id !== b.dataset.rdel); save(); paint(); });
      gEl.querySelectorAll('[data-radd]').forEach(b => b.onclick = () => { g.rows.push({ id:sxUid(), p:'', d:'', i:'', a:'', prev:'', note:'' }); save(); paint(); });
    });
    d.querySelectorAll('[data-gdel]').forEach(b => b.onclick = async () => { if (!await ask('¿Quitar esta prueba del informe?', 'Quitar', true)) return paint(); st.ext = st.ext.filter(g => g.id !== b.dataset.gdel); save(); paint(); });
    d.querySelector('[data-gadd]').onclick = () => { st.ext.push({ id:sxUid(), title:'Nueva prueba', source:'', rows:[{ id:sxUid(), p:'', d:'', i:'', a:'', prev:'', note:'' }] }); save(); paint(); };
    $('#sxExtFiles').onchange = async ev => {
      const files = [...ev.target.files]; ev.target.value = ''; if (!files.length || busy) return;
      if (!sample){ toast('La lectura con IA solo funciona abriendo la herramienta desde Claude. Añade los valores a mano con «Añadir prueba a mano».', true); return; }
      busy = true; let n = 0, fail = 0;
      try {
        const imgs = [];
        for (const f of files){
          if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)){
            try { imgs.push(...await sxPdfPages(f)); } catch (err){ console.error(err); fail++; toast('No he podido abrir el PDF «' + f.name + '». Sube una captura de pantalla.', true); }
          } else imgs.push(f);
        }
        for (const b of imgs){
          n++; setStatus(`Leyendo ${n} de ${imgs.length}…`);
          try { const small = await sxShrink(b, 1800); const grupos = await sxReadImage(sample, small.blob); st.ext.push(...grupos); save(); }
          catch (err){ console.error(err); fail++; if (err && err.code === 'rate_limited'){ toast('Demasiadas lecturas seguidas. Espera un momento y vuelve a intentarlo.', true); break; } if (err && err.code === 'not_granted'){ toast('No se ha dado permiso para usar la IA.', true); break; } }
        }
      } finally { busy = false; }
      paint(); setStatus(fail ? `${fail} sin leer. Revisa y completa a mano.` : 'Hecho. Revisa los valores con la captura delante.');
    };
    $('#sxDraft').onclick = async () => {
      if (!sample || busy) return; busy = true; const b = $('#sxDraft'); b.disabled = true; b.textContent = 'Redactando…';
      try { const r = await sxDraftConclusions(sample, src, st); st.hallazgo = r.hallazgo; st.conclusiones = r.conclusiones.join('\n'); save(); paint(); toast('Conclusiones redactadas. Revísalas antes de generar el informe.'); }
      catch (err){ console.error(err); toast('No se han podido redactar: ' + ((err && err.message) || err), true); b.disabled = false; b.textContent = 'Redactar con IA'; }
      finally { busy = false; }
    };
    $('#sxMake').onclick = async () => {
      const b = $('#sxMake'); b.disabled = true;
      try { save(); await sxBuildPdf(src, st); }
      catch (err){ console.error(err); toast('No se ha podido crear el informe: ' + ((err && err.message) || err), true); }
      finally { b.disabled = false; }
    };
  };
  paint(); d.showModal();
  sxGetSample().then(sm => {
    sample = sm;
    if (!d.open) return;
    const draft = $('#sxDraft'); if (draft) draft.disabled = !sm;
    if (!sm){ const n = $('#sxAiNote'); if (n) n.textContent = 'Aquí no está disponible la lectura con IA (solo funciona abriendo la herramienta desde Claude). Añade los datos de otras herramientas a mano con «Añadir prueba a mano».'; }
  });
}


// ---------- Apartado «Informes»: elegir paciente y tests de cualquier sesión ----------
const sxPick = { key:null, ids:null };
function sxPatientName(p){ return p ? (p.name || p.nombre || [p.firstName, p.lastName].filter(Boolean).join(' ') || '') : ''; }
function sxPatientBirth(p){
  if (!p) return '';
  const v = p.birth || p.birthDate || p.birthdate || p.dob || p.nacimiento || p.fechaNacimiento || '';
  if (!v) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(String(v))){ const [y, m, d] = String(v).slice(0, 10).split('-'); const age = Math.floor((Date.now() - new Date(+y, +m - 1, +d)) / 31557600000); return `${d}/${m}/${y}${age > 0 && age < 120 ? ' (' + age + ' años)' : ''}`; }
  return String(v);
}
const sxToday = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
async function renderSxInforme(){
  App.session = null;
  const sessions = (await DB.all('sessions')).filter(s => (s.entries || []).some(entryDone));
  const groups = new Map();
  const add = (key, name, p) => { if (!groups.has(key)) groups.set(key, { key, name, patient:p, sessions:[] }); return groups.get(key); };
  // todos los pacientes guardados, tengan o no tests hechos
  for (const p of App.patients){ const name = sxPatientName(p).trim(); if (name) add(p.id, name, p); }
  for (const s of sessions){
    const p = App.patients.find(x => x.id === s.patientId) || null;
    const name = (sxPatientName(p) || s.person || 'Sin nombre').trim();
    add(s.patientId || ('n:' + name.toLowerCase()), name, p).sessions.push(s);
  }
  const list = [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  list.forEach(g => g.sessions.sort((a, b) => String(b.date).localeCompare(String(a.date))));
  if (sxPick.key !== '__new' && (!sxPick.key || !groups.has(sxPick.key))){ sxPick.key = list[0] ? list[0].key : '__new'; sxPick.ids = null; }
  const isNew = sxPick.key === '__new';
  const g = isNew ? { key:'n:' + (sxPick.newName || '').trim().toLowerCase(), name:(sxPick.newName || '').trim(), patient:null, sessions:[] } : groups.get(sxPick.key);
  if (!sxPick.ids){ sxPick.ids = new Set(); if (g.sessions[0]) g.sessions[0].entries.filter(entryDone).forEach(e => sxPick.ids.add(e.id)); }
  const opts = list.map(x => `<option value="${esc(x.key)}"${x.key === sxPick.key ? ' selected' : ''}>${esc(x.name)}${x.sessions.length ? ' · ' + x.sessions.length + ' análisis' : ''}</option>`).join('') + `<option value="__new"${isNew ? ' selected' : ''}>Otra persona (escribir el nombre)</option>`;
  let h = `<div class="section"><div class="head"><h2>Paciente</h2></div>
      <div class="toolbar-row" style="max-width:820px"><label class="field" style="flex:1 1 280px"><span class="sr">Paciente</span><select id="sxPat">${opts}</select></label>
      ${isNew ? `<label class="field" style="flex:1 1 280px"><span class="sr">Nombre y apellidos</span><input id="sxNewName" autocomplete="off" placeholder="Nombre y apellidos" value="${esc(sxPick.newName || '')}"></label>` : ''}</div></div>
    <div class="section"><div class="head"><h2>Tests de la herramienta <span class="small" style="font-weight:400">(opcional)</span></h2>${g.sessions.length ? '<button class="linkbtn" data-sxall="1">Seleccionar todos</button><button class="linkbtn" data-sxall="0">Ninguno</button>' : ''}</div>
    ${g.sessions.length ? g.sessions.map(s => `<div class="sx-sess"><h3>${esc(fmtDate(s.date))}${s.name ? ' · ' + esc(s.name) : ''}</h3>
        <div class="sx-pick">${s.entries.filter(entryDone).map(e => { const st = entryStatus(e); return `<label class="sx-pitem"><input type="checkbox" data-sxe="${e.id}"${sxPick.ids.has(e.id) ? ' checked' : ''}><span class="sx-ti" data-sxthumb="${e.id}"></span><span class="sx-pl"><b>${esc(e.label)}</b><span class="chip ${st.s}">${esc(st.s === 'ok' ? 'Sin alertas' : st.label)}</span></span></label>`; }).join('')}</div></div>`).join('')
      : `<div class="panel" style="padding:16px"><p>${isNew ? 'Para una persona nueva' : 'Este paciente no tiene tests hechos en la herramienta'}: puedes hacer el informe solo con datos de fuerza o movilidad (capturas o PDF de Kinvent, de la app de ADM…) en el paso siguiente.</p></div>`}
    </div>
    <div class="stickybar"><span class="info" id="sxCount"></span><button class="btn" id="sxGo">${I.doc}Preparar informe</button></div>`;
  mount(bandHTML({ back:{ href:'#/', label:'Inicio' }, title:'Informe Sportax', sub:'Elige el paciente y, si quieres, los tests de la herramienta.' }) + `<main class="view">${h}</main>`);
  const count = () => { const n = sxPick.ids.size; $('#sxCount').textContent = n ? (n === 1 ? '1 test seleccionado' : n + ' tests seleccionados') : 'Sin tests de la herramienta: solo datos de fuerza o movilidad'; $('#sxGo').disabled = isNew && !(sxPick.newName || '').trim(); };
  count();
  $('#sxPat').onchange = ev => { sxPick.key = ev.target.value; sxPick.ids = null; renderSxInforme(); };
  const nn = $('#sxNewName'); if (nn){ nn.oninput = () => { sxPick.newName = nn.value; count(); }; if (!sxPick.newName) nn.focus(); }
  $('#app').querySelectorAll('[data-sxe]').forEach(c => c.onchange = () => { if (c.checked) sxPick.ids.add(c.dataset.sxe); else sxPick.ids.delete(c.dataset.sxe); count(); });
  $('#app').querySelectorAll('[data-sxall]').forEach(b => b.onclick = () => { const on = b.dataset.sxall === '1'; $('#app').querySelectorAll('[data-sxe]').forEach(c => { c.checked = on; if (on) sxPick.ids.add(c.dataset.sxe); else sxPick.ids.delete(c.dataset.sxe); }); count(); });
  $('#sxGo').onclick = async () => {
    const name = isNew ? (sxPick.newName || '').trim() : g.name;
    if (!name){ toast('Escribe el nombre de la persona.', true); return; }
    const chosen = [], dateOf = new Map();
    for (const s of g.sessions) for (const e of s.entries) if (sxPick.ids.has(e.id) && entryDone(e)){ chosen.push(e); dateOf.set(e.id, s.date); }
    const dates = [...new Set(chosen.map(e => dateOf.get(e.id)))].sort();
    const multi = dates.length > 1;
    const draftKey = 'sxDraft:' + (isNew ? 'n:' + name.toLowerCase() : g.key);
    const draft = await DB.kvGet(draftKey, null);
    const notes = g.sessions.filter(s => dates.includes(s.date)).map(s => (s.notes || '').trim()).filter(Boolean).join('\n');
    sportaxReportDialog({ person:name, date:dates.length ? dates[dates.length - 1] : sxToday(), notes, entries:chosen, birth:sxPatientBirth(g.patient),
      label:e => e.label + (multi ? ' · ' + fmtDate(dateOf.get(e.id)) : ''),
      state:draft ? Object.assign(draft, { include:{} }) : null,
      save:st => { DB.kvSet(draftKey, st); } });
  };
  for (const s of g.sessions) for (const e of s.entries.filter(entryDone)){
    const box = $(`[data-sxthumb="${e.id}"]`); if (!box) continue;
    entryImage(e, 320).then(im => { if (!im || !box.isConnected) return; if (im.tagName === 'CANVAS'){ const i2 = new Image(); i2.src = im.toDataURL('image/jpeg', 0.8); im = i2; } im.alt = ''; box.appendChild(im); }).catch(() => {});
  }
}

window.sportaxReportDialog = sportaxReportDialog;
window.renderSxInforme = renderSxInforme;
window.__sxReportReady = true;
} catch (err) { console.error('Informe Sportax: no se pudo cargar', err); window.__sxReportError = String(err && err.message || err); }
})();
