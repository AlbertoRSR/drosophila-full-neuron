// DIAGNÓSTICO D-2 de la ronda 4 (PLAN §11.4; reglas banco/examen/reglas/20261122-004810-banco-diagnosticos-ronda4.md). NO puntúa. Banco, 22/11/2026.
// El modelo calibrado en el protocolo de Seki 2010 (misma célula que la 3C: R pasiva de la 3C, sin sello, EK de canales −84,9), pulsos de 3 s de +30, +50 y +70 pA
// (los de la Fig. 2D1), (i) cada uno desde la célula asentada 8 s y (ii) la serie 30 → 50 → 70 con 11 s entre pulsos. Base −63 (con la corrección de −13 mV)
// y, al lado, base −50 con corriente fija (sin corrección). SIG 0 y con ruido (SIG, TAUI; SEMILLAS). Da disparos por pulso, instantes y meseta 0,45–2,9 s.
// Uso: turno.sh banco/diag_seki_patron.js CONFIG=banco/config_corregido.json UMBRAL=-42 [CVAR=…] [ANS=…] SIG=5.54 TAUI=40 [SEMILLAS=5] ETIQUETA=…
const fs = require('fs'), B = require('./banco_full.js')
const cfg = B.leerConfig(), NS = process.env.SEMILLAS ? +process.env.SEMILLAS : 5, SHA = B.sha(cfg.motor)
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
// PULSOS=I30,I50,I70: corrientes de los tres pulsos (regla v2: las de igual voltaje); por defecto las nominales 30,50,70. Se comparan con Seki +30/+50/+70 por orden.
const PUL = process.env.PULSOS ? process.env.PULSOS.split(',').map(Number) : [30, 50, 70], NOM = [30, 50, 70]
const SEKI = { 30: { disparos: '2 (0,064 y 0,154 s)', meseta: -26.2 }, 50: { disparos: 'ráfaga 0,03–0,32 s + 1 a 1,20 s', meseta: -16.9 }, 70: { disparos: 'todo el escalón', meseta: null } }
function correr(sinCorr, sig, semilla, pulsos, serie) {
  const CORR = sinCorr ? 0 : (cfg.corrSeki ?? 13), c = { ...cfg, sig, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP }, IH = 1000 * (-50 - CORR - cfg.V0) / RP   // partida −50 − CORR (PLAN §11.6: −63,8)
  const out = []
  const nuevo = () => { const { b } = B.crear(c, false); const ts = []; b.onSpike((n, x) => ts.push(x)); return { b, ts } }
  const u = azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / c.taui), bb = Math.sqrt(1 - a * a)
  let eta = sig * gau(), cel = nuevo(), I = 0
  const ms = (rec) => { eta = a * eta + sig * bb * gau(); cel.b.setCurrent(0, IH + I + eta); cel.b.run(1); if (rec) rec.push(cel.b.v(0)) }
  for (const P of pulsos) {
    if (!serie || P === pulsos[0]) { if (!serie) cel = nuevo(); for (let q = 0; q < 8000; q++) ms() }
    for (let q = 0; q < 500; q++) ms()   // 0,5 s antes del pulso
    const t0 = cel.b.t, v = []; I = P; for (let q = 0; q < 3000; q++) ms(v); I = 0
    const sp = cel.ts.filter(x => x >= t0 && x < t0 + 3000).map(x => (x - t0) / 1000)
    const sel = []; for (let k = 450; k < 2900; k++) if (!sp.some(s => Math.abs(k / 1000 - s) <= 0.15)) sel.push(v[k])
    out.push({ P, n: sp.length, sp, meseta: sel.length > 100 ? sel.reduce((x, y) => x + y, 0) / sel.length : NaN, base: v[0] })
    if (serie) for (let q = 0; q < 10500; q++) ms()
  }
  return out
}
const f = x => (x === null || x === undefined || isNaN(x)) ? '—' : (+x).toFixed(2)
const res = { fecha: new Date().toISOString(), sha256: SHA, Rpasiva: RP, cfg, casos: [] }
console.log(`DIAGNÓSTICO D-2 (patrón de Seki) · ${res.fecha} · motor sha256 ${SHA} · C ${cfg.cvar} · umbral base ${cfg.umbral} · A ${cfg.ans} · R pasiva ${RP.toFixed(1)} (de la 3C, ${cfg.paso} pA) · EK ${cfg.ekSeki ?? cfg.ek}`)
console.log('Seki 🟡 (Fig. 2D1, sin corregir; figuras/seki2D_ruido.md): +30 pA: 2 disparos (0,064 y 0,154 s), meseta −26,2 · +50 pA: ráfaga 0,03–0,32 s + 1 a 1,20 s, meseta −16,9 · +70 pA: dispara todo el escalón')
// SOLO_CORR=1: solo con la corrección y cada pulso suelto (regla 20261122-014048-director-D2-admisibles.md). Sin ruido es determinista: 1 semilla.
const med = a => { const x = [...a].sort((p, q) => p - q), n = x.length; return n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2 }
const veredicto = (a, b) => a >= 5 && b <= 3 ? 'REPRODUCE el patrón' : (b > 3 ? 'SOSTENIDO' : '') + (a < 5 ? (b > 3 ? ' y ' : '') + 'SIN RÁFAGA' : '')
const SC = process.env.SOLO_CORR === '1'
for (const sinCorr of SC ? [false] : [false, true]) for (const serie of SC ? [false] : [false, true]) for (const [nom, sig, ns] of [['sin ruido', 0, 1], ['con ruido', cfg.sig, NS]]) {
  const filas = []; for (let s = 1; s <= ns; s++) filas.push(correr(sinCorr, sig, s, PUL, serie))
  res.casos.push({ sinCorr, serie, nombre: nom, filas })
  console.log(`\n== ${sinCorr ? 'SIN corrección (partida −50 con corriente fija)' : 'CON corrección de −' + (cfg.corrSeki ?? 13) + ' mV (partida ' + (-50 - (cfg.corrSeki ?? 13)).toFixed(1) + ' con corriente fija)'} · ${serie ? 'serie 30→50→70 cada 11 s' : 'cada pulso desde la célula asentada'} · ${nom}`)
  for (const [iP, P] of PUL.entries()) { const PN = NOM[iP]
    const xs = filas.map(fl => fl.find(o => o.P === P)), corr = sinCorr ? 0 : (cfg.corrSeki ?? 13)
    const ej = xs[0]
    const r1 = xs.map(o => o.sp.filter(t => t < 0.35).length), r2 = xs.map(o => o.sp.filter(t => t >= 0.35).length)
    console.log(`  ${P.toFixed(2)} pA (Seki +${PN}): mediana en 0–0,35 s ${med(r1)} · en 0,35–3 s ${med(r2)} · total ${med(xs.map(o => o.n))}${PN === 50 ? ' → REGLA (Seki +50): ' + veredicto(med(r1), med(r2)) : ' (sin regla)'}`)
    if (ns > 5) continue
    console.log(`  +${P} pA: disparos ${xs.map(o => o.n).join(' / ')} · en 0–0,4 s ${xs.map(o => o.sp.filter(t => t < 0.4).length).join(' / ')} · en 1,5–3 s ${xs.map(o => o.sp.filter(t => t >= 1.5).length).join(' / ')} · semilla 1: ${ej.sp.slice(0, 12).map(x => x.toFixed(3)).join(' ')}${ej.sp.length > 12 ? ' …' : ''} · meseta 0,45–2,9 s ${f(xs.reduce((s, o) => s + o.meseta, 0) / xs.length)} mV (sin corregir ${f(xs.reduce((s, o) => s + o.meseta, 0) / xs.length + corr)}) · base ${f(ej.base)} · Seki: ${SEKI[PN].disparos}, meseta ${SEKI[PN].meseta ?? '—'}`)
  }
}
fs.mkdirSync(__dirname + '/resultados', { recursive: true })
fs.writeFileSync(__dirname + `/resultados/diag_seki_${cfg.etiqueta || (cfg.cvar + '_u' + (-cfg.umbral))}.json`, JSON.stringify(res, null, 1))
