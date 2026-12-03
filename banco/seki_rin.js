// Rin del modelo en el protocolo de Seki (regla 20261122-021401-director-A-con-Seki-fig2-v2.md, punto 1). Banco, 22/11/2026.
// Misma célula que la 3C (R pasiva de b.rTotal de la 3C a PASO, sin sello, EK de canales de Seki), partida −50 − corrSeki (−63,8) con corriente fija, SIN disparos
// (umbral +1000) y SIN ruido. Pulsos de 3 s de −10 y +10 pA desde la partida (cada uno desde la célula asentada 8 s); Rin = ΔV/ΔI con el voltaje medio de
// 2,5–3 s (estado casi estacionario). ⚪ decisión del banco: ±10 pA alrededor de la partida (Seki no da el pulso exacto con el que midió su Rin).
const B = require('./banco_full.js'), cfg = B.leerConfig(), SHA = B.sha(cfg.motor)
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R, CORR = cfg.corrSeki ?? 13, IH = 1000 * (-50 - CORR - cfg.V0) / RP
function v(I) { const c = { ...cfg, umbral: cfg.umbral + 1000, sig: 0, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP }, { b } = B.crear(c, false)
  for (let q = 0; q < 8000; q++) { b.setCurrent(0, IH); b.run(1) } let vb = 0; for (let q = 0; q < 500; q++) { b.setCurrent(0, IH); b.run(1); vb += b.v(0) / 500 }
  let s = 0; for (let q = 0; q < 3000; q++) { b.setCurrent(0, IH + I); b.run(1); if (q >= 2500) s += b.v(0) / 500 } return { vb, vp: s } }
const m = v(-10), p = v(10), Rin = (p.vp - m.vp) / 20 * 1000
console.log(`RIN DEL MODELO (protocolo de Seki) · ${new Date().toISOString()} · motor sha256 ${SHA} · R pasiva ${RP.toFixed(1)} MΩ (3C a ${cfg.paso} pA) · partida ${m.vb.toFixed(2)} mV · EK ${cfg.ekSeki ?? cfg.ek}`)
console.log(`  −10 pA → ${m.vp.toFixed(3)} mV · +10 pA → ${p.vp.toFixed(3)} mV · Rin = ${Rin.toFixed(1)} MΩ (−10: ${((m.vb - m.vp) / 10 * 1000).toFixed(1)} · +10: ${((p.vp - p.vb) / 10 * 1000).toFixed(1)})`)
console.log(`  factor de igual ΔV (Seki 0,74 GΩ / Rin modelo) = ${(740 / Rin).toFixed(4)} · con 0,57: ${(570 / Rin).toFixed(4)} · con 0,91: ${(910 / Rin).toFixed(4)}`)
console.log(`RIN ${Rin.toFixed(2)}`)
require('fs').writeFileSync(__dirname + `/resultados/seki_rin_p${cfg.paso}.json`, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, Rpasiva: RP, partida: m.vb, Rin, menos10: m, mas10: p, factor: 740 / Rin }, null, 1))
