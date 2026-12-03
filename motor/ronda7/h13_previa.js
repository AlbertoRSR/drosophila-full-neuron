// equipo/motor/ronda7/h13_previa.js (técnico, 22/11/2026). PRUEBA PREVIA de la regla H13 (banco/examen/reglas/*-director-H13.md): deriva de la meseta de la 3C
// SIN disparos (umbral inalcanzable) y SIN ruido, pendiente lineal de V entre 0,3 y 5,5 s del escalón (mV/s), en las 4 combinaciones centrales (g 0,45 nS ×
// curvas Wang y DUM × entrada 3,58 y 2,33 s), con el banco común (config_corregido: E 0,5535, B fuera, EK −97,9, rTotal Vantes −45,3 / dV 21,75, 50 pA) y el
// motor de la ronda 7. Real: −0,05 ± 0,15 mV/s (figuras/deriva_extra.json). Criterio: |deriva| > 0,35 mV/s en TODAS → H13 cae. Al lado (solo informa): sin NaP.
'use strict'
const B = require('~/jarvis-hud/fly/fusion/ln/equipo/banco/banco_full.js')
const MOTOR = '~/jarvis-hud/fly/fusion/ln/equipo/motor/ronda7/flybrain-real.js'
const curvas = { Wang: { vHalf: -44.5, k: 5.6 }, DUM: { vHalf: -70, k: 10.5 } }
const casos = []
for (const g of (process.env.TODO ? [0.225, 0.45, 0.9] : [0.45])) for (const cn of ['Wang', 'DUM']) for (const te of [3580, 2330]) casos.push({ g, cn, te })
casos.push({ g: 0, cn: 'Wang', te: 3580, ref: true })
console.log('PRUEBA PREVIA H13 · motor', MOTOR); const res = []
for (const cs of casos) {
  const cfg = B.leerConfig({ CONFIG: '~/jarvis-hud/fly/fusion/ln/equipo/banco/config_corregido.json', CVAR: 'absoluta', UMBRAL: '1000', PASO: '50', FP: '0.205' })
  cfg.motor = MOTOR; cfg.huella = -1
  cfg.adapt = { C: { ...curvas[cs.cn], tauEntrada: [cs.te] } }
  cfg.opciones = { segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true, referencia: 'cercana' }, ...(cs.g > 0 ? { NaP: { g_nS: cs.g, Vhalf: -48.8, k: 3.7, ENa: 47 } } : {}) }
  let b, F
  try { ({ b } = B.crear(cfg, true)); F = B.sello(cfg, b) } catch (e) { console.log(`g ${cs.g} · ${cs.cn} · entrada ${cs.te / 1000} s: NO SE PUEDE MONTAR → ${e.message}`); res.push({ ...cs, cae: true, inestable: true }); continue }
  const t = [], v = []; let dis = 0; b.onSpike(() => dis++)
  for (let q = 0; q < 8000 + 6000; q++) { b.setCurrent(0, (q >= 8000 ? cfg.paso : 0) + 1000 * (0 - b.v(0)) / F); b.run(1); const tq = (q + 1 - 8000) / 1000; if (tq >= 0.3 && tq <= 5.5) { t.push(tq); v.push(b.v(0)) } }
  const n = t.length, mt = t.reduce((a, x) => a + x, 0) / n, mv = v.reduce((a, x) => a + x, 0) / n
  const pend = t.reduce((a, x, k) => a + (x - mt) * (v[k] - mv), 0) / t.reduce((a, x) => a + (x - mt) ** 2, 0)
  const rt = b.rTotal(0), np = b.NaP(0)
  console.log(`${cs.ref ? 'REFERENCIA sin NaP' : `g ${cs.g} nS · s ${cs.cn} · entrada ${cs.te / 1000} s`}: deriva ${pend.toFixed(3)} mV/s · meseta media ${mv.toFixed(2)} mV (de ${v[0].toFixed(2)} a ${v[n - 1].toFixed(2)}) · disparos ${dis} · R pasiva ${rt.R.toFixed(1)} · sello ${rt.Rsello.toFixed(1)} MΩ` + (np ? ` · NaP al final ${np.I_pA.toFixed(2)} pA (s ${np.s.toFixed(3)})` : ''))
  res.push({ ...cs, pend, cae: Math.abs(pend) > 0.35 }) }
const cen = res.filter(r => !r.ref && r.g === 0.45)
console.log(`Centrales que pasan (|deriva| ≤ 0,35 mV/s): ${cen.filter(r => !r.cae).length} de ${cen.length} → ${cen.every(r => r.cae) ? 'H13 CAE (regla)' : 'H13 SIGUE (cadena completa)'}`)
