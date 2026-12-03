// Corriente de IGUAL VOLTAJE en el protocolo de Seki (regla banco/examen/reglas/20261122-014301-director-D2-admisibles-v2.md, punto 1). Banco, 22/11/2026.
// Para la variante dada (mismas variables que banco_full.js), SIN disparos (umbral +1000; C absoluta no depende del umbral) y SIN ruido, con la misma célula
// que la 3C (R pasiva de b.rTotal de la 3C, sin sello, EK de canales de Seki) y la partida −50 − corrSeki con corriente fija, busca por bisección la corriente
// de pulso que deja la meseta media (0,45–2,9 s del pulso de 3 s) en el voltaje de Seki corregido:
//   +30 pA: −26,2 − 13,8 = −40,0 mV · +50 pA: −16,9 − 13,8 = −30,7 mV (figuras/seki2D_ruido.md, meseta larga). +70 pA: Seki no tiene meseta (dispara todo
//   el escalón) → I70 = I50 + (I50 − I30) ⚪ (mismo salto de corriente que entre +30 y +50; solo información).
// Imprime una línea «CORRIENTES I30 I50 I70» y escribe resultados/seki_igualV_<etiqueta>.json.
const fs = require('fs'), B = require('./banco_full.js')
const cfg = B.leerConfig(), SHA = B.sha(cfg.motor)
if (cfg.cvar !== 'absoluta') throw new Error('seki_igualV: solo con C absoluta (con C de uso la curva depende del umbral y no se puede quitar el disparo)')
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R, CORR = cfg.corrSeki ?? 13
const IH = 1000 * (-50 - CORR - cfg.V0) / RP
function meseta(I) {
  const c = { ...cfg, umbral: cfg.umbral + 1000, sig: 0, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP }, { b } = B.crear(c, false)
  for (let q = 0; q < 8500; q++) { b.setCurrent(0, IH); b.run(1) }
  let s = 0, n = 0; for (let q = 0; q < 3000; q++) { b.setCurrent(0, IH + I); b.run(1); if (q >= 450 && q < 2900) { s += b.v(0); n++ } }
  return s / n
}
function buscar(obj) { let a = 0, z = 200; for (let k = 0; k < 30; k++) { const m = (a + z) / 2; if (meseta(m) < obj) a = m; else z = m } return (a + z) / 2 }
const I30 = buscar(-26.2 - CORR), I50 = buscar(-16.9 - CORR), I70 = I50 + (I50 - I30)
const res = { fecha: new Date().toISOString(), sha256: SHA, cfg, Rpasiva: RP, corr: CORR, partida: -50 - CORR, Ifija: IH, objetivos: { 30: -26.2 - CORR, 50: -16.9 - CORR }, I30, I50, I70, comprobacion: { 30: meseta(I30), 50: meseta(I50) } }
console.log(`SEKI IGUAL VOLTAJE · ${res.fecha} · motor sha256 ${SHA} · F Vi ${cfg.fvi ?? 'motor'} ki ${cfg.fki ?? 'motor'} ka ${cfg.fka} · C ${JSON.stringify(cfg.adapt.C || cfg.cabs)} · umbral base ${cfg.umbral} (sin disparos) · R pasiva ${RP.toFixed(1)} · partida ${(-50 - CORR).toFixed(1)}`)
console.log(`  +30 → ${I30.toFixed(2)} pA (meseta ${res.comprobacion[30].toFixed(2)}; objetivo ${(-26.2 - CORR).toFixed(1)}) · +50 → ${I50.toFixed(2)} pA (meseta ${res.comprobacion[50].toFixed(2)}; objetivo ${(-16.9 - CORR).toFixed(1)}) · +70 → ${I70.toFixed(2)} pA (extrapolada ⚪)`)
console.log(`CORRIENTES ${I30.toFixed(2)} ${I50.toFixed(2)} ${I70.toFixed(2)}`)
fs.mkdirSync(__dirname + '/resultados', { recursive: true }); fs.writeFileSync(__dirname + `/resultados/seki_igualV_${cfg.etiqueta || 'x'}.json`, JSON.stringify(res, null, 1))
