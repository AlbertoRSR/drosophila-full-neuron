// RÉPLICA DE POBLACIÓN de Seki Fig. 2 D4 (reglas v6 20261122-022434 y v6b; detalles del banco -022512 y -022529). Banco, 22/11/2026. NO correr sin el visto del revisor.
// MODO=corrientes → corriente que deja la célula SIN disparos y sin ruido en cada potencial de base −50, −47,5 … −10 mV sin corregir (− corrSeki); una vez.
// MODO=tabla      → tabla «umbral base → umbral efectivo de Seki» (ΔI 8 pA, sin ruido) para esta variante y esta A (ANS), bases −60…−20 de 1 en 1.
// MODO=celdas     → para cada umbral base de la rejilla −60…−20 cada 0,5 mV: serie de pulsos de 3 s (11 s entre pulsos) a los potenciales de base de cada serie
//                   (7,5 mV decide; 5 y 10 información); por pulso, frecuencia inicial (200 ms tras el 1.er disparo) y tardía (2,0–2,2 s).
// Variante por variables de banco_full (FVI, FKI, FKA, ANS, ADAPT_JSON…). Guarda en resultados/pob_<modo>_<etiqueta>.json.
const fs = require('fs'), B = require('./banco_full.js'), cfg = B.leerConfig(), SHA = B.sha(cfg.motor), env = process.env, MODO = env.MODO
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R, CORR = cfg.corrSeki ?? 13, IH = 1000 * (-50 - CORR - cfg.V0) / RP
const celda = (u, extra = {}) => ({ ...cfg, umbral: u, sig: 0, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP, ...extra })
const et = cfg.etiqueta || 'x', sal = m => __dirname + `/resultados/pob_${m}_${et}.json`
console.log(`POBLACIÓN SEKI (${MODO}) · ${new Date().toISOString()} · motor sha256 ${SHA} · F Vi ${cfg.fvi ?? 'motor'} ki ${cfg.fki ?? 'motor'} ka ${cfg.fka} · C ${JSON.stringify(cfg.adapt.C || {})} · A ${cfg.ans} · sin ruido`)
// Serie de pulsos sobre UNA célula (asentada 8 s en la partida); devuelve por pulso los disparos (s desde el inicio del pulso) y la media del trazo
function serie(c, corrientes) { const { b } = B.crear(c, false), ts = []; b.onSpike((n, x) => ts.push(x)); const set = I => b.setCurrent(0, IH + I)
  for (let q = 0; q < 8000; q++) { set(0); b.run(1) } const out = []
  for (const I of corrientes) { const t0 = b.t; let sm = 0, sa = 0, na = 0; for (let q = 0; q < 3000; q++) { set(I); b.run(1); sm += b.v(0) / 3000; if (q >= 450 && q < 2900) { sa += b.v(0); na++ } }
    out.push({ I, sp: ts.filter(x => x >= t0 && x < t0 + 3000).map(x => (x - t0) / 1000), media: sm, meseta: sa / na }); for (let q = 0; q < 11000; q++) { set(0); b.run(1) } }
  return out }
if (MODO === 'corrientes') {
  const out = []; for (let V = -50; V <= -10 + 1e-9; V += 2.5) { const obj = V - CORR; let I = 0
    if (V > -50) { let a = 0, z = 200; for (let k = 0; k < 28; k++) { const m = (a + z) / 2, o = serie(celda(cfg.umbral + 1000), [m])[0]; if (o.meseta < obj) a = m; else z = m /* meseta 0,45–2,9 s, como la v4 */ } I = (a + z) / 2 }
    out.push({ V, objetivo: obj, I }); console.log(`  ${V} mV → ${I.toFixed(2)} pA`) }
  fs.writeFileSync(__dirname + (cfg.etiqueta ? `/resultados/pob_corrientes_${cfg.etiqueta}.json` : '/resultados/pob_corrientes.json'),   // con ETIQUETA, rejilla propia (H13, 22/11 06:57); sin ella, la común
    JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, Rpasiva: RP, out }, null, 1))
} else if (MODO === 'tabla') {
  const filas = []; for (let u = -60; u <= -20; u++) { const c = celda(u); let I = 0, ef = NaN
    const { b } = B.crear(c, false); let n0 = 0; for (let q = 0; q < 8000; q++) { b.setCurrent(0, IH); b.run(1) }
    for (let k = 1; k <= 14; k++) { I = 8 * k; const s0 = b.spikes[0]; let sv = 0; for (let q = 0; q < 3000; q++) { b.setCurrent(0, IH + I); b.run(1); sv += b.v(0) } const n = b.spikes[0] - s0
      for (let q = 0; q < 11000; q++) { b.setCurrent(0, IH); b.run(1) } if (n > 0) { ef = sv / 3000; break } }
    filas.push({ base: u, efectivo: ef, I }); console.log(`  base ${u} → efectivo ${isNaN(ef) ? '—' : ef.toFixed(2)} (${I} pA)`) }
  fs.writeFileSync(sal('tabla'), JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, cfg, filas }, null, 1))
} else if (MODO === 'celdas') {
  const C = JSON.parse(fs.readFileSync(__dirname + '/resultados/pob_corrientes.json', 'utf8')).out, Ide = V => C.find(x => Math.abs(x.V - V) < 1e-6).I
  const SERIES = { 7.5: [-50, -42.5, -35, -27.5, -20, -12.5], 5: [-50, -45, -40, -35, -30, -25, -20, -15], 10: [-50, -40, -30, -20, -10] }
  const usar = (env.SERIES || '7.5').split(','), celdas = []
  for (let u = -60; u <= -20 + 1e-9; u += 0.5) { const r = { base: u }
    for (const s of usar) { const Vs = SERIES[s], o = serie(celda(u), Vs.map(Ide)); r[s] = Vs.map((V, k) => { const sp = o[k].sp, t1 = sp[0]; return { V, fi: t1 === undefined ? 0 : sp.filter(t => t >= t1 && t < t1 + 0.2).length / 0.2, ft: sp.filter(t => t >= 2.0 && t < 2.2).length / 0.2 } }) }
    celdas.push(r) }
  console.log(`  ${celdas.length} células simuladas (series ${usar.join(', ')})`)
  fs.writeFileSync(sal('celdas'), JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, cfg, celdas }, null, 1))
}
