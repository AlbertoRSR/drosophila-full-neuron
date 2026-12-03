// banco/f3/puntuacion_red.js — PUNTUACIÓN EN LA RED (A1–A4, MISION §1.1 A). Matemático, 26/11/2026. Hermana de puntuacion_directa.js.
// No simula: lee los JSON de entrega/full-v2/integrar.js (integrar_*.json) o de banco/m2/x4_ref.js (m2t0_x4_*.json).
// Misma filosofía: primero rasgos de sí o no con tolerancia = error del dato (informes/matematicas-tolerancias.md); después una distancia
// INFORMATIVA (no decide: el orden de la misión es A, luego B, C y D). Igual para todos los candidatos.
//
// QUÉ CÉLULAS: las Full de verdad, lLN2F_b (Barth-Maron 2023: 2 por hemisferio, solo LN2F_b; incluye la 7178). Las lLN2F_a se dan aparte, solo como información.
// TASA: ventana Hanning de 150 ms centrada (como S6E, 🟢 «kernel density estimates with a 150-ms hanning window»), cada 1 ms.
// CURVA DE LA MEDIA: todas las lLN2F_b de todas las semillas juntas, dividido por (células × semillas) — como la traza negra de S6E (media de 6 Full).
//
//  A1 reposo: media de las lLN2F_b de 0,5 a 2 s del reposo ≤ 1 Hz (S6E: 0,0 ± 0,7; MISION ≤ 1).
//  A2 pico con olor: máximo de la curva de la media en 0–1 s del olor entre 82 y 100 Hz (P2-11: 84 − 2 de lectura; 100 ⚪ techo del eje).
//     Por célula (informa; «vale más»): fracción de célula × semilla con pico ≥ 82 Hz (las células sueltas de S6E llegan a ≥ 99,6, sin techo medido).
//  A3 transitorio (P2-7, P2-11): SOLO con olor de 2 s. Tiempos desde el ARRANQUE propio: primer instante ≥ 0 del olor en que la curva de la media
//     llega a 5 Hz (se busca desde −100 ms porque la Hanning centrada se adelanta). Exige: tasa a arranque+0,30 s en 8–20 Hz; a arranque+0,55 s en 2,5–5,7 Hz; media desde arranque+1,3 s hasta el fin del olor ≤ 1,6 Hz;
//     cociente ≤ 0,07, medido como S6F (P2-61): máx. de los últimos 250 ms del olor / máx. de los primeros 350 ms. Si la curva ya está ≥ 5 Hz al empezar el olor (Full que dispara en reposo), arranque = 0 y se avisa.
//     Con olor de 1 s se dan los tramos que caben, como información (no decide).
//  A4 el resto de la red no empeora (lista del ingeniero, informes/red-validacion-actual.md; PLAN-2 §P2-13): cada prueba contra su DATO REAL con su
//     error; la red de hoy (--ref, por defecto «red-actual») solo sirve para «no se aleja más» en las que ya fallan, y se da al lado. Desde X4 sale la 5
//     (LN en reposo); la 1 y la 6 no tienen dato real e informan. Las 2–4 (PN uni) necesitan las tasas por neurona: HUECO, campo «pn_uni_reposo_Hz»
//     (lista de Hz de las PN uni en 0,5–2 s) que integrar.js todavía no guarda. Las 7–10 van con la batería completa (tanda 3).
//
// P2-18: con ≥ 16 semillas, A2 = valor medido del pico en 82–100 (con su ± y la marca 82–85).
// P2-17: «compatible» = «sin decidir» (?), no cuenta; solo con --criba (3 semillas) cuenta como cumple (≈). Siempre se dan el arranque y si el pico cae en 82–85.
// P2-47: --corrida <regex> para elegir las corridas; varias con la misma semilla → la más reciente, con AVISO.
// Uso: node banco/f3/puntuacion_red.js [--criba] [--corrida <regex>] [archivos.json …] [--dir banco/resultados] [--patron '^integrar_'] [--ref red-actual] [--json salida.json]
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto'), E = path.join(__dirname, '..', '..')
// x4_ref.js e integrar.js dan lo mismo bit a bit para estos dos (técnico, DIARIO 26/11 21:21): se juntan por semilla
const ALIAS = { uso: 'red-actual', f1: 'fase1' }
const TOL = { A1: 1.0, A2: [82, 100], A3_300: [8, 20], A3_550: [2.5, 5.7], A3_sost: 1.6, A3_coc: 0.07, arranque: 5 }
// dato real (S6E, figuras/bmS6E_tolerancias.md) y su error, para la distancia informativa
const REAL = { reposo: [0, 0.7], pico: [83.5, 1.5], r300: [12.4, 6.15], r550: [3.9, 1.6], sost: [0.64, 0.96], cociente: [0.007, 0.063] }
const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN
const sd = a => { const m = media(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)) }
const tipo = c => String(c.tipo).replace(/"/g, '')
// curva Hanning (Hz) de un conjunto de tiempos (ms, relativos al olor), de t = a a t = z cada 1 ms, dividida entre nCel
function curva(ts, a, z, nCel) {
  const out = new Float64Array(z - a + 1), s = [...ts].sort((x, y) => x - y)
  let i0 = 0
  for (let t = a; t <= z; t++) { while (i0 < s.length && s[i0] <= t - 75) i0++
    let v = 0; for (let i = i0; i < s.length && s[i] < t + 75; i++) v += 0.5 * (1 + Math.cos(Math.PI * (s[i] - t) / 75))
    out[t - a] = v / 75 * 1000 / nCel }
  return out }
// medidas A1–A3 sobre un conjunto de corridas (cada una: { t0, OL, cel: [{ts}] }) — se juntan células y semillas
function medirA(corridas) {
  const OL = Math.min(...corridas.map(c => c.OL)), n = corridas.reduce((s, c) => s + c.cel.length, 0)
  const tsRel = corridas.flatMap(c => c.cel.flatMap(x => x.ts.map(t => t - c.t0)))
  const reposo = media(corridas.flatMap(c => c.cel.map(x => x.ts.filter(t => t > 500 && t <= 2000).length / 1.5)))
  const cv = curva(tsRel, 0, OL, n), pico = Math.max(...cv.slice(0, 1001)), tPico = cv.indexOf(pico)
  // arranque: la Hanning está centrada (ve 75 ms hacia delante), así que puede cruzar 5 Hz un poco ANTES del olor; se busca desde −100 ms.
  // Si a −100 ms (ventana solo con reposo) ya está ≥ 5 Hz, la Full dispara en reposo: arranque = 0 y se avisa.
  const pre = curva(tsRel, -100, 0, n); let arr = -100; while (arr < 0 && pre[arr + 100] < TOL.arranque) arr++
  if (arr === 0) while (arr < cv.length && cv[arr] < TOL.arranque) arr++
  const yaArriba = pre[0] >= TOL.arranque; if (yaArriba) arr = 0
  const en = t => (t >= 0 && t < cv.length) ? cv[Math.round(t)] : NaN
  const r300 = arr + 300 < 0 ? pre[arr + 400] : en(arr + 300), r550 = en(arr + 550), r300o = en(300), r550o = en(550)
  let sost = NaN; if (OL >= 2000 && arr + 1300 < OL) sost = media(Array.from(cv.slice(arr + 1300, OL + 1)))
  // error de muestreo del propio modelo (Poisson; la Hanning de 150 ms tiene ∫w² = 10 s⁻¹ → var = 10·r/n Hz²; una media de T s: r/(n·T))
  const se = { reposo: Math.sqrt(Math.max(reposo, 1 / 1.5 / n) / (1.5 * n)), pico: Math.sqrt(10 * pico / n), r300: Math.sqrt(10 * Math.max(r300, 0) / n), r550: Math.sqrt(10 * Math.max(r550, 0) / n) }
  // COCIENTE como lo definen los autores de S6F (STAR Methods 🟢; figuras/bmS6E_tolerancias.md §7; P2-61): máximo de la tasa en los ÚLTIMOS 250 ms
  // del olor de 2 s entre el máximo en los PRIMEROS 350 ms. (Antes: media desde arranque + 1,3 s entre el pico de 0–1 s.) Solo con olor de 2 s.
  let coc = NaN, pico350 = NaN, max250 = NaN
  if (OL >= 2000) { pico350 = Math.max(...cv.slice(0, 351)); max250 = Math.max(...cv.slice(OL - 250, OL + 1)); coc = max250 / pico350 }
  if (Number.isFinite(sost)) { const T = (OL - arr - 1300) / 1000; se.sost = Math.sqrt(Math.max(sost, 1 / T / n) / (n * T)) }
  if (Number.isFinite(coc)) { const sm = Math.sqrt(10 * Math.max(max250, 1 / 0.25 / n) / n), sp = Math.sqrt(10 * pico350 / n); se.cociente = coc * Math.sqrt((sm / Math.max(max250, 1e-9)) ** 2 + (sp / pico350) ** 2) }
  return { n, OL, reposo, pico, tPico, arranque_ms: arr, arranqueAntesDelOlor: yaArriba, r300, r550, sost, cociente: coc, pico350, max250, se, desdeOlor: { r300: r300o, r550: r550o } } }
// Juicio con tolerancia = error: la banda de la figura (que ya lleva el error de LECTURA) se compara con el valor del modelo ± 1,96 × su error de
// MUESTREO (el mayor entre el de Poisson y el de la dispersión entre semillas). «Cumple» si son compatibles; «potencia baja» si el error de muestreo
// del modelo no deja asegurar que está DENTRO (compatible con la banda pero también con fuera: cuenta como cumple y se piden más semillas).
const Z = 1.96
function juicio(x, se, banda) { const [a, b] = Array.isArray(banda) ? banda : [-Infinity, banda]
  const ok = Number.isFinite(x) && x + Z * se >= a && x - Z * se <= b
  const seguro = ok && x - Z * se >= a && x + Z * se <= b
  return { valor: +x.toFixed(3), se: +se.toFixed(3), banda: [a, b], cumple: ok, estado: !ok ? 'no cumple' : seguro ? 'cumple' : 'compatible (más semillas)', potenciaBaja: ok && !seguro } }
function rasgosA(m, m2s, seEmp = {}, seEmp2 = {}) {
  const S = (mm, e, k) => Math.max(mm.se[k] || 0, e[k] || 0)
  const J = { A1: juicio(m.reposo, S(m, seEmp, 'reposo'), TOL.A1), A2: juicio(m.pico, S(m, seEmp, 'pico'), TOL.A2) }
  if (m2s) { J.A3_r300 = juicio(m2s.r300, S(m2s, seEmp2, 'r300'), TOL.A3_300); J.A3_r550 = juicio(m2s.r550, S(m2s, seEmp2, 'r550'), TOL.A3_550)
    J.A3_sost = juicio(m2s.sost, S(m2s, seEmp2, 'sost'), TOL.A3_sost); J.A3_coc = juicio(m2s.cociente, S(m2s, seEmp2, 'cociente'), TOL.A3_coc) }
  // P2-17: «compatible» (dentro de la banda solo gracias al error de muestreo) = «sin decidir»; solo cuenta como cumple con --criba (3 semillas)
  const tri = js => js.some(j => !j.cumple) ? false : js.every(j => !j.potenciaBaja) ? true : 'sin decidir'
  const R = { A1: tri([J.A1]), A2: tri([J.A2]), A3: m2s ? tri(['A3_r300', 'A3_r550', 'A3_sost', 'A3_coc'].map(k => J[k])) : null }
  const potenciaBaja = Object.entries(J).filter(([, j]) => j.potenciaBaja).map(([k]) => k)
  return { R, J, potenciaBaja } }
// A4: medidas 1, 5 y 6 de la lista del ingeniero, desde «poblaciones» e «hist_10ms»
function pico50(h, i0, i1) { let p = 0; for (let i = i0; i + 5 <= i1; i++) p = Math.max(p, media(h.slice(i, i + 5))); return p }
function medidasA4(res) { const P = res.poblaciones, H = res.hist_10ms, i0 = Math.round(res.t_olor_ms / 10), i1 = i0 + 100
  const m = { ORN_reposo: P.ORN.reposo_Hz, LN_reposo: P.LN_no_Full.reposo_Hz, LN_reposo_sin_lLN2F_a: P.LN_no_Full.reposo_Hz }
  // P2-17: con FULL_TIPOS=b las lLN2F_a son LN normales → entran en la medida 5 (media ponderada con las «LN sin Full»)
  // P2-79: las lLN2F_a son LN (Barth-Maron: Full = solo LN2F_b), así que entran SIEMPRE en la medida 5, en el candidato Y en la referencia
  // (antes solo con FULL_TIPOS=b: se comparaba un candidato con ellas frente a una «hoy» sin ellas). LN_reposo_sin_lLN2F_a se da aparte.
  { const a = res.full.filter(c => tipo(c) === 'lLN2F_a').map(c => c.ts.filter(t => t > 500 && t <= 2000).length / 1.5)
    if (a.length) { m.LN_reposo = (P.LN_no_Full.reposo_Hz * P.LN_no_Full.n + a.reduce((x, y) => x + y, 0)) / (P.LN_no_Full.n + a.length); m.lLN2F_a_reposo = media(a) } }
  // olor 0–1 s: si la corrida es de 2 s, «olor_Hz» es de 0–2 s → se recalcula 0–1 s con el histograma
  for (const [k, nm] of [['PN', 'PN'], ['LN', 'LN_no_Full'], ['ORN', 'ORN']]) { m[k + '_olor01'] = media(H[nm].slice(i0, i1)); m[k + '_pico50'] = pico50(H[nm], i0, i1) }
  if (Array.isArray(res.pn_uni_reposo_Hz)) { const r = res.pn_uni_reposo_Hz; m.PNuni_media = media(r); m.PNuni_mudas = r.filter(x => x <= 0.67).length / r.length; m.PNuni_19 = r.filter(x => x > 19).length / r.length }
  return m }
// A4 según PLAN-2 §P2-13: cada prueba contra SU DATO REAL con su error. «No empeora» = ninguna prueba que hoy cumple el dato deja de cumplirlo, y
// ninguna que falla se aleja más del dato (más que el ruido de semilla). Lo que no tiene dato real (6: olor; ORN) solo INFORMA: compararse con la red
// de hoy premiaría el fallo de A1 (la Full de hoy dispara 45 Hz y frena el lóbulo). [rango del dato real o null, ruido de semilla mínimo, origen]
const A4DEF = {
  LN_reposo_sin_lLN2F_a: [null, 0.6, '5 sin las lLN2F_a (solo informa)'],
  LN_reposo: [[1.8, 7.4], 0.6, '5: 4,6 ± 2,8 Hz (media ± DE entre 45 LN de 3 líneas) 🟢 Nagel 2015; banda con la DE, ver matematicas-tolerancias.md §2.1'],
  PNuni_media: [[1, 5], 0.3, '2: «typically 1–5» Hz 🟢 Kazama y Wilson 2009'],
  PNuni_mudas: [[0.31, 0.69], 0.05, '3: «la mitad» ≤ 0,67 Hz 🟡 Gouwens 2009 (n = 27: 0,5 ± 2 × 0,096 binomial)'],
  PNuni_19: [[0, 0.11], 0.01, '4: 0 de 27 > 19 Hz 🟡 Gouwens 2009 (cota del 95 % para 0/27: ≤ 0,11, regla del 3)'],
  ORN_reposo: [null, 0.1, '1: lo fija la entrada'], PN_olor01: [null, 0.3, '6'], LN_olor01: [null, 0.6, '6'], ORN_olor01: [null, 0.1, '6'],
  PN_pico50: [null, 0.5, '6'], LN_pico50: [null, 1.0, '6'], ORN_pico50: [null, 0.2, '6'] }
function juzgarA4(mc, mr) { const out = {}
  for (const [k, [rango, ruidoMin, origen]] of Object.entries(A4DEF)) { if (!mc[k]) { out[k] = { estado: 'falta dato en la salida', origen }; continue }
    // ruido (P2-79): 2·√(se_cand² + se_hoy²), con se = DE entre semillas / √n; si hay < 3 semillas, DE = ruidoMin/2 (el ruido de una corrida de la
    // lista del ingeniero es ≈ 2 DE). Así 20 semillas deciden mejor que 1, en vez de un umbral fijo de una corrida.
    const seDe = L => (L.length >= 3 ? sd(L) : ruidoMin / 2) / Math.sqrt(L.length)
    const c = media(mc[k]), r = mr && mr[k] ? media(mr[k]) : null, ruido = 2 * Math.sqrt(seDe(mc[k]) ** 2 + (mr && mr[k] ? seDe(mr[k]) ** 2 : 0))
    if (!rango) { const cambia = r != null && Math.abs(c - r) > ruido
      out[k] = { cand: +c.toFixed(2), hoy: r != null ? +r.toFixed(2) : null, ruido: +ruido.toFixed(2), estado: cambia ? 'cambia, sin dato' : 'solo informa', origen }; continue }
    const err = x => x < rango[0] ? rango[0] - x : x > rango[1] ? x - rango[1] : 0
    const ec = err(c), er = r != null ? err(r) : 0
    // P2-79 (P2-13 + P2-17): ✓ si el error frente a la banda no pasa del de hoy (dentro de la banda, o no se aleja más); «sin decidir» si solo es
    // compatible por el ruido de semilla; ✗ si se aleja más que el ruido. (Antes: compatible = ✓.)
    const estado = ec <= er ? 'cumple' : ec <= er + ruido ? 'sin decidir' : 'no cumple'
    out[k] = { cand: +c.toFixed(3), hoy: r != null ? +r.toFixed(3) : null, rango, ruido: +ruido.toFixed(2), origen, estado, empeora: estado === 'no cumple', dentro: ec === 0 }
    if (k === 'LN_reposo') out[k].conErrorDeLaMedia = { rango: [3.8, 5.4], dentro: c >= 3.8 && c <= 5.4, hoyDentro: r != null && r >= 3.8 && r <= 5.4 } }
  return out }

// ───────────── MISIÓN 3 (matemático, 28/11/2026, tarea 0.5): A1, A2-r, A2-m, A2-g con la regla z de banco/m3/juicio.js (MISION §2.1 A) ─────────────
// Lo de arriba (A1–A4 de la misión 2, P2-17/P2-18) NO cambia y queda como historia; lo que decide en la misión 3 es bloqueA_m3.
// Entrada: lista de corridas, UNA por semilla: { semilla, j } con j = JSON de integrar.js (full[].tipo/idx/ts, t_olor_ms). Solo las lLN2F_b.
//  A1  cada Full por separado: tasa en 0,5–2 s ≤ 1 Hz en ≥ 95 % de las semillas (z de Wilson); vale la PEOR de las 4
//  A2-r cada Full por separado: pico (Hanning 150 ms, 0–1 s del olor) ≥ 20 Hz (MISION §9, M3-03; umbral en tolerancias.json) en ≥ 90 % de las
//       semillas (z de Wilson); vale la PEOR. Se enseña también con 40 Hz (informa). A2-g también con la banda 30 %–100 % (sensibilidad, informa)
//  A2-m pico de la curva de la media (las 4 × semillas juntas, como S6E) frente a 83,5 ± σ_dato; σ_modelo = max(DE del pico por semilla/√n, Poisson √(10·pico/(4n)))
//  A2-g pico de la 115447 / pico de la media de las otras 3 en la banda 40 %–100 %; σ del cociente por el método delta con la covarianza
//       entre semillas (las dos cosas salen de las mismas semillas); suelo de Poisson para cada pico (un disparo suelto = 13,3/n Hz)
//  Desglose por célula SIEMPRE (MISION §0.9): calla/responde por semilla, pico de cada célula, mediana cuando responde.
// La curva de la media es lineal en los disparos: se precalcula la curva de cada semilla y el remuestreo (elegir.js) solo suma curvas.
const J3 = require(path.join(E, 'banco', 'm3', 'juicio.js'))
function prepararA_m3(corridas) {
  const T = J3.tolerancias(), [w0, w1] = T.A1.ventana_ms, [o0, o1] = T.A2r.ventana_olor_ms, IDX = T.A2g.idx_celula
  return corridas.map(({ semilla, j }) => { const cel = j.full.filter(c => tipo(c) === 'lLN2F_b')
    const cs = cel.map(c => ({ idx: c.idx, k: c.k, es7178: !!c.es7178, reposo: c.ts.filter(t => t > w0 && t <= w1).length / ((w1 - w0) / 1000), cv: curva(c.ts.map(t => t - j.t_olor_ms), o0, o1, 1) }))
    const suma = (L) => { const o = new Float64Array(o1 - o0 + 1); for (const c of L) for (let i = 0; i < o.length; i++) o[i] += c.cv[i]; return o }
    const g = cs.find(c => c.idx === IDX), otras = cs.filter(c => c.idx !== IDX)
    return { semilla: String(semilla), cs: cs.map(c => ({ idx: c.idx, k: c.k, es7178: c.es7178, reposo: c.reposo, pico: Math.max(...c.cv), cv: c.cv })), todas: suma(cs), nTodas: cs.length,
      g: g ? g.cv : null, otras: suma(otras), nOtras: otras.length } }) }
const maxArr = a => { let m = -Infinity; for (const x of a) if (x > m) m = x; return m }
function picoDe(L, campo, nCampo) { const n = L.reduce((s, x) => s + (nCampo ? x[nCampo] : 1), 0), o = new Float64Array(L[0][campo].length)
  for (const x of L) { const c = x[campo]; for (let i = 0; i < o.length; i++) o[i] += c[i] } let m = 0; for (let i = 0; i < o.length; i++) if (o[i] / n > m) m = o[i] / n; return m }
// pre: salida de prepararA_m3 (puede llevar semillas repetidas: remuestreo). completo = true añade el desglose (más lento)
function bloqueA_m3(pre, { completo = true } = {}) {
  const T = J3.tolerancias(), n = pre.length, idxs = [...new Set(pre.flatMap(x => x.cs.map(c => c.idx)))].sort((a, b) => a - b)
  const porCel = idxs.map(idx => { const v = pre.map(x => x.cs.find(c => c.idx === idx)).filter(Boolean)
    return { idx, k: v[0].k, es7178: v[0].es7178, n: v.length, calladas: v.filter(c => c.reposo <= T.A1.umbral_Hz).length, responden: v.filter(c => c.pico >= T.A2r.umbral_Hz).length, responden_inf: v.filter(c => c.pico >= T.A2r.umbral_informativo_Hz).length, picos: v.map(c => c.pico) } })
  const A1c = porCel.map(c => ({ idx: c.idx, ...J3.zProporcion(c.calladas, c.n, T.A1.p0) })), A2rc = porCel.map(c => ({ idx: c.idx, ...J3.zProporcion(c.responden, c.n, T.A2r.p0) })), A2rc40 = porCel.map(c => ({ idx: c.idx, ...J3.zProporcion(c.responden_inf, c.n, T.A2r.p0) }))
  // A2-m
  const pico = picoDe(pre, 'todas', 'nTodas'), ps = pre.map(x => maxArr(x.todas.map(v => v / x.nTodas)))
  const A2m = J3.zValor(ps, T.A2m.real, T.A2m.sigma_dato, { valor: pico, sigmaModeloMin: Math.sqrt(10 * pico / pre.reduce((s, x) => s + x.nTodas, 0)) })
  A2m.nota = 'valor = pico de la curva de la media (células × semillas); σ_modelo = max(DE del pico por semilla/√n, Poisson)'
  // A2-g
  let A2g
  const conG = pre.filter(x => x.g)
  if (conG.length < n) A2g = { ...J3.zBanda(NaN, 0, T.A2g.banda), nota: `la célula ${T.A2g.idx_celula} no está en ${n - conG.length} semillas` }
  else { const a = maxArr(sumaCurvas(pre.map(x => x.g)).map(v => v / n)), b = picoDe(pre, 'otras', 'nOtras')
    const as = pre.map(x => maxArr(x.g)), bs = pre.map(x => maxArr(x.otras.map(v => v / x.nOtras))), ma = J3.media(as), mb = J3.media(bs)
    const cov = n > 1 ? as.reduce((s, x, i) => s + (x - ma) * (bs[i] - mb), 0) / (n - 1) : 0
    const nO = pre.reduce((s, x) => s + x.nOtras, 0), va = Math.max(J3.sd(as) ** 2 / n, 10 * Math.max(a, 1000 / 75 / n) / n), vb = Math.max(J3.sd(bs) ** 2 / n, 10 * Math.max(b, 1000 / 75 / nO) / nO)
    if (b <= 0) A2g = { ...J3.zBanda(NaN, 0, T.A2g.banda), nota: 'las otras 3 no responden: cociente sin definir (FALLA)' }
    else { const r = a / b, vr = r * r * (va / Math.max(a, 1e-9) ** 2 + vb / (b * b) - 2 * (cov / n) / (Math.max(a, 1e-9) * b)), sr = a > 0 ? Math.sqrt(Math.max(vr, 0)) : Math.sqrt(va) / b
      A2g = { ...J3.zBanda(r, sr, T.A2g.banda), pico_115447: +a.toFixed(2), pico_otras3: +b.toFixed(2), sensibilidad_informa: { banda: T.A2g.banda_sensibilidad, ...J3.zBanda(r, sr, T.A2g.banda_sensibilidad) } } } }
  const A1 = J3.peor(A1c), A2r = J3.peor(A2rc)
  const A2r40 = J3.peor(A2rc40)
  const out = { semillas: n, exceso_A: J3.sumaExcesos({ A1, A2r, A2m, A2g }), A1: { ...A1, peor_celula: A1.idx }, A2r: { ...A2r, umbral_Hz: T.A2r.umbral_Hz, peor_celula: A2r.idx }, A2m, A2g,
    informa: { A2r_umbral: { umbral_Hz: T.A2r.umbral_informativo_Hz, ...A2r40, peor_celula: A2r40.idx }, A2g_sensibilidad: A2g.sensibilidad_informa || null }, tolerancias_sha256: T._sha256 }
  if (completo) { out.porCelula = porCel.map((c, i) => { const r = c.picos.filter(p => p >= T.A2r.umbral_Hz).sort((x, y) => x - y)
      return { idx: c.idx, k: c.k, es7178: c.es7178, semillas: c.n, calladas_en_reposo: c.calladas, responden: c.responden, responden_umbral_informativo: c.responden_inf, A1: A1c[i], A2r: A2rc[i],
        pico_celula_media_semillas: +maxArr(sumaCurvas(pre.map(x => x.cs.find(q => q.idx === c.idx)).filter(Boolean).map(q => q.cv)).map(v => v / c.n)).toFixed(1),
        pico_cuando_responde: r.length ? { min: +r[0].toFixed(0), mediana: +J3.mediana(r).toFixed(0), max: +r[r.length - 1].toFixed(0) } : null } })
    out.lista_semillas = pre.map(x => x.semilla) }
  return out }
function sumaCurvas(L) { const o = new Float64Array(L[0].length); for (const c of L) for (let i = 0; i < o.length; i++) o[i] += c[i]; return o }

if (require.main === module) {
  const arg = process.argv.slice(2), CRIBA = arg.includes('--criba'), opt = k => arg.includes(k) ? arg[arg.indexOf(k) + 1] : null, sueltos = arg.filter((a, i) => /\.json$/.test(a) && arg[i - 1] !== '--json')
  let files = sueltos.map(f => path.resolve(f))
  if (opt('--dir') || !files.length) { const D = path.resolve(opt('--dir') || path.join(E, 'banco', 'resultados')), re = new RegExp(opt('--patron') || '^(integrar_|m2t0_x4_)')
    files = files.concat(fs.readdirSync(D).filter(f => re.test(f) && f.endsWith('.json')).map(f => path.join(D, f))) }
  // P2-47: --corrida <regex> filtra por la CORRIDA (campo «corrida» o nombre del archivo); sin él, si hay varios archivos con la misma semilla en un
  // grupo, se usa el de la corrida MÁS RECIENTE y se AVISA (antes se cogía uno cualquiera: las pruebas de montaje del técnico se colaban).
  const reCorr = opt('--corrida') ? new RegExp(opt('--corrida')) : null, avisos = []
  const grupos = {}
  for (const f of files) { let j; try { j = JSON.parse(fs.readFileSync(f, 'utf8')) } catch { continue } if (!Array.isArray(j.full)) continue
    if (reCorr && !reCorr.test(String(j.corrida || '')) && !reCorr.test(path.basename(f))) continue
    // P2-79: el grupo es la CARPETA del candidato (antes del cambio de nombres del técnico, todas las de candidatos/v6* guardaban cand = «v6»)
    const nombre = j.candidato && j.candidato.carpeta ? String(j.candidato.carpeta).split(/[\\/]+/).filter(Boolean).pop() : j.cand   // barras de Windows (PC) y de Linux
    const g = `${ALIAS[nombre] || nombre}${j.full_tipos && j.full_tipos !== 'ab' ? '·soloB' : ''}`; (grupos[g] = grupos[g] || []).push({ f: path.basename(f), j }) }
  const refNom = opt('--ref') || Object.keys(grupos).find(g => g === 'red-actual') || Object.keys(grupos).find(g => g === 'uso')
  const filas = []
  for (const [g, L] of Object.entries(grupos)) {
    // A1/A2: una corrida por semilla (se prefiere la de 2 s; su primer segundo es la de 1 s bit a bit, referencia-red.md)
    const clave = x => String(x.j.corrida || (x.f.match(/(\d{8}-\d{6})/) || [])[1] || x.f)
    const porSem = {}; for (const x of L) { const s = x.j.semilla, y = porSem[s]
      if (!y || x.j.olor_ms > y.j.olor_ms || (x.j.olor_ms === y.j.olor_ms && clave(x) > clave(y))) porSem[s] = x }
    { const cuenta = {}; for (const x of L) cuenta[x.j.semilla] = (cuenta[x.j.semilla] || 0) + 1
      for (const [sem, c] of Object.entries(cuenta)) if (c > 1) avisos.push(`${g}: ${c} archivos con la semilla ${sem}; se usa la corrida más reciente (${porSem[sem].f}). Para elegir otra: --corrida <patrón>`) }
    const unas = Object.values(porSem), dos = unas.filter(x => x.j.olor_ms >= 2000)
    const sel = (x, t) => ({ t0: x.j.t_olor_ms, OL: x.j.olor_ms, cel: x.j.full.filter(c => tipo(c) === t) })
    const mB = medirA(unas.map(x => sel(x, 'lLN2F_b'))), m2s = dos.length ? medirA(dos.map(x => sel(x, 'lLN2F_b'))) : null
    const mA = medirA(unas.map(x => sel(x, 'lLN2F_a')))
    const porCel = unas.flatMap(x => x.j.full.filter(c => tipo(c) === 'lLN2F_b').map(c => Math.max(...curva(c.ts.map(t => t - x.j.t_olor_ms), 0, 1000, 1))))
    // por semilla (para la dispersión de la distancia informativa)
    const ps = unas.map(x => medirA([sel(x, 'lLN2F_b')])), ps2 = dos.map(x => medirA([sel(x, 'lLN2F_b')]))
    const seE = L => Object.fromEntries(['reposo', 'pico', 'r300', 'r550', 'sost', 'cociente'].map(k => { const xs = L.map(m => m[k]).filter(Number.isFinite); return [k, xs.length >= 3 ? sd(xs) / Math.sqrt(xs.length) : 0] }))
    const { R, J, potenciaBaja } = rasgosA(mB, m2s, seE(ps), seE(ps2))
    // P2-18: con ≥ 16 semillas, A2 se decide con el VALOR MEDIDO del pico (media de las LN2F_b) en 82–100 Hz; su ± y la marca 82–85 van siempre al lado
    if (unas.length >= 16) { R.A2 = mB.pico >= TOL.A2[0] && mB.pico <= TOL.A2[1]; J.A2.estado = (R.A2 ? 'cumple' : 'no cumple') + ' (P2-18: valor medido, ≥ 16 semillas)'; J.A2.potenciaBaja = false
      const i = potenciaBaja.indexOf('A2'); if (i >= 0) potenciaBaja.splice(i, 1) }
    const z = {}; for (const [k, [re, e]] of Object.entries(REAL)) { const xs = (['sost', 'cociente', 'r300', 'r550'].includes(k) ? ps2 : ps).map(m => m[k]).filter(Number.isFinite); if (!xs.length) continue
      z[k] = +((media(xs) - re) / Math.sqrt(sd(xs) ** 2 + e * e)).toFixed(2) }
    const dist = Math.sqrt(media(Object.values(z).map(x => x * x)))
    const s7178 = unas.map(x => { const c = x.j.full.find(c => c.es7178); return c ? medirA([{ t0: x.j.t_olor_ms, OL: x.j.olor_ms, cel: [c] }]) : null }).filter(Boolean)
    filas.push({ grupo: g, archivos: L.map(x => x.f), semillas: unas.map(x => x.j.semilla), conOlor2s: dos.length, celulasB: mB.n,
      R, juicio: J, potenciaBaja, rasgosA: [R.A1, R.A2, R.A3].filter(x => x === true || (CRIBA && x === 'sin decidir')).length, distanciaA_informativa: +dist.toFixed(2), z,
      lLN2F_b: mB, lLN2F_b_olor2s: m2s, A2_porCelula_ge82: +(porCel.filter(p => p >= TOL.A2[0]).length / porCel.length).toFixed(2), A2_porCelula_rango: [Math.min(...porCel), Math.max(...porCel)].map(x => +x.toFixed(1)),
      lLN2F_a_informa: { reposo: mA.reposo, pico: mA.pico }, n7178: s7178.map(m => ({ reposo: +m.reposo.toFixed(1), pico: +m.pico.toFixed(1) })),
      A4med: unas.map(x => medidasA4(x.j)),
      m3: unas.some(x => x.j.full.some(c => tipo(c) === 'lLN2F_b')) ? bloqueA_m3(prepararA_m3(unas.map(x => ({ semilla: x.j.semilla, j: x.j })))) : null,
      sha256_archivos: Object.fromEntries(L.map(x => [x.f, crypto.createHash('sha256').update(fs.readFileSync(files.find(q => path.basename(q) === x.f))).digest('hex')])) }) }
  // A4 contra la referencia
  const ref = filas.find(f => f.grupo === refNom), col = L => Object.fromEntries(Object.keys(A4DEF).map(k => [k, L.map(m => m[k]).filter(Number.isFinite)]).filter(([, v]) => v.length))
  const colRef = ref ? col(ref.A4med) : null
  for (const f of filas) {
    const J = juzgarA4(col(f.A4med), colRef), juzgadas = Object.values(J).filter(x => x.empeora !== undefined)
    f.A4 = { hoy: refNom || null, medidas: J, pendientes: [...(J.PNuni_media && J.PNuni_media.estado ? ['2–4 PN uni (falta pn_uni_reposo_Hz en el JSON)'] : []), '7–10 batería completa: banco/m2/a4_bateria.js (técnico, commit 52cf433), salida a4_<SUF>_<CORRIDA>.json; lector por escribir (tanda 3)'] }
    f.R.A4 = !juzgadas.length ? null : juzgadas.some(x => x.estado === 'no cumple') ? false : juzgadas.some(x => x.estado === 'sin decidir') ? 'sin decidir' : true
    f.rasgosA = [f.R.A1, f.R.A2, f.R.A3, f.R.A4].filter(x => x === true || (CRIBA && x === 'sin decidir')).length }
  for (const f of filas) delete f.A4med
  filas.sort((a, b) => b.rasgosA - a.rasgosA || a.distanciaA_informativa - b.distanciaA_informativa)
  const s = x => x === null ? '—' : x === 'sin decidir' ? (CRIBA ? '≈' : '?') : x ? '✓' : '✗', n = (x, d = 1) => Number.isFinite(x) ? x.toFixed(d) : '—'
  console.log(`Red X4 · Full = lLN2F_b (media de células × semillas) · referencia A4: ${refNom || 'ninguna'}`)
  console.log('A rasgos | reposo  pico   arr  r0,30  r0,55  sost  cociente | A2 cél≥82 | 7178 reposo/pico | dist(inf) | grupo')
  for (const f of filas) { const m = f.lLN2F_b, m2 = f.lLN2F_b_olor2s || {}
    console.log(`${f.rasgosA}/4 A1${s(f.R.A1)} A2${s(f.R.A2)} A3${s(f.R.A3)} A4${s(f.R.A4)}${f.A4 && f.A4.pendientes && f.A4.pendientes.length ? 'p' : ' '}| ${n(m.reposo).padStart(5)} ${n(m.pico).padStart(6)} ${String(m2.arranque_ms ?? '—').padStart(4)}${m2.arranqueAntesDelOlor ? '*' : ' '} ${n(m2.r300).padStart(6)} ${n(m2.r550).padStart(6)} ${n(m2.sost).padStart(5)} ${n(m2.cociente, 3).padStart(7)} | ${f.A2_porCelula_ge82.toFixed(2).padStart(5)} | ${f.n7178.map(x => x.reposo + '/' + x.pico).join(' ')} | ${n(f.distanciaA_informativa, 2)} | ${f.grupo} (semillas ${f.semillas.join(',')}; 2 s: ${f.conOlor2s})`)
    console.log(`        arranque ${m2.arranque_ms ?? m.arranque_ms} ms${(m2.arranque_ms ?? m.arranque_ms) > 93 ? ' (MÁS TARDE que S6E, 93 ms con el tubo)' : ''}${(m2.arranqueAntesDelOlor ?? m.arranqueAntesDelOlor) ? ' (dispara en reposo: arranque forzado a 0)' : ''} · pico de la media ${n(m.pico)} ± ${n(1.96 * f.juicio.A2.se)} Hz: ${m.pico >= 82 && m.pico <= 85 ? 'EN 82–85 (dato 83,5 ± 1,5)' : 'fuera de 82–85 (dato 83,5 ± 1,5)'}`)
    { const sd_ = Object.entries((f.A4 && f.A4.medidas) || {}).filter(([, x]) => x.estado === 'cambia, sin dato'); if (sd_.length) console.log(`        A4 cambia, sin dato: ${sd_.map(([k, x]) => `${k} ${x.hoy} → ${x.cand}`).join(' · ')}`) }
    if (f.potenciaBaja.length) console.log(`        compatible pero sin asegurar (más semillas): ${f.potenciaBaja.map(k => k + ' ±' + (1.96 * f.juicio[k].se).toFixed(1)).join(' · ')}`)
    if (f.A4 && f.A4.medidas) { const emp = Object.entries(f.A4.medidas).filter(([, x]) => x.empeora); if (emp.length) console.log(`        A4 empeora: ${emp.map(([k, x]) => `${k} ${x.cand} (ref ${x.hoy ?? "—"}, ruido ${x.ruido})`).join(' · ')}`) } }
  // MISIÓN 3: regla z (banco/m3/juicio.js), desglose por célula y A4 2–5 SIEMPRE, con la orden y los archivos (revisión 2, 05 §3.3)
  console.log(`\nMISIÓN 3 · bloque A con la regla z (✓ CUMPLE · ? SIN DECIDIR · ✗ FALLA; z entre paréntesis) · orden: node banco/f3/puntuacion_red.js ${arg.join(' ')}`)
  const e3 = j => (j.estado === 'CUMPLE' ? '✓' : j.estado === 'SIN DECIDIR' ? '?' : '✗') + `(${j.z})`
  for (const f of filas) { if (!f.m3) continue; const m = f.m3
    console.log(`  ${f.grupo} · ${m.semillas} semillas · exceso A ${m.exceso_A} · A1${e3(m.A1)} [peor ${m.A1.peor_celula}] · A2-r${e3(m.A2r)} [peor ${m.A2r.peor_celula}] · A2-m${e3(m.A2m)} ${m.A2m.valor} Hz (σ_dato ${m.A2m.sigma_dato}, σ_modelo ${m.A2m.sigma_modelo}) · A2-g${e3(m.A2g)} cociente ${m.A2g.valor ?? '—'}`)
    console.log(`      informa (no decide): A2-r con ${m.informa.A2r_umbral.umbral_Hz} Hz${e3(m.informa.A2r_umbral)} [peor ${m.informa.A2r_umbral.peor_celula}] · A2-g con la banda ${m.informa.A2g_sensibilidad ? m.informa.A2g_sensibilidad.banda.map(x => 100 * x + ' %').join('–') + e3(m.informa.A2g_sensibilidad) : '—'}`)
    for (const c of m.porCelula) console.log(`      célula ${c.idx}${c.es7178 ? ' (7178)' : ''}: callada en reposo ${c.calladas_en_reposo}/${c.semillas} · responde ≥ ${m.A2r.umbral_Hz} Hz ${c.responden}/${c.semillas} (Wilson ${c.A2r.wilson95.join('–')}; con ${m.informa.A2r_umbral.umbral_Hz} Hz ${c.responden_umbral_informativo}/${c.semillas}) · pico de la célula ${c.pico_celula_media_semillas} Hz · cuando responde ${c.pico_cuando_responde ? c.pico_cuando_responde.min + '–' + c.pico_cuando_responde.max + ' (mediana ' + c.pico_cuando_responde.mediana + ')' : '—'}`)
    const A = (f.A4 && f.A4.medidas) || {}, a4 = k => A[k] ? (A[k].cand != null ? `${A[k].cand} [${A[k].estado}]` : A[k].estado) : 'falta'
    console.log(`      A4 (no decide, S15): 2 PN uni media ${a4('PNuni_media')} · 3 PN uni mudas ${a4('PNuni_mudas')} · 4 PN uni > 19 Hz ${a4('PNuni_19')} · 5 LN en reposo ${a4('LN_reposo')}${A.LN_reposo && A.LN_reposo.conErrorDeLaMedia ? ' (en 3,8–5,4: ' + (A.LN_reposo.conErrorDeLaMedia.dentro ? 'sí' : 'no') + ')' : ''}`)
    console.log(`      archivos (${f.archivos.length}): ${f.archivos.join(' ')}`) }
  console.log(CRIBA ? '≈ = compatible: cuenta como cumple SOLO para cribar (--criba, 3 semillas; P2-17).' : '? = sin decidir (compatible solo por el error de muestreo): no cuenta; más semillas (P2-17). Para cribar con 3 semillas: --criba.')
  avisos.forEach(a => console.log('AVISO ' + a))
  console.log('A4p = A4 provisional: faltan medidas de la lista (ver «pendientes» en el JSON).')
  console.log('* = la Full ya estaba ≥ 5 Hz al empezar el olor (dispara en reposo): arranque = 0. A3 solo se juzga con olor de 2 s (P2-7).')
  const sal = opt('--json') || path.join(E, 'banco', 'registros', 'm2', `puntuacion_red_${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(sal, JSON.stringify({ fecha: new Date().toISOString(), orden: 'node banco/f3/puntuacion_red.js ' + arg.join(' '), tolerancias_m3: { ruta: path.relative(E, J3.tolerancias()._ruta), sha256: J3.tolerancias()._sha256 }, tolerancias: TOL, real: REAL, referenciaA4: refNom, filas }, null, 1)); console.log('→ ' + path.relative(E, sal)) }
module.exports = { curva, medirA, rasgosA, medidasA4, juzgarA4, TOL, REAL, prepararA_m3, bloqueA_m3 }
