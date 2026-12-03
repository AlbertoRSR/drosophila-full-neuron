// banco/f3/puntuacion_directa.js — PUNTUACIÓN DIRECTA (encargada por Alberto, 26/11/2026, tras la revisión externa).
// Sustituye a puntuacion.js como forma de ORDENAR modelos. No simula: lee las semillas ya guardadas (por defecto banco/resultados/*f2c_*.json).
//
// Por qué: la puntuación anterior (puntuacion.js) tenía (1) una nota mínima de −4,1 por diana que hacía valer lo mismo 1 disparo que 39,
// (2) dianas distintas según el modelo (la fase 1 no se examinaba del reposo y a los demás eso les costaba ≈2 puntos aunque acertaran),
// (3) una constante −ln σ que hacía depender el resultado de las unidades y (4) una penalización por parámetros no calibrada.
//
// Cómo puntúa (igual para TODOS los modelos):
//  PASO 1 — RASGOS CLAVE (sí/no). Se miran sobre la mediana de las semillas. SIEMPRE SOBRE 6: un rasgo que no se puede medir
//    en un modelo (p. ej. la altura de un modelo sin forma de disparo) cuenta como NO cumplido («—» en la salida).
//    R1 callado en reposo (≥ 95 % de semillas sin disparos en reposo y sin disparos antes del escalón)
//    R2 reposo entre −68 y −56 mV (real −61,8 ± 3 → ±2 errores)
//    R3 primer disparo entre 0,05 y 0,5 s (real 0,169 s); una semilla sin disparos cuenta como «primer disparo = nunca»
//    R4 entre 4 y 16 disparos en el escalón (real 8)
//    R5 frena: disparos tras 2 s < total/2 + 2 (real: 4 de 8 tras 2 s, con pausa 1–2 s)
//    R6 altura del disparo en el soma ≥ 15 mV (real ≈ 28)
//    Con DUR=3 (escalón de 3 s, vía V4; PLAN-2 §P2-11) los tiempos de R3 y R5 y los de la 3C se multiplican por 0,5:
//    R3 0,025–0,25 s; R5 «tras 1 s». Lo demás igual.
//  PASO 2 — DISTANCIA: para cada dato, z = (media del modelo − real) / √(dispersión del modelo² + error del dato²).
//    Error de recuentos = √(real) con mínimo 1 (tipo Poisson); de voltajes, el error de lectura de la figura.
//    Distancia = raíz de la media de z² (RMS). 0 = clavado; 1 = a una desviación de media; sin topes.
//    Un dato que falta en > 50 % de las semillas no entra; eso solo pasa si su rasgo ya ha fallado (D7 ⇒ R3, D14 ⇒ R6,
//    D17 ⇒ R2) o si es condicional (D5 y D12 solo existen si hay disparos en su ventana). «datosUsados» lo dice.
//    Voltajes de la distancia en ΔV respecto a la base previa al escalón (D1), en el modelo y en la 3C (P2-26).
//  ORDEN: primero más rasgos clave cumplidos (de 6); a igualdad, menor distancia.
//  Seki (otra clase de neurona) NO entra en el orden.
//  Cada corriente (40/50/60 pA) es un modelo distinto (MISION V5: «sin mezclarlos»); --juntar-corrientes vuelve a la forma vieja.
//  Los recuentos se recalculan con los tiempos de cada semilla («tiempos»), con las ventanas del banco (banco_full.js medir).
//
// Historia (git): 26/11 21:41 matemático — prueba de los 3 juguetes (informes/matematicas-puntuacion.md): sobre «aplicables» ordenaba
//   un modelo de 40 disparos sin forma (3/5) por delante de uno de 1 disparo (3/6) → ahora siempre sobre 6; R3 con semillas calladas;
//   corrientes separadas; DUR=3|6; --dir; exporta puntuar() para la red y los juguetes.
//
// Uso: node banco/f3/puntuacion_directa.js [--reposo -61.8] [--dur 6|3] [--dir carpeta] [--patron <regex>] [--m3 fiel|dV] [--juntar-corrientes] [--json salida.json]
//   --m3: añade R1–R8 con la regla z (misión 3, abajo) y su suma de excesos; --patron filtra los archivos f2c por nombre.
//   (también DUR=3 como variable de entorno). Con --dur 3 solo se leen archivos que declaran duracion_escalon_s = 3.
'use strict'
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..', '..')
const media = a => a.reduce((x, y) => x + y, 0) / a.length
const sd = a => { const m = media(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)) }
const mediana = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n ? (n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2) : NaN }
const RC = e => Math.max(1, Math.sqrt(e))
// ventanas de recuento del banco (lectura vectorial: esc = 1,045 t − 0,020 sobre la escala vieja), con el tiempo × K
const ventanas = K => { const e = t => K * Math.max(0, 1.045 * t - 0.020)
  return d => { const c = (a, z) => d.filter(t => t >= a && t < z).length
    return { D7_primer: d.length ? d[0] : NaN, D8_grupo_05_1: c(e(0.5), e(1.0)), D9_tras2: d.filter(t => t > 2 * K).length, D10_total: d.length, V_1a2: c(e(1), e(2)) } } }
// valores reales de la 3C (lectura vectorial, figuras/bm3C.md) con el tiempo × K = DUR/6
let _RM = null
function real(DUR = 6, REPOSO = -61.8) {
  if (!_RM) { const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), RM = { ...L.real3C() }
    const LL = L.B.LECT.vector, R = LL.real(), mid = R.cols.lo.map((x, k) => (x + R.cols.hi[k]) / 2), col = t => { let b = 0; for (let k = 1; k < R.cols.T.length; k++) if (Math.abs(R.cols.T[k] - t) < Math.abs(R.cols.T[b] - t)) b = k; return mid[b] }
    RM.D4_v30 = col(0.030); RM.D4_v50f3 = col(0.050); RM.D4_v100 = col(0.100); _RM = RM }
  const K = DUR / 6, RM = { ..._RM, ...ventanas(K)(_RM.tiempos.map(t => t * K)), DD_deriva: _RM.DD_deriva / K, tiempos: _RM.tiempos.map(t => t * K) }
  // [clave, valor real, error del dato, nombre para Alberto]
  const DATOS = [
    ['D7_primer', RM.D7_primer, 0.02 * K, 'primer disparo (s)'],
    ['D8_grupo_05_1', RM.D8_grupo_05_1, RC(RM.D8_grupo_05_1), `disparos ${0.5 * K}–${1 * K} s`],
    ['D9_tras2', RM.D9_tras2, RC(RM.D9_tras2), `disparos tras ${2 * K} s`],
    ['D10_total', RM.D10_total, RC(RM.D10_total), 'disparos totales'],
    ['V_1a2', RM.V_1a2, RC(RM.V_1a2), `disparos ${1 * K}–${2 * K} s (pausa)`],
    ['D11_vmax', RM.D11_vmax, 0.5, 'voltaje máximo'],
    ['D12_antesTardios', RM.D12_antesTardios, 0.5, 'voltaje antes de los tardíos'],
    ['DD_deriva', RM.DD_deriva, 0.15 / K, 'deriva de la meseta (mV/s)'],
    ['D15_v_01', RM.D15_v_01, 0.5, 'voltaje tras el escalón'],
    ['D15_min', RM.D15_min, 0.5, 'mínimo tras el escalón'],
    ['D15_media_08_18', RM.D15_media_08_18, 0.5, 'media tardía tras el escalón'],
    ['D5_cambio', RM.D5_cambio, 0.5, 'cambio de la meseta'],
    ['D4_v30', RM.D4_v30, 1.5, 'subida a 30 ms (×K)'],
    ['D4_v50f3', RM.D4_v50f3, 1.5, 'subida a 50 ms (×K)'],
    ['D4_v100', RM.D4_v100, 1.5, 'subida a 100 ms (×K)'],
    ['D17_v', REPOSO, 3, 'reposo'],
    ['D14_altura_soma', 27.5, 3, 'altura del disparo en el soma'],
  ]
  return { RM, DATOS, K } }

const VREL = ['D11_vmax', 'D15_v_01', 'D15_min', 'D15_media_08_18', 'D4_v30', 'D4_v50f3', 'D4_v100']
let RMD1 = null
// Puntúa UN modelo (lista de semillas). Igual para todos. opc = { DUR: 6|3, REPOSO: −61,8 }
function puntuar(S, opc = {}) {
  const DUR = opc.DUR || 6, REPOSO = opc.REPOSO != null ? opc.REPOSO : -61.8, { DATOS, K, RM } = real(DUR, REPOSO), cuenta = ventanas(K)
  RMD1 = RM.D1_v_antes
  // recuentos desde los tiempos (iguales para todos); si una semilla no trae tiempos (formato viejo, solo DUR=6), se usan sus campos
  S = S.map(s => Array.isArray(s.tiempos) ? { ...s, ...cuenta(s.tiempos.filter(t => t >= 0 && t < DUR + 1e-6)) } : (DUR === 6 ? s : null)).filter(Boolean)
  if (!S.length) return null
  // P2-26 (la 3C se compara en ΔV): los voltajes absolutos de la distancia se miden respecto a la base previa al escalón (D1) de cada semilla,
  // y el dato real respecto a la suya (−45,3). Igual para todos: un modelo con la base de la 3C no cambia; uno que reposa a −65 deja de pagar
  // ≈ 20 mV por construcción en cada voltaje. (matemático, 27/11; juguetes repetidos en informes/matematicas-puntuacion.md §8)
  S = S.map(s => { if (!Number.isFinite(s.D1_v_antes)) return s; const o = { ...s }; for (const k of VREL) if (Number.isFinite(o[k]) && Math.abs(o[k]) < 1e6) o[k] = o[k] - s.D1_v_antes; return o })
  // ±1e9 es el centinela de banco_full.js medir («no hay puntos libres de disparos para medir»): cuenta como dato que falta, no como medida
  const v = k => S.map(s => s[k]).filter(x => x != null && Number.isFinite(x) && Math.abs(x) < 1e6), md = k => mediana(v(k))
  const quietas = S.filter(s => !(s.D17_disp > 0) && !(s.D2_disp_antes > 0)).length / S.length
  const alt = v('D14_altura_soma'), primer = mediana(S.map(s => Number.isFinite(s.D7_primer) ? s.D7_primer : Infinity))
  const R = {
    R1: quietas >= 0.95,
    R2: v('D17_v').length ? Math.abs(md('D17_v') - REPOSO) <= 2 * 3 : null,
    R3: primer >= 0.05 * K && primer <= 0.5 * K,
    R4: md('D10_total') >= 4 && md('D10_total') <= 16,
    R5: md('D9_tras2') < md('D10_total') / 2 + 2,
    R6: alt.length >= 0.5 * S.length ? md('D14_altura_soma') >= 15 : null }
  const rasgos = Object.values(R).filter(x => x === true).length, aplicables = Object.values(R).filter(x => x !== null).length
  const z = {}
  for (const [k, re, e] of DATOS) { const xs = v(k); if (xs.length < 0.5 * S.length) continue
    // en ΔV, el dato real lleva además el error de SU base (± 0,36 mV de pluma, figuras/bm3C.md §2): tolerancia √(e² + 0,36²) (0,5 → 0,62; 1,5 → 1,54; P2-63)
    const rel = VREL.includes(k) && S.some(s => Number.isFinite(s.D1_v_antes)), r = rel ? re - RMD1 : re, ee = rel ? Math.hypot(e, 0.36) : e
    z[k] = (media(xs) - r) / Math.sqrt(sd(xs) ** 2 + ee * ee) }
  const zs = Object.values(z), dist = Math.sqrt(media(zs.map(x => x * x)))
  // D sin D11 (P2-63): D11 (máximo de la meseta) es en parte «por construcción», porque I_ΔV se calibra con el salto de la meseta. Solo informa
  const zs11 = Object.entries(z).filter(([k]) => k !== 'D11_vmax').map(([, x]) => x), distSinD11 = Math.sqrt(media(zs11.map(x => x * x)))
  return { semillas: S.length, rasgos, de: 6, aplicables, R, distancia: +dist.toFixed(3), distanciaSinD11: +distSinD11.toFixed(3), datosUsados: zs.length, datosFaltan: DATOS.map(d => d[0]).filter(k => !(k in z)),
    resumen: { primer: Number.isFinite(primer) ? +primer.toFixed(3) : null, total: md('D10_total'), tras2: md('D9_tras2'), reposo: +(md('D17_v') || NaN).toFixed(1), altura: alt.length ? +md('D14_altura_soma').toFixed(1) : null, quietas: +quietas.toFixed(2) },
    z: Object.fromEntries(Object.entries(z).map(([k, x]) => [k, +x.toFixed(2)])) } }
// orden: rasgos cumplidos (de 6), luego distancia
const ordenar = filas => filas.sort((a, b) => b.rasgos - a.rasgos || a.distancia - b.distancia)

// ───────────── MISIÓN 3 (matemático, 28/11/2026, tarea 0.5): R1–R8 con la regla z de banco/m3/juicio.js (MISION §2.1 B) ─────────────
// puntuar() de arriba NO cambia (la D de la v2 se reproduce igual). rasgosM3 es la puntuación que decide en la misión 3.
//  version 'fiel' (B-fiel, la que decide: la célula llevada a −45,3 mV) o 'dV' (B-ΔV, informativa: desde −65 con I_ΔV).
//  R1 callada antes del escalón: sí/no por semilla (D2_disp_antes = 0), p ≥ 0,95, z de Wilson
//  R2 voltaje de partida (D1_v_antes) frente a −45,3 (fiel); en dV, el reposo libre D17_v frente a −61,8 (solo informa)
//  R3 primer disparo frente a la 3C (0,085 s con 3 s); una semilla sin disparos cuenta como primer disparo = DUR (censurado: no antes del final);
//     si no disparan más de la mitad: no medible (FALLA, |z| = z_tope)
//  R4 disparos en el escalón frente a 8, σ_dato = √8 · R5 disparos tras la MITAD del escalón frente a los de la 3C (2 de 8, lector 0.8), σ = √2
//     (MISION §9, M3-03: R5 sigue «tras la mitad» con el dato corregido; antes de M3-03 se usaba el tercio frente a 4)
//  R6 altura en el soma (D14) frente a tolerancias.json (29,1 ± 2 mV, lector 0.8); sin altura medible en > 50 % de semillas: FALLA
//  R7 sí/no por semilla: último disparo en el último 25 % del escalón Y ≥ 2 disparos en la segunda mitad; p ≥ 0,5, z de Wilson
//     (con < 6 semillas, «informativo, no decide»: no entra en el exceso; revisión C3)
//  R8 meseta (D3_meseta) frente a −23,6 (fiel); en dV, el salto D3 − D1 frente al de la 3C
//  Valores reales de R3–R5 (R5: tiempos de la lectura tras la mitad) y del salto de R8 en dV: de la lectura de la 3C (real(DUR)); σ_dato y R2/R6/R8 fiel: banco/m3/tolerancias.json.
const J = require(path.join(E, 'banco', 'm3', 'juicio.js'))
function semillasM3(S0, DUR) { return S0.map(s => { const t = Array.isArray(s.tiempos) ? s.tiempos.filter(x => x >= 0 && x < DUR + 1e-6).sort((a, b) => a - b) : null
  if (!t) return null
  return { s, t, n: t.length, primer: t.length ? t[0] : DUR, tras: t.filter(x => x > DUR * J.tolerancias().R5.desde_frac).length, ultimo: t.length ? t[t.length - 1] : NaN, segunda: t.filter(x => x >= DUR / 2).length } }).filter(Boolean) }
function rasgosM3(S0, opc = {}) {
  const DUR = opc.DUR || 3, ver = opc.version || 'fiel', T = J.tolerancias(), { RM, K } = real(DUR), X = semillasM3(S0, DUR)
  if (!X.length) return null
  const fin = (k, f = x => x) => X.map(x => f(x.s[k])).filter(v => v != null && Number.isFinite(v) && Math.abs(v) < 1e6)
  const R = {}
  R.R1 = J.zProporcion(X.filter(x => !(x.s.D2_disp_antes > 0)).length, X.length, T.R1.p0)
  R.R2 = ver === 'fiel' ? J.zValor(fin('D1_v_antes'), T.R2_fiel.real, T.R2_fiel.sigma_dato) : J.zValor(fin('D17_v'), T.R2_dV.real, T.R2_dV.sigma_dato)
  // R3: si más de la mitad de las semillas no dispara, el primer disparo no se puede medir (FALLA con |z| = z_tope); si no, las calladas cuentan como DUR
  R.R3 = X.filter(x => x.n === 0).length * 2 > X.length ? { ...J.zValor([], RM.D7_primer, T.R3.sigma_dato_s_escala6 * K), z: T.z_tope, nota: 'más de la mitad de las semillas sin disparos: no medible (FALLA)' }
    : J.zValor(X.map(x => x.primer), RM.D7_primer, T.R3.sigma_dato_s_escala6 * K)
  R.R4 = J.zRecuento(X.map(x => x.n), RM.D10_total)
  R.R5 = J.zRecuento(X.map(x => x.tras), RM.tiempos.filter(t => t > DUR * T.R5.desde_frac).length)
  const alt = fin('D14_altura_soma')
  R.R6 = alt.length >= 0.5 * X.length ? J.zValor(alt, T.R6.real, T.R6.sigma_dato) : J.zValor([], T.R6.real, T.R6.sigma_dato)
  const r7 = x => x.n > 0 && x.ultimo >= T.R7.ultimo_frac * DUR && x.segunda >= T.R7.min_segunda_mitad
  R.R7 = J.zProporcion(X.filter(r7).length, X.length, T.R7.p0)
  if (ver === 'fiel') R.R8 = J.zValor(fin('D3_meseta'), T.R8_fiel.real, T.R8_fiel.sigma_dato)
  else R.R8 = J.zValor(X.filter(x => Number.isFinite(x.s.D3_meseta) && Number.isFinite(x.s.D1_v_antes)).map(x => x.s.D3_meseta - x.s.D1_v_antes), RM.D3_meseta - RM.D1_v_antes, T.R8_dV.sigma_dato)
  // Informativo (lector 0.8): la 3C es UN barrido; para R3 y R8 se da también z con la DE del modelo entre semillas (no su error de la media). No decide (MISION §2.1).
  for (const [k, xs, re, sdat] of [['R3', X.map(x => x.primer), RM.D7_primer, T.R3.sigma_dato_s_escala6 * K], ['R8', ver === 'fiel' ? fin('D3_meseta') : X.filter(x => Number.isFinite(x.s.D3_meseta) && Number.isFinite(x.s.D1_v_antes)).map(x => x.s.D3_meseta - x.s.D1_v_antes), ver === 'fiel' ? T.R8_fiel.real : RM.D3_meseta - RM.D1_v_antes, ver === 'fiel' ? T.R8_fiel.sigma_dato : T.R8_dV.sigma_dato]])
    if (xs.length) R[k].z_un_barrido_informa = +((J.media(xs) - re) / Math.sqrt(sdat ** 2 + J.sd(xs) ** 2)).toFixed(4)
  // C3 (revisión fase 0): con < 6 semillas la regla de Wilson es indulgente con R7 (0/3 da z −1,73, «cumple»): R7 solo informa y no entra en el
  // exceso. La rama de la Fase 1 usa ramaFase1(), no esto.
  if (X.length < 6) { R.R7.informativo = true; R.R7.nota = `con ${X.length} semillas R7 es informativo, no decide (la rama usa ramaFase1)` }
  const deciden = (ver === 'fiel' ? Object.keys(R) : Object.keys(R).filter(k => k !== 'R2')).filter(k => !R[k].informativo)   // en dV, R2 (−61,8) solo informa
  return { version: ver, DUR, semillas: X.length, lista_semillas: X.map(x => x.s.semilla), R, exceso_B: J.sumaExcesos(Object.fromEntries(deciden.map(k => [k, R[k]]))),
    cumplen: Object.values(R).filter(j => j.estado === 'CUMPLE').length, tolerancias_sha256: T._sha256 } }
// Decisión de rama de la Fase 1 (MISION §3, 1.1, con MISION §9 / M3-03): PASA si R1, R4, R6 y R7 se cumplen a la vez EN LA MEDIANA de las semillas.
//  R1: mayoría de semillas calladas antes del escalón. R4 y R6: z con la MEDIANA en lugar de la media (σ_modelo = DE/√n).
//  R7 (la 3C real está justo en el borde: 2 en la 2.ª mitad; un modelo perfecto lo cumple en una semilla con p ≈ 0,5):
//    con menos de 6 semillas: sí si la mayoría lo cumple; SIN DECIDIR si lo cumple al menos 1 pero no la mayoría; no si 0;
//    con 6 o más (tras ampliar una vez): sí si lo cumple al menos la mitad (≥ 3 de 6, MISION §2.1 R7 ≥ 50 %).
//  Veredicto: NO PASA si R1 no, R7 no, o R4/R6 FALLAN. PASA si todo cumple. Si queda algo SIN DECIDIR (R4, R6 o R7):
//    con < 6 semillas → «SIN DECIDIR»: 3 semillas más (las mismas en todos), UNA vez, y se vuelve a llamar con las 6;
//    con ≥ 6 → «NO PASA (por poco)»: con 6 se decide (MISION §3 1.1) y SIN DECIDIR cuenta como «falla por poco» (MISION §2.1).
function ramaFase1(S0, opc = {}) {
  const DUR = opc.DUR || 3, T = J.tolerancias(), { RM } = real(DUR), X = semillasM3(S0, DUR), med = a => J.mediana(a), n = X.length
  const alt = X.map(x => x.s.D14_altura_soma).filter(Number.isFinite)
  const k7 = X.filter(x => x.n > 0 && x.ultimo >= T.R7.ultimo_frac * DUR && x.segunda >= T.R7.min_segunda_mitad).length
  const R7 = n >= 6 ? (2 * k7 >= n ? 'si' : 'no') : (2 * k7 > n ? 'si' : k7 >= 1 ? 'sin decidir' : 'no')
  const r = { R1: X.filter(x => !(x.s.D2_disp_antes > 0)).length * 2 > n,
    R4: J.zRecuento(X.map(x => x.n), RM.D10_total, { valor: med(X.map(x => x.n)) }),
    R6: alt.length * 2 > n ? J.zValor(alt, T.R6.real, T.R6.sigma_dato, { valor: med(alt) }) : J.zValor([], T.R6.real, T.R6.sigma_dato),
    R7: { cumplen: k7, de: n, estado: R7 } }
  const est = [r.R4.estado, r.R6.estado]
  let veredicto
  if (!r.R1 || R7 === 'no' || est.includes('FALLA')) veredicto = 'NO PASA'
  else if (R7 === 'si' && est.every(e => e === 'CUMPLE')) veredicto = 'PASA'
  else veredicto = n < 6 ? 'SIN DECIDIR' : 'NO PASA (por poco)'
  return { semillas: n, lista_semillas: X.map(x => x.s.semilla), disparos: X.map(x => x.n), ...r, veredicto,
    siguiente: veredicto === 'SIN DECIDIR' ? '3 semillas más (las mismas en todos), una vez; se decide con 6' : null } }

module.exports = { puntuar, ordenar, real, ventanas, rasgosM3, ramaFase1 }

if (require.main === module) {
  const arg = process.argv.slice(2), opt = k => arg.includes(k) ? arg[arg.indexOf(k) + 1] : null
  const REPOSO = opt('--reposo') != null ? +opt('--reposo') : -61.8, DUR = +(opt('--dur') || process.env.DUR || 6), JUNTAR = arg.includes('--juntar-corrientes')
  if (![3, 6].includes(DUR)) throw new Error('--dur tiene que ser 3 o 6')
  const DIR = opt('--dir') ? path.resolve(opt('--dir')) : path.join(E, 'banco', 'resultados'), grupos = {}
  const M3 = opt('--m3'), PATRON = opt('--patron') ? new RegExp(opt('--patron')) : null
  if (M3 && !['fiel', 'dV'].includes(M3)) throw new Error('--m3 tiene que ser fiel o dV')
  for (const f of fs.readdirSync(DIR)) { if (!/f2c_.*\.json$/.test(f) || /puntuacion/.test(f)) continue
    if (PATRON && !PATRON.test(f)) continue
    let clave = f.replace(/\.json$/, '').replace(/_s\d+$/, '').replace(/_ENcal/, '')
    clave = JUNTAR ? clave.replace(/_p\d+_d[\d.]+$/, '') : clave.replace(/_d[\d.]+$/, '')   // las dos lecturas de D6 (d1.71/d1.87) se juntan siempre
    ;(grupos[clave] = grupos[clave] || []).push(f) }
  const filas = [], avisos = []
  for (const [clave, fs_] of Object.entries(grupos)) {
    const cad = fs_.map(f => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) } catch { return null } }).filter(Boolean)
    const durDe = c => c.duracion_escalon_s ?? (c.cfg && c.cfg.duracion_escalon_s) ?? 6
    const val = cad.filter(c => durDe(c) === DUR); if (val.length < cad.length) avisos.push(`${clave}: ${cad.length - val.length} archivo(s) con otra duración, no entran`)
    const S = val.flatMap(c => c.semillas || []); if (!S.length) continue
    const p = puntuar(S, { DUR, REPOSO }); if (!p) continue
    filas.push({ modelo: clave, archivos: val.length, lista_archivos: fs_, pasivoImposibleEn: val.filter(c => c.imposible).length, ...p, ...(M3 ? { m3: rasgosM3(S, { DUR, version: M3 }) } : {}) }) }
  ordenar(filas)
  const { RM } = real(DUR, REPOSO)
  console.log(`REAL 3C (escalón de ${DUR} s): primer ${RM.D7_primer.toFixed(3)} s · total ${RM.D10_total} · tras ${2 * DUR / 6} s ${RM.D9_tras2} · reposo ${REPOSO} · altura ≈27,5`)
  console.log('pos  rasgos  dist (sin D11)  primer  total tras2 reposo altura  modelo')
  filas.forEach((f, i) => console.log(`${String(i + 1).padStart(3)}  ${f.rasgos}/6    ${f.distancia.toFixed(2).padStart(5)} (${f.distanciaSinD11.toFixed(2).padStart(5)})  ${String(f.resumen.primer ?? '—').padStart(6)}  ${String(f.resumen.total).padStart(4)}  ${String(f.resumen.tras2).padStart(4)}  ${String(f.resumen.reposo).padStart(6)} ${String(f.resumen.altura ?? '—').padStart(5)}   ${f.modelo}  [${Object.entries(f.R).map(([k, x]) => k + (x === null ? '—' : x ? '✓' : '✗')).join(' ')}]${f.datosUsados < 17 ? '  (datos ' + f.datosUsados + '/17)' : ''}`))
  if (M3) { console.log(`\nMISIÓN 3 · B-${M3} (regla z, banco/m3/juicio.js; ✓ CUMPLE · ? SIN DECIDIR · ✗ FALLA; entre paréntesis z)`)
    const e = j => (j.estado === 'CUMPLE' ? '✓' : j.estado === 'SIN DECIDIR' ? '?' : '✗') + `(${j.z})`
    for (const f of filas) if (f.m3) console.log(`  exceso ${String(f.m3.exceso_B).padStart(6)} · ${Object.entries(f.m3.R).map(([k, j]) => k + e(j)).join(' ')}  ${f.modelo} (${f.m3.semillas} semillas)`) }
  avisos.forEach(a => console.log('AVISO ' + a))
  const sal = opt('--json') || path.join(E, 'banco', 'registros', 'fase3', `puntuacion_directa_dur${DUR}_${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(sal, JSON.stringify({ fecha: new Date().toISOString(), orden: 'node banco/f3/puntuacion_directa.js ' + arg.join(' '), m3: M3 || null, dur: DUR, reposo: REPOSO, juntarCorrientes: JUNTAR, dir: DIR, real: RM, filas }, null, 1)); console.log('→ ' + sal) }
