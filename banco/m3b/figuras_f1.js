// banco/m3b/figuras_f1.js — FIGURAS DE LAS TRAZAS DEL LISTÓN (Fase 1; técnico, 04/12/2026) para el revisor: el modelo encima del dato.
// SVG sin dependencias (en servercasa no hay matplotlib). Lee los resultados de la cola de UN control (banco/resultados/m3b/…_<modelo>_…_elegir…)
// y los datos reales. Como dibuja datos de COMPROBACIÓN (sellados, M3B-02), las figuras van a datos/3b/comprobacion/f1/<modelo>/ (carpeta
// sellada: los modeladores no la leen hasta la Fase 3). Ligero (no simula): node banco/m3b/figuras_f1.js modelos/<x> [archivos…]
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..'), MD = require(path.join(__dirname, 'examen', 'medidas.js'))
const leer = f => JSON.parse(fs.readFileSync(path.join(EQ, f), 'utf8'))
const COL = ['#1f5fbf', '#d0661a', '#2b9a48', '#9b3fb5', '#555']

/** Panel SVG: series [{ x, y, color, ancho, etiqueta, puntos }], marcas verticales [{ x, color }], ejes con rótulos. */
function panel({ titulo, xlab, ylab, series, marcas = [], ancho = 900, alto = 300, xr = null, yr = null }) {
  const xs = series.flatMap(s => s.x), ys = series.flatMap(s => s.y).filter(Number.isFinite)
  const [x0, x1] = xr || [Math.min(...xs), Math.max(...xs)], [y0, y1] = yr || [Math.min(...ys), Math.max(...ys)]
  const m = { l: 60, r: 20, t: 30, b: 40 }, W = ancho - m.l - m.r, H = alto - m.t - m.b
  const X = x => m.l + (x - x0) / ((x1 - x0) || 1) * W, Y = y => m.t + H - (y - y0) / ((y1 - y0) || 1) * H
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" font-family="sans-serif" font-size="11"><rect width="100%" height="100%" fill="white"/>`
  s += `<text x="${m.l}" y="18" font-size="13" font-weight="bold">${titulo}</text><rect x="${m.l}" y="${m.t}" width="${W}" height="${H}" fill="none" stroke="#999"/>`
  for (let k = 0; k <= 4; k++) { const yy = y0 + (y1 - y0) * k / 4, xx = x0 + (x1 - x0) * k / 4
    s += `<text x="${m.l - 5}" y="${Y(yy) + 4}" text-anchor="end">${+yy.toPrecision(3)}</text><text x="${X(xx)}" y="${m.t + H + 15}" text-anchor="middle">${+xx.toPrecision(4)}</text>` }
  s += `<text x="${m.l + W / 2}" y="${alto - 5}" text-anchor="middle">${xlab}</text><text x="12" y="${m.t + H / 2}" transform="rotate(-90 12 ${m.t + H / 2})" text-anchor="middle">${ylab}</text>`
  for (const mk of marcas) s += `<line x1="${X(mk.x)}" x2="${X(mk.x)}" y1="${m.t}" y2="${m.t + 12}" stroke="${mk.color || 'red'}" stroke-width="2"/>`
  series.forEach((se, i) => {
    const c = se.color || COL[i % COL.length]
    if (se.puntos) for (let k = 0; k < se.x.length; k++) { if (Number.isFinite(se.y[k])) s += `<circle cx="${X(se.x[k])}" cy="${Y(se.y[k])}" r="3.5" fill="${c}"/>` }
    else { let d = ''; for (let k = 0; k < se.x.length; k++) if (Number.isFinite(se.y[k])) d += (d ? 'L' : 'M') + X(se.x[k]).toFixed(1) + ',' + Y(se.y[k]).toFixed(1); s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${se.ancho || 1}"/>` }
    if (se.etiqueta) s += `<text x="${m.l + W - 5}" y="${m.t + 14 + 13 * i}" text-anchor="end" fill="${c}">${se.etiqueta}</text>`
  })
  return s + '</svg>'
}
const sub = (v, cada, a, b) => { const i0 = Math.max(0, Math.floor(a / cada)), i1 = Math.min(v.length, Math.floor(b / cada)); const x = [], y = []; for (let i = i0; i < i1; i++) { x.push((i + 1) * cada); y.push(v[i]) } return { x, y } }
const diezmar = (o, n = 6000) => { const k = Math.max(1, Math.ceil(o.x.length / n)); return { x: o.x.filter((_, i) => i % k === 0), y: o.y.filter((_, i) => i % k === 0) } }

function principal() {
  const dir = process.argv[2], nombre = path.basename(dir)
  let fsr = process.argv.slice(3)
  const D = path.join(EQ, 'banco', 'resultados', 'm3b')
  if (!fsr.length) fsr = fs.readdirSync(D).filter(f => f.includes(`_${nombre}_`) && f.includes('_elegir')).map(f => path.join(D, f))
  const R = fsr.map(f => JSON.parse(fs.readFileSync(f, 'utf8')))
  const od = path.join(EQ, 'datos', '3b', 'comprobacion', 'f1', nombre); fs.mkdirSync(od, { recursive: true })
  const escribir = (n, svg) => { fs.writeFileSync(path.join(od, n), svg); console.log('figura ' + path.relative(EQ, path.join(od, n))) }
  const por = n => R.filter(r => r.protocolo_def && r.protocolo_def.nombre === n).sort((a, b) => a.semilla - b.semilla)
  // ---- B: la 3C (escalón 5,98 s): modelo (semilla más baja) encima de la serie de 50 ms del dato (ajuste) y los disparos reales (comprobación)
  const B = por('B-3c-5977')
  if (B.length) {
    const r = B[0], T = MD.tramos(r), esc = T.find(t => t.etiqueta === 'escalon'), on = esc.desde, c = r.grabar_cada_ms
    const mo = diezmar(sub(r.resultado[0].v, c, on - 2000, esc.hasta + 2000)); mo.x = mo.x.map(t => (t - on) / 1000)
    const aj = leer('datos/3b/ajuste/bm3C_pasivo.json').serie_50ms_sin_disparos.datos, dsp = leer('datos/3b/comprobacion/bm3C_disparos.json').disparos
    const tReal = dsp.map(d => (typeof d === 'number' ? d : d.t_s ?? d.t ?? d[0]))
    const tMod = (r.resultado[0].disparos_exactos || r.resultado[0].disparos).filter(t => t >= on - 2000 && t < esc.hasta + 2000).map(t => (t - on) / 1000)
    escribir('B_3C.svg', panel({ titulo: `${nombre} · B (3C, escalón 5,98 s, semilla ${r.semilla}): modelo (azul) y dato (naranja, serie 50 ms sin disparos); marcas: disparos reales (rojo) y del modelo (azul)`,
      xlab: 's desde el inicio del escalón', ylab: 'mV', series: [{ ...mo, etiqueta: 'modelo' }, { x: aj.map(p => p[0]), y: aj.map(p => p[1]), ancho: 2, etiqueta: 'dato 3C' }],
      marcas: [...tReal.filter(Number.isFinite).map(x => ({ x, color: 'red' })), ...tMod.map(x => ({ x, color: '#1f5fbf' }))] }))
  }
  // ---- S: Salman: voltaje registrado (V + I·R_e) de cuatro barridos, y la F–I del modelo
  const S = por('S-salman')[0]
  if (S) {
    const v = MD.vRegistro(S), c = S.grabar_cada_ms, esc = MD.tramos(S).filter(t => t.etiqueta === 'escalon')
    const elegidos = [esc[0], esc[3], esc[Math.floor(esc.length / 2)], esc[esc.length - 1]].filter(Boolean)
    escribir('S_barridos.svg', panel({ titulo: `${nombre} · S (Salman): voltaje registrado de 4 barridos (empuje en mV)`, xlab: 'ms desde el inicio del escalón', ylab: 'mV',
      series: elegidos.map(e => { const o = sub(v, c, e.desde - 65.6, e.hasta + 434.4); return { x: o.x.map(t => t - e.desde), y: o.y, etiqueta: `${e.empuje_mV} mV` } }) }))
    const v5 = MD.a5kHz(v, c), fi = esc.filter(e => e.empuje_mV > 0).map(e => { const a = Math.round(e.desde * 5), b = Math.round(e.hasta * 5); const seg = v5.slice(a - 328, b + 2172)
      return { D: e.empuje_mV, n: MD.detectarSalman(seg).filter(q => q.i_umbral >= 378 && q.i_umbral < 328 + (b - a) && MD.clase(q.amp)).length / (e.ms / 1000) } })
    escribir('S_FI.svg', panel({ titulo: `${nombre} · S: F–I del modelo (disparos con la regla de Salman, Hz) frente al empuje pasivo`, xlab: 'empuje (mV)', ylab: 'Hz',
      series: [{ x: fi.map(f => f.D), y: fi.map(f => f.n), puntos: true, etiqueta: 'modelo' }] }))
  }
  // ---- N: Nagel (rebote) y Seki (primer escalón que dispara)
  const Ng = por('N-nagel')[0]
  if (Ng) {
    const o = diezmar(sub(Ng.resultado[0].v, Ng.grabar_cada_ms, 0, 1e9)); o.x = o.x.map(t => t / 1000)
    escribir('N_nagel_traza.svg', panel({ titulo: `${nombre} · N (Nagel 2016): hiperpolarizaciones de 0,2, 2 y 10 s y recuperación`, xlab: 's', ylab: 'mV', series: [{ ...o, etiqueta: 'modelo' }] }))
    const m = MD.medirNagel(Ng), real = leer('datos/3b/comprobacion/N_nagel2016.json').Fig7B['7B_izq_potencial']
    const T = MD.tramos(Ng).filter(t => t.etiqueta === 'hiper'), v = Ng.resultado[0].v, cc = Ng.grabar_cada_ms, mv = (a, b) => v.slice(Math.floor(a / cc), Math.floor(b / cc)).reduce((p, q) => p + q, 0) / Math.max(1, Math.floor(b / cc) - Math.floor(a / cc))
    const xm = T.map(h => Math.log10(h.ms / 1000)), ym = T.map(h => mv(h.hasta, h.hasta + 2000) - mv(h.desde - 2000, h.desde))
    const series = [{ x: xm, y: ym, puntos: true, color: '#1f5fbf', etiqueta: `modelo (pendiente ${m['N1-mV'].toFixed(2)} mV/década)` }]
    for (const cel of (real.celulas || [])) { const p = cel.puntos || cel
      if (Array.isArray(p) && p.length && p[0] && p[0].duracion_s != null) series.push({ x: p.map(q => Math.log10(q.duracion_s)), y: p.map(q => q.valor), color: '#d0661a' })
      else if (Array.isArray(p) && p.length && Array.isArray(p[0])) series.push({ x: p.map(q => q[0]), y: p.map(q => q[1]), color: '#d0661a' }) }
    escribir('N_nagel_rebote.svg', panel({ titulo: `${nombre} · N1: rebote (2 s tras soltar − 2 s antes) frente a log10(duración); naranja: las 8 LN de Nagel 2016 Fig. 7B`, xlab: 'log10(duración en s)', ylab: 'mV', series }))
  }
  const Sk = por('N-seki')[0]
  if (Sk) {
    const ts = Sk.resultado[0].disparos_exactos || Sk.resultado[0].disparos, e = MD.tramos(Sk).filter(t => t.etiqueta === 'escalon').find(t => ts.some(x => x >= t.desde && x < t.hasta)) || MD.tramos(Sk)[1]
    const o = sub(Sk.resultado[0].v, Sk.grabar_cada_ms, e.desde - 200, e.hasta + 500), dd = diezmar({ x: o.x.map(t => t - e.desde), y: o.y }, 15000)
    escribir('N_seki.svg', panel({ titulo: `${nombre} · N2 (Seki 2010): primer escalón de 3 s que dispara (empuje ${e.empuje_mV} mV)`, xlab: 'ms desde el inicio', ylab: 'mV', series: [{ ...dd, etiqueta: 'modelo' }] }))
  }
  // ---- A3n
  const A3 = por('A3n')
  if (A3.length) { const r = A3[0], o = diezmar(sub(r.resultado[0].v, r.grabar_cada_ms, 0, 1e9)); o.x = o.x.map(t => t / 1000)
    escribir('A3n.svg', panel({ titulo: `${nombre} · A3-n (aislada, meseta +14,5 mV con ruido; semilla ${r.semilla})`, xlab: 's', ylab: 'mV', series: [{ ...o, etiqueta: 'modelo' }] })) }
  // ---- A (red): tasa Hanning de cada Full (semilla más baja) y la gradación (pico − reposo por intensidad, media de semillas) frente a la 2D
  const A = R.filter(r => r.full && !r.variante).sort((a, b) => a.semilla - b.semilla)
  if (A.length) {
    const r = A[0], fin = r.tramos[r.tramos.length - 1], tf = fin.desde_ms + fin.ms
    const tasa = ts => { const x = [], y = []; for (let t = 0; t < tf; t += 20) { let s = 0; for (const u of ts) { const d = u - t; if (Math.abs(d) < 75) s += (1 + Math.cos(2 * Math.PI * d / 150)) / 150 } x.push(t / 1000); y.push(s * 1000) } return { x, y } }
    escribir('A_red_tasas.svg', panel({ titulo: `${nombre} · A (red): tasa (Hanning 150 ms) de las 4 Full, semilla ${r.semilla}; marcas rojas: comienzo de cada olor`, xlab: 's', ylab: 'Hz', ancho: 1100,
      series: r.full.map((f, q) => ({ ...tasa(f.ts), etiqueta: `Full ${q} (${f.indice_cerebro})` })), marcas: r.tramos.filter(t => t.etiqueta === 'olor').map(t => ({ x: t.desde_ms / 1000 })) }))
    const meds = A.map(x => MD.medirA(x)), nF = r.full.length, cs = [1e-6, 1e-4, 1e-2], dd = leer('datos/3b/comprobacion/bm2D_full.json').resumen_por_concentracion
    const series = [...Array(nF).keys()].map(q => { const y = cs.map((_, k) => meds.reduce((p, m) => p + m[`A2g_picos-${q}`][k] - m[`A2pico-${q}`] * 0, 0) / meds.length)
      const y2 = y[2] || 1; return { x: cs.map(Math.log10), y: y.map(v => v / y2), etiqueta: `Full ${q}: pico/pico(1e-2)` } })
    const d2 = dd['1e-2'].media; series.push({ x: cs.map(Math.log10), y: ['1e-6', '1e-4', '1e-2'].map(k => dd[k].media / d2), puntos: true, color: 'black', etiqueta: 'dato 2D: ΔV/ΔV(1e-2) (media)' })
    escribir('A_gradacion.svg', panel({ titulo: `${nombre} · A2-grad: pico de cada Full a las tres intensidades (normalizado a 1e-2; media de ${A.length} semillas) y el voltaje de la Fig. 2D`, xlab: 'log10(concentración)', ylab: 'relativo a 1e-2', series, yr: [0, 1.6] }))
  }
  // ---- R (robustez): disparos medios de las Full en el X4 por variante
  const Rb = R.filter(r => r.variante)
  if (Rb.length) {
    const yX4 = r => { const x4 = r.tramos.find(t => t.serie === 'X4'); return r.full.reduce((p, f) => p + f.ts.filter(t => t >= x4.desde_ms && t < x4.desde_ms + x4.ms).length, 0) / r.full.length }
    const vs = Rb.map(r => ({ id: r.variante.id, y: yX4(r) })).sort((a, b) => (a.id < b.id ? -1 : 1))
    escribir('R_variantes.svg', panel({ titulo: `${nombre} · R: disparos medios por Full en el X4 en cada variante (${vs.map((v, i) => `${i}: ${v.id}`).join(' · ')})`, xlab: 'variante', ylab: 'disparos',
      series: [{ x: vs.map((_, i) => i), y: vs.map(v => v.y), puntos: true }], xr: [-0.5, vs.length - 0.5] }))
  }
}
if (require.main === module) principal()
