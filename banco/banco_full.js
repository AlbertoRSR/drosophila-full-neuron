// BANCO COMÚN del Equipo Full (banco, 21/11/2026). Full aislada (lLN2F_b, neurona 7178) con la COPIA del motor del equipo.
// Protocolo de Barth-Maron 2023 Fig. 3C, igual que las pruebas 29–32 (fly/fusion/ln/full_prueba29.js … 32.js):
// RUIDO DE CONDUCTANCIA (fase 3, PLAN §14.25; técnico 23/11/2026): con EN (mV, variable de entorno) la corriente de ruido es η·(EN − V_soma)/(EN − VREF), VREF −23,55
//   (variable VREF). Sin EN, η como siempre (bit a bit). Es la MISMA forma que banco/f2/f2lib.js, para la referencia de la fase 1.
const EN_F1 = process.env.EN != null && process.env.EN !== '' ? +process.env.EN : null, VREF_F1 = process.env.VREF != null && process.env.VREF !== '' ? +process.env.VREF : -23.55
const ruidoI = (eta, v) => (EN_F1 === null || EN_F1 === Infinity || EN_F1 === -Infinity ? eta : eta * (EN_F1 - v) / (EN_F1 - VREF_F1))   // EN=Infinity: el de siempre, bit a bit
//   8 s previos con la fuga del sello (la pipeta tira hacia 0 mV y deja la célula en −45,0 mV, D1) → escalón de I pA ⚪ (50; barrido 40/50/60)
//   durante 6,0 s (lectura vectorial, PLAN §10.3/§10.7; 5,7 s con la lectura vieja del .npy; ⚠ el pie del artículo dice «3-s pulses»: aviso 3/6 s abierto)
//   → 2 s sin escalón (para D15, la caída al quitar la corriente; no cambia nada de lo anterior).
//   Aparte, y por semilla: 3 s en reposo SIN fuga del sello (D17).
// R TOTAL = r50 · 50 / PASO (r50 = 605 MΩ, PLAN §8): se CALCULA desde el escalón; si alguien pasa una R incoherente, el banco ABORTA (PLAN §10.2).
// Montaje CORREGIDO (obligatorio para todo lo nuevo, PLAN §10.2): CONFIG=banco/config_corregido.json (A/B/E en nS, rTotal 'tau', C de uso o absoluta).
// Sin ese archivo, los valores por defecto de abajo son el montaje VIEJO (A × 0,5 · B × 0,1 · E de uso, en rho «× 1/R»; solo para comparar con las pruebas 29–32).
// Comunes: dos partes (C, C2, τ de la membrana de fusión) · soma aparte huella 1,5 · bajón 4,6 (Seki 2010) · F ka 5,5 p 0,1 · umbral −40 ⚪ (referencia) ·
//   ruido OU (Ornstein-Uhlenbeck) 4,9 pA, memoria 80 ms (prueba 30; se recalibra con la lectura vectorial, PLAN §10.7).
// El ruido usa EXACTAMENTE el mismo generador y el mismo orden de llamadas que full_prueba30.js (misma semilla → misma tirada).
//
// USO (siempre por turno):  equipo/banco/turno.sh equipo/banco/banco_full.js [VAR=valor ...]
//   Variables (todas opcionales): UMBRAL (−40) · AX (0,5) · BX (0,1) · BAJON (4,6) · FKA (5,5) · FP (0,1) · CC (c de C; vacío = de uso)
//   SIG (pA, 4,9) · TAUI (ms, 80) · PASO (pA, 50) · SEMILLAS (30) · SEMILLA0 (1) · QUITAR (p. ej. "A,E") · R (NO hace falta: se calcula; si se pasa y no es r50·50/PASO, aborta)
//   R50 (605) · V0 (−63) · VFUGA (−45,0) · D17 (1 = correr el reposo sin fuga) · ETIQUETA (nombre del resultado)
//   LECTURA: 'vector' (PUNTÚA, PLAN §10.7) · 'png' (la del .npy, solo informa) · 'ambas' (por defecto: las dos lado a lado; dos protocolos, 6,0 y 5,7 s)
//   PLUMA (lectura png: px de radio, 1; o 'elipse' = la pluma exacta ±28,7 ms × ±0,36 mV antes de rasterizar en columnas; la vectorial usa siempre la elipse)
//   Montaje corregido (o en CONFIG): ANS (A en nS) · BNS (B en nS; 0 = fuera) · ENS (E en nS) · CVAR ('uso' | 'absoluta') · RTOTAL (1 = fuga pasiva calculada, mantener 'tau')
//   ADAPT_JSON  = '{"C":{"tauEntrada":[5340]}}'  → se mezcla en las piezas de adaptación (cada campo, lista de 1 valor)
//   OPCIONES_JSON = '{...}'                      → se mezcla en las opciones de createBrainReal (piezas nuevas del técnico)
//   CONFIG = ruta.json                           → todas las anteriores en un archivo (claves en minúscula, como CFG abajo)
//   PIEZA = ruta.js  → módulo con  ajustar(cfg, ad, opciones)  (antes de crear la neurona) y/o  corriente(b, fase, ms)  (pA extra cada ms)
//   MOTOR = ruta del motor (por defecto la COPIA del equipo)
// Salida: tabla en pantalla + equipo/banco/resultados/<ETIQUETA>.json (valores por semilla, resumen y ✔/✘).
const fs = require('fs'), zlib = require('zlib'), path = require('path')
const BANCO = '~/jarvis-hud/fly/fusion/ln/equipo/banco/', DATOS = '~/jarvis-hud/lab/motor/'

// ------------------------------------------------------------------ configuración
const CFG = { motor: '~/jarvis-hud/fly/fusion/ln/equipo/motor/flybrain-real.js', neurona: 7178,
  r50: 605, R: null, V0: -63, // R TOTAL = r50·50/PASO: 605 MΩ con 50 pA (decisión del director, PLAN §8; misma lectura que D1 −45,0 y D3 −23,4) → 40 pA/756 · 50/605 · 60/504
  vfuga: -45.0, // vfuga: D1 leída con la mitad del trazo (director, PLAN §5)
  umbral: -40, ax: 0.5, bx: 0.1, bajon: 4.6, fka: 5.5, fp: 0.1, cc: null, sig: 4.9, taui: 80, paso: 50, pre: 8000, dur: null, post: 2000,
  ans: null, bns: null, ens: null, fvi: null, fki: null, ek: null, h10: null, tref: 0, sodioP: null, dpA: null, dmV: null, ekSeki: null, cvar: 'uso', cabs: { curva: 'absoluta', ka: 5.5, vHalf: -44.5, k: 5.6 }, rtotal: null, lectura: 'ambas',
  reposo: 3000, dt: 0.05, huella: 1.5, semillas: 30, semilla0: 1, quitar: [], pluma: 1, d17: 1, adapt: {}, opciones: {}, pieza: null, etiqueta: null }
const DUR = { vector: 6000, png: 5700 }   // ms de escalón según la lectura (vectorial 6,0 s; .npy 5,7 s)
// R total coherente con el escalón (PLAN §10.2): se calcula; si viene dada y no cuadra (± 0,5 MΩ), se aborta.
function fijarR(c, Rdada) {
  const Rc = c.r50 * 50 / c.paso
  if (Rdada !== undefined && Rdada !== null && Rdada !== '' && Math.abs(+Rdada - Rc) > 0.5) throw new Error(`R INCOHERENTE: R ${Rdada} MΩ con PASO ${c.paso} pA; con R × I fijo debe ser r50·50/PASO = ${Rc.toFixed(1)} MΩ (PLAN §8/§10.2). Aborto.`)
  c.R = Rc; return c
}
function comprobarR(c) { if (!(Math.abs(c.R * c.paso - c.r50 * 50) <= 0.5 * c.paso)) throw new Error(`R INCOHERENTE: R ${c.R} × PASO ${c.paso} ≠ r50 ${c.r50} × 50. Aborto.`) }
function leerConfig(env = process.env) {
  const c = JSON.parse(JSON.stringify(CFG))
  let Rdada = null
  if (env.CONFIG) { const j = JSON.parse(fs.readFileSync(env.CONFIG, 'utf8')); for (const [k, v] of Object.entries(j)) if (!k.startsWith('_')) c[k] = v; if (j.R != null) Rdada = j.R; c.config = env.CONFIG }
  const num = { UMBRAL: 'umbral', AX: 'ax', BX: 'bx', BAJON: 'bajon', FKA: 'fka', FP: 'fp', CC: 'cc', SIG: 'sig', TAUI: 'taui', PASO: 'paso',
    SEMILLAS: 'semillas', SEMILLA0: 'semilla0', R50: 'r50', FVI: 'fvi', FKI: 'fki', TREF: 'tref', SODIOP: 'sodioP', DPA: 'dpA', DMV: 'dmV', V0: 'V0', VFUGA: 'vfuga', D17: 'd17', DUR: 'dur', PRE: 'pre', POST: 'post', ANS: 'ans', ENS: 'ens', HUELLA: 'huella' }
  for (const [k, v] of Object.entries(num)) if (env[k] !== undefined && env[k] !== '') c[v] = +env[k]
  if (env.BNS !== undefined && env.BNS !== '') c.bns = env.BNS === 'fuera' ? 0 : +env.BNS
  if (env.CVAR) c.cvar = env.CVAR
  if (env.RTOTAL !== undefined && env.RTOTAL !== '') c.rtotal = env.RTOTAL === '0' ? null : { mantener: 'tau' }
  if (env.LECTURA) c.lectura = env.LECTURA
  // H10 (entrada espontánea de la red como conductancias en el árbol; motor/h10_grupos.js): H10_ECL, H10_PESO, H10_TASALN, H10_ESCALA (nS). Sustituye al OU: SIG 0.
  if (env.H10_ESCALA !== undefined && env.H10_ESCALA !== '') c.h10 = { ECl: +(env.H10_ECL ?? -74), peso: +(env.H10_PESO ?? 1), tasaLN: +(env.H10_TASALN ?? 4.6), escala_nS: +env.H10_ESCALA }
  if (env.PLUMA !== undefined && env.PLUMA !== '') c.pluma = env.PLUMA === 'elipse' ? 'elipse' : +env.PLUMA
  if (env.R !== undefined && env.R !== '') Rdada = env.R
  if (!['uso', 'absoluta'].includes(c.cvar)) throw new Error('CVAR debe ser uso o absoluta')
  if (!['vector', 'png', 'ambas'].includes(c.lectura)) throw new Error('LECTURA debe ser vector, png o ambas')
  if (env.QUITAR) c.quitar = env.QUITAR.split(',').map(s => s.trim()).filter(Boolean)
  if (env.ADAPT_JSON) c.adapt = JSON.parse(env.ADAPT_JSON)
  if (env.OPCIONES_JSON) c.opciones = JSON.parse(env.OPCIONES_JSON)
  if (env.PIEZA) c.pieza = env.PIEZA
  if (env.MOTOR) c.motor = env.MOTOR
  if (env.ETIQUETA) c.etiqueta = env.ETIQUETA
  return fijarR(c, Rdada)
}

// ------------------------------------------------------------------ motor y datos (se cargan una vez)
let MOT = null
function cargar(cfg) {
  if (MOT && MOT.ruta === cfg.motor) return MOT
  const { createBrainReal, leerMembrana, leerAdapt } = require(cfg.motor)
  const gz = f => { const r = zlib.gunzipSync(fs.readFileSync(DATOS + f)); return r.buffer.slice(r.byteOffset, r.byteOffset + r.length) }
  MOT = { ruta: cfg.motor, createBrainReal, M: leerMembrana(gz('membrana2-fusion.bin.gz')), AD: leerAdapt(gz('adapt-fusion.bin.gz')) }
  return MOT
}
// generador de full_prueba30.js (mulberry32) y gaussiana de Box-Muller, idénticos
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

const _rp = new Map()
function rPasivaDe(cfg) { if (!cfg.rtotal) return cfg.R   // célula de Seki: R ya es la pasiva de la 3C
  const k = JSON.stringify([cfg.paso, cfg.r50, cfg.vfuga, cfg.rtotal, cfg.ans, cfg.bns, cfg.ens, cfg.ek, cfg.adapt]); if (!_rp.has(k)) _rp.set(k, crear({ ...cfg, dmV: null }, true).b.rTotal(0).R); return _rp.get(k) }
function crear(cfg, conFuga) {
  const { createBrainReal, M, AD } = cargar(cfg), i = cfg.neurona
  const ad = {}; for (const m of ['A', 'B', 'C', 'D', 'E']) if (AD[m]) { const o = { ...AD[m] }; for (const k of Object.keys(o)) if (o[k] && o[k].length) o[k] = [o[k][i]]; ad[m] = o }
  ad.B.rho = [ad.B.rho[0] * cfg.bx]; ad.A.rho = [ad.A.rho[0] * cfg.ax]; ad.F = { ka: [cfg.fka], p: cfg.fp }; if (cfg.fvi != null) ad.F.Vi = cfg.fvi; if (cfg.fki != null) ad.F.ki = cfg.fki   // variantes de la curva de F (H8, PLAN §11)
  if (cfg.cc !== null && cfg.cc !== undefined) ad.C.c = [cfg.cc]
  // montaje corregido (PLAN §4.1, §10.2): A, B y E en nS fijos (no «× 1/R»); B 0 = fuera; C absoluta (Wang 2013, ka 5,5 como F)
  if (cfg.ans != null) ad.A.nS = [cfg.ans]
  if (cfg.sodioP != null) { ad.sodioPersistente = [cfg.sodioP]; ad.F = { ...ad.F, p: 0 } }   // H12b (PLAN §12.37): A = P + (1 − P)·h·s; F SIN suelo (P lo sustituye)
  // H12a: bomba en mV por disparo (DMV) → pA con la R PASIVA de b.rTotal(0) de ESTE escalón (decisión del director); techo igual (Imax mV → Imax_pA)
  if (cfg.dmV != null) { const Rp = rPasivaDe(cfg), Imx = (ad.D && ad.D.Imax != null) ? (Array.isArray(ad.D.Imax) ? ad.D.Imax[0] : ad.D.Imax) : 15
    ad.D = { ...(ad.D || {}), pA: [cfg.dmV * 1000 / Rp], Imax_pA: Imx * 1000 / Rp }; delete ad.D.gamma }
  if (cfg.dpA != null) ad.D = { ...(ad.D || {}), pA: [cfg.dpA] }   // H12a: corriente de la bomba por disparo (pA; = mV/disparo · 1000 / R pasiva)
  if (cfg.ek != null) ad.EK = cfg.ek   // EK por protocolo (PLAN §10.14): 3C −97,9; Seki −84,9 (banco_seki pone ekSeki)
  if (cfg.bns != null) { if (cfg.bns === 0) delete ad.B; else ad.B.nS = [cfg.bns] }
  if (cfg.ens != null) ad.E.nS = [cfg.ens]
  if (cfg.cvar === 'absoluta') ad.C = { ...ad.C, ...cfg.cabs }
  for (const [m, o] of Object.entries(cfg.adapt || {})) ad[m] = { ...(ad[m] || {}), ...o }
  for (const m of cfg.quitar) delete ad[m]
  const opciones = { dt: cfg.dt, adapt: ad, propia: { I: [0], enResto: [0] }, disparo: { tRef: new Float32Array([cfg.tref || 0]), huella: new Float32Array([cfg.huella]), reinicio: new Float32Array([0]), bajon: new Float32Array([cfg.bajon]) } }
  // rTotal, forma nueva del motor (PLAN §10.11, sha d4cad0f5…): sello y R pasiva resueltos juntos con D1 (Vantes = vfuga) y ΔV (dV, mV) a ese escalón.
  // Forma vieja (sin dV en la config): { R, Vsello } con la R total = r50·50/PASO.
  if (cfg.h10) { const { entradaRedH10 } = require('./h10_grupos.js'); opciones.entradaRed = entradaRedH10({ ...cfg.h10, semilla: cfg._semillaRed ?? 1 }) }
  if (cfg.rtotal) { comprobarR(cfg); opciones.rTotal = cfg.rtotal.dV != null ? { Vantes: cfg.vfuga, dV: cfg.rtotal.dV, Ipaso: cfg.paso, Esello: 0, mantener: cfg.rtotal.mantener || 'tau' }
    : { R: cfg.R, Ipaso: cfg.paso, Vsello: cfg.vfuga, Esello: 0, mantener: cfg.rtotal.mantener || 'tau' } }
  for (const [k, v] of Object.entries(cfg.opciones || {})) opciones[k] = (v && typeof v === 'object' && !Array.isArray(v) && opciones[k] && typeof opciones[k] === 'object') ? { ...opciones[k], ...v } : v
  const pieza = cfg.pieza ? require(path.resolve(cfg.pieza)) : null
  if (pieza && pieza.ajustar) pieza.ajustar(cfg, ad, opciones)
  const b = createBrainReal({ R: [cfg.R], C: [M.C[i]], V0: [cfg.V0], dist: [cfg.umbral - cfg.V0], C2: [M.C2[i]], tau: [M.tau[i]] }, null, opciones)
  return { b, pieza }
}

// Resistencia del sello (MΩ). Con rTotal: la que calcula el MOTOR (b.rTotal(0).Rsello; PLAN §10.10: la que deja la célula NO lineal en vfuga sin escalón;
// una sola fórmula para motor y banco). Sin rTotal (montaje viejo): la lineal de las pruebas 29–32, que deja una célula lineal de R TOTAL en vfuga.
function sello(cfg, b) {
  const rt = cfg.rtotal && b.rTotal ? b.rTotal(0) : null
  if (rt && rt.Rsello > 0) { if (Math.abs((rt.Vsello ?? cfg.vfuga) - cfg.vfuga) > 1e-6) throw new Error(`sello: el motor usa Vsello ${rt.Vsello} y el banco ${cfg.vfuga}`); return rt.Rsello }
  return (-cfg.vfuga) / ((cfg.vfuga - cfg.V0) / cfg.R)
}
// Una tirada (una semilla). Devuelve el voltaje del soma cada ms (de −1,8 s a +7,7 s del inicio del escalón) y los disparos (s).
function corre(cfg, semilla) {
  comprobarR(cfg); if (!cfg.dur) cfg = { ...cfg, dur: DUR[cfg.lectura === 'png' ? 'png' : 'vector'] }
  cfg = { ...cfg, _semillaRed: semilla * 7919 + 3 }   // semilla propia de la red H10 (si está)
  const { b, pieza } = crear(cfg, true), V0 = cfg.V0, R = cfg.R
  const FUGA = sello(cfg, b)
  const u = azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / cfg.taui), bb = Math.sqrt(1 - a * a)
  let paso = 0, eta = cfg.sig * gau(), fase = 'antes', q = 0
  const ms = () => { eta = a * eta + cfg.sig * bb * gau(); const extra = pieza && pieza.corriente ? pieza.corriente(b, fase, q) : 0; b.setCurrent(0, paso + ruidoI(eta, b.v(0)) + extra + 1000 * (0 - b.v(0)) / FUGA); b.run(1) }
  const ts = []; b.onSpike((n, c) => ts.push(c))
  const v = [], tv = []
  for (q = 0; q < cfg.pre; q++) { ms(); if (q >= cfg.pre - 1800) { v.push(b.v(0)); tv.push(q + 1 - cfg.pre) } }
  const t0real = b.t; paso = cfg.paso; fase = 'escalon'
  for (q = 0; q < cfg.dur; q++) { ms(); v.push(b.v(0)); tv.push(q + 1) }
  paso = 0; fase = 'despues'
  for (q = 0; q < cfg.post; q++) { ms(); v.push(b.v(0)); tv.push(cfg.dur + q + 1) }
  return { v, tv, sp: ts.map(x => (x - t0real) / 1000), off: cfg.dur / 1000, sello: FUGA, rt: b.rTotal ? b.rTotal(0) : null }
}
// D17: reposo SIN la fuga del sello (la célula a su reposo propio), mismo ruido. Disparos y voltaje medio en los últimos 2 s.
function reposo(cfg, semilla) {
  const { b } = crear({ ...cfg, _semillaRed: semilla * 7919 + 5 }, false)
  const u = azar(semilla * 7919 + 17), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / cfg.taui), bb = Math.sqrt(1 - a * a)
  let eta = cfg.sig * gau(), s = 0, n = 0; const ts = []; b.onSpike((x, c) => ts.push(c))
  for (let q = 0; q < cfg.reposo + 2000; q++) { eta = a * eta + cfg.sig * bb * gau(); b.setCurrent(0, ruidoI(eta, b.v(0))); b.run(1); if (q >= cfg.reposo) { s += b.v(0); n++ } }
  return { n: ts.filter(c => c >= b.t - 2000).length, v: s / n }
}

// ------------------------------------------------------------------ LECTURAS «COMO LA FIGURA» (la misma operación en la real y en el modelo)
// Dos lecturas de la real, lado a lado (PLAN §10.3); PUNTÚA la vectorial, el .npy solo informa (PLAN §10.7, fijado antes de ver resultados):
//  'vector': traza vectorial del PDF (lector, figuras/bm3C_*; banco/real_vector.json de banco/real_vector.py): bordes de la tinta en rejilla de 1 ms,
//     t = 0 en el salto del voltaje, escalón 6,0 s. La pluma es una ELIPSE de ±28,7 ms × ±0,36 mV (medida en la figura, traspaso-lector §3.5) y el modelo
//     se «dibuja» con ella: borde sup.(t) = máx_{|τ|≤28,7 ms}[v(t+τ) + 0,36·√(1−(τ/28,7)²)]; inferior igual con mín. y −; mitad = media de los dos.
//  'png': el .npy de la medida 29 (columnas de 1/52,5 s = 19,05 ms, banco/real_traza.json), escalón 5,7 s. La columna n cubre [n·W, (n+1)·W) ms;
//     el modelo se lee con pluma de r px (r = 1 ⚪: la columna toma mín./máx. en [(n−r)·W, (n+1+r)·W)) o, con PLUMA=elipse, con la elipse exacta
//     rasterizada en las columnas (mín./máx. de los bordes de la elipse dentro de la columna).
const W = 1000 / 52.5
let RV = null
function realVectorJSON() { if (!RV) RV = JSON.parse(fs.readFileSync(BANCO + 'real_vector.json', 'utf8')); return RV }
function elipse(s) {   // s.tv: ms enteros consecutivos; devuelve la rejilla de 1 ms con los bordes de la tinta
  const j = realVectorJSON(), PM = j.pluma_ms, PV = j.pluma_mV / 2, J = Math.floor(PM), w = []
  for (let d = -J; d <= J; d++) w.push(PV * Math.sqrt(Math.max(0, 1 - (d / PM) ** 2)))
  const T = [], lo = [], hi = [], v = s.v
  for (let k = J; k < v.length - J; k++) {
    let mx = -1e9, mn = 1e9
    for (let d = -J; d <= J; d++) { const x = v[k + d], e = w[d + J]; if (x + e > mx) mx = x + e; if (x - e < mn) mn = x - e }
    T.push(s.tv[k] / 1000); lo.push(mn); hi.push(mx)
  }
  return { T, lo, hi }
}
function columnasDe(tv, lov, hiv, r) {
  const T = [], lo = [], hi = [], n0 = Math.ceil(tv[0] / W) + 1 + r, n1 = Math.floor(tv[tv.length - 1] / W) - 1 - r
  let k0 = 0
  for (let n = n0; n <= n1; n++) {
    const a = (n - r) * W, z = (n + 1 + r) * W; let mn = 1e9, mx = -1e9
    while (k0 < tv.length && tv[k0] < a) k0++
    for (let k = k0; k < tv.length && tv[k] < z; k++) { if (lov[k] < mn) mn = lov[k]; if (hiv[k] > mx) mx = hiv[k] }
    T.push((n + 0.5) * W / 1000); lo.push(mn); hi.push(mx)
  }
  return { T, lo, hi }
}
function columnasSim(s, r) {
  if (r === 'elipse') { const e = elipse(s); return columnasDe(e.T.map(x => Math.round(x * 1000)), e.lo, e.hi, 0) }
  return columnasDe(s.tv, s.v, s.v, r)
}
let REAL = null
function real() {   // lectura png (.npy corregido tras 5,63 s)
  if (REAL) return REAL
  const j = JSON.parse(fs.readFileSync(BANCO + 'real_traza.json', 'utf8')), T = j.T, hi = j.hi
  // disparos de la real: centro de cada racha de columnas con el borde superior por encima de 0 mV (medida 29: 0,18 … 4,03 + 5,70 artefacto)
  const sp = []; let a = -1; for (let k = 0; k <= T.length; k++) { const on = k < T.length && hi[k] > 0; if (on && a < 0) a = k; if (!on && a >= 0) { sp.push((T[a] + T[k - 1]) / 2); a = -1 } }
  REAL = { cols: { T, lo: j.lo, hi }, sp, off: sp[sp.length - 1] }   // el último «disparo» (5,705 s) es el artefacto de quitar la corriente
  return REAL
}
function realVector() {   // lectura vectorial: disparos = centro de la banda alta del lector (0,17 · 0,59 · 0,87 · 1,00 · 2,08 · 2,88 · 4,22 · 5,98)
  const j = realVectorJSON(); return { cols: { T: j.T, lo: j.lo, hi: j.hi }, sp: j.sp, off: j.off }
}
// FINAL: disparos desde aquí no puntúan. png: el de 5,70 es el corte de la corriente. vector: puntúan todos los disparos hasta el fin del escalón ('off'):
// el 8.º evento (5,981 s) es DISPARO (lector, figuras/bm3C.json; PLAN §10.12) → D10 real = 8; igual en el modelo.
// finAntes: fin de la ventana «antes del escalón» (D1, D13): con la elipse, la subida se ve desde −28,7 ms → −0,04 s (como el lector).
// esc: las ventanas de RECUENTO definidas sobre la escala vieja del .npy (D8 «grupo de tres» 0,5–1 s; antes de 1 s; 1–2 s) se pasan a la escala nueva
//   con la conversión entre las dos lecturas: t_nuevo = 1,045·t_viejo − 0,020 s (escala, lector §3.1, y origen: 0,181→0,169, 0,981→1,004, 2,010→2,081)
//   → 0,5025–1,025 · 0–1,025 · 1,025–2,07 s. Es la MISMA diana en la otra escala (decisión de lectura del banco ⚪, tomada antes de puntuar ningún modelo
//   con la lectura vectorial). Ojo: los bordes quedan a 11–21 ms de disparos reales (1,004 y 2,081), dentro del error de tiempo: recuentos frágiles. lags: autocorrelación a 19 · 38 · 57 · 95 ms en puntos de la rejilla de cada lectura.
const LECT = {
  vector: { nombre: 'vector', dur: 6000, final: 'off', finAntes: -0.04, esc: t => Math.max(0, 1.045 * t - 0.020), lags: [19, 38, 57, 95], real: () => realVector(), leer: o => elipse(o), puntua: true },
  png: { nombre: 'png', dur: 5700, final: 5.65, finAntes: -0.02, esc: t => t, lags: [1, 2, 3, 5], real: () => real(), leer: (o, cfg) => columnasSim(o, cfg.pluma), puntua: false },
}

// ------------------------------------------------------------------ MEDIDA (una sola función para la real y para el modelo)
const EXCL = 0.06            // s: puntos a ± 60 ms de un disparo no cuentan para el voltaje (con esto la real da la autocorrelación publicada en la prueba 30)
const FINAL = 5.65           // (lectura png; la vectorial usa LECT.vector.final)
function medir(cols, sp, off, LL = LECT.png) {
  const FIN = LL.final === 'off' ? off + 1e-6 : LL.final
  const { T, lo, hi } = cols, mid = lo.map((x, k) => (x + hi[k]) / 2), d = sp.filter(t => t >= 0 && t < FIN), todos = sp
  const libre = k => !todos.some(s => Math.abs(T[k] - s) <= EXCL + 1e-4)
  const sel = (a, z) => { const r = []; for (let k = 0; k < T.length; k++) if (T[k] >= a && T[k] < z && libre(k)) r.push(k); return r }
  const media = (a, z, y = mid) => { const ix = sel(a, z); return ix.length ? ix.reduce((s, k) => s + y[k], 0) / ix.length : NaN }
  const ruido = (a, z) => {
    const ix = sel(a, z), ok = new Set(ix), mu = ix.reduce((s, k) => s + mid[k], 0) / ix.length, v = ix.reduce((s, k) => s + (mid[k] - mu) ** 2, 0) / ix.length
    const r = L => { let s = 0, n = 0; for (const k of ix) if (ok.has(k + L)) { s += (mid[k] - mu) * (mid[k + L] - mu); n++ } return s / n / v }
    return { sd: Math.sqrt(v), r: LL.lags.map(r) }
  }
  const col = t => { let b = 0; for (let k = 1; k < T.length; k++) if (Math.abs(T[k] - t) < Math.abs(T[b] - t)) b = k; return mid[b] }
  const mes = media(0.3, 5.5), rm = ruido(0.3, 5.5), ra = ruido(-1.8, LL.finAntes), e = LL.esc || (t => t)
  const cam = d.filter(t => t > 0.2 && t < 5.2).map(t => media(t + 0.1, t + 0.3) - media(t - 0.15, t - 0.03)).filter(x => !isNaN(x))
  const tard = d.filter(t => t > 2).map(t => media(t - 0.15, t - 0.03)).filter(x => !isNaN(x))
  const isi = d.slice(1).map((t, k) => t - d[k])
  let vmax = -1e9; for (const k of sel(0.3, 5.5)) vmax = Math.max(vmax, mid[k])
  let vmin = 1e9; for (const k of sel(off + 0.05, off + 0.4)) vmin = Math.min(vmin, mid[k])
  const cuenta = (a, z) => d.filter(t => t >= a && t < z).length
  // DD (H13, regla 20261122-064501): deriva de la meseta CON disparos = pendiente lineal (mV/s) de la mitad del trazo en 0,3–5,5 s sin ±60 ms de cada disparo (igual que figuras/deriva_extra.json)
  const ixd = sel(0.3, 5.5), mtd = ixd.reduce((a, k) => a + T[k], 0) / (ixd.length || 1), mvd = ixd.reduce((a, k) => a + mid[k], 0) / (ixd.length || 1)
  const derivaDD = ixd.length > 2 ? ixd.reduce((a, k) => a + (T[k] - mtd) * (mid[k] - mvd), 0) / ixd.reduce((a, k) => a + (T[k] - mtd) ** 2, 0) : NaN
  return {
    D1_v_antes: media(-1.8, LL.finAntes), D2_disp_antes: sp.filter(t => t < 0).length,
    D3_meseta: mes, D3_meseta_bordeInf: media(0.3, 5.5, lo), D4_v50: col(0.0476), D4_v300: col(0.2952),
    D5_cambio: cam.length ? cam.reduce((a, b) => a + b, 0) / cam.length : NaN, D5_n: cam.length,
    D6_sd: rm.sd, D6_r19: rm.r[0], D6_r38: rm.r[1], D6_r57: rm.r[2], D6_r95: rm.r[3],
    D7_primer: d.length ? d[0] : NaN, D8_grupo_05_1: cuenta(e(0.5), e(1.0)), D8_grupo_05_1_m: cuenta(0.988 * e(0.5), 0.988 * e(1.0)), D8_grupo_05_1_p: cuenta(1.012 * e(0.5), 1.012 * e(1.0)), D9_tras2: d.filter(t => t > 2).length, D9_ultimo: d.length ? d[d.length - 1] : NaN,
    D10_total: d.length, D11_vmax: vmax, D12_antesTardios: tard.length ? tard.reduce((a, b) => a + b, 0) / tard.length - mes : NaN,
    D13_sd_antes: ra.sd, D13_r19: ra.r[0], D13_r38: ra.r[1], D13_r57: ra.r[2], D13_r95: ra.r[3],
    D15_v_01: col(off + 0.1), D15_min: vmin, D15_media_08_18: media(off + 0.8, off + 1.8),
    D16_isi_mediana: isi.length ? [...isi].sort((a, b) => a - b)[Math.floor(isi.length / 2)] : NaN, D16_isi_max: isi.length ? Math.max(...isi) : NaN, DD_deriva: derivaDD,
    V_antes1: cuenta(0, e(1)), V_1a2: cuenta(e(1), e(2)), V_antes1_m: cuenta(0, 0.988 * e(1)), V_1a2_m: cuenta(0.988 * e(1), 0.988 * e(2)), V_antes1_p: cuenta(0, 1.012 * e(1)), V_1a2_p: cuenta(1.012 * e(1), 1.012 * e(2)), W_0_005: cuenta(0, 0.05), W_005_02: cuenta(0.05, 0.2), W_02_05: cuenta(0.2, 0.5), W_05_1: cuenta(0.5, 1), W_1_2: cuenta(1, 2), W_2_3: cuenta(2, 3), W_3_4: cuenta(3, 4), W_4_5: cuenta(4, 5), W_5_fin: cuenta(5, FIN),
    tiempos: d
  }
}

// ------------------------------------------------------------------ TABLA DE PUNTUACIÓN
// Tipo según informes/PLAN.md §1 (director), con §10.1/§10.7: D4 GASTADA (se informa, no puntúa). Criterio: con ruido, el valor real debe caer en el 5–95 %
// de las semillas del modelo, ensanchado por el error de lectura de la figura (margen): voltajes ± 0,5 mV (2 píxeles ⚪); recuentos 0; tiempos 't':
//   lectura png ± 0,02 s (1 píxel); lectura vectorial (director tras «OK REVISOR LECTURA 3C»): máx(± 0,02 s; ± 1,2 % del tiempo) → ± 0,05 s a 4 s.
const DIANAS = [
  ['D1_v_antes', 'D1', 'Voltaje antes del escalón (mV)', 'EXACTA', 0.5],
  ['D2_disp_antes', 'D2', 'Disparos en los 1,8 s antes del escalón', 'COMP', 0],
  ['D3_meseta', 'D3', 'Meseta 0,3–5,5 s, mitad del trazo (mV)', 'EXACTA', 0.5],
  ['D4_v50', 'D4', 'Soma a 50 ms (mV)', 'GASTADA', 0.5],
  ['D5_cambio', 'D5', 'Cambio del soma tras cada disparo (mV)', 'CAL usada', 0.5],
  ['D6_sd', 'D6', 'Ruido en la meseta: sd (mV)', 'CAL usada', 0],
  ['D6_r19', 'D6', 'Ruido en la meseta: autocorrelación a 19 ms', 'CAL usada', 0],
  ['D6_r95', 'D6', 'Ruido en la meseta: autocorrelación a 95 ms', 'CAL usada', 0],
  ['D7_primer', 'D7', 'Primer disparo (s)', 'COMP', 't'],
  ['D8_grupo_05_1', 'D8', 'Disparos entre 0,5 y 1 s (grupo de tres)', 'COMP', 0],
  ['D9_tras2', 'D9', 'Disparos después de 2 s', 'COMP', 0],
  ['D9_ultimo', 'D9', 'Último disparo (s)', 'COMP', 't'],
  ['D10_total', 'D10', 'Disparos en el escalón (png: sin el artefacto de 5,70)', 'COMP', 0],
  ['D11_vmax', 'D11', 'Voltaje máximo sin disparo, meseta (mV)', 'COMP', 0.5],
  ['D12_antesTardios', 'D12', 'Subida previa a los disparos tardíos (−150 a −30 ms, menos la meseta; mV)', 'COMP', 0.5],
  ['D13_sd_antes', 'D13', 'Ruido antes del escalón: sd (mV) — gastada para H7', 'GASTADA', 0],
  ['D13_r19', 'D13', 'Ruido antes del escalón: autocorrelación a 19 ms — gastada para H7', 'GASTADA', 0],
  ['D15_v_01', 'D15', 'Al quitar la corriente: voltaje a +0,1 s (mV)', 'COMP', 0.5],
  ['D15_min', 'D15', 'Al quitar la corriente: mínimo 0,05–0,4 s (mV)', 'COMP', 0.5],
  ['D15_media_08_18', 'D15', 'Al quitar la corriente: media 0,8–1,8 s (mV)', 'COMP', 0.5],
  ['DD_deriva', 'DD', 'Deriva de la meseta con disparos, 0,3–5,5 s (mV/s; margen ± 0,15 = error de la real por bloques)', 'COMP', 0.15],
  ['D16_isi_mediana', 'D16', 'Intervalo entre disparos, mediana (s)', 'COMP inform.', 't'],
  ['D16_isi_max', 'D16', 'Intervalo entre disparos, el mayor (s)', 'COMP inform.', 't'],
  ['V_antes1', '—', 'Disparos antes de 1 s', 'COMP (D7–D8)', 0],
  ['V_1a2', '—', 'Disparos entre 1 y 2 s', 'COMP (D8–D9)', 0],
]
function margenDe(m, r, lect) { if (m !== 't') return m; return lect === 'vector' ? Math.max(0.02, 0.012 * Math.abs(r)) : 0.02 }
function pct(a, p) { const s = a.filter(x => !isNaN(x)).sort((x, y) => x - y); if (!s.length) return NaN; const i = p * (s.length - 1), f = Math.floor(i); return s[f] + (s[Math.min(f + 1, s.length - 1)] - s[f]) * (i - f) }
function puntuar(R, sims, lect = 'png') { return puntuarCon(DIANAS, R, sims, lect) }
function puntuarCon(DD, R, sims, lect = 'png') {
  return DD.map(([k, id, nom, tipo, m0]) => {
    const xs = sims.map(s => s[k]), val = xs.filter(x => !isNaN(x)), r = R[k], m = margenDe(m0, r, lect)
    const p5 = pct(xs, 0.05), p95 = pct(xs, 0.95), mu = val.reduce((a, b) => a + b, 0) / (val.length || 1)
    const juzga = (r, xs) => { const val = xs.filter(x => !isNaN(x)), p5 = pct(xs, 0.05), p95 = pct(xs, 0.95); return isNaN(r) ? null : val.length >= 0.5 * xs.length && r >= p5 - m - 1e-9 && r <= p95 + m + 1e-9 }
    const ok = juzga(r, xs)
    // recuentos por ventana: también con los bordes ± 1,2 % (revisión 11); si el veredicto cambia → «marginal por escala» (no cuenta solo)
    let marginal = false
    if (R[k + '_m'] !== undefined && sims.length && sims[0][k + '_m'] !== undefined) for (const v of ['_m', '_p']) if (juzga(R[k + v], sims.map(s => s[k + v])) !== ok) marginal = true
    return { k, id, nom, tipo, margen: m, real: r, media: val.length ? mu : NaN, p5, p95, validas: val.length, n: xs.length, cumple: ok, marginal }
  })
}
// Tabla completa: añade D17 si se corrió. La parte de voltaje de D17 NO puntúa (revisor, revisión 03 §2.1: V0 −63 es dato de entrada).
function tabla(RM, sims, cfg, lect = 'png') {
  const D = [...DIANAS]; if (sims.length && sims[0].D17_disp !== undefined) D.push(['D17_disp', 'D17', 'Reposo sin fuga del sello: disparos en 2 s', 'COMP', 0], ['D17_v', 'D17', 'Reposo sin fuga del sello: voltaje (mV; real ≈ −60/−62, sin traza)', 'ENTRADA', 0])
  const RR = { ...RM, D17_disp: 0, D17_v: -61 }, t = puntuarCon(D, RR, sims, lect)
  for (const x of t) if (x.k === 'D17_v' || x.tipo === 'GASTADA' || x.tipo === 'EXACTA') x.cumple = null   // D1/D3 exactas por construcción (PLAN §10.11): se informan
  return t
}
function resumenComp(t) { const c = t.filter(x => x.tipo.startsWith('COMP') && x.cumple !== null); return { ok: c.filter(x => x.cumple).length, n: c.length, marginales: c.filter(x => x.marginal).map(x => x.id + (x.cumple ? '✔' : '✘')) } }
const f = (x, d = 2) => (x === null || x === undefined || isNaN(x)) ? '—' : (+x).toFixed(d)
function sha(ruta) { try { return require('crypto').createHash('sha256').update(fs.readFileSync(ruta)).digest('hex') } catch (e) { return 'ERROR ' + e.message } }
// Conductancia media de la red H10 (nS): Σ escala·peso·Σn·tasa·área de la doble exponencial de pico 1 (regla H10 v2, punto 2)
function gMediaH10(h10, motor) { const { entradaRedH10 } = require('./h10_grupos.js'), o = entradaRedH10({ ...h10, semilla: 1 }); let g = 0, por = {}
  for (const G of o.grupos) { const td = G.tauCaida_ms, tr = G.tauSubida_ms ?? 1, tp = Math.log(td / tr) * td * tr / (td - tr), pk = Math.exp(-tp / td) - Math.exp(-tp / tr), area = (td - tr) / pk
    const x = o.escala_nS * (G.peso ?? 1) * G.n.reduce((a, b) => a + b, 0) * G.tasa_Hz / 1000 * area; por[G.nombre] = x; g += x } return { total: g, por } }
function lecturasDe(cfg) { return cfg.lectura === 'ambas' ? ['vector', 'png'] : [cfg.lectura] }

// ------------------------------------------------------------------ programa
if (require.main === module) {
  const cfg = leerConfig(), LS = lecturasDe(cfg), SHA = sha(cfg.motor)
  const et = cfg.etiqueta || `umbral${cfg.umbral}_sig${cfg.sig}`
  const RMs = {}; for (const L of LS) { const Rl = LECT[L].real(); RMs[L] = medir(Rl.cols, Rl.sp, Rl.off, LECT[L]) }
  console.log(`BANCO COMÚN · ${new Date().toISOString()} · ${et}\nmotor ${cfg.motor} · sha256 ${SHA}${/^(f830af8f|1dbde731)/.test(SHA) ? ' (= OK REVISOR MONTAJE)' : ' ⚠ NO es un sha con OK MONTAJE (f830af8f… / 1dbde731…)'}`)
  console.log(`ESCALÓN ${cfg.paso} pA ⚪ · R total ${cfg.R.toFixed(1)} MΩ (= ${cfg.r50}·50/${cfg.paso}) · fuga del sello hacia ${cfg.vfuga} mV · ${cfg.rtotal ? 'fuga pasiva calculada (rTotal, mantener ' + (cfg.rtotal.mantener || 'tau') + ')' : 'SIN rTotal (montaje viejo)'} · A ${cfg.ans != null ? cfg.ans + ' nS' : '× ' + cfg.ax + ' (rho)'} · B ${cfg.bns === 0 ? 'fuera' : cfg.bns != null ? cfg.bns + ' nS' : '× ' + cfg.bx + ' (rho)'} · E ${cfg.ens != null ? cfg.ens + ' nS' : 'de uso (rho)'} · C ${cfg.cvar}`)
  console.log(`Lecturas: ${LS.map(L => L + (LECT[L].puntua ? ' (PUNTÚA)' : ' (solo informa)') + ' escalón ' + (cfg.dur || LECT[L].dur) / 1000 + ' s').join(' · ')} · ⚠ aviso 3 s / 6 s abierto (pie «3-s pulses» frente a barra 6,0 s)\nconfig: ${JSON.stringify(cfg)}`)
  for (const L of LS) console.log(`Real ${L}: disparos ${LECT[L].real().sp.map(x => x.toFixed(3)).join(' ')} (los posteriores a ${LECT[L].final} s no puntúan)`)
  const sims = {}, ej = {}; for (const L of LS) { sims[L] = []; ej[L] = [] }
  let primera = null
  for (let s = cfg.semilla0; s < cfg.semilla0 + cfg.semillas; s++) {
    const z = cfg.d17 ? reposo(cfg, s) : null
    for (const L of LS) {
      const o = corre({ ...cfg, dur: cfg.dur || LECT[L].dur }, s), m = medir(LECT[L].leer(o, cfg), o.sp, o.off, LECT[L])
      if (s === cfg.semilla0 && !primera) { primera = o; console.log(`Sello y fuga (del MOTOR, b.rTotal; PLAN §10.11): sello ${o.sello.toFixed(2)} MΩ · rTotal ${JSON.stringify(o.rt)}`) }
      if (z) { m.D17_disp = z.n; m.D17_v = z.v }
      sims[L].push(m); if (s < cfg.semilla0 + 3) ej[L].push(`  semilla ${s}: ${o.sp.filter(t => t >= 0 && t < LECT[L].final).map(x => x.toFixed(2)).join(' ')}`)
    }
  }
  const tabs = {}; for (const L of LS) tabs[L] = tabla(RMs[L], sims[L], cfg, L)
  // Corridas de CALIBRACIÓN: SOLO=D5_cambio,… → se imprime y se guarda solo esa diana (revisión 14: las corridas de calibración no enseñan las comprobaciones)
  const SOLO = process.env.SOLO ? process.env.SOLO.split(',') : null
  if (SOLO) { for (const L of LS) { tabs[L] = tabs[L].filter(t => SOLO.includes(t.k)); sims[L] = sims[L].map(m => Object.fromEntries(SOLO.map(k => [k, m[k]]))); RMs[L] = Object.fromEntries(SOLO.map(k => [k, RMs[L][k]])) }
    console.log(`\nCALIBRACIÓN (solo ${SOLO.join(', ')}):`); for (const L of LS) for (const t of tabs[L]) console.log(`${L} · ${t.id} ${t.nom}: real ${f(t.real)} · modelo ${f(t.media)} [${f(t.p5)} – ${f(t.p95)}] (${t.validas}/${t.n})`)
    fs.mkdirSync(BANCO + 'resultados', { recursive: true }); const lect = {}; for (const L of LS) lect[L] = { real: RMs[L], tabla: tabs[L], semillas: sims[L] }
    fs.writeFileSync(BANCO + 'resultados/' + et + '.json', JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, cfg, solo: SOLO, lecturas: lect, tabla: tabs[LS[0]], semillas: sims[LS[0]] }, null, 1)); return }
  console.log(`\n${cfg.semillas} semillas. Columnas: ID · diana · tipo · por lectura: real · modelo media [5 %–95 %] (válidas) · cumple`)
  const t0 = tabs[LS[0]]
  for (let i = 0; i < t0.length; i++) {
    const partes = LS.map(L => { const t = tabs[L][i]; return `${L} real ${f(t.real).padStart(7)} | modelo ${f(t.media).padStart(7)} [${f(t.p5)} – ${f(t.p95)}] (${t.validas}/${t.n}) ${t.cumple === null ? '—' : t.cumple ? '✔' : '✘'}${t.marginal ? ' (marginal por escala)' : ''}` })
    console.log(`${t0[i].id.padEnd(4)} ${t0[i].nom.padEnd(72)} ${t0[i].tipo.padEnd(13)} ${partes.join('  ‖  ')}`)
  }
  for (const L of LS) { const r = resumenComp(tabs[L]); console.log(`Comprobaciones ✔ con la lectura ${L}: ${r.ok} de ${r.n}${r.marginales.length ? ' · marginales por escala (no cuentan solos): ' + r.marginales.join(' ') : ''}${LECT[L].puntua ? ' (PUNTÚA)' : ' (solo informa)'}`) }
  for (const L of LS) { const d3 = tabs[L].find(t => t.k === 'D3_meseta'), d1 = tabs[L].find(t => t.k === 'D1_v_antes')
    console.log(`D1/D3 (${L}): antes ${f(d1.media)} (real ${f(d1.real)}) · meseta ${f(d3.media)} (real ${f(d3.real)}) · ΔV ${f(d3.media - d1.media)} (real ${f(d3.real - d1.real)}) · desviación meseta ${f(d3.media - d3.real)} mV`)
    if (d3 && Math.abs(d3.media - d3.real) > 0.3) console.log(`⚠ AVISO D3 (exacta por construcción, PLAN §10.11) con la lectura ${L}: la meseta del modelo ${d3.media.toFixed(2)} se desvía ${(d3.media - d3.real).toFixed(2)} mV de la real ${d3.real.toFixed(2)} (tolerancia 0,3).`) }
  const ventanas = ['W_0_005', 'W_005_02', 'W_02_05', 'W_05_1', 'W_1_2', 'W_2_3', 'W_3_4', 'W_4_5', 'W_5_fin']
  console.log('\nDisparos por ventana (s): 0–0,05 · 0,05–0,2 · 0,2–0,5 · 0,5–1 · 1–2 · 2–3 · 3–4 · 4–5 · 5–final')
  for (const L of LS) {
    console.log(`  ${L} real   ` + ventanas.map(k => RMs[L][k]).join(' · '))
    console.log(`  ${L} modelo ` + ventanas.map(k => f(sims[L].reduce((a, s) => a + s[k], 0) / sims[L].length, 1)).join(' · '))
    console.log(`Ejemplos ${L} (tiempos de disparo, s):\n` + ej[L].join('\n') + `\nReal ${L}: ${RMs[L].tiempos.map(x => x.toFixed(2)).join(' ')}`)
  }
  fs.mkdirSync(BANCO + 'resultados', { recursive: true })
  const sal = BANCO + 'resultados/' + et + '.json', P = LS[0], lecturas = {}
  for (const L of LS) lecturas[L] = { real: RMs[L], tabla: tabs[L], semillas: sims[L], puntua: LECT[L].puntua }
  fs.writeFileSync(sal, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, sello: primera ? primera.sello : null, rTotal: primera ? primera.rt : null, cfg, puntua: LS.find(L => LECT[L].puntua) || null, real: RMs[P], tabla: tabs[P], semillas: sims[P], lecturas }, null, 1))
  console.log('Guardado: ' + sal + ` (sha256 del motor ${SHA.slice(0, 8)}…)`)
  // Para el monitor del laboratorio (encargo de Alberto): la semilla 1 cada 10 ms de −0,5 a 7,5 s, sus disparos y un resumen.
  try {
    const pos = new Map(primera.tv.map((t, k) => [t, k])), t = [], v = []
    for (let ms = -500; ms <= 7500; ms += 10) { t.push(ms / 1000); const k = pos.get(ms); v.push(k === undefined ? null : +primera.v[k].toFixed(3)) }
    const d10 = t0.find(x => x.k === 'D10_total'), d7 = t0.find(x => x.k === 'D7_primer'), coma = (x, n) => isNaN(x) ? '—' : x.toFixed(n).replace('.', ',')
    const d = new Date(), z = n => String(n).padStart(2, '0')
    fs.writeFileSync(BANCO + 'ultima_traza.json', JSON.stringify({ etiqueta: et, hora: `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`, t, v,
      disparos: primera.sp.filter(x => x >= -0.5 && x <= 7.5).map(x => +x.toFixed(4)), resumen: `${coma(d10.media, 1)} disparos; primer ${coma(d7.media, 2)} s (real ${f(d10.real, 0)}; ${coma(d7.real, 2)} s)` }))
  } catch (e) { console.log('ultima_traza.json no escrito: ' + e.message) }
}
module.exports = { CFG, DUR, LECT, sello, gMediaH10, leerConfig, fijarR, comprobarR, crear, corre, reposo, columnasSim, elipse, real, realVector, medir, puntuar, tabla, resumenComp, lecturasDe, sha, DIANAS, W }
