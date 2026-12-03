// motor2/pruebas/p1_pasivo.js (técnico, 22/11/2026). Prueba P1 del plano (informes/ingenieria-fase2.md §4). Criterios escritos ANTES:
//   P1a PASIVO: canales a 0; escalones de −10 y +10 pA desde el reposo en el cuerpo. Rin = la del cálculo pasivo de la cadena con < 0,5 %; τ lenta 66 ± 1 ms.
//   P1b PASIVO + SELLO: juego de prueba con la SIZ PASIVA (sin Para ni potasios; cuerpo con los potasios del juego), EK de la 3C (−97,9); se despejan sello y unión SIZ–ramas con full2.rPasivaPara
//       ('protocolo' y 'estacionario') y se corre el protocolo del banco (8 s con la fuga del sello puesta cada ms, escalón de 50 pA; D1 = media de −1,8 a −0,04 s,
//       ΔV = media de 0,3 a 5,5 s − D1). CRITERIO: D1 −45,30 y ΔV 21,75 ± 0,05 mV (con la solución 'protocolo'; la 'estacionaria' se informa).
//   P1c 3 COMPARTIMENTOS FRENTE A CABLE (ingenieria/cable_fase2.log, Ri 164: tallo 63,9 MΩ, C cuerpo 13,5, unión 1,64 nS): (A) cociente lento
//       (V_SIZ − V0)/(V_cuerpo − V0) con la corriente en el cuerpo = 0,9177 ± 1 %; (B) altura en el cuerpo / altura en la SIZ con la SIZ fijada a un pulso gaussiano
//       de 1 mV y semianchura 1,0 ms = 0,57 ± 10 % (0,5 y 2,0 ms: se informan frente a 0,38 y 0,76).
'use strict'
const { F2, juego, cabecera } = require('./comun.js')
cabecera('P1 · pasivo'); let fallos = 0
const sinCanales = P => ({ ...P, densidades_nSporPF: {}, densidades_nS: {} })
// ------------------------------------------------ P1a
{ const P = sinCanales(juego()), M = F2.compilarModelo(P), nc = M.nc
  // Rin analítica de la cadena vista desde el cuerpo (k = 0): G_k + unión en serie con el resto
  let Gr = M.gL[nc - 1]; for (let k = nc - 2; k >= 0; k--) { const gs = M.gu[k] * Gr / (M.gu[k] + Gr); Gr = M.gL[k] + gs }; const RinA = 1000 / Gr
  for (const I of [-10, 10]) { const S = F2.crearSola(P, { dt: 0.05 }), V0 = S.v(0), tr = []; S.setCurrent(0, I)
    for (let q = 0; q < 3000; q++) { S.run(1); tr.push(S.v(0)) }
    const Vinf = tr[tr.length - 1], Rin = (Vinf - V0) / I * 1000
    // τ lenta: pendiente de ln|Vinf − V| entre 200 y 600 ms (regresión)
    let sx = 0, sy = 0, sxx = 0, sxy = 0, n = 0; for (let q = 200; q < 600; q++) { const y = Math.log(Math.abs(Vinf - tr[q])), x = q + 1; sx += x; sy += y; sxx += x * x; sxy += x * y; n++ }
    const tau = -1 / ((n * sxy - sx * sy) / (n * sxx - sx * sx))
    // τ rápida: del primer ms (lo que queda tras quitar la lenta), solo se informa
    const ok = Math.abs(Rin / RinA - 1) < 0.005 && Math.abs(tau - 66) <= 1; if (!ok) fallos++
    console.log(`P1a escalón ${I} pA: reposo ${V0.toFixed(3)} mV · Rin simulada ${Rin.toFixed(2)} MΩ frente a la calculada ${RinA.toFixed(2)} (${((Rin / RinA - 1) * 100).toFixed(3)} %) · τ lenta ${tau.toFixed(2)} ms → ${ok ? '✓' : '✗'}`) }
  // constantes de la cadena (autovalores de C⁻¹·L), solo se informan
  const L = Array.from({ length: nc }, (_, k) => Array.from({ length: nc }, (_, q) => 0)); for (let k = 0; k < nc; k++) { L[k][k] = M.gL[k] + (k > 0 ? M.gu[k - 1] : 0) + (k < nc - 1 ? M.gu[k] : 0); if (k > 0) L[k][k - 1] = -M.gu[k - 1]; if (k < nc - 1) L[k][k + 1] = -M.gu[k] }
  const A = L.map((r, k) => r.map(x => x / M.C[k])); let taus = []
  { // potencia inversa con deflación simple: aquí basta con el polinomio característico 3×3 por bisección
    const det = l => { const B = A.map((r, k) => r.map((x, q) => x - (k === q ? l : 0))); return nc === 3 ? B[0][0] * (B[1][1] * B[2][2] - B[1][2] * B[2][1]) - B[0][1] * (B[1][0] * B[2][2] - B[1][2] * B[2][0]) + B[0][2] * (B[1][0] * B[2][1] - B[1][1] * B[2][0]) : NaN }
    const xs = []; let prev = det(1e-6); for (let l = 1e-6; l < 50; l *= 1.001) { const d = det(l * 1.001); if (Math.sign(d) !== Math.sign(prev)) { let lo = l, hi = l * 1.001; for (let q = 0; q < 60; q++) { const m = (lo + hi) / 2; if (Math.sign(det(m)) === Math.sign(det(lo))) lo = m; else hi = m } xs.push((lo + hi) / 2) } prev = d } taus = xs.map(l => 1 / l) }
  console.log(`     constantes de tiempo de la cadena (cálculo): ${taus.map(t => t.toFixed(3)).join(' · ')} ms`) }
// ------------------------------------------------ P1b
{ const base = juego(); base.densidades_nSporPF.siz = {}   /* «sin Para (la SIZ pasiva)»: la SIZ sin ningún canal; cuerpo con los potasios del juego */; base.EK_mV = -97.9; base.uniones[1] = { nS: 'despejar' }
  const prot = (P, Rs) => { const S = F2.crearSola(P, { dt: 0.05 }); let sa = 0, na = 0, sm = 0, nm = 0
    for (let q = 0; q < 13500; q++) { S.setCurrent(0, (q >= 8000 ? 50 : 0) + 1000 * (0 - S.v(0)) / Rs); S.run(1); const tq = q + 1 - 8000, v = S.v(0); if (tq >= -1800 && tq < -40) { sa += v; na++ } if (tq >= 300 && tq <= 5500) { sm += v; nm++ } }
    return { D1: sa / na, dV: sm / nm - sa / na, disparos: S.spikes[0] } }
  for (const medida of ['estacionario', 'protocolo']) { const t0 = Date.now(), r = F2.rPasivaPara(base, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida }), m = prot(r.P, r.Rsello)
    const ok = Math.abs(m.D1 + 45.3) <= 0.05 && Math.abs(m.dV - 21.75) <= 0.05; if (medida === 'protocolo' && !ok) fallos++
    console.log(`P1b ${medida}: sello ${r.Rsello.toFixed(2)} MΩ · unión SIZ–ramas ${r.union_nS.toFixed(5)} nS · R efectiva ${r.Rmedida.toFixed(2)} MΩ → protocolo del banco: D1 ${m.D1.toFixed(4)} · ΔV ${m.dV.toFixed(4)} mV · disparos ${m.disparos} → ${ok ? '✓' : medida === 'protocolo' ? '✗' : '(se informa)'} (${((Date.now() - t0) / 1000).toFixed(0)} s${r.iteraciones != null ? `, ${r.iteraciones} iteraciones` : ''})`) } }
// ------------------------------------------------ P1c
{ const P = sinCanales(juego()); P.uniones = [{ R_MOhm: 63.9 }, { nS: 1.64 }]; const M = F2.compilarModelo(P)
  // (A) estacionario con 1 pA en el cuerpo
  const n = new F2.Neurona(M, { dt: 0.05 }), I = new Float64Array(3); I[0] = 1; const V = n.estacionario(I), r = (V[1] - M.EL[1]) / (V[0] - M.EL[0])
  const okA = Math.abs(r / 0.9177 - 1) <= 0.01; if (!okA) fallos++
  I[0] = 0; I[2] = 1; const W = n.estacionario(I)
  console.log(`P1c (A) cociente lento SIZ/cuerpo ${r.toFixed(4)} frente a 0,9177 del cable (${((r / 0.9177 - 1) * 100).toFixed(2)} %) → ${okA ? '✓' : '✗'} · Rin cuerpo ${((V[0] - M.EL[0]) * 1000).toFixed(0)} MΩ (cable 662) · entrada por ramas: SIZ/cuerpo ${((W[1] - M.EL[1]) / (W[0] - M.EL[0])).toFixed(4)} (cable 1,0143), ramas/cuerpo ${((W[2] - M.EL[2]) / (W[0] - M.EL[0])).toFixed(3)} (cable 1,16)`)
  // (B) SIZ fijada con un pulso gaussiano
  for (const [ancho, ref] of [[0.5, 0.38], [1.0, 0.57], [2.0, 0.76]]) { const dt = 0.002, nn = new F2.Neurona(M, { dt, dtSub: dt }), sig = ancho / 2.3548, t0 = -6 * sig - 2, nt = Math.round((12 * sig + 10) / dt), E0 = nn.V.slice()
    let pico = 0; for (let k = 1; k < nt; k++) { const t = t0 + k * dt; nn.fijo[1] = E0[1] + Math.exp(-0.5 * (t / sig) ** 2); nn.paso({}); pico = Math.max(pico, nn.V[0] - E0[0]) }
    const ok = ancho !== 1.0 || Math.abs(pico / ref - 1) <= 0.1; if (!ok) fallos++
    console.log(`P1c (B) semianchura ${ancho} ms: cuerpo/SIZ ${pico.toFixed(3)} frente a ${ref} del cable (${((pico / ref - 1) * 100).toFixed(1)} %) ${ancho === 1.0 ? (ok ? '✓' : '✗') : '(se informa)'}`) } }
console.log(fallos ? `P1_FALLA (${fallos})` : 'P1_OK')
