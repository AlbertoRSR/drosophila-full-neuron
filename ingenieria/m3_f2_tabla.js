// ingenieria/m3_f2_tabla.js — MISIÓN 3, borrador de la Fase 2B (ingeniero, 28/11/2026). SIN SIMULAR. Regla 4.9: tabla de disponibilidad, estabilidad, umbral y
// R efectiva de cada opción de F2 ANTES de cribar. Célula de la entrega v2 (contexto 3c), g_Na 60 / Kdr 150, R ≈ 200, Rm uniforme (F1 sin hacer).
// E_fuga se reajusta en cada variante para dejar el soma a −65,0 (τ_fuga fijo, el de Wang en la misión 2: la R sale cerca de 200 y se da).
//   (i)   s∞ de Wang sin desplazar (−44,5/5,6) = control v6_wang;
//   (ii)  V½ de s∞ en −49,5 / −44,5 / −39,5 (k 5,6) [rejilla de MISION F2-(ii)];
//   (iii) τ de s1 × 3 o sin s1: el estado estacionario NO cambia (es el de la opción de partida); solo cambian los tiempos → se da la cuenta de tiempos;
//   (iv)  Wang + KCNQ en la zona y el cuerpo (curva de HEK, Cavaliere y Hodge 2011 ⚪): mínima densidad que deja estable el soma a −45,3.
// Con el pliegue corregido (m3_pliegue_v2.js): solo cuentan puntos convergidos. Uso: nice timeout 900 node ingenieria/m3_f2_tabla.js
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js'), r = (x, d = 2) => +x.toFixed(d)
const V6 = require(path.join(__dirname, '..', 'nucleo_v6', 'v6.js')), F3 = V6.F3
const base = require(path.join(__dirname, '..', 'candidatos', 'v6_wang', 'parametros.json')).valores, TAU = 25.243947007885016
function celula(cambios, kcnq = 0) {
  const v = { ...base, ...cambios }, T = V6.tablaV6(v, { contexto: '3c' }); T.motor3.tau_fuga_ms = TAU; T.fuga = { ...(T.fuga || {}), E_mV: -65.5 }
  if (kcnq > 0) { T.densidades_nSporPF.siz.kcnq = kcnq; T.densidades_nSporPF.cuerpo.kcnq = kcnq }
  const M = F3.compilarModelo(T), N = new F3.Neurona(M, { dt: 0.05, dtSub: 0.025 }), S = E.solver(M, N)
  // E_fuga para reposo −65,0 en el soma
  let lo = -90, hi = -40; for (let it = 0; it < 40; it++) { const m = (lo + hi) / 2; M.EL.fill(m); const q = S.resolver({ Iinj: 0, V0: N.Vreposo }); if (q.V[0] < -65) lo = m; else hi = m }
  M.EL.fill((lo + hi) / 2); N.Vreposo = S.resolver({ Iinj: 0, V0: N.Vreposo }).V
  return { M, N, S, Efuga: (lo + hi) / 2 }
}
function barre(S, N, fr, gS, Vd, I0, V0) { let Vp = null, Vpp = null, prev = null
  for (let v = Vd; v <= -5; v += 0.1) { const g = Vp && Vpp ? Float64Array.from(Vp, (x, k) => 2 * x - Vpp[k]) : (Vp || V0)
    const q = S.resolver({ Vs: v, fr, gS, V0: g }); if (!(q.residuo < 1e-6)) return { pliegue: null, no_converge_desde: r(v) }
    if (prev && q.Is < prev.Is) return { pliegue: r(prev.v), necesario_pA: r(prev.Is - I0, 1) }
    Vpp = Vp; Vp = q.V; prev = { v, Is: q.Is } }
  return { pliegue: 'no hasta −5' } }
function fila(nombre, cambios, kcnq = 0) {
  const { M, N, S, Efuga } = celula(cambios, kcnq)
  const Rp = (I0, gS, fr, V0) => { const u = S.resolver({ Iinj: I0 + 1, gS, fr, V0 }), d = S.resolver({ Iinj: I0 - 1, gS, fr, V0 }); return r((u.V[0] - d.V[0]) / 2 * 1000, 0) }
  const disp = Vs => S.dispZona(S.resolver({ Vs, V0: N.Vreposo }).V).hs
  const d65 = disp(-65), d62 = disp(-62), d68 = disp(-68), q45 = S.resolver({ Vs: -45.3, V0: N.Vreposo }), Ib = q45.Is
  const frS65 = S.congelar(N.Vreposo, { para: ['s1', 's2'] })
  const eq = barre(S, N, null, 0, -65, 0, N.Vreposo), s65 = barre(S, N, frS65, 0, -65, 0, N.Vreposo)
  const R45 = Rp(Ib, 0, null, q45.V)
  const o = { opcion: nombre, E_fuga: r(Efuga), R_65_MOhm: Rp(0, 0, null, N.Vreposo), hs_zona_65: +d65.toFixed(3), robustez_pct: `${r(100 * (d62 / d65 - 1), 1)} / ${r(100 * (d68 / d65 - 1), 1)}`,
    hs_zona_45: +S.dispZona(q45.V).hs.toFixed(3), I_b_45_pA: r(Ib, 1), R_45_eq_MOhm: R45, estable_45: R45 > 0, pliegue_eq_desde_65: eq.pliegue === 'no hasta −5' ? 'no' : `${eq.pliegue} mV, +${eq.necesario_pA} pA`,
    escalon_s_congelada_desde_65: s65.pliegue && s65.pliegue !== 'no hasta −5' ? `+${s65.necesario_pA} pA (${s65.pliegue} mV)` : String(s65.pliegue ?? 'no converge ' + s65.no_converge_desde) }
  console.log(JSON.stringify(o)); return o }
const out = []
out.push(fila('TEH1 (finalista; = (iii) en estacionario)', { para_s: 'TEH1' }))
out.push(fila('(i) Wang −44,5', { para_s: 'Wang' }))
out.push(fila('(ii) V½ −49,5', { para_s: 'Wang', para_ds_mV: -5 }))
out.push(fila('(ii) V½ −39,5', { para_s: 'Wang', para_ds_mV: 5 }))
for (const g of [0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1.2]) out.push(fila(`(iv) Wang + KCNQ ${g} nS/pF (zona y cuerpo)`, { para_s: 'Wang' }, g))
// (iii): tiempos. Sodio lento que queda tras una ráfaga de 0,2 s a la zona despolarizada (s∞ ≈ 0) y recuperación a −65 en 1 s
const tie = t1 => ({ tau_s1_ms: t1, s_tras_200ms: r(0.81 * Math.exp(-200 / t1) + 0.19 * Math.exp(-200 / 3580), 3), s_tras_1s: r(0.81 * Math.exp(-1000 / t1) + 0.19 * Math.exp(-1000 / 3580), 3) })
const iii = [tie(161.45), tie(484), { tau_s1_ms: 'sin s1 (todo s2)', s_tras_200ms: r(Math.exp(-200 / 3580), 3), s_tras_1s: r(Math.exp(-1000 / 3580), 3) }]
console.log('(iii)', JSON.stringify(iii))
fs.writeFileSync(path.join(__dirname, 'm3_f2_tabla.json'), JSON.stringify({ filas: out, iii }, null, 1))
