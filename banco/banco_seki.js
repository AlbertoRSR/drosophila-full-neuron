// BANCO DEL PROTOCOLO DE SEKI 2010 (X1 → CALIBRACIÓN del umbral base; director, PLAN.md §4.2). Banco, 21/11/2026.
// Métodos de Seki et al. 2010 (J Neurophysiol 104; texto/Seki_2010.txt, líneas 155–166 y 233, 412–418) 🟢:
//   - registro del soma en célula entera, cerebro aislado (sin antenas); la célula se lleva a ≈ −50 mV (SIN corregir) con corriente;
//   - pulsos de 3 s, 11 s entre pulsos; escalones de 3 a 20 pA para subir la base 5–10 mV cada vez;
//   - «Threshold is defined as the mean potential of the trace in which a spike is first induced».
//   - NP2426_class1: −22,2 ± 7,9 mV sin corregir → ≈ −35 corregido ⚪ (−13 mV de unión líquida, Kazama 2011), margen −43 a −27.
// Réplica (⚪ decisiones del banco, escritas antes de correr):
//   - −50 sin corregir = −63 corregido = reposo del modelo → corriente de mantenimiento 0 (la Full del modelo ya está ahí);
//   - SIN fuga del sello por defecto (la de Barth-Maron es una deducción de ESE registro; `VFUGA_SEKI=-46` la pone);
//   - escalones de DI pA (por defecto 8 pA ≈ 4,8 mV con R 605; también 16 ≈ 9,7 mV) desde DI hasta que haya disparo (máx. 12);
//   - umbral efectivo = media del voltaje del soma en los 3 s del primer pulso con ≥ 1 disparo (el modelo no dibuja el disparo: la media no lo incluye);
//   - ruido: el de la Fig. 3C (4,9 pA, 80 ms) o ninguno, según SIG; el revisor pidió decidirlo antes → se informan los dos.
//   - corrección de −13 mV (PLAN §10.5, deducción ⚪): por defecto CON corrección (base −63 = reposo del modelo, corriente de mantenimiento 0; diana −39 a −31,
//     margen ancho −43 a −27). SIN_CORR=1 da la tabla SIN corregir: la célula se lleva a −50 con una corriente FIJA = 13 mV / R total (como «con corriente»
//     de Seki; se informa la base que resulta) y la diana es el −22,2 ± 3,95 (error de la media, n 4) → −26,2 a −18,2 (ancho ± 7,9: −30,1 a −14,3).
// Uso: equipo/banco/turno.sh equipo/banco/banco_seki.js CONFIG=banco/config_corregido.json [UMBRALES=-50:-34:1] [DIS=8,16] [SIG=0] [SEMILLAS=1] [SIN_CORR=1] + variables de banco_full.js
// NO se cruza con la Fig. 3C (director).
const fs = require('fs'), B = require('./banco_full.js')
const cfg = B.leerConfig(), env = process.env
const [u0, u1, du] = (env.UMBRALES || '-50:-34:1').split(':').map(Number), DIS = (env.DIS || '8,16').split(',').map(Number)
const VF = env.VFUGA_SEKI ? +env.VFUGA_SEKI : null, NS = env.SEMILLAS ? +env.SEMILLAS : 1, SIG = env.SIG !== undefined ? +env.SIG : 0
// MISMA CÉLULA que la Fig. 3C (revisión 11 §2.2, opción a): la R pasiva se toma de la célula de la 3C (rTotal con EK −97,9 y su sello) y la célula de Seki se crea
// SIN rTotal, con esa R pasiva (mantener 'tau': misma τ y misma unión) y solo la EK de los canales cambiada a la de Seki (−84,9). Se imprime para comprobarlo.
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R
// Corrección de unión líquida (PLAN §11.6): CORR mV (config corrSeki 13,8; SIN_CORR=1 → 0). Partida = −50 − CORR, con corriente FIJA = (partida − V0)/R pasiva.
const SIN = env.SIN_CORR === '1', CORR = SIN ? 0 : (env.CORR !== undefined ? +env.CORR : (cfg.corrSeki ?? 13)), PART = -50 - CORR, IHOLD = 1000 * (PART - cfg.V0) / RP, SHA = B.sha(cfg.motor)
const DC = -22.2 - CORR, DI1 = [DC - 3.95, DC + 3.95], DI2 = [DC - 7.9, DC + 7.9]
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function seki(umbral, DI, semilla) {
  const c = { ...cfg, umbral, sig: SIG, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP }, { b } = B.crear(c, false)   // misma célula (R pasiva de la 3C) y EK de Seki −84,9 (PLAN §10.14)
  const FUGA = VF === null ? null : (-VF) / ((VF - c.V0) / c.R)
  const u = azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / c.taui), bb = Math.sqrt(1 - a * a)
  let eta = c.sig * gau(), I = 0, vb = 0; const ms = () => { eta = a * eta + c.sig * bb * gau(); b.setCurrent(0, IHOLD + I + eta + (FUGA ? 1000 * (0 - b.v(0)) / FUGA : 0)); b.run(1) }
  for (let q = 0; q < 8000; q++) { ms(); if (q >= 7000) vb += b.v(0) / 1000 }
  const filas = []
  for (let k = 1; k <= 12; k++) {
    I = k * DI; const s0 = b.spikes[0]; let sv = 0; for (let q = 0; q < 3000; q++) { ms(); sv += b.v(0) }
    const n = b.spikes[0] - s0; filas.push({ I, vMedia: sv / 3000, n }); I = 0; for (let q = 0; q < 11000; q++) ms()
    if (n > 0) return { efectivo: sv / 3000, I: k * DI, n, filas, vBase: vb }
  }
  return { efectivo: NaN, I: NaN, n: 0, filas, vBase: vb }
}
console.log(`BANCO SEKI · ${new Date().toISOString()} · ruido ${SIG} pA · fuga del sello ${VF === null ? 'no' : VF} · semillas ${NS} · ${SIN ? 'SIN corrección' : 'corrección de −' + CORR + ' mV'}: partida ${PART.toFixed(1)} mV con ${IHOLD.toFixed(2)} pA fijos · diana del umbral efectivo ${DI1[0].toFixed(1)} … ${DI1[1].toFixed(1)} (principal), ${DI2[0].toFixed(1)} … ${DI2[1].toFixed(1)} (secundario)\ncélula: R pasiva ${RP.toFixed(2)} MΩ (de la 3C${RT3C ? ': sello ' + RT3C.Rsello.toFixed(1) + ' MΩ, R de cuerda ' + (RT3C.Rcuerda != null ? RT3C.Rcuerda.toFixed(1) : '—') : ''}) · EK canales ${cfg.ekSeki ?? cfg.ek ?? -90} · corriente fija ${IHOLD.toFixed(2)} pA\nmotor sha256 ${SHA}${SHA.startsWith('f830af8f') ? ' (= OK REVISOR MONTAJE)' : ' ⚠ NO es el sha del OK MONTAJE vigente (f830af8f…)'}\nconfig: ${JSON.stringify({ ...cfg, sig: SIG })}`)
console.log('Columnas: umbral base (mV) · por cada escalón de corriente: umbral efectivo de Seki (mV; media de semillas [mín–máx]) · corriente del primer pulso con disparo (pA) · disparos en ese pulso · base antes del disparo (mV)')
const out = []
for (let U = u0; U <= u1 + 1e-9; U += du) {
  const partes = []
  for (const DI of DIS) {
    const r = []; for (let s = 1; s <= NS; s++) r.push(seki(U, DI, s))
    const e = r.map(x => x.efectivo).filter(x => !isNaN(x)), m = e.reduce((a, b) => a + b, 0) / (e.length || 1)
    const prev = r.map(x => x.filas.length > 1 ? x.filas[x.filas.length - 2].vMedia : NaN)
    partes.push(`ΔI ${DI}: ${e.length ? m.toFixed(1) : '—'} [${e.length ? Math.min(...e).toFixed(1) + '–' + Math.max(...e).toFixed(1) : '—'}] · ${r[0].I} pA · ${r[0].n} disp. · antes ${isNaN(prev[0]) ? '—' : prev[0].toFixed(1)} · base ${r[0].vBase.toFixed(1)}`)
    out.push({ umbral: U, DI, efectivo: e, media: m, r })
  }
  console.log(`${String(U).padStart(4)} | ${partes.join(' | ')}`)
}
for (const DI of DIS) { const o = out.filter(x => x.DI === DI), m1 = o.filter(x => x.media >= DI1[0] && x.media <= DI1[1]).map(x => x.umbral), m2 = o.filter(x => x.media >= DI2[0] && x.media <= DI2[1]).map(x => x.umbral)
  console.log(`MARGEN del umbral base (ΔI ${DI}): principal [${m1.join(', ')}] · secundario [${m2.join(', ')}]`) }
console.log(`Seki NP2426_class1: −22,2 ± 7,9 sin corregir; corrección −${CORR} → diana ${DC.toFixed(1)}; error de la media ${DI1[0].toFixed(1)} … ${DI1[1].toFixed(1)} (principal); ${DI2[0].toFixed(1)} … ${DI2[1].toFixed(1)} (secundario).`)
fs.mkdirSync(__dirname + '/resultados', { recursive: true })
fs.writeFileSync(__dirname + `/resultados/seki_sig${SIG}${SIN ? '_sincorr' : '_corr' + CORR}_${(cfg.etiqueta || 'actual')}.json`, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, Rpasiva: RP, rTotal3C: RT3C, cfg, SIG, VF, sinCorr: SIN, CORR, partida: PART, IHOLD, dianas: { principal: DI1, secundario: DI2 }, out }, null, 1))
