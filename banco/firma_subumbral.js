// FIRMA SUBUMBRAL (diagnóstico de signo; regla del ingeniero 20261122-032425, orden del director -032518). No calibra nada. Banco, 22/11/2026.
// Para la combinación dada (variables de banco_full: FVI, FKI, FKA, ADAPT_JSON, SODIOP, DPA, BNS, ANS, UMBRAL):
//  (1) Seki a igual voltaje (regla v2 del patrón: 40,32 y 55,48 pA desde la partida −63,8; misma célula de la 3C; EK −84,9; sin ruido): pendiente de la mitad del
//      trazo con la pluma de la 3C emulada (elipse ±28,7 ms × ±0,36 mV), quitando 30 ms en cada borde y ± 180 ms alrededor de cada disparo, en las ventanas del
//      lector (figuras/deriva_extra.json): +30 → 0,45–2,9 s; +50 → 0,62–2,9 s (sin 1,02–1,38). Ajuste recto (mV/s).
//  (2) Rin al final del pulso: −5 pA durante 100 ms a 2,6 s (corrida aparte, para no tocar la ventana de la pendiente).
//  (3) 3C (protocolo del banco, 50 pA, sin ruido): pendiente de la mitad (pluma) 0,3–5,5 s, mismas exclusiones.
// Compatibilidad (regla): signo de las dos pendientes de Seki (−0,78 y −1,17 mV/s), tamaño dentro de ×2, y |pendiente 3C| ≤ 0,35 mV/s.
const fs = require('fs'), B = require('./banco_full.js'), cfg = B.leerConfig(), SHA = B.sha(cfg.motor)
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R, CORR = cfg.corrSeki ?? 13, IH = 1000 * (-50 - CORR - cfg.V0) / RP
const celda = () => ({ ...cfg, sig: 0, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP })
function pulso(I, extra) { const { b } = B.crear(celda(), false), ts = []; b.onSpike((n, x) => ts.push(x)); for (let q = 0; q < 8000; q++) { b.setCurrent(0, IH); b.run(1) }
  const t0 = b.t, v = [], tv = []; for (let q = 0; q < 3000; q++) { b.setCurrent(0, IH + I + (extra ? extra(q) : 0)); b.run(1); v.push(b.v(0)); tv.push(q + 1) }
  return { v, tv, sp: ts.filter(x => x >= t0).map(x => (x - t0) / 1000) } }
function pendiente(o, a, z, hueco) { const e = B.elipse(o), x = [], y = []
  for (let k = 0; k < e.T.length; k++) { const t = e.T[k]; if (t < a + 0.03 || t > z - 0.03) continue; if (hueco && t >= hueco[0] && t <= hueco[1]) continue; if (o.sp.some(s => Math.abs(t - s) <= 0.18)) continue; x.push(t); y.push((e.lo[k] + e.hi[k]) / 2) }
  if (x.length < 50) return { m: NaN, n: x.length }; const mx = x.reduce((s, q) => s + q, 0) / x.length, my = y.reduce((s, q) => s + q, 0) / y.length; let sxy = 0, sxx = 0; for (let k = 0; k < x.length; k++) { sxy += (x[k] - mx) * (y[k] - my); sxx += (x[k] - mx) ** 2 } return { m: sxy / sxx, n: x.length } }
const p30 = pulso(40.32), p50 = pulso(55.48), m30 = pendiente(p30, 0.45, 2.9), m50 = pendiente(p50, 0.62, 2.9, [1.02, 1.38])
const rin = I => { const o = pulso(I, q => (q >= 2600 && q < 2700) ? -5 : 0), a = o.v.slice(2550, 2600).reduce((s, q) => s + q, 0) / 50, z = o.v.slice(2650, 2700).reduce((s, q) => s + q, 0) / 50; return (a - z) / 5 * 1000 }
const R30 = rin(40.32), R50 = rin(55.48)
const c3 = { ...cfg, sig: 0, d17: 0, post: 0, dur: 6000 }, o3 = B.corre(c3, 1), sl3 = pendiente({ v: o3.v.filter((_, k) => o3.tv[k] >= 0 && o3.tv[k] <= 6000), tv: o3.tv.filter(t => t >= 0 && t <= 6000), sp: o3.sp }, 0.3, 5.5)
const dentro = (m, r) => Math.sign(m) === Math.sign(r) && Math.abs(m) >= Math.abs(r) / 2 && Math.abs(m) <= Math.abs(r) * 2
const comp = dentro(m30.m, -0.78) && dentro(m50.m, -1.17) && Math.abs(sl3.m) <= 0.35
console.log(`FIRMA SUBUMBRAL · ${new Date().toISOString()} · motor sha256 ${SHA} · ${cfg.etiqueta} · umbral ${cfg.umbral} · A ${cfg.ans} · P ${cfg.sodioP ?? '—'} · bomba ${cfg.dpA ?? 'motor'} pA · B ${cfg.bns}`)
console.log(`  Seki +30 (40,32 pA): ${p30.sp.length} disparos · pendiente ${m30.m.toFixed(3)} mV/s (real −0,78) · Rin a 2,6 s ${R30.toFixed(0)} MΩ`)
console.log(`  Seki +50 (55,48 pA): ${p50.sp.length} disparos · pendiente ${m50.m.toFixed(3)} mV/s (real −1,17) · Rin a 2,6 s ${R50.toFixed(0)} MΩ · cociente +50/+30 ${(m50.m / m30.m).toFixed(2)}`)
console.log(`  3C (50 pA, sin ruido): ${o3.sp.filter(t => t >= 0 && t < 6).length} disparos · pendiente 0,3–5,5 s ${sl3.m.toFixed(3)} mV/s (real −0,05 ± 0,15; criterio |·| ≤ 0,35)`)
console.log(`FIRMA ${comp ? 'COMPATIBLE' : 'no compatible'}`)
fs.mkdirSync(__dirname + '/resultados', { recursive: true }); fs.writeFileSync(__dirname + `/resultados/firma_${cfg.etiqueta || 'x'}.json`, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, cfg, m30, m50, R30, R50, sl3, disparos: { s30: p30.sp.length, s50: p50.sp.length }, compatible: comp }, null, 1))
