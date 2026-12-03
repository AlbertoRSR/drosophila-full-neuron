// banco/f2/f2lib.js — utilidades del banco para la FASE 2 (motor dedicado motor2/full2.js). Banco, 22/11/2026.
// Regla: banco/examen/reglas/*-banco-fase2-calibracion.md. Todas las variantes de Para se piden por ETIQUETA (variantePara); el P usado se registra.
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const E = path.join(__dirname, '..', '..'), F2 = require(path.join(E, 'motor2', 'full2.js')), B = require(path.join(E, 'banco', 'banco_full.js'))
const TABLA = path.join(E, 'motor2', 'parametros-full2.json')
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const SHAS = () => ({ full2: sha(path.join(E, 'motor2', 'full2.js')), tabla: sha(TABLA), mod: process.env.F2_MOD_JSON || null })
const C_A = 13.5 + 2.44   // pF de cuerpo + zona (A uniforme por capacidad, PLAN §13.9.5)
const EK3C = -97.9, EKSEKI = -84.9, VANTES = -45.3, DV = 21.75, CORR = 13.8

// combo = { h: 'ODowd'|'Ping', ka, P: 0|'wang'|'lin', s: 'Wang'|'TEH1'|'DUM', tau (ms, entrada lenta) }; dens = { gNa, gKdr (nS/pF zona), A (nS total), shabCuerpo (nS/pF, 0,07) }
function tabla(combo, dens, extra = []) {
  const T0 = F2.cargarTabla(TABLA), a = dens.A / C_A
  const parche = { densidades_nSporPF: { cuerpo: { kca_A: a, ...(dens.shabCuerpo != null ? { shab: dens.shabCuerpo } : {}) }, siz: { para: dens.gNa, shab: dens.gKdr, kca_A: a } } }   // v2: Shab del cuerpo lo pone la tabla (0,07) o sus variantes
  // Fase 3: módulo por variable F2_MOD_JSON = {"variantes":[nombres de la tabla], "parche":{…}} (se registra en SHAS().mod). Orden: variantes del módulo, extra, densidades del banco, parche del módulo.
  const MOD = process.env.F2_MOD_JSON ? JSON.parse(process.env.F2_MOD_JSON) : null
  const vs = { ...T0.variantes, banco_dens: { _: 'densidades del banco (calibración fase 2)', parche } }; if (MOD && MOD.parche) vs.banco_mod = { _: 'módulo de la fase 3 (banco)', parche: MOD.parche }
  let T = F2.aplicarVariantes({ ...T0, variantes: vs }, [...(MOD && MOD.variantes || []), ...extra, 'banco_dens', ...(MOD && MOD.parche ? ['banco_mod'] : [])])
  T = F2.variantePara(T, { h: combo.h, ka: combo.ka, P: combo.P, s: combo.s, tauLenta_ms: combo.tau })
  return T }
// Célula de la 3C a un escalón Ipaso: sello y unión despejados (rPasivaPara, estacionario) con EK de la 3C. null si es imposible (no hay unión que dé D1 y ΔV).
function celula3C(combo, dens, Ipaso = 50, extra = [], medida = 'estacionario', protocolo = null) {   // protocolo: ventanas (DUR=3; técnico 26/11)
  const T = tabla(combo, dens, ['EK_3C', ...extra])
  if (medida === 'protocolo') { try { const r = F2.rPasivaPara(T, { Vantes: VANTES, dV: DV, Ipaso, Esello: 0, medida: 'protocolo', ...(protocolo ? { protocolo } : {}) })
      return { P: r.P, Rsello: r.Rsello, union_nS: r.union_nS, Pusado: T._P_usado, via: 'rPasivaPara protocolo', disparosQuitados: r.disparos ?? r.nDisp ?? r.protocolo_disparos ?? null, info: { ...r, P: undefined } } } catch (e) { return { imposible: e.message } } }
  try { const r = F2.rPasivaPara(T, { Vantes: VANTES, dV: DV, Ipaso, Esello: 0, medida: 'estacionario' }); if (!(r.union_nS > 0 && r.Rsello > 0)) return { imposible: 'unión o sello ≤ 0' }
    return { P: r.P, Rsello: r.Rsello, union_nS: r.union_nS, Pusado: T._P_usado, via: 'rPasivaPara' } } catch (e) {
    // rPasivaPara abandona si en el EXTREMO de su búsqueda (unión 1e-4 nS) la célula no necesita sello; la solución puede existir con más unión.
    // Misma cuenta (estacionario, mismas fórmulas), buscando solo entre uniones donde el sello es posible. Si tampoco hay solución: imposible.
    try { return { ...pasivoBanco(T, Ipaso), Pusado: T._P_usado, via: 'banco', aviso: e.message } } catch (e2) { return { imposible: e2.message } } } }
function pasivoBanco(P, Ipaso) {
  const M0 = F2.compilarModelo(P, { permitirDespejar: true }), conG = g => { const Q = JSON.parse(JSON.stringify(P)); Q.uniones[M0.despejar] = { nS: g, _despejada: true }; return Q }
  const Icel = (n, v, Vg) => { const fij = new Float64Array(n.M.nc).fill(NaN); fij[n.M.kEl] = v; const V = n.estacionario(null, Vg, fij), M = n.M, dp = n.depEq(V), k = M.kEl
    let I = M.gL[k] * (v - M.EL[k]) - (k > 0 ? M.gu[k - 1] * (V[k - 1] - v) : 0) - (k < M.nc - 1 ? M.gu[k] * (V[k + 1] - v) : 0); for (const S of M.inst) if (S.k === k) I += n.corrienteEq(S, v, dp); return { I, V } }
  const est = g => { const n = new F2.Neurona(F2.compilarModelo(conG(g)), { dt: 0.05 }), a = Icel(n, VANTES, null); if (!(a.I * (0 - VANTES) > 0)) return null
    const Rs = 1000 * (0 - VANTES) / a.I; let lo = VANTES, hi = VANTES + 80, Vg = a.V
    const r = v => { const q = Icel(n, v, Vg); Vg = q.V; return q.I - 1000 * (0 - v) / Rs - Ipaso }
    for (let it = 0; it < 80; it++) { const m = (lo + hi) / 2; if (r(m) > 0) hi = m; else lo = m } return { Rs, Vp: (lo + hi) / 2 } }
  // (corrección 14:4x, error de montaje señalado por el matemático: la rejilla de 0,25 décadas se saltaba la franja válida, estrecha)
  // La franja válida (sello hacia 0 mV posible) es g > g_min (la corriente para sostener −45,3 crece con la unión): g_min por bisección en log;
  // en la franja, ΔV − 21,75 baja con g: raíz por bisección en log. Si en el borde g_min⁺ ΔV ya es < 21,75, no hay solución (imposible de verdad).
  const valida = g => { const n = new F2.Neurona(F2.compilarModelo(conG(g)), { dt: 0.05 }); return Icel(n, VANTES, null).I > 0 }
  let a0 = -4, a1 = 4; if (!valida(10 ** a1)) throw new Error('pasivoBanco: ni con unión 1e4 nS hace falta sello hacia 0 mV')
  if (!valida(10 ** a0)) { for (let it = 0; it < 70; it++) { const m = (a0 + a1) / 2; if (valida(10 ** m)) a1 = m; else a0 = m } a0 = a1 + 1e-9 }
  const f = x => { const r = est(10 ** x); return r ? r.Vp - VANTES - DV : NaN }
  const fa = f(a0), fz = f(4); if (!(fa > 0)) throw new Error(`pasivoBanco: en el borde de la franja válida (unión ${(10 ** a0).toExponential(3)} nS) ΔV ya es ${(fa + DV).toFixed(2)} < 21,75`)
  if (!(fz <= 0)) throw new Error('pasivoBanco: ni con unión 1e4 nS baja ΔV a 21,75')
  let lo = 10 ** a0, hi = 1e4; for (let it = 0; it < 100; it++) { const m = Math.sqrt(lo * hi), r = est(m); if (r && r.Vp - VANTES > DV) lo = m; else hi = m }
  const g = Math.sqrt(lo * hi), e = est(g); if (!e) throw new Error('pasivoBanco: sin solución')
  return { P: conG(g), Rsello: e.Rs, union_nS: g } }
function celulaSeki(c3) { const P = JSON.parse(JSON.stringify(c3.P)); P.EK_mV = EKSEKI; return P }
// corriente constante en el electrodo que deja el electrodo en v (estado estacionario, compuertas en equilibrio)
function Ipara(P, v) { const M = F2.compilarModelo(P), n = new F2.Neurona(M, { dt: 0.05 }), fij = new Float64Array(M.nc).fill(NaN); fij[M.kEl] = v
  const V = n.estacionario(null, null, fij), dp = n.depEq(V), k = M.kEl
  let I = M.gL[k] * (v - M.EL[k]) - (k > 0 ? M.gu[k - 1] * (V[k - 1] - v) : 0) - (k < M.nc - 1 ? M.gu[k] * (V[k + 1] - v) : 0); for (const S of M.inst) if (S.k === k) I += n.corrienteEq(S, v, dp); return I }
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const sola = (P, dtSub = 0.025) => F2.crearSola(P, { dt: 0.05, dtSub })

// anchura a media altura del primer disparo en el SOMA (grabación cada 0,05 ms). Comienzo = último punto antes del pico con dV/dt < 10 mV/ms ⚪.
function anchura(tr) { const t = tr.t, v = tr.cuerpo; let ip = 0; for (let i = 1; i < v.length; i++) if (v[i] > v[ip]) ip = i
  let dmax = 0, im = ip; for (let i = 1; i <= ip; i++) { const d = (v[i] - v[i - 1]) / (t[i] - t[i - 1]); if (d > dmax) { dmax = d; im = i } }
  const corte = Math.min(10, 0.1 * dmax)   // comienzo: desde la subida más rápida hacia atrás, último punto con dV/dt < mín(10 mV/ms; 10 % de la máxima) ⚪ (el soma sube despacio)
  let io = im; while (io > 1 && (v[io] - v[io - 1]) / (t[io] - t[io - 1]) >= corte) io--
  const h = (v[io] + v[ip]) / 2; let a = NaN, b = NaN
  for (let i = io; i < ip; i++) if (v[i] < h && v[i + 1] >= h) { a = t[i] + (h - v[i]) / (v[i + 1] - v[i]) * (t[i + 1] - t[i]); break }
  for (let i = ip; i + 1 < v.length; i++) if (v[i] >= h && v[i + 1] < h) { b = t[i] + (v[i] - h) / (v[i] - v[i + 1]) * (t[i + 1] - t[i]); break }
  return { anchura: b - a, altura: v[ip] - v[io], pico: v[ip], comienzo: v[io], dVdtMax: dmax } }

// SEKI X1 (umbral, como banco_seki.js; sin ruido): partida −63,8 corregido con corriente fija; pulsos de 3 s con ΔI 8 pA, 11 s entre pulsos;
//   umbral = media del voltaje del soma en el primer pulso con ≥ 1 disparo (con el disparo dibujado: es lo que mide Seki); anchura del primer disparo de ese pulso.
function sekiUmbral(Ps, { DI = 8, kmax = 14, dtSub = 0.025 } = {}) {
  const Ih = Ipara(Ps, -50 - CORR), S = sola(Ps, dtSub); let n = 0; S.onSpike(() => n++)
  for (let q = 0; q < 8000; q++) { S.setCurrent(0, Ih); S.run(1) }
  const vb = S.v(0)
  for (let k = 1; k <= kmax; k++) { const n0 = n; let sv = 0; S.grabar(0, 1)
    for (let q = 0; q < 3000; q++) { S.setCurrent(0, Ih + DI * k); S.run(1); sv += S.v(0) }
    const g = S.grabacion(); S.grabar(-1)
    if (n > n0) { let i1 = g.siz.findIndex(x => x > -10); const lo = Math.max(0, i1 - 200), hi = Math.min(g.t.length, i1 + 200)
      const w = anchura({ t: g.t.slice(lo, hi), cuerpo: g.cuerpo.slice(lo, hi) }); return { umbral: sv / 3000, I: DI * k, n: n - n0, vBase: vb, Ih, ...w } }
    for (let q = 0; q < 11000; q++) { S.setCurrent(0, Ih); S.run(1) } }
  return { umbral: NaN, I: NaN, n: 0, vBase: vb, Ih } }

// PROTOCOLO 3C (como banco_full.corre): 8 s con la fuga del sello (hacia 0 mV) y ruido OU en el electrodo; escalón PASO pA durante dur ms; post ms sin escalón.
//   Devuelve el objeto que entienden banco_full.elipse/medir (v cada ms de −1,8 s a dur+post) y los disparos (s desde el escalón).
// Adenda 4: estado ESTACIONARIO de la célula con el sello (hacia 0 mV, Rs): raíz de I_célula(V) = I_sello(V) en el electrodo, la más cercana a −45,3; pone compuertas y depósitos en equilibrio.
function equilibrioSello(S, c3) { const n = S.neurona, M = n.M, k = M.kEl
  const Icel = v => { const fij = new Float64Array(M.nc).fill(NaN); fij[k] = v; const V = n.estacionario(null, null, fij), dp = n.depEq(V)
    let I = M.gL[k] * (v - M.EL[k]) - (k > 0 ? M.gu[k - 1] * (V[k - 1] - v) : 0) - (k < M.nc - 1 ? M.gu[k] * (V[k + 1] - v) : 0); for (const Q of M.inst) if (Q.k === k) I += n.corrienteEq(Q, v, dp); return { I, V } }
  const g = v => Icel(v).I - 1000 * (0 - v) / c3.Rsello, raices = []
  let va = -70, ga = g(va); for (let v = -69.75; v <= -20 + 1e-9; v += 0.25) { const gv = g(v); if (ga * gv <= 0) { let a = v - 0.25, b = v, fa = ga; for (let it = 0; it < 50; it++) { const m = (a + b) / 2, fm = g(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm } } raices.push((a + b) / 2) } va = v; ga = gv }
  if (!raices.length) throw new Error('equilibrioSello: sin estado estacionario con el sello')
  const v0 = raices.sort((x, y) => Math.abs(x - VANTES) - Math.abs(y - VANTES))[0], V = Icel(v0).V; n.ponerEquilibrio(V); n.dep.set(n.depEq(V))
  return { V_electrodo: v0, raices } }
// RUIDO DE CONDUCTANCIA (fase 3, PLAN §14.25; informes/ingenieria-ruido-d17.md; técnico 23/11/2026): con EN (mV; variable de entorno EN u opción en),
//   la corriente de ruido del electrodo es η·(EN − V_soma)/(EN − VREF), VREF = −23,55 mV (meseta de la 3C, donde se calibra σ; variable VREF) → en la meseta, la
//   misma corriente que antes. SIN EN (por defecto): η, exactamente como antes (bit a bit). Lo usan corre3C, reposo, ruidoD6 (a través de corre3C) y calibrarEN.
const EN_ENV = process.env.EN != null && process.env.EN !== '' ? +process.env.EN : null, VREF_ENV = process.env.VREF != null && process.env.VREF !== '' ? +process.env.VREF : -23.55
const ruidoI = (eta, v, en) => (en === null || en === Infinity || en === -Infinity ? eta : eta * (en - v) / (en - VREF_ENV))   // E_n = ±∞ (EN=Infinity): el ruido de corriente de siempre, bit a bit (adenda 5c, punto 5)
function corre3C(c3, { paso = 50, sig, taui, semilla, dur = 6000, post = 2000, pre = 8000, hasta1 = false, dtSub = 0.025, equilibrio = false, en = EN_ENV }) {
  if (en !== null && !(Number.isNaN(en) === false && Math.abs(en - VREF_ENV) > 1)) throw new Error(`corre3C: EN ${en} no válido (debe estar a más de 1 mV de VREF ${VREF_ENV})`)
  const S = sola(c3.P, dtSub); let EQ = null; if (equilibrio) { EQ = equilibrioSello(S, c3); pre = 2000 }
  const Rs = c3.Rsello, u = azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u())
  const a = Math.exp(-1 / taui), bb = Math.sqrt(1 - a * a); let eta = sig * gau(), I = 0; const ts = []; S.onSpike((i, c) => ts.push(c))
  const ms = () => { eta = a * eta + sig * bb * gau(); S.setCurrent(0, I + ruidoI(eta, S.v(0), en) + 1000 * (0 - S.v(0)) / Rs); S.run(1) }
  const v = [], tv = []
  for (let q = 0; q < pre; q++) { ms(); if (q >= pre - 1800) { v.push(S.v(0)); tv.push(q + 1 - pre) } }
  const t0 = S.t; I = paso
  for (let q = 0; q < dur; q++) { ms(); v.push(S.v(0)); tv.push(q + 1); if (hasta1 && ts.some(x => x > t0)) break }
  I = 0; if (!hasta1) for (let q = 0; q < post; q++) { ms(); v.push(S.v(0)); tv.push(dur + q + 1) }
  return { v, tv, sp: ts.map(x => (x - t0) / 1000), off: dur / 1000, eq: EQ } }
function medir3C(o) { const LL = B.LECT.vector; return B.medir(LL.leer(o), o.sp, o.off, LL) }
let _RM = null; function real3C() { if (!_RM) { const LL = B.LECT.vector, R = LL.real(); _RM = B.medir(R.cols, R.sp, R.off, LL) } return _RM }
// D17: reposo propio SIN sello, con ruido; disparos en los últimos 2 s y voltaje medio
// PLAN §14.17: estados estacionarios de la célula LIBRE (sin sello, sin corriente): raíces de I(V) = 0 con el soma fijado; estable si dI/dV > 0.
function reposoLibre(P) { const S = sola(P), n = S.neurona, M = n.M, k = M.kEl
  const Icel = v => { const fij = new Float64Array(M.nc).fill(NaN); fij[k] = v; const V = n.estacionario(null, null, fij), dp = n.depEq(V)
    let I = M.gL[k] * (v - M.EL[k]) - (k > 0 ? M.gu[k - 1] * (V[k - 1] - v) : 0) - (k < M.nc - 1 ? M.gu[k] * (V[k + 1] - v) : 0); for (const Q of M.inst) if (Q.k === k) I += n.corrienteEq(Q, v, dp); return { I, V } }
  const raices = []; let va = -90, ga = Icel(va).I
  for (let v = -89.75; v <= -10 + 1e-9; v += 0.25) { const gv = Icel(v).I; if (ga * gv <= 0) { let a = v - 0.25, b = v, fa = ga; for (let it = 0; it < 50; it++) { const m = (a + b) / 2, fm = Icel(m).I; if (fa * fm <= 0) b = m; else { a = m; fa = fm } } const r = (a + b) / 2; raices.push({ v: r, estable: Icel(r + 0.01).I - Icel(r - 0.01).I > 0, V: Array.from(Icel(r).V) }) } va = v; ga = gv }
  const est = raices.filter(r => r.estable).sort((x, y) => Math.abs(x.v + 62) - Math.abs(y.v + 62))
  return { raices, elegida: est[0] || null } }
function reposo(c3, { sig, taui, semilla, dtSub = 0.025, ms = 5000, en = EN_ENV }) { const S = sola(c3.P, dtSub), RL = c3._RL || (c3._RL = reposoLibre(c3.P))
  if (RL.elegida) { S.neurona.ponerEquilibrio(Float64Array.from(RL.elegida.V)); S.neurona.dep.set(S.neurona.depEq(Float64Array.from(RL.elegida.V))) }   // arranca en la raíz estable más cercana a −62 (§14.17); si no hay, desde reposo() y se marca
  const u = azar(semilla * 7919 + 17), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u())
  const a = Math.exp(-1 / taui), bb = Math.sqrt(1 - a * a); let eta = sig * gau(), n = 0, sv = 0, nv = 0; S.onSpike((i, c) => { if (c > ms - 2000) n++ })
  for (let q = 0; q < ms; q++) { eta = a * eta + sig * bb * gau(); S.setCurrent(0, ruidoI(eta, S.v(0), en)); S.run(1); if (q >= ms - 2000) { sv += S.v(0); nv++ } } return { n, v: sv / nv } }

// RUIDO (R3, D6): amplitud y memoria del OU con la lectura vectorial (meseta 0,3–5,5 s sin ±60 ms de cada disparo), como calibrar_ruido.js.
//   τI en TAUS; por τI, NS semillas con 10 pA → sd y autocorrelaciones; distancia a la real; amplitud = 10·sd_real/sd; segunda vuelta con esa amplitud y reescalado.
function ruidoD6(c3, { paso = 50, TAUS = [20, 40, 60, 80, 120], NS = 3, dtSub = 0.025, equilibrio = false, en = EN_ENV } = {}) {
  const RM = real3C(), dia = [RM.D6_r19, RM.D6_r38, RM.D6_r57, RM.D6_r95], fil = []
  const mide = (sig, taui, ns) => { let sd = 0; const rr = [0, 0, 0, 0]; for (let s = 1; s <= ns; s++) { const m = medir3C(corre3C(c3, { paso, sig, taui, semilla: 1000 + s, post: 0, dtSub, equilibrio, en })); sd += m.D6_sd / ns; [m.D6_r19, m.D6_r38, m.D6_r57, m.D6_r95].forEach((x, k) => rr[k] += x / ns) } return { sd, rr } }
  for (const taui of TAUS) { const m = mide(10, taui, NS); fil.push({ taui, sd10: m.sd, r: m.rr, dist: Math.sqrt(dia.reduce((s, x, k) => s + (x - m.rr[k]) ** 2, 0)), sig: 10 * RM.D6_sd / m.sd }) }
  const best = fil.slice().sort((a, b) => a.dist - b.dist)[0], m2 = mide(best.sig, best.taui, NS), sig = best.sig * RM.D6_sd / m2.sd
  return { taui: best.taui, sig, filas: fil, sd2: m2.sd, real_sd: RM.D6_sd } }

// calibrarEN (PLAN §14.25): E_n con D13 (sd antes del escalón, lectura vectorial; real 1,21 mV), con σ y τ de D6 (rz = ruidoD6) y las mismas semillas.
//   Búsqueda de una variable (bisección) por tramos monótonos (ver abajo). Si no hay E_n que dé D13: { imposible, borde } (el modelo compite con el borde).
//   Mide D13 con corridas cortas (dur 600 ms, sin post: D13 solo usa la ventana de antes del escalón, idéntica a la de la corrida entera con la misma semilla).
function calibrarEN(c3, rz, { NS = 4, dtSub = 0.025, equilibrio = false, tol = 0.02, nmax = 14 } = {}) {
  const RM = real3C(), obj = RM.D13_sd_antes
  const d13 = en => { let s = 0; for (let k = 1; k <= NS; k++) { const o = corre3C(c3, { paso: 50, sig: rz.sig, taui: rz.taui, semilla: 1000 + k, dur: 600, post: 0, dtSub, equilibrio, en })
      if (o.sp.some(t => t >= -1.8 && t < 0)) return Infinity   // dispara ANTES del escalón (la real no): ruido demasiado grande; también evita la ventana casi vacía (sd ≈ 0 o NaN)
      const m = medir3C(o); if (!(Math.abs(m.D1_v_antes - VANTES) <= 1.5)) return Infinity   // fuera del estado sellado en −45,3 (p. ej. pegada en E_n tras un disparo: sd ≈ 0 falso)
      s += m.D13_sd_antes / NS } return Number.isNaN(s) ? Infinity : s }
  const tramo = (lo, hi) => { let flo = d13(lo) - obj, fhi = d13(hi) - obj, it = 2; const ev = [[lo, flo + obj], [hi, fhi + obj]]
    if (flo * fhi > 0) return { ok: false, ev, borde: Math.abs(flo) < Math.abs(fhi) ? lo : hi, it }
    while (it < nmax) { const m = (lo + hi) / 2, fm = d13(m) - obj; it++; ev.push([m, fm + obj]); if (Math.abs(fm) < tol) return { ok: true, en: m, d13: fm + obj, ev, it }; if (fm * flo > 0) { lo = m; flo = fm } else { hi = m; fhi = fm } }
    const m = (lo + hi) / 2; return { ok: true, en: m, d13: d13(m), ev, it: it + 1 } }
  // La sd en D13 va con |EN − V_antes|/|EN − VREF|: es 0 en EN = V_antes (−45,3) y crece a los dos lados, así que hay hasta TRES tramos monótonos. Orden fijado
  //   ANTES de medir: (1) [−90, −46,3], el lado del cloro que prevé el ingeniero (−50…−58); (2) [−44,3, VREF − 2]; (3) [VREF + 2, 0] (excitador). Se queda el primero que cruce.
  // Adenda 5c (punto 2): si E_n sale fuera de −90…0 se informa SIN recortar → los tramos llegan a ±300 mV (con E_n → ∞ el ruido tiende al de corriente).
  const r = tramo(-300, -46.3); if (r.ok) return { EN: r.en, fueraDe90a0: r.en < -90, D13: r.d13, real: obj, evaluaciones: r.ev, tramo: 'bajo V antes (cloro)' }
  const r1 = tramo(-44.3, VREF_ENV - 2); if (r1.ok) return { EN: r1.en, D13: r1.d13, real: obj, evaluaciones: r.ev.concat(r1.ev), tramo: 'entre V antes y VREF' }
  const r2 = tramo(VREF_ENV + 2, 300); if (r2.ok) return { EN: r2.en, fueraDe90a0: r2.en > 0, D13: r2.d13, real: obj, evaluaciones: r.ev.concat(r1.ev, r2.ev), tramo: 'excitador' }
  const todas = r.ev.concat(r1.ev, r2.ev).sort((x, y) => Math.abs(x[1] - obj) - Math.abs(y[1] - obj))
  return { imposible: `ninguna E_n en [−300, 300] da D13 ${obj}`, EN: todas[0][0], D13: todas[0][1], real: obj, evaluaciones: todas } }

// log-prob de los datos de calibración (regla del banco)
const lpN = (x, mu, se) => Number.isFinite(x) ? -0.5 * ((x - mu) / se) ** 2 : -1e6
const LP = { umbral: th => lpN(th, -22.2 - CORR, 3.95), anchura: w => lpN(w, 2.12, 0.40 / 2),
  D7: xs => { const v = xs.filter(Number.isFinite); if (v.length < 0.5 * xs.length) return -1e6; const mu = v.reduce((a, b) => a + b, 0) / v.length, sd = Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / Math.max(1, v.length - 1)), se = Math.sqrt(sd * sd + 0.02 * 0.02)
    return -0.5 * ((0.169 - mu) / se) ** 2 - Math.log(se / 0.02) } }   // normal con la dispersión del modelo + error de lectura 0,02 s; normalizada para que la anchura no premie

// SEKI Fig. 2 D4 (regla v6d, población): curva inicial (200 ms tras el 1.er disparo) a potenciales de base −50, −42,5, … (sin corregir); χ² con (SE + 0,05)
const D4 = JSON.parse(fs.readFileSync(path.join(E, 'banco', 'seki2_panel4.json'), 'utf8')).paneles.D4
function serieSeki(Ps, Vs, dtSub = 0.025) { const Ih = Ipara(Ps, -50 - CORR), S = sola(Ps, dtSub), ts = []; S.onSpike((i, c) => ts.push(c))
  for (let q = 0; q < 8000; q++) { S.setCurrent(0, Ih); S.run(1) } const out = []
  for (const V of Vs) { const I = Ipara(Ps, V - CORR), t0 = S.t; for (let q = 0; q < 3000; q++) { S.setCurrent(0, I); S.run(1) }
    const sp = ts.filter(x => x >= t0 && x < t0 + 3000).map(x => (x - t0) / 1000), t1 = sp[0]
    out.push({ V, I, fi: t1 === undefined ? 0 : sp.filter(t => t >= t1 && t < t1 + 0.2).length / 0.2, ft: sp.filter(t => t >= 2.0 && t < 2.2).length / 0.2 }); for (let q = 0; q < 11000; q++) { S.setCurrent(0, Ih); S.run(1) } }
  return out }
const REJ = [-50, -45, -40, -35, -30, -25, -20, -15], I5 = [3, 4, 5, 6, 7]
function curvaPob(celdas, K) { return REJ.map(V => { let s = 0, n = 0; for (const p of celdas) { if (V > p[p.length - 1].V + 1e-9) continue
  for (let k = 0; k + 1 < p.length; k++) if (V >= p[k].V - 1e-9 && V <= p[k + 1].V + 1e-9) { const w = (V - p[k].V) / (p[k + 1].V - p[k].V); s += p[k][K] * (1 - w) + p[k + 1][K] * w; n++; break } } return n ? s / n : NaN }) }
function chi2D4(celdas) { const ci = curvaPob(celdas, 'fi'), fi = D4.lleno.map(p => Math.max(0, p.f_Hz)), si = D4.lleno.map(p => p.SE_Hz + 0.05)
  return { chi2: I5.reduce((a, k) => a + (Number.isFinite(ci[k]) ? ((ci[k] - fi[k]) / si[k]) ** 2 : 1e6), 0), curva: ci, tardia: curvaPob(celdas, 'ft') } }
const ppf = p => { const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924], b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857], c = [-7.78489400243029e-3, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878], e = [7.78469570904146e-3, 0.32246712907004, 2.445134137143, 3.75440866190742]
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((e[0] * q + e[1]) * q + e[2]) * q + e[3]) * q + 1) }
  if (p > 1 - 0.02425) return -ppf(1 - p); const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1) }
const cuantilesSeki = (DE = 7.9) => [1, 2, 3, 4, 5, 6].map(i => -22.2 - CORR + DE * ppf((i - 0.5) / 6))
const comboTexto = c => `h${c.h}_ka${c.ka}_P${c.P}_t${c.tau}`
module.exports = { reposoLibre, equilibrioSello, F2, B, E, TABLA, SHAS, sha, tabla, celula3C, celulaSeki, Ipara, sekiUmbral, anchura, corre3C, medir3C, real3C, reposo, ruidoD6, calibrarEN, ruidoI, LP, serieSeki, chi2D4, cuantilesSeki, comboTexto, CORR, azar }
