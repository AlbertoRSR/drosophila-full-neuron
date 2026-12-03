// PLAN §12.38 (información, ligero). (1) Sello y R pasiva con ΔV 20,25 frente a 21,75 mV a 40/50/60 pA (solo crea la neurona: sin simular).
// (2) Subida del modelo en los primeros ms del escalón (protocolo 3C, sin ruido, sin disparos), punto a punto (como los vértices del lector) y con la pluma elíptica.
const B = require('./banco_full.js'), c0 = B.leerConfig(), SHA = B.sha(c0.motor)
console.log(`PLAN §12.38 · ${new Date().toISOString()} · motor sha256 ${SHA}`)
for (const P of [40, 50, 60]) { const r = {}; for (const dV of [21.75, 20.25]) { const c = { ...B.fijarR({ ...c0, paso: P }), rtotal: { ...c0.rtotal, dV } }; r[dV] = B.crear(c, true).b.rTotal(0) }
  const a = r[21.75], b = r[20.25]; console.log(`  ${P} pA · ΔV 21,75: sello ${a.Rsello.toFixed(1)} MΩ, R pasiva ${a.R.toFixed(1)}, R medida ${a.Rmedida.toFixed(1)} · ΔV 20,25: sello ${b.Rsello.toFixed(1)}, R pasiva ${b.R.toFixed(1)}, R medida ${b.Rmedida.toFixed(1)} · cambio sello ${(100 * (b.Rsello / a.Rsello - 1)).toFixed(1)} %, R pasiva ${(100 * (b.R / a.R - 1)).toFixed(1)} %`) }
const c = { ...c0, umbral: c0.umbral + 1000, sig: 0, d17: 0, post: 0, dur: 6000 }, o = B.corre(c, 1), k0 = o.tv.indexOf(0), pre = o.v.slice(k0 - 100, k0).reduce((a, b) => a + b, 0) / 100
console.log(`  subida sin ruido ni disparos (media de los 100 ms antes ${pre.toFixed(2)} mV): ` + [1, 2, 3, 4, 5, 6, 10, 20, 50].map(t => `+${t} ms ${(o.v[k0 + t] - pre).toFixed(1)}`).join(' · '))
const e = B.elipse(o), mid = e.lo.map((x, k) => (x + e.hi[k]) / 2), idx = t => e.T.findIndex(x => Math.abs(x - t / 1000) < 1e-6)
console.log(`  con la pluma elíptica (mitad del trazo): ` + [-30, -10, 0, 2, 6, 10, 30].map(t => `${t} ms ${(mid[idx(t)] - pre).toFixed(1)}`).join(' · '))
