// Potencia del examen (X2 y R1) con el motor de la fase 1 (banco, 22/11/2026; regla banco/examen/reglas/20261122-125932-banco-potencia-examen.md).
// NO lleva cifras del examen: los parámetros de protocolo llegan por variables y la comparación con la real la hace banco/examen/potencia_eval.py.
// Uso (siempre por turno.sh):
//   PARTE=rejilla  → ΔV sin ruido a mitad del escalón para I en −IMAX…+IMAX pA (paso DI), para fijar la escala a igual ΔV (la fija el evaluador).
//   PARTE=medir ESCALA=<factor> → por semilla: X2 (10 barridos −100…350 pA × ESCALA, episodios independientes) y R1 (ventana en reposo, pluma de la 3B).
// Variables comunes: CONFIG, CVAR, FVI, FKI, UMBRAL, ANS, PASO, SIG, TAUI (las de banco_full.js) · DURX2 (ms) · MIT0, MIT1 (ms, ventana «mitad del escalón»)
//   VENTR1 (ms) · PLMS, PLMV (semiejes de la pluma de la 3B, ms y mV) · SEMILLAS · ETIQUETA.
const fs = require('fs'), B = require('./banco_full.js')
const env = process.env, cfg = B.leerConfig(env)
const PARTE = env.PARTE || 'medir', DURX2 = +env.DURX2, MIT0 = +env.MIT0, MIT1 = +env.MIT1, ASENT = 3000
if (!(DURX2 > 0 && MIT1 > MIT0)) throw new Error('faltan DURX2/MIT0/MIT1')
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
// Un episodio a reposo propio SIN sello (como D17): ASENT ms de reposo con ruido (sig) y luego escalón I durante dur ms. Devuelve V cada ms y disparos (ms desde el escalón).
function episodio(I, dur, sig, semilla) {
  const { b } = B.crear({ ...cfg, _semillaRed: semilla * 7919 + 5 }, false)
  const u = azar(semilla), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / cfg.taui), bb = Math.sqrt(1 - a * a)
  let eta = sig * gau(); const ts = []; b.onSpike((n, c) => ts.push(c)); const v = []
  for (let q = 0; q < ASENT; q++) { eta = a * eta + sig * bb * gau(); b.setCurrent(0, eta); b.run(1); v.push(b.v(0)) }
  const t0 = b.t
  for (let q = 0; q < dur; q++) { eta = a * eta + sig * bb * gau(); b.setCurrent(0, I + eta); b.run(1); v.push(b.v(0)) }
  return { v, sp: ts.filter(c => c > t0).map(c => c - t0), dispAntes: ts.filter(c => c <= t0).length }
}
const media = (a) => a.reduce((x, y) => x + y, 0) / a.length
function dVmitad(e) { const base = media(e.v.slice(ASENT - 50, ASENT)), m = media(e.v.slice(ASENT + MIT0, ASENT + MIT1)); return m - base }
const sal = { fecha: new Date().toISOString(), sha256: B.sha(cfg.motor), parte: PARTE, cfg }
if (PARTE === 'rejilla') {
  const IM = +(env.IMAX || 40), DI = +(env.DI || 2); sal.rejilla = []
  for (let I = -IM; I <= IM + 1e-9; I += DI) { const e = episodio(I, DURX2, 0, 1); sal.rejilla.push({ I, dV: dVmitad(e), disparos: e.sp.length }) }
  for (const r of sal.rejilla) console.log(`I ${r.I.toFixed(1)} pA · ΔV ${r.dV.toFixed(3)} mV · disparos ${r.disparos}`)
} else {
  const ESC = +env.ESCALA, VR = +env.VENTR1, PMS = +env.PLMS, PMV = +env.PLMV
  if (!(ESC > 0 && VR > 0 && PMS > 0 && PMV > 0)) throw new Error('faltan ESCALA/VENTR1/PLMS/PLMV')
  const n = cfg.semillas, s0 = cfg.semilla0; sal.semillas = []
  // pluma elíptica (como banco_full para la 3C): borde sup = máx_τ[v(t+τ) + b·√(1−(τ/a)²)], inf igual con mín; mitad = media.
  const pluma = (v, a, bm) => { const k = Math.round(a), out = []; for (let i = k; i < v.length - k; i++) { let S = -Infinity, In = Infinity
    for (let t = -k; t <= k; t++) { const e = bm * Math.sqrt(Math.max(0, 1 - (t / a) ** 2)); S = Math.max(S, v[i + t] + e); In = Math.min(In, v[i + t] - e) } out.push((S + In) / 2) } return out }
  const acf = (x, L) => { const m = media(x), xx = x.map(y => y - m), va = media(xx.map(y => y * y)); let s = 0; for (let i = 0; i + L < xx.length; i++) s += xx[i] * xx[i + L]; return s / (xx.length - L) / va }
  const sd = (x) => { const m = media(x); return Math.sqrt(media(x.map(y => (y - m) ** 2))) }
  for (let s = s0; s < s0 + n; s++) {
    // X2: 10 barridos −100…350 pA (× ESCALA), cada uno un episodio con su semilla
    const cuenta = []
    for (let k = 0; k < 10; k++) { const e = episodio(ESC * (-100 + 50 * k), DURX2, cfg.sig, s * 7919 + 101 * (k + 1)); cuenta.push(e.sp.length) }
    const disp = cuenta.map((c, k) => c > 0 ? k : -1).filter(k => k >= 0)
    const primer = disp.length ? disp[0] : 10, porBarrido = disp.length ? media(disp.map(k => cuenta[k])) : null
    // R1: reposo con ruido, ventana VR ms tras el asentamiento (+ márgenes para la pluma)
    const extra = Math.ceil(Math.max(PMS, 28.7)) + 2, e = episodio(0, VR + 2 * extra, cfg.sig, s * 7919 + 17)
    const vv = e.v.slice(ASENT), mid = pluma(vv, PMS, PMV).slice(extra - Math.round(PMS), extra - Math.round(PMS) + VR)
    const mid3C = pluma(vv, 28.7, 0.36).slice(extra - 29, extra - 29 + VR)
    const r = { semilla: s, x2_cuenta: cuenta, x2_primer: primer, x2_porBarrido: porBarrido, x2_total: cuenta.reduce((a, b) => a + b, 0),
      r1_sd: sd(mid), r1_acf19: acf(mid, 19), r1_acf38: acf(mid, 38), r1_acf57: acf(mid, 57), r1_acf95: acf(mid, 95), r1_media: media(mid), r1_dispReposo: e.sp.length + e.dispAntes,
      r1_3C_sd: sd(mid3C), r1_3C_acf19: acf(mid3C, 19), r1_3C_acf38: acf(mid3C, 38), n_mid: mid.length }
    sal.semillas.push(r); console.log(JSON.stringify(r))
  }
}
fs.writeFileSync(__dirname + '/resultados/POTEX_' + (env.ETIQUETA || 'sin') + '_' + PARTE + '.json', JSON.stringify(sal, null, 1))
console.log('sha', sal.sha256)
