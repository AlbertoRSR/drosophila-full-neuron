// ingenieria/m3_estacionario.js — MISIÓN 3, tarea 0.7 (ingeniero, 28/11/2026). SIN SIMULAR: solo estado estacionario de la célula (Newton + Hines),
// con la célula de la entrega v2 tal cual (tablaV6 contexto '3c', EK −97,9) y el pasivo YA despejado por el banco (τ_fuga y E_fuga leídos de los
// resultados f2c de la misión 2, para no repetir rPasivaV6, que es lo caro). Se comprueba que el reposo sale −65,0 mV.
// Parte de revision-externa-2/02-juez-matematico-sodio.js y 03-juez-ingeniero-3c45.js (revisados: misma s∞, misma h∞; aquí, además, la célula entera).
// Qué calcula, para los 3 candidatos v2 con TEH1-s y el control con s∞ de Wang:
//   1. disponibilidad h∞·s∞ (s1 y s2 tienen la MISMA s∞; solo cambian sus τ) en los voltajes de MISION 0.7, con fórmula y en la zona de disparo real;
//   2. la corriente constante (manera b) y la conductancia de sello a 0 mV (manera a) que dejan el SOMA en −45,3 mV en estado estacionario;
//   3. R efectiva (pendiente dV/dI en el soma) con todo en equilibrio y con s1/s2 CONGELADAS (lo que ve un escalón de < 0,2 s), por manera;
//   4. umbral en el soma: pliegue de la curva I–V del soma (el punto donde ya no hay estado estacionario estable) en tres modos:
//        'eq'   todas las compuertas en equilibrio (rampa infinitamente lenta);
//        's'    s1 y s2 congeladas en su valor de partida, m, h y potasios en equilibrio (escalón que sube en decenas de ms);
//        'hs'   h, s1, s2 y la activación de los potasios congeladas, solo m en equilibrio (patada instantánea: cota de máxima excitabilidad);
//   5. meseta del escalón de 100 y 125 pA (estado estacionario con s congelada y con todo en equilibrio), soma y zona;
//   6. conductancias de reposo a −65 mV: cuántos nS y hacia qué voltaje empujan; R con la derivación de P2-38 (hacia E_fuga) y con una fuga de pipeta de verdad (0 mV).
// Uso: nice timeout 600 node ingenieria/m3_estacionario.js   → imprime las tablas y escribe ingenieria/m3_estacionario.json
'use strict'
const fs = require('fs'), path = require('path'), EQ = path.join(__dirname, '..')
const V6 = require(path.join(EQ, 'nucleo_v6/v6.js')), F3 = V6.F3

// pasivo despejado por el banco en contexto '3c' (misión 2; idéntico en los tres TEH1 porque V9-A y V9-B no actúan sin disparos)
const PAS_TEH1 = { tau: 26.504732863194832, E: -65.37193298339844, de: 'banco/resultados/f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json (= …v9a_K70_t230…574f1b, …v9b_sk3nS…dfd959)' }
const PAS_WANG = { tau: 25.243947007885016, E: -65.5172348022461, de: 'banco/resultados/f2c_v6_v6_pdV_dur3_20261127-001848-2a50b7.json' }
const CANDS = [
  { nombre: 'finalista v6t_R200_na60_k150 (TEH1-s)', par: 'entrega/full-v2/parametros.json', pas: PAS_TEH1 },
  { nombre: 'V9-A K70 τ230 (TEH1-s)', par: 'entrega/full-v2/alternativas/v9a_K70_t230/parametros.json', pas: PAS_TEH1 },
  { nombre: 'V9-B SK 3 nS (TEH1-s)', par: 'entrega/full-v2/alternativas/v9b_sk3nS/parametros.json', pas: PAS_TEH1 },
  { nombre: 'control v6 (s∞ Wang)', par: 'candidatos/v6_wang/parametros.json', pas: PAS_WANG },
]
const VS = [-65, -61.8, -59.4, -47.5, -45.3, -43, -23.6], VOBJ = -45.3, PASOS = [100, 125]

const b = (V, vh, k) => 1 / (1 + Math.exp((V - vh) / k))
const r = (x, d = 2) => +x.toFixed(d), rs = x => (x < 0.01 ? +x.toPrecision(2) : +x.toFixed(3))

function hacerCelula(c) {
  const v = require(path.join(EQ, c.par)).valores, T = V6.tablaV6(v, { contexto: '3c' })
  T.motor3.tau_fuga_ms = c.pas.tau; T.fuga = { ...(T.fuga || {}), E_mV: c.pas.E }
  const M = F3.compilarModelo(T), N = new F3.Neurona(M, { dt: 0.05, dtSub: 0.025 })
  return { v, T, M, N }
}

// ---- estado estacionario propio, con compuertas congeladas por instancia y conductancia extra en el soma (gS hacia ES)
function solver(M, N) {
  const n = M.nc, dep0 = M.deps.map(d => d.reposo)
  const xsDe = (I, q, v, fr) => { const ch = I.ch, xs = new Float64Array(ch.nG)
    for (let j = 0; j < ch.nG; j++) { const g = ch.gates[j], f = fr && fr[q] ? fr[q][j] : undefined
      xs[j] = f !== undefined && !Number.isNaN(f) ? f : (g.ca ? g.inf(v, dep0[I.dep[j]]) : g.inf(v)) } return xs }
  const instIdx = new Map(M.inst.map((I, q) => [I, q]))
  const Ich = (k, v, fr) => { let s = 0; for (const I of M.instK[k]) { if (I.ch.bomba) continue; const q = instIdx.get(I); s += I.g * I.ch.abierto(xsDe(I, q, v, fr), 0) * (v - I.ch.E) } return s }
  // resuelve con el soma FIJADO a Vs (devuelve V del árbol e I que hay que inyectar en el soma) o con corriente Iinj en el soma (fijo = null)
  function resolver({ Vs = null, Iinj = 0, fr = null, gS = 0, ES = 0, V0 = null }) {
    const V = V0 ? Float64Array.from(V0) : Float64Array.from(N.Vreposo), F = new Float64Array(n), d = new Float64Array(n), o = new Float64Array(n), dx = new Float64Array(n), W = new Float64Array(n)
    const fij = k => Vs !== null && k === 0
    const res = (V, out) => { let m = 0
      for (let k = 0; k < n; k++) out[k] = -M.gL[k] * (V[k] - M.EL[k]) - Ich(k, V[k], fr)
      out[0] += Iinj - gS * (V[0] - ES)
      for (let i = 1; i < n; i++) { const p = M.par[i], g = M.gax[i]; out[i] += g * (V[p] - V[i]); out[p] += g * (V[i] - V[p]) }
      for (let k = 0; k < n; k++) { if (fij(k)) out[k] = 0; m = Math.max(m, Math.abs(out[k])) } return m }
    if (Vs !== null) V[0] = Vs
    let rr = res(V, F)
    for (let it = 0; it < 200 && rr > 1e-9; it++) {
      for (let k = 0; k < n; k++) d[k] = fij(k) ? 1 : -M.gL[k] - M.sumg[k] - (k === 0 ? gS : 0) - (Ich(k, V[k] + 1e-6, fr) - Ich(k, V[k], fr)) / 1e-6
      for (let i = 1; i < n; i++) o[i] = fij(i) || fij(M.par[i]) ? 0 : M.gax[i]
      const bb = Float64Array.from(F, y => -y); F3.hines(M.par, d, o, bb, dx, n)
      let lam = 1, ok = false
      for (let q = 0; q < 30; q++) { for (let k = 0; k < n; k++) W[k] = V[k] + lam * Math.max(-3, Math.min(3, dx[k])); const r2 = res(W, F); if (r2 < rr) { V.set(W); rr = r2; ok = true; break } lam /= 2 }
      if (!ok) break }
    // corriente que hay que inyectar en el soma para tenerlo en V[0] (con el soma fijado)
    let Is = M.gL[0] * (V[0] - M.EL[0]) + Ich(0, V[0], fr) + gS * (V[0] - ES)
    for (let i = 1; i < n; i++) if (M.par[i] === 0) Is += M.gax[i] * (V[0] - V[i])
    return { V, Is: Vs !== null ? Is : Iinj, residuo: rr }
  }
  // compuertas congeladas al valor de equilibrio del estado V: qué = lista de nombres por canal
  function congelar(V, que) { return M.inst.map(I => { const ch = I.ch; if (ch.bomba) return null
    return Array.from(ch.gates, (g, j) => ((que[I.nombre] || []).includes(g.nombre) ? (g.ca ? g.inf(V[I.k], dep0[I.dep[j]]) : g.inf(V[I.k])) : NaN)) }) }
  const zona = V => { let s = 0; for (const k of M.kZona) s += V[k]; return s / M.kZona.length }
  // disponibilidad media de Para en la zona, ponderada por la conductancia de cada compartimento
  function dispZona(V, fr) { let sg = 0, sh = 0, sx = 0, sm = 0
    M.inst.forEach((I, q) => { if (I.nombre !== 'para') return; const xs = xsDe(I, q, V[I.k], fr), G = I.ch.gates, j = nm => G.findIndex(g => g.nombre === nm)
      const h = xs[j('h')], s = 0.81 * xs[j('s1')] + 0.19 * xs[j('s2')]; sg += I.g; sh += I.g * h * s; sx += I.g * s; sm += I.g * Math.pow(xs[j('m')], 3) })
    return { hs: sh / sg, s: sx / sg, m3: sm / sg, gNa_total_nS: sg } }
  // corriente de Para «de ventana» total (pA, hacia dentro negativa) y conductancias de cada canal en el árbol
  function balance(V, fr) { const por = {}
    M.inst.forEach((I, q) => { if (I.ch.bomba) return; const g = I.g * I.ch.abierto(xsDe(I, q, V[I.k], fr), 0), e = por[I.nombre] || (por[I.nombre] = { g_nS: 0, I_pA: 0, E_mV: I.ch.E }); e.g_nS += g; e.I_pA += g * (V[I.k] - I.ch.E) })
    let gL = 0, IL = 0; for (let k = 0; k < n; k++) { gL += M.gL[k]; IL += M.gL[k] * (V[k] - M.EL[k]) } por.fuga = { g_nS: gL, I_pA: IL, E_mV: M.EL[0] }
    return por }
  return { resolver, congelar, zona, dispZona, balance, Ich }
}

// pliegue de la I–V del soma: barrido hacia arriba desde Vdesde; primer máximo local de I_inyectada(V)
function pliegue(S, { fr, gS = 0, Vdesde, Vhasta = -5, paso = 0.25 }) {
  let prev = null, V0 = null, curva = []
  for (let v = Vdesde; v <= Vhasta + 1e-9; v += paso) { const q = S.resolver({ Vs: v, fr, gS, V0 }); V0 = q.V; curva.push([r(v, 2), r(q.Is, 3)])
    if (prev && q.Is < prev.Is) return { hay: true, V_soma: prev.v, I_pA: r(prev.Is, 1), V_zona: r(S.zona(prev.V), 2), curva }
    prev = { v, Is: q.Is, V: q.V } }
  return { hay: false, I_max_en_rango_pA: r(prev.Is, 1), Vhasta, curva }
}

module.exports = { hacerCelula, solver, pliegue, CANDS, b, VOBJ }
if (require.main === module) {
const out = { fecha: new Date().toISOString(), guion: 'ingenieria/m3_estacionario.js', contexto: '3c (EK −97,9; aislada, sin ruido)', candidatos: [] }
const T0 = Date.now()
for (const c of CANDS) {
  const { v, M, N } = hacerCelula(c), S = solver(M, N), R = { nombre: c.nombre, parametros: c.par, pasivo: c.pas, reposo_soma_mV: r(N.Vreposo[0], 3), reposo_zona_mV: r(S.zona(N.Vreposo), 3) }
  const sInf = v.para_s === 'TEH1' ? [-60.2, 5] : [-44.5, 5.6]
  // 1. disponibilidad con fórmula (h O'Dowd −40/6) en los voltajes pedidos, y en la ZONA cuando el soma está a ese voltaje (estado estacionario)
  R.disponibilidad = VS.map(V => { const q = S.resolver({ Vs: V }), dz = S.dispZona(q.V)
    return { V_soma: V, h_inf: rs(b(V, -40, 6)), s_inf_s1_igual_s2: rs(b(V, ...sInf)), hs_formula: rs(b(V, -40, 6) * b(V, ...sInf)), V_zona: r(S.zona(q.V)), hs_zona: rs(dz.hs),
      gNa_disponible_nS: r(dz.gNa_total_nS * dz.hs, 1), I_soma_pA: r(q.Is, 1) } })
  R.gNa_total_zona_nS = r(S.dispZona(N.Vreposo).gNa_total_nS, 0)
  // 2. maneras a y b para −45,3 en estado estacionario (todo en equilibrio)
  const q45 = S.resolver({ Vs: VOBJ }), Ib = q45.Is, gA = Ib / (0 - VOBJ)   // sello: gA·(0 − V) = Ib en el soma ⇒ mismo estado
  R.manera_b_corriente_pA = r(Ib, 2); R.manera_a_sello_nS = r(gA, 3); R.manera_a_R_sello_MOhm = r(1000 / gA, 0)
  const chkA = S.resolver({ gS: gA, ES: 0, V0: q45.V }), chkB = S.resolver({ Iinj: Ib, V0: q45.V })
  R.comprobacion_45 = { a_V_soma: r(chkA.V[0], 3), b_V_soma: r(chkB.V[0], 3), V_zona: r(S.zona(q45.V), 2) }
  // estado tras ≥ 12 s de espera desde −65: s1 en equilibrio, s2 al 96,5 % (τ 3,58 s). s∞(−45,3) y lo que queda de s2
  const s65 = b(-65, ...sInf), s45 = b(VOBJ, ...sInf), s2_12 = s45 + (s65 - s45) * Math.exp(-12 / 3.58), s2_20 = s45 + (s65 - s45) * Math.exp(-20 / 3.58)
  R.espera = { s_inf_45: rs(s45), s2_tras_12s: rs(s2_12), s_total_tras_12s: rs(0.81 * s45 + 0.19 * s2_12), s_total_tras_20s: rs(0.81 * s45 + 0.19 * s2_20), exceso_12s_pct: r(100 * (0.19 * (s2_12 - s45)) / s45, 1) }
  // compuertas congeladas en el estado de −45,3 (en equilibrio) y en el de −65
  const frS45 = S.congelar(q45.V, { para: ['s1', 's2'] }), frS65 = S.congelar(N.Vreposo, { para: ['s1', 's2'] })
  const frHS45 = S.congelar(q45.V, { para: ['h', 's1', 's2'], shab: ['n', 'm'], shaker: ['m', 'h'], shal: ['m', 'h'] }), frHS65 = S.congelar(N.Vreposo, { para: ['h', 's1', 's2'], shab: ['n', 'm'], shaker: ['m', 'h'], shal: ['m', 'h'] })
  // 3. R efectiva (pendiente en el soma, ± 1 pA), con todo en equilibrio y con s congelada; manera a incluye el sello
  const Rpend = (Ihold, gS, fr, V0) => { const u = S.resolver({ Iinj: Ihold + 1, gS, fr, V0 }), d = S.resolver({ Iinj: Ihold - 1, gS, fr, V0 }); return r((u.V[0] - d.V[0]) / 2 * 1000, 1) }
  R.R_efectiva_MOhm = {
    reposo_65_eq: Rpend(0, 0, null, N.Vreposo), reposo_65_s_congelada: Rpend(0, 0, frS65, N.Vreposo),
    b_45_eq: Rpend(Ib, 0, null, q45.V), b_45_s_congelada: Rpend(Ib, 0, frS45, q45.V),
    a_45_eq: Rpend(0, gA, null, q45.V), a_45_s_congelada: Rpend(0, gA, frS45, q45.V) }
  // R con la derivación de P2-38 (hacia E_fuga) para R = 46 MΩ (mediana de Salman) y qué haría esa misma g hacia 0 mV
  { let lo = 0, hi = 60; for (let it = 0; it < 40; it++) { const m = (lo + hi) / 2, u = S.resolver({ Iinj: 1, gS: m, ES: M.EL[0] }), d = S.resolver({ Iinj: -1, gS: m, ES: M.EL[0] }), Rm = (u.V[0] - d.V[0]) / 2 * 1000; if (Rm > 46) lo = m; else hi = m }
    const gD = (lo + hi) / 2, pip = S.resolver({ gS: gD, ES: 0 })
    R.P2_38 = { g_derivacion_para_46MOhm_nS: r(gD, 2), reposo_con_ella_mV: r(S.resolver({ gS: gD, ES: M.EL[0] }).V[0], 2), misma_g_hacia_0mV_reposo_mV: r(pip.V[0], 2) } }
  // 4. umbral en el soma (pliegue de la I–V) por modo y partida; para la manera a, la I–V incluye el sello
  R.umbral = {
    eq_desde_65: pliegue(S, { fr: null, Vdesde: -65 }),
    s_desde_65: pliegue(S, { fr: frS65, Vdesde: -65 }), hs_desde_65: pliegue(S, { fr: frHS65, Vdesde: -65 }),
    b_s_desde_45: pliegue(S, { fr: frS45, Vdesde: VOBJ }), b_hs_desde_45: pliegue(S, { fr: frHS45, Vdesde: VOBJ }),
    a_s_desde_45: pliegue(S, { fr: frS45, gS: gA, Vdesde: VOBJ }), a_hs_desde_45: pliegue(S, { fr: frHS45, gS: gA, Vdesde: VOBJ }) }
  for (const u of Object.values(R.umbral)) delete u.curva
  // escalón necesario sobre la corriente de partida (pA) para llegar al pliegue
  const dI = (u, I0) => (u.hay ? r(u.I_pA - I0, 1) : null)
  R.escalon_necesario_pA = { s_desde_65: dI(R.umbral.s_desde_65, 0), hs_desde_65: dI(R.umbral.hs_desde_65, 0), b_s: dI(R.umbral.b_s_desde_45, Ib), b_hs: dI(R.umbral.b_hs_desde_45, Ib), a_s: dI(R.umbral.a_s_desde_45, 0), a_hs: dI(R.umbral.a_hs_desde_45, 0) }
  // 5. meseta de los escalones (si no hay disparo): s congelada (primeros ≈ 100 ms) y todo en equilibrio (final de 3 s, cota)
  R.meseta = {}
  for (const P of PASOS) for (const [man, gS, I0] of [['a', gA, 0], ['b', 0, Ib]]) {
    const qs = S.resolver({ Iinj: I0 + P, gS, fr: frS45, V0: q45.V }), qe = S.resolver({ Iinj: I0 + P, gS, V0: q45.V }), dz = S.dispZona(qe.V)
    R.meseta[`${man}_${P}pA`] = { s_congelada_soma: r(qs.V[0]), s_congelada_zona: r(S.zona(qs.V)), eq_soma: r(qe.V[0]), eq_zona: r(S.zona(qe.V)), hs_zona_eq: rs(dz.hs), m3_zona_eq: rs(dz.m3), res: +qe.residuo.toExponential(1) } }
  // meseta B-ΔV (desde −65 sin sello) con 100 pA, para comparar con la misión 2
  { const q = S.resolver({ Iinj: 100, fr: frS65 }); R.meseta.dV_desde_65_100pA_s_congelada = { soma: r(q.V[0]), zona: r(S.zona(q.V)) } }
  // 6. conductancias de reposo a −65 y en −45,3 (equilibrio)
  const bal = (V, fr) => Object.fromEntries(Object.entries(S.balance(V, fr)).map(([k, e]) => [k, { g_nS: rs(e.g_nS), I_pA: r(e.I_pA, 2), empuja_hacia_mV: r(e.E_mV, 1) }]))
  R.conductancias_65 = bal(N.Vreposo); R.conductancias_45 = bal(q45.V)
  out.candidatos.push(R)
  console.error(`${c.nombre}: ${((Date.now() - T0) / 1000).toFixed(1)} s`)
}
fs.writeFileSync(path.join(__dirname, 'm3_estacionario.json'), JSON.stringify(out, null, 1))
for (const R of out.candidatos) {
  console.log(`\n=== ${R.nombre} · reposo ${R.reposo_soma_mV} (zona ${R.reposo_zona_mV}) · g_Na total en la zona ${R.gNa_total_zona_nS} nS`)
  console.table(R.disponibilidad)
  console.log('maneras:', JSON.stringify({ b_pA: R.manera_b_corriente_pA, a_nS: R.manera_a_sello_nS, comprob: R.comprobacion_45, espera: R.espera }))
  console.log('R efectiva:', JSON.stringify(R.R_efectiva_MOhm)); console.log('P2-38:', JSON.stringify(R.P2_38))
  console.log('umbral:', JSON.stringify(R.umbral)); console.log('escalón necesario:', JSON.stringify(R.escalon_necesario_pA))
  console.log('meseta:', JSON.stringify(R.meseta))
  console.log('cond 65:', JSON.stringify(R.conductancias_65)); console.log('cond 45:', JSON.stringify(R.conductancias_45))
}
}
