// DIAGNÓSTICO DEL RUIDO SIN AJUSTAR NADA (director, PLAN.md §6.3). Banco, 21/11/2026.
// Para el montaje que se le pase (mismas variables que banco_full.js: AX, BX, CONFIG, OPCIONES_JSON, PIEZA…), SIN disparos (umbral +1000),
// con el ruido OU tal cual (SIG, TAUI), da a −45 (antes del escalón) y a −23 (meseta) mV:
//   (1) el cociente sd antes / sd meseta (real 0,71 = 1,21 / 1,71);
//   (2) la autocorrelación a 95 ms (real: antes 0,32, meseta 0,23);
//   (3) la conductancia total de la parte cercana: (1 + x)/R, con x = adaptación ÷ fuga propia que da el motor (b.adaptacion(0).x),
//       en nS; y aparte la del sello (fuga de la pipeta), que no es de la célula.
// Lectura igual que la real (banco_full.medir: columnas de 19,05 ms, pluma PLUMA, mitad del trazo). 4 semillas (SEMILLAS=).
// El sitio por donde entra el ruido (soma / parte cercana / resto) se elegirá con la opción que programe el técnico (OPCIONES_JSON o PIEZA).
// Uso: equipo/banco/turno.sh equipo/banco/diag_ruido.js [ETIQUETA=…] [variables del montaje]
const fs = require('fs'), B = require('./banco_full.js')
const cfg0 = B.leerConfig(), LL = B.LECT[cfg0.lectura === 'png' ? 'png' : 'vector']   // lectura: la vectorial salvo LECTURA=png (PLAN §10.7)
const cfg = { ...cfg0, umbral: 1000, d17: 0, post: 0, dur: cfg0.dur || LL.dur }, NS = process.env.SEMILLAS ? +process.env.SEMILLAS : 4
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function tirada(semilla) {   // mismo orden de llamadas al azar que banco_full.corre
  const { b, pieza } = B.crear(cfg, true), FUGA = B.sello(cfg, b)
  const u = azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / cfg.taui), bb = Math.sqrt(1 - a * a)
  let paso = 0, eta = cfg.sig * gau(), fase = 'antes', q = 0, xA = 0, nA = 0, xM = 0, nM = 0, vA = 0, vM = 0
  const ms = () => { eta = a * eta + cfg.sig * bb * gau(); const extra = pieza && pieza.corriente ? pieza.corriente(b, fase, q) : 0; b.setCurrent(0, paso + eta + extra + 1000 * (0 - b.v(0)) / FUGA); b.run(1) }
  const v = [], tv = []
  for (q = 0; q < cfg.pre; q++) { ms(); if (q >= cfg.pre - 1800) { v.push(b.v(0)); tv.push(q + 1 - cfg.pre); xA += b.adaptacion(0).x; vA += b.v(0); nA++ } }
  paso = cfg.paso; fase = 'escalon'
  for (q = 0; q < cfg.dur; q++) { ms(); v.push(b.v(0)); tv.push(q + 1); if (q >= 300 && q < 5500) { xM += b.adaptacion(0).x; vM += b.v(0); nM++ } }
  return { o: { v, tv, sp: [], off: cfg.dur / 1000 }, xA: xA / nA, xM: xM / nM, vA: vA / nA, vM: vM / nM, FUGA }
}
const acc = { sdA: 0, sdM: 0, rA: 0, rM: 0, xA: 0, xM: 0, vA: 0, vM: 0 }; let FUGA = 0
for (let s = cfg.semilla0; s < cfg.semilla0 + NS; s++) {
  const r = tirada(s), m = B.medir(LL.leer(r.o, cfg), [], r.o.off, LL); FUGA = r.FUGA
  acc.sdA += m.D13_sd_antes / NS; acc.sdM += m.D6_sd / NS; acc.rA += m.D13_r95 / NS; acc.rM += m.D6_r95 / NS; acc.xA += r.xA / NS; acc.xM += r.xM / NS; acc.vA += r.vA / NS; acc.vM += r.vM / NS
}
const gL = 1000 / cfg.R, gS = 1000 / FUGA
const res = { etiqueta: cfg.etiqueta || 'sin_etiqueta', semillas: NS, sdAntes: acc.sdA, sdMeseta: acc.sdM, cociente: acc.sdA / acc.sdM, r95Antes: acc.rA, r95Meseta: acc.rM,
  vAntes: acc.vA, vMeseta: acc.vM, gAntes_nS: gL * (1 + acc.xA), gMeseta_nS: gL * (1 + acc.xM), gSello_nS: gS }
console.log(`DIAGNÓSTICO DEL RUIDO · ${new Date().toISOString()} · motor sha256 ${B.sha(cfg.motor)} · lectura ${LL.nombre} · ${res.etiqueta} · ruido ${cfg.sig} pA, ${cfg.taui} ms · pluma ${cfg.pluma} · escalón ${cfg.paso} pA · ${NS} semillas, sin disparos\nconfig: ${JSON.stringify(cfg)}`)
console.log('Columnas: tramo · voltaje medio (mV) · sd (mV) · autocorrelación a 95 ms · conductancia de la célula, parte cercana (nS) [sello aparte]')
console.log(`antes  | ${res.vAntes.toFixed(1)} | ${res.sdAntes.toFixed(2)} | ${res.r95Antes.toFixed(2)} | ${res.gAntes_nS.toFixed(2)} [sello ${gS.toFixed(2)}]`)
console.log(`meseta | ${res.vMeseta.toFixed(1)} | ${res.sdMeseta.toFixed(2)} | ${res.r95Meseta.toFixed(2)} | ${res.gMeseta_nS.toFixed(2)}`)
console.log(`cociente sd antes/meseta ${res.cociente.toFixed(2)} (real 0,71) · autocorrelación a 95 ms en la meseta ${res.r95Meseta.toFixed(2)} (real 0,23; antes 0,32) · conductancia meseta/antes ${(res.gMeseta_nS / res.gAntes_nS).toFixed(2)}`)
fs.mkdirSync(__dirname + '/resultados', { recursive: true }); fs.writeFileSync(__dirname + `/resultados/diag_ruido_${res.etiqueta}.json`, JSON.stringify({ sha256: B.sha(cfg.motor), lectura: LL.nombre, cfg, res }, null, 1))
