// banco/m3b/examen/calibrar_registro.js — GUION FIJO QUE CALIBRA LOS NÚMEROS DE REGISTRO DE UN MODELO (misión 3 bis, Fase 0; técnico, 04/12/2026).
// Condición del revisor para M3B-05 (REPARTO.md §4): las condiciones de cada registro (la 3C, Salman y «libre») se calibran con el MISMO guion
// para todos los modelos, con objetivos SOLO de ajuste y con una regla fija para las soluciones múltiples. Si un modelador las calibra a mano,
// esos mandos cuentan como números libres de su modelo. Se ejecuta antes de cualquier corrida del bloque B; protocolos.js exige su sello.
//
// NINGUNA corrida de este guion es de comprobación (bloque «ajuste»; banco/m3b/puerta.js lo deja correr sin la Fase 3):
//   · 3C: ≥ 12 s antes del escalón y SOLO 0,7 s de escalón (lo justo para J2-meseta, 0,2–0,7 s). Nunca el escalón de 5,98 s: R3–R9 no se pueden medir.
//   · Salman: los escalones NEGATIVOS (J1) y, para J3-S, los positivos en orden creciente PARANDO en el primer barrido que da un disparo grande
//     (la F–I por encima no se simula). El guion no guarda ni escribe recuentos de disparos.
//
// QUÉ CALIBRA Y CÓMO (objetivos de banco/m3b/examen/reales_ajuste.json; medidas con banco/m3b/examen/medidas.js; z con juicio.juzgarNumero):
//   3C    · ESello_mV = 0 (fijo). gSello_nS: rejilla 0, 0,25 … 2 nS (margen: sello de ≈ 10 GΩ, Gouwens y Wilson 2009); para cada una, sin ruido,
//           Ibias_pA → J2-V0 = −45,3 mV y I_escalon_pA (> 0, libre) → J2-meseta; se mide J2-salto. REGLA: la gSello MÍNIMA con |z| ≤ 2 en
//           J2-V0, J2-salto y J2-meseta. Si ninguna: la de menor |z| de J2-salto, marcada «ninguna compatible».
//         · ruido: estructura FIJA del banco (igual para todos; matemático, 04/12, REPARTO §4): conductancias con mediaE = mediaI = 3·s y
//           sigmaE = sigmaI = s (así g < 0 en < 0,2 % de los pasos), τ = 3 ms (TAU_ACH del motor), Ee = 8,9 mV (E nicotínica del motor) y
//           Ei = −71 mV (ECl de las LN en la red). Un mando, s, para que la DE del voltaje en los 2 s antes del escalón sea 1,09 mV (J2), media
//           de las semillas de calibración, medida SIN ±60 ms alrededor de cada disparo (medidas.deSinDisparos: como el dato y la fidelidad).
//           M3B-32: cada s probado se mide con SU PROPIO Ibias recalibrado con ese ruido (deConIbiasPropio; búsqueda pura buscarS); sin rondas. Si sin ruido el modelo ya
//           varía más que el objetivo, s = 0 (ruido null) y se avisa. Búsqueda: intervalo y partición en escala log. Con el ruido puesto se recalibran Ibias e I_escalon (J2-V0 y J2-meseta, media de las semillas);
//           dos rondas (s → Ibias/I_escalon → s → Ibias/I_escalon).
//         · Lo que se guarda de la 3C: J2-V0, J2-salto, J2-meseta, la DE y los mandos. NI trazas NI tiempos de disparo (R3 se vería).
//   Salman· ESello_mV = 0. R_MOhm = ΔV registrado (V + I·R_e) / ΔI en 400–500 ms de los escalones negativos (−20, −10, −5 mV de empuje).
//           Ibias_pA → V registrado antes de los escalones = −49,5 + LJP (J1-Vpre). REGLA: R_e MÍNIMA (rejilla 0, 2,5 … 30 MΩ, con gSello = 0)
//           con |z| ≤ 2 en J1-tau; si ninguna, gSello mínima (0,25 … 2 nS) con R_e = 30; si tampoco, la de menor |z|, marcada.
//         · LJP_mV ∈ {0, −13}: el de menor |z| en J3-S (umbral del primer disparo grande − LJP). Si el modelo no da disparos grandes con
//           ninguno: −13 (la misma corrección que la 3C), marcado «J3-S no medible».
//   libre · R_MOhm sin sello (escalón de −10 pA desde el reposo); Ibias_seki_pA → −50 mV; Ibias_A3n_pA → reposo + 14,5 mV (con el ruido puesto,
//           media de las semillas); ruido_A3n con la estructura de arriba → DE 1,37 mV (ventana de 3 s tras 1 s, sin ±60 ms alrededor de los
//           disparos; no se cuentan disparos ni se guardan trazas). Dos rondas, como en la 3C.
//   v3 (revisor, 4.ª ronda; REPARTO §4): «no calibrado» SOLO si el objetivo es inalcanzable POR ABAJO (el ruido máximo no llega a la DE
//   pedida) o, en Salman, si no hay R física para construir el protocolo. Si el modelo ya varía de más o dispara solo: ruido 0, calibrado.
//   Si Ibias no converge (p. ej. dispara sin parar): el más cercano, sin marca, y se juzga igual. juicio.js: «no calibrado» nunca mejora un veredicto. Lo que se guarda (registro.json, resultado y diario): SOLO
//   mandos, z de los datos de ajuste y «calibrable / no calibrable» genérico; nada que dependa de disparos (revisor, 3.ª ronda §2.3).
//   J2-V0, J2-salto y J2-meseta: medidas.medirAjuste3C (disparos enmascarados ±60 ms e interpolados, como el dato: nunca NaN por un disparo).
//   NO calibra: red.olor_Hz (J6, necesita la red) ni «sensibles» (las declara el modelador): quedan null y «pendiente».
//
// Uso (por la cola; ningún resultado vuelve a modelos/, solo a banco/):
//   banco/turno.sh banco/m3b/examen/calibrar_registro.js MODELO=modelos/<x> [SEMILLAS_RUIDO=9201,9202] LOCAL=1
//     → banco/resultados/m3b/registro_<x>_<CORRIDA>.json (con huella y maquina)
//   node banco/m3b/examen/calibrar_registro.js --instalar banco/resultados/m3b/registro_<x>_<CORRIDA>.json
//     → modelos/<x>/registro.json con su sello (huella de la carpeta del modelo, del guion, del resultado y la corrida). Ligero.
//   node banco/m3b/examen/calibrar_registro.js --comprobar modelos/<x>   → ¿el registro.json está sellado y el modelo no ha cambiado?
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), AI = require(path.join(EQ, 'banco', 'm3b', 'aislada.js'))
const MD = require(path.join(__dirname, 'medidas.js')), PR = require(path.join(__dirname, 'protocolos.js')), J = require(path.join(EQ, 'banco', 'm3b', 'juicio.js'))
const shaTexto = t => crypto.createHash('sha256').update(t).digest('hex'), shaArchivo = f => shaTexto(fs.readFileSync(f))

// ---------------------------------------------------------------- reglas fijas (cambiarlas = descongelar el examen)
const REGLAS = {
  gSello3C_rejilla_nS: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
  Re_rejilla_MOhm: [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30],
  gSelloS_rejilla_nS: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
  ESello_mV: 0, LJP_opciones_mV: [0, -13], LJP_si_no_medible_mV: -13,
  // M3B-12: el ruido se calibra con la MEDIA de ≥ 3 semillas y en la MISMA ventana que mide el examen (medidas.medirA3n y medirB)
  ruido: { tau_ms: 3, Ee: 8.9, Ei: -71, media_en_sigmas: 3, semillas: [9201, 9202, 9203],
    ventana_A3n_ms: [2000, 11000], ventana_A3n: 'protocolo A3n completo (1 s de arranque + 10 s de meseta); desde 1 s después del comienzo de la meseta hasta el final, como medidas.medirA3n',
    ventana_3C: 'los 2 s antes del escalón (12 s de partida), como medidas.medirB' },
  DE_3C_mV: 1.09, DE_A3n_mV: 1.37, depol_A3n_mV: 14.5, V_seki_mV: -50,
  pre3C_ms: 12000, escalon3C_ms: 700, asentarS_ms: 3000, empujes_negativos_mV: [-20, -10, -5],
  R_min_MOhm: 10, R_max_MOhm: 100000,   // margen de una R de entrada medible (fuera: el punto no es calibrable)
  tol_V_mV: 0.16, max_iter: 12, dt_ms: 0.1,   // tolerancia = σ de lectura de J2-V0 y J2-meseta (0,16 mV): más fino que el dato no tiene sentido
}
const SEMS = (process.env.SEMILLAS_RUIDO || REGLAS.ruido.semillas.join(',')).split(',').map(Number)
if (SEMS.length < 3) throw new Error('calibrar_registro: el ruido se calibra con ≥ 3 semillas (M3B-12)')
if (SEMS.some(s => s >= 121 && s <= 140)) throw new Error('calibrar_registro: las semillas 121–140 son del torneo')
const R = J.reales({ comprobacion: false })   // solo los de AJUSTE (abiertos)
const z = (cod, x) => { const r = R[cod]; if (x === null || x === undefined || !Number.isFinite(x)) return null
  return r.escala === 'log' ? (Math.log(x) - Math.log(r.real)) / Math.hypot(r.sigma_lectura_log, r.sigma_entre_log) : (x - r.real) / Math.hypot(r.sigma_lectura, r.sigma_entre) }
const ok2 = v => v !== null && Math.abs(v) <= 2
const media = a => a.reduce((s, x) => s + x, 0) / a.length
// (no se cuentan las simulaciones: su número delataría los intentos de rescate, que solo ocurren si la célula dispara; revisor §2.3)

/** Una corrida aislada de AJUSTE. Devuelve el resultado con protocolo_def (lo que necesita medidas.js). */
function correr(modelo, P, semilla = 1, alPaso = null) {
  const prot = { bloque: 'ajuste', dt: REGLAS.dt_ms, ...P }
  const res = AI.simular({ modelo, protocolo: prot, semilla, alPaso })
  res.protocolo_def = prot; res.grabar_cada_ms = prot.grabar_cada_ms ?? 1
  return res
}
/** Voltaje medio en [a, b) ms con la traza ENMASCARADA (±60 ms de cada disparo sustituidos por la recta entre los bordes del hueco) y DE de las
 *  muestras no enmascaradas: medidas.enmascarar y medidas.deSinDisparos, las mismas que el dato (leer_3C.py) y que la fidelidad del examen. */
function vVentana(res, a, b) {   // M3B-12: V medio y DE con la máscara de ráfagas enteras del examen (medidas.vMediaSinDisparos, deSinDisparos)
  const c = res.grabar_cada_ms, v = res.resultado[0].v, ts = res.resultado[0].disparos_exactos || res.resultado[0].disparos
  const m = MD.vMediaSinDisparos(v, c, ts, a, b), de = MD.deSinDisparos(v, c, ts, a, b)
  return { m: m === null ? NaN : m, de: de === null ? NaN : de }
}
/** Secante sobre una variable para llevar f(x) a 0 (f creciente o decreciente, casi lineal). x0, x1: dos puntos de partida. */
//  Si f no se puede medir (NaN: p. ej. la célula dispara sin parar y no queda voltaje sin disparos), se vuelve a la mitad del último paso.
//  rescate(x, k): otro punto de partida si el primero no se puede medir (k = 1, 2, …; hasta 6 intentos).
function secante(f, x0, x1, tol, maxIt = REGLAS.max_iter, rescate = null) {
  // v3 (revisor, 4.ª ronda): si no converge, devuelve el punto MÁS CERCANO al objetivo de los medidos (se juzga igual; no hay marca)
  let mejor = null; const g = x => { const y = f(x); if (Number.isFinite(y) && (mejor === null || Math.abs(y) < Math.abs(mejor.err))) mejor = { x, err: y }; return y }
  let f0 = g(x0), it = 1
  for (let k = 1; rescate && !Number.isFinite(f0) && k <= 6; k++) { const d = x1 - x0; x0 = rescate(x0, k); x1 = x0 + d; f0 = g(x0); it++ }
  if (!Number.isFinite(f0)) return { x: x0, err: f0, iter: it, convergio: false, medible: false }
  let f1 = g(x1); it++
  while (!(Math.abs(f1) <= tol) && it < maxIt) {
    if (!Number.isFinite(f1)) { x1 = (x0 + x1) / 2; f1 = g(x1); it++; continue }
    if (f1 === f0) break
    const x2 = x1 - f1 * (x1 - x0) / (f1 - f0); x0 = x1; f0 = f1; x1 = x2; f1 = g(x1); it++
  }
  if (Math.abs(f1) <= tol) return { x: x1, err: f1, iter: it, convergio: true, medible: true }
  return { x: mejor.x, err: mejor.err, iter: it, convergio: false, medible: true }
}

// ---------------------------------------------------------------- 3C
function prot3C({ gS, Ib, Ie, ruido = null, conEscalon = true }) {
  const base = { gSello: gS, ESello: REGLAS.ESello_mV, ruido }
  const tr = [{ ms: REGLAS.pre3C_ms, etiqueta: 'pre', Iel: Ib, ...base }]
  if (conEscalon) tr.push({ ms: REGLAS.escalon3C_ms, etiqueta: 'escalon', Iel: Ib + Ie, ...base })
  return { nombre: 'calibrar-3C', registro: '3c', grabar_cada_ms: 1, tramos: tr }
}
/** Ibias e I_escalon (sin ruido) para una gSello: secante doble (Ibias → J2-V0; I_escalon → J2-meseta − J2-V0). */
const SOLO_J2 = q => ({ 'J2-V0': q['J2-V0'], 'J2-salto': q['J2-salto'], 'J2-meseta': q['J2-meseta'] })   // nada más de la 3C (ni J3-3C, ni disparos)
function calibrar3CDet(modelo, gS, { ruido = null, Ib0 = 0, Ie0 = 100 } = {}) {
  // 1) Ibias → J2-V0 con SOLO el tramo previo (el escalón no cambia el voltaje de antes); 2) I_escalon → J2-meseta con Ibias fija
  const sems = ruido ? SEMS : [1], V0 = R['J2-V0'].real, Mt = R['J2-meseta'].real
  const medir = (Ib, Ie, conEscalon) => { const qs = sems.map(sem => SOLO_J2(MD.medirAjuste3C(correr(modelo, prot3C({ gS, Ib, Ie, ruido, conEscalon }), sem))))
    return Object.fromEntries(Object.keys(qs[0]).map(k => [k, media(qs.map(q => q[k]))])) }
  const v0Pre = Ib => { const qs = sems.map(sem => vVentana(correr(modelo, prot3C({ gS, Ib, Ie: 0, ruido, conEscalon: false }), sem), REGLAS.pre3C_ms - 2000, REGLAS.pre3C_ms).m); return media(qs) }
  const rIb = secante(Ib => v0Pre(Ib) - V0, Ib0, Ib0 + 5, REGLAS.tol_V_mV, REGLAS.max_iter, (x, k) => x - 10 * 2 ** (k - 1))   // si dispara sin parar: más negativa
  let q = null
  const rIe = rIb.medible ? secante(Ie => { if (!(Ie > 0)) return NaN; q = medir(rIb.x, Ie, true); return q['J2-meseta'] - Mt }, Ie0, Ie0 * 1.5, REGLAS.tol_V_mV, REGLAS.max_iter, x => x / 2)   // si dispara sin parar: la mitad
    : { x: Ie0, convergio: false, medible: false }
  q = medir(rIb.x, rIe.x, true)
  // v3: si no converge (p. ej. dispara sin parar a −45,3 mV), Ibias e I_escalon son los MÁS CERCANOS y se juzga igual (sin marca)
  return { gSello_nS: gS, Ibias_pA: rIb.x, I_escalon_pA: rIe.x, medidas: q, convergio: rIb.convergio && rIe.convergio, medible: rIb.medible && rIe.medible,
    z: { 'J2-V0': z('J2-V0', q['J2-V0']), 'J2-salto': z('J2-salto', q['J2-salto']), 'J2-meseta': z('J2-meseta', q['J2-meseta']) } }
}
const ruidoDe = s => ({ mediaE: REGLAS.ruido.media_en_sigmas * s, sigmaE: s, mediaI: REGLAS.ruido.media_en_sigmas * s, sigmaI: s, tau_ms: REGLAS.ruido.tau_ms, Ee: REGLAS.ruido.Ee, Ei: REGLAS.ruido.Ei })
/** DE del ruido en [a, b): medidas.deSinDisparos (sin ±60 ms alrededor de cada disparo, como el dato y la fidelidad del examen). */
const deVentana = (res, a, b) => vVentana(res, a, b).de
/** s del ruido para una DE objetivo, en una ventana [a, b) de un protocolo hecho por hazP(ruido).
 *  1) DE sin ruido (s = 0): si el modelo YA varía tanto o más que el objetivo, s = 0 y se avisa (el ruido no puede bajar la DE).
 *  2) si no: se busca un intervalo [s_bajo, s_alto] con DE por debajo y por encima del objetivo (s × 4 o × ¼ desde 0,1 nS) y se parte
 *     en dos en escala logarítmica hasta |DE − objetivo| ≤ 0,02 mV (como mucho 12 corridas por semilla). La DE es la media de las semillas. */
/** M3B-30 (REPARTO §4): «s = 0 va SIEMPRE con el Ibias SIN ruido». Devuelve el Ibias que toca a un protocolo con ese ruido: el calibrado SIN
 *  ruido si ruido es null o su s es 0, y si no el de la ronda con ruido. Se usa en hazP de la 3C y de A3n y al cerrar el registro. Pura. */
function ibiasDeRonda(ruido, IbConRuido, IbSinRuido) {
  const s = ruido == null ? 0 : (ruido.sigmaE ?? ruido.s_nS ?? ruido.s ?? 0)
  return s > 0 ? IbConRuido : IbSinRuido
}
/** REGLA PURA DE ELECCIÓN DEL RUIDO (M3B-11; REPARTO §4). rejilla = [{ s, de }] con las DE medidas (de = null si no se pudo medir: la máscara
 *  de disparos lo tapa todo → cuenta como «por encima»). Devuelve { s, calibrado }:
 *   · el PRIMER s (el menor) cuya DE alcanza o supera el objetivo (con 0,02 mV de tolerancia): calibrado. Si el objetivo cae dentro de un salto
 *     de la curva DE(s), es el lado de ARRIBA (el del ruido real), nunca el silencioso. Si ya s = 0 lo alcanza, s = 0 («ya varía de más»);
 *   · si ningún s llega (inalcanzable POR ABAJO): el s mayor de la rejilla y calibrado: false. */
function elegirS(rejilla, DEobj) {
  const r = [...rejilla].sort((p, q) => p.s - q.s), alcanza = x => x.de === null || !Number.isFinite(x.de) || x.de >= DEobj - 0.02
  const p = r.find(alcanza)
  return p ? { s: p.s, calibrado: true } : { s: r.length ? r[r.length - 1].s : 0, calibrado: false }
}
/** BÚSQUEDA PURA DEL RUIDO (M3B-32; REPARTO §4). medirDE(s) devuelve la DE del voltaje con ese s y SU PROPIO Ibias (recalibrado con ese
 *  ruido), así la curva DE(s) es la de estados coherentes y no hay rondas. Orden: s = 0; después 0,1 × 4^k (k = 0…5) hasta pasar el objetivo;
 *  después partición del intervalo; como mucho MAX_S_BUSQUEDA valores de s. Al final elegirS sobre todo lo medido. s = 0 SOLO si DE(0) ≥
 *  objetivo − 0,02 (medida con el Ibias sin ruido): en cualquier otro caso el s = 0 de la tabla no alcanza y elegirS no lo puede elegir. */
const MAX_S_BUSQUEDA = 12
function buscarS(medirDE, DEobj) {
  const tabla = [], med = s => { const d = medirDE(s); tabla.push({ s, de: Number.isFinite(d) ? d : null }); return d }
  const encima = d => !Number.isFinite(d) || d >= DEobj - 0.02
  if (encima(med(0))) return { s: 0, calibrado: true, tabla }
  let lo = 0, hi = null, s = 0.1
  for (let k = 0; k < 6 && tabla.length < MAX_S_BUSQUEDA; k++) { const d = med(s); if (encima(d)) { hi = s; break } lo = s; s *= 4 }
  if (hi !== null) while (tabla.length < MAX_S_BUSQUEDA) { const m = lo > 0 ? Math.sqrt(lo * hi) : hi / 4, d = med(m)
    if (Number.isFinite(d) && Math.abs(d - DEobj) <= 0.02) break
    if (encima(d)) hi = m; else lo = m }
  const e = elegirS(tabla.filter(t => t.s > 0), DEobj)   // el s = 0 ya no alcanzó: fuera
  return { ...e, tabla }
}
/** Ruido de un registro (3C o A3n). hazP(Ib, ruido) construye el protocolo; [a, b) la ventana de medida; Vobj el V medio objetivo de la
 *  ventana; IbSin el Ibias calibrado SIN ruido. Cada s se mide con su propio Ibias (deConIbiasPropio): secante de Ibias con ese ruido
 *  (como mucho 6 pasos), arrancando desde el Ibias del s anterior; s = 0 usa IbSin sin recalibrar. Devuelve { s_nS, calibrado, Ib, DE_mV }. */
function calibrarRuido(modelo, hazP, a, b, DEobj, { Vobj, IbSin }) {
  const porS = new Map(); let IbPrev = IbSin
  const deConIbiasPropio = s => {
    const ru = s > 0 ? ruidoDe(s) : null, sems = s > 0 ? SEMS : [1]
    const mide = Ib => { const r = sems.map(sem => vVentana(correr(modelo, hazP(Ib, ru), sem), a, b)); return { m: media(r.map(x => x.m)), de: media(r.map(x => x.de)) } }
    let Ib = IbSin, q = null
    if (s > 0) { let ult = null
      const sec = secante(x => { ult = { Ib: x, ...mide(x) }; return ult.m - Vobj }, IbPrev, IbPrev + 2, REGLAS.tol_V_mV, 6)
      Ib = sec.medible ? sec.x : IbPrev; q = ult && ult.Ib === Ib ? ult : mide(Ib); IbPrev = Ib }
    else q = mide(Ib)
    porS.set(s, { Ib, de: q.de }); return q.de
  }
  const r = buscarS(deConIbiasPropio, DEobj), x = porS.get(r.s) || { Ib: IbSin, de: null }
  return { s_nS: r.s, calibrado: r.calibrado, Ib: r.s > 0 ? x.Ib : IbSin, DE_mV: r.calibrado && r.s > 0 && Number.isFinite(x.de) ? x.de : null,
    nota: !r.calibrado ? 'inalcanzable por abajo: ni con el ruido máximo llega a la DE pedida' : r.s === 0 ? 'ruido = 0: el modelo ya varía de más' : null }
}
function calibrar3C(modelo, log) {
  const intentos = []
  let elegido = null
  for (const gS of REGLAS.gSello3C_rejilla_nS) {
    const c = calibrar3CDet(modelo, gS); intentos.push(c)
    log(c.medible ? `3C gSello ${gS} nS: Ibias ${c.Ibias_pA.toFixed(2)} pA, I_escalon ${c.I_escalon_pA.toFixed(2)} pA, z ${JSON.stringify(Object.fromEntries(Object.entries(c.z).map(([k, v]) => [k, v === null ? null : +v.toFixed(2)])))}` : `3C gSello ${gS} nS: no calibrable`)
    if (c.medible && Object.values(c.z).every(ok2)) { elegido = { ...c, regla: 'gSello mínima compatible con J2 (|z| ≤ 2)' }; break }
  }
  // SOLO mandos, z de los datos de ajuste y «calibrable / no calibrable» genérico (revisor, 3.ª ronda §2.3: nada que dependa de disparos)
  const rejilla = intentos.map(c => (c.medible ? { gSello_nS: c.gSello_nS, Ibias_pA: c.Ibias_pA, I_escalon_pA: c.I_escalon_pA, z: c.z } : { gSello_nS: c.gSello_nS, calibrable: false }))
  if (!elegido) { const b = intentos.filter(c => c.medible && c.z['J2-salto'] !== null).sort((p, q) => Math.abs(p.z['J2-salto']) - Math.abs(q.z['J2-salto']))[0]
    if (b) elegido = { ...b, regla: 'NINGUNA gSello compatible con J2 (|z| ≤ 2): la de menor |z| de J2-salto' } }
  if (!elegido) {   // ni siquiera se puede medir J2 con ninguna gSello: NO CALIBRABLE (genérico)
    log('3C: no calibrable')
    return { gSello_nS: null, ESello_mV: REGLAS.ESello_mV, Ibias_pA: null, I_escalon_pA: null, ruido: null, calibrado: false, _calibracion: { calibrable: false, rejilla } }
  }
  // ruido (M3B-32): cada s con su PROPIO Ibias (V0 = −45,3 en los 2 s antes del escalón); sin rondas. Al cerrar, con el s elegido se
  // recalibran juntos Ibias e I_escalon (calibrar3CDet con ese ruido, desde el Ibias de ese s); con s = 0, los de la rejilla sin ruido.
  const on = REGLAS.pre3C_ms
  let Ib = elegido.Ibias_pA, Ie = elegido.I_escalon_pA, cR = null
  const rr = calibrarRuido(modelo, (IbX, ru) => prot3C({ gS: elegido.gSello_nS, Ib: IbX, Ie: 0, ruido: ru, conEscalon: false }), on - 2000, on, REGLAS.DE_3C_mV,
    { Vobj: R['J2-V0'].real, IbSin: elegido.Ibias_pA })
  if (rr.s_nS > 0) { cR = calibrar3CDet(modelo, elegido.gSello_nS, { ruido: ruidoDe(rr.s_nS), Ib0: rr.Ib, Ie0: Ie }); if (cR.medible) { Ib = cR.Ibias_pA; Ie = cR.I_escalon_pA } }
  else cR = { medible: true, medidas: elegido.medidas }
  log(`3C ruido: s = ${rr.s_nS.toFixed(4)} nS${rr.calibrado ? '' : ' (no calibrado: inalcanzable por abajo)'} → Ibias ${Ib.toFixed(2)} pA, I_escalon ${Ie.toFixed(2)} pA`)
  const ruido = rr.s_nS > 0 ? ruidoDe(rr.s_nS) : null
  // M3B-30: con s = 0 el registro se queda con el Ibias y el I_escalon SIN ruido (los de la rejilla de gSello)
  Ib = ibiasDeRonda(ruido, Ib, elegido.Ibias_pA); Ie = ibiasDeRonda(ruido, Ie, elegido.I_escalon_pA)
  const DEfin = media(SEMS.map(sem => deVentana(correr(modelo, prot3C({ gS: elegido.gSello_nS, Ib, Ie: 0, ruido, conEscalon: false }), sem), on - 2000, on)))
  const zc = cR.medible ? { 'J2-V0': z('J2-V0', cR.medidas['J2-V0']), 'J2-salto': z('J2-salto', cR.medidas['J2-salto']), 'J2-meseta': z('J2-meseta', cR.medidas['J2-meseta']) } : null
  const calibrado = rr.calibrado   // v3: solo «no calibrado» si el ruido es inalcanzable por abajo
  if (zc && !Object.values(zc).every(ok2)) log('3C: AVISO, con el ruido puesto alguna z de J2 sale de |z| ≤ 2')
  return { gSello_nS: elegido.gSello_nS, ESello_mV: REGLAS.ESello_mV, Ibias_pA: Ib, I_escalon_pA: Ie, ruido, calibrado,
    _calibracion: { regla: elegido.regla, sin_ruido: { z: elegido.z, Ibias_pA: elegido.Ibias_pA, I_escalon_pA: elegido.I_escalon_pA },
      con_ruido: { z: zc, DE_antes_sin_disparos_mV: rr.calibrado && rr.s_nS > 0 && Number.isFinite(DEfin) ? DEfin : null, objetivo_DE_mV: REGLAS.DE_3C_mV, semillas: SEMS,
        aviso_z: zc && !Object.values(zc).every(ok2) ? 'alguna z de J2 con ruido fuera de |z| ≤ 2' : null },
      ruido: { s_nS: rr.s_nS, calibrado: rr.calibrado, nota: rr.nota || null }, rejilla, I_escalon_frente_a_50_125_pA: 'solo informa (REPARTO §4)' } }
}

// ---------------------------------------------------------------- Salman
function protS({ gS, Re, LJP, Ib, Rm, empujes }) {
  const base = { gSello: gS, ESello: REGLAS.ESello_mV }
  const tr = [{ ms: REGLAS.asentarS_ms, etiqueta: 'asentar', Iel: Ib, ...base }]
  for (const D of empujes) { const dI = D / Rm * 1000
    tr.push({ ms: 65.6, etiqueta: 'antes', Iel: Ib, ...base }, { ms: 500, etiqueta: 'escalon', empuje_mV: D, dI_pA: dI, Iel: Ib + dI, ...base }, { ms: 434.4, etiqueta: 'despues', Iel: Ib, ...base }) }
  return { nombre: 'calibrar-Salman', registro: 'salman', grabar_cada_ms: 0.2, LJP_mV: LJP, Re_MOhm: Re, tramos: tr }
}
/** J1 (negativos): V registrado antes de los escalones, R registrada y J1-tau. */
function medirJ1(res) {   // Vpre y R con la traza registrada ENMASCARADA (±60 ms de cada disparo, interpolada), como en la 3C
  const T = MD.tramos(res), c = res.grabar_cada_ms, v = MD.enmascarar(MD.vRegistro(res), c, res.resultado[0].disparos_exactos || res.resultado[0].disparos).v
  const mv = (a, b) => media(Array.from(v.slice(Math.floor(a / c), Math.floor(b / c))))
  const pre = [], Rs = []
  for (const e of T.filter(x => x.etiqueta === 'escalon')) { const b0 = mv(e.desde - 60, e.desde); pre.push(b0); Rs.push((mv(e.desde + 400, e.desde + 500) - b0) / e.dI_pA * 1000) }
  return { Vpre: media(pre), R_MOhm: media(Rs), 'J1-tau': MD.medirAjusteSalman(res)['J1-tau'] }
}
function calibrarJ1(modelo, { gS, Re, LJP }) {
  const Vt = PR.VPRE_SALMAN + LJP, emp = REGLAS.empujes_negativos_mV
  let Rm = 1000, Ib = 0, q = null, corr = 0, Rok = false, Ibok = false
  for (let ronda = 0; ronda < 3; ronda++) {   // R depende poco del ΔI (pasivo): 3 rondas de (Ibias por secante, R medida)
    const r = secante(x => { q = medirJ1(correr(modelo, protS({ gS, Re, LJP, Ib: x, Rm, empujes: emp }))); corr++; return q.Vpre - Vt }, Ib, Ib + 10, REGLAS.tol_V_mV)
    Ib = r.x; Ibok = r.medible;   // v3: el Ibias más cercano si no converge
    q = medirJ1(correr(modelo, protS({ gS, Re, LJP, Ib, Rm, empujes: emp }))); corr++
    const nuevo = q.R_MOhm; Rok = Number.isFinite(nuevo) && nuevo >= REGLAS.R_min_MOhm && nuevo <= REGLAS.R_max_MOhm   // R física (si no, el ΔI = empuje/R se dispara)
    if (!Rok || Math.abs(nuevo - Rm) / Rm < 0.01) { if (Rok) Rm = nuevo; break } Rm = nuevo
  }
  // sin R medible o sin Ibias, este punto NO es calibrable (no se usa la R de partida en silencio): z = null → no compatible
  const ok = Rok && Ibok
  return { gSello_nS: gS, Re_MOhm: Re, LJP_mV: LJP, Ibias_pA: Ib, R_MOhm: ok ? Rm : null, Vpre_mV: q.Vpre, 'J1-tau': ok ? q['J1-tau'] : null, z_J1tau: ok ? z('J1-tau', q['J1-tau']) : null, corridas: corr }
}
/** J3-S: positivos en orden creciente, PARANDO en el primer barrido con un disparo grande (no se simula la F–I por encima). */
function medirJ3S(modelo, s) {
  const emp = PR.empujesSalman(), P = protS({ gS: s.gSello_nS, Re: s.Re_MOhm, LJP: s.LJP_mV, Ib: s.Ibias_pA, Rm: s.R_MOhm, empujes: emp })
  const T = []; let t = 0; for (const x of P.tramos) { T.push({ ...x, desde: t, hasta: t + x.ms }); t += x.ms }
  const esc = T.filter(x => x.etiqueta === 'escalon'), vreg = []
  let k = 0, sig = 0, J3 = null, barrido = null
  const ALTO = {}
  const alPaso = (tt, pob) => {
    if (Math.round(tt / REGLAS.dt_ms) % 2 !== 0) return   // 5 kHz, como grabar_cada_ms 0,2
    while (k < T.length - 1 && tt > T[k].hasta + 1e-9) k++
    vreg.push(pob.neus[0].v() + (T[k].Iel || 0) * s.Re_MOhm / 1000)
    const e = esc[sig]; if (!e || tt + 1e-9 < e.hasta + 434.4) return
    const a = Math.round(e.desde * 5), b = Math.round(e.hasta * 5), seg = Float64Array.from(vreg.slice(a - 328, b + 2172))
    const g = MD.detectarSalman(seg).filter(q => q.i_umbral >= 328 + 50 && q.i_umbral < 328 + (b - a) && MD.clase(q.amp) === 'grandes')
    if (g.length) { J3 = g[0].umbral - s.LJP_mV; if (!(Number.isFinite(J3) && J3 > -150 && J3 < 100)) J3 = null; barrido = sig; throw ALTO }
    sig++
  }
  try { correr(modelo, P, 1, alPaso) } catch (x) { if (x !== ALTO) throw x }
  return { 'J3-S': J3, z: z('J3-S', J3), barridos_simulados: barrido === null ? esc.length : barrido + 1, empuje_mV: barrido === null ? null : emp[barrido] }
}
function calibrarSalman(modelo, log) {
  const porLJP = []
  for (const LJP of REGLAS.LJP_opciones_mV) {
    const intentos = []; let el = null
    for (const Re of REGLAS.Re_rejilla_MOhm) { const c = calibrarJ1(modelo, { gS: 0, Re, LJP }); intentos.push(c)
      log(c.R_MOhm === null ? `Salman LJP ${LJP}: R_e ${Re} MΩ, gSello 0 → no calibrable` : `Salman LJP ${LJP}: R_e ${Re} MΩ, gSello 0 → Ibias ${c.Ibias_pA.toFixed(2)} pA, R ${c.R_MOhm.toFixed(0)} MΩ, J1-tau ${c['J1-tau']?.toFixed(2)} ms (z ${c.z_J1tau?.toFixed(2)})`)
      if (ok2(c.z_J1tau)) { el = { ...c, regla: 'R_e mínima compatible con J1-tau (gSello 0)' }; break } }
    if (!el) for (const gS of REGLAS.gSelloS_rejilla_nS) { const c = calibrarJ1(modelo, { gS, Re: 30, LJP }); intentos.push(c)
      log(c.R_MOhm === null ? `Salman LJP ${LJP}: R_e 30, gSello ${gS} → no calibrable` : `Salman LJP ${LJP}: R_e 30, gSello ${gS} → J1-tau ${c['J1-tau'].toFixed(2)} (z ${c.z_J1tau.toFixed(2)})`)
      if (ok2(c.z_J1tau)) { el = { ...c, regla: 'R_e 30 MΩ y gSello mínima compatible con J1-tau' }; break } }
    if (!el) { const b = intentos.filter(c => c.z_J1tau !== null).sort((p, q) => Math.abs(p.z_J1tau) - Math.abs(q.z_J1tau))[0] || intentos[0]; el = { ...b, regla: 'NINGUNA compatible con J1-tau: la de menor |z|', aviso: 'ninguna compatible' } }
    const j3 = el.R_MOhm === null ? { 'J3-S': null, z: null, barridos_simulados: 0, empuje_mV: null } : medirJ3S(modelo, el)   // sin ningún punto calibrable no se mide J3-S
    log(`Salman LJP ${LJP}: J3-S ${j3['J3-S'] === null ? 'sin valor' : j3['J3-S'].toFixed(2) + ' mV (z ' + j3.z.toFixed(2) + ')'}; barridos positivos simulados ${j3.barridos_simulados}`)
    porLJP.push({ ...el, J3S: j3, rejilla: intentos.map(c => ({ Re_MOhm: c.Re_MOhm, gSello_nS: c.gSello_nS, 'J1-tau': c['J1-tau'], z: c.z_J1tau })) })
  }
  const med = porLJP.filter(p => p.J3S.z !== null)
  const el = med.length ? med.sort((a, b) => Math.abs(a.J3S.z) - Math.abs(b.J3S.z))[0] : porLJP.find(p => p.LJP_mV === REGLAS.LJP_si_no_medible_mV)
  const calibrado = el.R_MOhm !== null   // v3: solo «no calibrado» si no hay R física (sin ella no se puede construir el protocolo); J1-tau se juzga
  return { calibrado, gSello_nS: el.gSello_nS, ESello_mV: REGLAS.ESello_mV, LJP_mV: el.LJP_mV, Ibias_pA: el.Ibias_pA, R_MOhm: el.R_MOhm, Re_MOhm: el.Re_MOhm,
    _calibracion: { regla_Re: el.regla, aviso: el.aviso || null, regla_LJP: med.length ? 'menor |z| en J3-S' : 'J3-S sin valor con 0 y con −13: −13 (la corrección de la 3C)',
      J1: { Vpre_mV: el.Vpre_mV, 'J1-tau': el['J1-tau'], z: el.z_J1tau }, J3S: el.J3S,
      z_J1tau_con_Re_0: (porLJP.find(p => p.LJP_mV === el.LJP_mV).rejilla.find(x => x.Re_MOhm === 0 && x.gSello_nS === 0) || {}).z ?? null,
      por_LJP: porLJP.map(p => ({ LJP_mV: p.LJP_mV, Re_MOhm: p.Re_MOhm, gSello_nS: p.gSello_nS, Ibias_pA: p.Ibias_pA, R_MOhm: p.R_MOhm, 'J1-tau': p['J1-tau'], z_J1tau: p.z_J1tau, J3S: p.J3S, rejilla: p.rejilla })) } }
}

// ---------------------------------------------------------------- libre
function calibrarLibre(modelo, log) {
  const pasoI = (Ib, ms = 5000, ruido = null, extra = []) => ({ nombre: 'calibrar-libre', registro: null, grabar_cada_ms: 1, tramos: [{ ms, etiqueta: 'asentar', Iel: Ib, ruido }, ...extra] })
  const vMed = (res, a, b) => vVentana(res, a, b).m
  // reposo y R sin sello: −10 pA durante 500 ms tras 5 s
  const r0 = correr(modelo, pasoI(0, 5000, null, [{ ms: 500, etiqueta: 'escalon', Iel: -10 }]))
  const reposo = vMed(r0, 4000, 5000), Rm = (vMed(r0, 5400, 5500) - reposo) / -10 * 1000
  const seki = secante(Ib => vMed(correr(modelo, pasoI(Ib)), 4000, 5000) - REGLAS.V_seki_mV, 0, (REGLAS.V_seki_mV - reposo) / Rm * 1000, REGLAS.tol_V_mV)
  const objA3 = reposo + REGLAS.depol_A3n_mV
  const a3 = secante(Ib => vMed(correr(modelo, pasoI(Ib)), 4000, 5000) - objA3, 0, REGLAS.depol_A3n_mV / Rm * 1000, REGLAS.tol_V_mV)
  // M3B-12: el MISMO protocolo que A3n (1 s de arranque + 10 s de meseta) y la misma ventana (REGLAS.ruido.ventana_A3n_ms)
  const protA3 = (Ib, ru) => ({ nombre: 'calibrar-A3n', registro: null, grabar_cada_ms: 1, tramos: [{ ms: 1000, etiqueta: 'arranque', Iel: Ib, ruido: ru }, { ms: 10000, etiqueta: 'meseta', Iel: Ib, ruido: ru }] })
  const [wa, wb] = REGLAS.ruido.ventana_A3n_ms, IbPasivo = REGLAS.depol_A3n_mV / Rm * 1000
  const IbSinA = a3.medible ? a3.x : IbPasivo   // Ibias de A3n SIN ruido (secante sin ruido; si no, el pasivo)
  // M3B-32: cada s con su PROPIO Ibias (V medio de la meseta = reposo + 14,5 mV); sin rondas
  const rr = calibrarRuido(modelo, (IbX, ru) => protA3(IbX, ru), wa, wb, REGLAS.DE_A3n_mV, { Vobj: objA3, IbSin: IbSinA })
  const IbA = rr.Ib, a3r = { convergio: true }
  a3.x = ibiasDeRonda(rr.s_nS > 0 ? ruidoDe(rr.s_nS) : null, IbA, IbSinA)   // M3B-30: con s = 0, el Ibias SIN ruido
  const ruidoOk = rr.calibrado   // v3: Ibias_A3n, el más cercano si no converge (sin marca)
  log(`libre: R ${Rm.toFixed(0)} MΩ, Ibias_seki ${seki.x.toFixed(2)} pA, Ibias_A3n ${a3.x.toFixed(2)} pA, ruido_A3n s ${rr.s_nS.toFixed(4)} nS${ruidoOk ? '' : ' (no calibrado)'}`)
  return { R_MOhm: Rm, Ibias_seki_pA: seki.x, Ibias_A3n_pA: a3.x, ruido_A3n: rr.s_nS > 0 ? ruidoDe(rr.s_nS) : null, ruido_A3n_calibrado: ruidoOk,
    _calibracion: { reposo_mV: reposo, seki: { calibrado: seki.medible }, A3n: { objetivo_mV: objA3, calibrado: ruidoOk },
      ruido: { s_nS: rr.s_nS, DE_sin_disparos_mV: rr.calibrado && rr.s_nS > 0 ? rr.DE_mV : null, objetivo_DE_mV: REGLAS.DE_A3n_mV, calibrado: rr.calibrado, nota: rr.nota || null },
      nota: 'condiciones de protocolo calibradas a un objetivo fijo: no cuentan como números libres (REPARTO §4), se declaran' } }
}

// ---------------------------------------------------------------- huella de la carpeta del modelo (sin registro.json)
function huellaModelo(dir) {
  const abs = path.isAbsolute(dir) ? dir : path.join(EQ, dir), h = {}
  for (const f of C.archivosDe(abs)) { const r = path.relative(abs, f).split(path.sep).join('/'); if (r !== 'registro.json') h[r] = shaArchivo(f) }
  return { archivos: h, sha: shaTexto(JSON.stringify(h)) }
}
const CALIBRADO = ['3C', 'Salman', 'libre', 'no_calibrado']
const shaCalibrado = reg => shaTexto(JSON.stringify(CALIBRADO.map(k => [k, reg[k]])))

function principal() {
  const env = process.env, dir = env.MODELO
  if (!dir) throw new Error('uso: calibrar_registro.js MODELO=modelos/<x>')
  const modelo = C.cargarModelo(dir), t0 = process.cpuUsage(), w0 = Date.now(), diario = []
  const log = s => { diario.push(s); console.error('[calibrar] ' + s) }
  const hm = huellaModelo(modelo.info.carpeta)
  const reg = { '3C': calibrar3C(modelo, log), Salman: calibrarSalman(modelo, log), libre: calibrarLibre(modelo, log),
    red: { olor_Hz: null, _pendiente: 'J6 (red): no lo calibra este guion' }, sensibles: null, _sensibles: 'pendiente: 1–2 rutas de parametros.json, las declara el modelador (REPARTO §3.3, bloque R)' }
  // REPARTO §4 (v2, 3.ª ronda): lo que el guion no pudo calibrar; juicio.js deja B o A3n en SIN DECIDIR (z = 2,5). Entra en el sello.
  reg.no_calibrado = [...(reg['3C'].calibrado ? [] : ['3C']), ...(reg.Salman.calibrado ? [] : ['Salman']), ...(reg.libre.ruido_A3n_calibrado ? [] : ['A3n'])]
  const cpu = process.cpuUsage(t0)
  const res = { prueba: 'calibrar_registro', modelo: modelo.info.nombre, modelo_info: modelo.info, huella_modelo_sin_registro: hm, reglas: REGLAS, semillas_ruido: SEMS,
    registro: reg, sha_calibrado: shaCalibrado(reg), sha_guion: shaArchivo(__filename), segundos_reloj: (Date.now() - w0) / 1000, diario }
  const corrida = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-')
  const etq = HU.anotar(res, { enNombre: ['MODELO', 'SEMILLAS_RUIDO'] })
  const nom = `registro_${modelo.info.nombre}${etq}_${corrida}.json`
  fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: SEMS, modelo: modelo.info.carpeta, bloque: 'ajuste', maquina: res.huella.maquina }))
  console.log('ESCRITO m3b/' + nom + ' no_calibrado ' + JSON.stringify(reg.no_calibrado))
}

/** Instala un resultado en modelos/<x>/registro.json con su sello. Conserva red y sensibles si el modelador ya los había puesto. */
function instalar(fRes) {
  const res = JSON.parse(fs.readFileSync(fRes, 'utf8')), dir = res.modelo_info.carpeta, abs = path.join(EQ, dir)
  const hm = huellaModelo(dir)
  if (hm.sha !== res.huella_modelo_sin_registro.sha) throw new Error(`instalar: el modelo ${dir} ha cambiado desde la calibración: hay que volver a calibrar`)
  if (res.sha_guion !== shaArchivo(__filename)) throw new Error('instalar: el guion ha cambiado desde la calibración: hay que volver a calibrar')
  const fReg = path.join(abs, 'registro.json'), viejo = fs.existsSync(fReg) ? JSON.parse(fs.readFileSync(fReg, 'utf8')) : {}
  const reg = { _que: 'Condiciones de cada registro (REPARTO.md §4). 3C, Salman y libre: calibrados por banco/m3b/examen/calibrar_registro.js (no se tocan a mano: el sello lo comprueba protocolos.js). red y sensibles: del modelador.',
    ...res.registro, red: viejo.red && viejo.red.olor_Hz != null ? viejo.red : res.registro.red, sensibles: Array.isArray(viejo.sensibles) ? viejo.sensibles : res.registro.sensibles,
    _sello: { guion: 'banco/m3b/examen/calibrar_registro.js', sha_guion: res.sha_guion, resultado: path.relative(EQ, fRes).split(path.sep).join('/'), sha_resultado: shaArchivo(fRes),
      corrida: res.huella.entorno.CORRIDA || null, maquina: res.huella.maquina, commit: res.huella.commit_al_ejecutar, sha_modelo_sin_registro: hm.sha, sha_calibrado: res.sha_calibrado, fecha: new Date().toISOString() } }
  if (shaCalibrado(reg) !== res.sha_calibrado) throw new Error('instalar: lo calibrado no coincide con el resultado')
  fs.writeFileSync(fReg, JSON.stringify(reg, null, 1) + '\n')
  console.log(`${path.relative(EQ, fReg)} escrito y sellado (corrida ${reg._sello.corrida}, ${reg._sello.maquina})`)
}

/** ¿registro.json sellado, con lo calibrado intacto, y el modelo igual que al calibrar? Devuelve { ok, motivos }. Lo usa protocolos.js. */
function comprobarRegistro(dir, reg = null) {
  const abs = path.isAbsolute(dir) ? dir : path.join(EQ, dir), m = []
  if (!reg) { const f = path.join(abs, 'registro.json'); if (!fs.existsSync(f)) return { ok: false, motivos: ['sin registro.json: hay que correr banco/m3b/examen/calibrar_registro.js'] }; reg = JSON.parse(fs.readFileSync(f, 'utf8')) }
  const s = reg._sello
  if (!s) return { ok: false, motivos: ['registro.json sin sello: no lo ha calibrado el guion del banco (si se calibra a mano, esos mandos cuentan como números libres)'] }
  if (shaCalibrado(reg) !== s.sha_calibrado) m.push('3C, Salman o libre cambiados a mano después de calibrar')
  if (huellaModelo(abs).sha !== s.sha_modelo_sin_registro) m.push('el modelo ha cambiado desde la calibración: volver a calibrar')
  if (s.sha_guion !== shaArchivo(__filename)) m.push('el guion de calibración ha cambiado desde la calibración')
  return { ok: m.length === 0, motivos: m }
}

module.exports = { comprobarRegistro, instalar, huellaModelo, REGLAS, elegirS, ibiasDeRonda, buscarS }
if (require.main === module) {
  const a = process.argv.slice(2)
  if (a[0] === '--instalar') instalar(path.resolve(a[1]))
  else if (a[0] === '--comprobar') { const r = comprobarRegistro(a[1]); console.log(r.ok ? 'registro.json SELLADO y al día' : 'NO: ' + r.motivos.join('; ')); process.exitCode = r.ok ? 0 : 1 }
  else principal()
}
