// ingenieria/m3_f2_tabla_f1.js — F2 (2B), regla 4.9 SOBRE LA MEMBRANA DE F1 (F1-S en margen: Rm 1,0 / 50 kΩ·cm²; candidatos/f1s_margen). Ingeniero, 28/11/2026.
// SIN SIMULAR: estado estacionario (Newton + Hines, solver de m3_estacionario.js) de la célula montada con nucleo_v6 (celulaV6, contexto 3c).
// Por variante: h·s en la zona a −65 y robustez (−62 / −68); por TRAMO (20–40, 40–66, 66–100, 100–150 µm): sodio disponible en reposo; bajo un escalón de
// +100 pA en el soma (s1/s2 congeladas; m, h y potasios en equilibrio) desde −65 y desde −45,3 (manera b): voltaje del tramo, m³∞ y corriente de sodio
// «regenerativa» g_disp·m³∞·(E_Na − V) en pA; pliegue convergido con la s congelada desde −65; estabilidad a −45,3 (R efectiva) y corriente b.
// Además exporta, para la transferencia en frecuencia (m3_f2_transf.py), la conductancia de cada compartimento (fuga + pendiente de los canales a −65).
// Variantes: TEH1 (v2), (i) Wang, (ii) V½ {−49,5; −44,5; −39,5} × g_Na {30; 60; 120}, (iv) Wang + KCNQ {0,8; 1,2; 1,6} en zona y cuerpo,
// y la prueba de quitar y poner del SODIO CERCANO: el mismo g_Na total solo en 20–66 µm (zona_banda_um) con s∞ −49,5 y con TEH1.
// Uso: nice timeout 1500 node ingenieria/m3_f2_tabla_f1.js
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js'), r = (x, d = 2) => +(+x).toFixed(d)
const V6 = require(path.join(__dirname, '..', 'nucleo_v6', 'v6.js')), F3 = V6.F3
const base = require(path.join(__dirname, '..', 'candidatos', 'f1s_margen', 'parametros.json')).valores
const TRAMOS = [[20, 40], [40, 66], [66, 100], [100, 150]], ENa = 45
const mInf3 = V => 1 / (1 + Math.exp(-(V + 25) / 4.3))   // g∞ = m∞³ (O'Dowd −25/4,3)

function celula(cambios, { kcnq = 0, gNaTotal = null } = {}) {
  const v = { ...base, ...cambios }, T = V6.tablaV6(v, { contexto: '3c' })
  if (kcnq > 0) { T.densidades_nSporPF.siz.kcnq = kcnq; T.densidades_nSporPF.cuerpo.kcnq = kcnq }
  let P = F3.rPasivaV6(T).P
  if (gNaTotal !== null) {   // mismo g_Na total que la zona completa: escalar la densidad de la banda
    const M0 = F3.compilarModelo(P); let g = 0; for (const I of M0.inst) if (I.nombre === 'para') g += I.g
    const Q = JSON.parse(JSON.stringify(P)); Q._variantes = P._variantes; Q._P_usado = P._P_usado; const f = gNaTotal / g; Q.densidades_nSporPF.siz.para *= f; Q.densidades_nSporPF.siz.shab *= f   // Kdr atado (2,5·g_Na): mismo total
    P = F3.rPasivaV6(Q).P }
  const M = F3.compilarModelo(P), N = new F3.Neurona(M, { dt: 0.05, dtSub: 0.025 }), S = E.solver(M, N)
  return { M, N, S }
}
function barre(S, fr, Vd, I0, V0) { let Vp = null, Vpp = null, prev = null
  for (let v = Vd; v <= -5; v += 0.1) { const g = Vp && Vpp ? Float64Array.from(Vp, (x, k) => 2 * x - Vpp[k]) : (Vp || V0)
    const q = S.resolver({ Vs: v, fr, V0: g }); if (!(q.residuo < 1e-6)) return { pliegue: null, no_converge_desde: r(v) }
    if (prev && q.Is < prev.Is) return { pliegue: r(prev.v), necesario_pA: r(prev.Is - I0, 1) }
    Vpp = Vp; Vp = q.V; prev = { v, Is: q.Is } }
  return { pliegue: 'no hasta −5' } }
function porTramo(M, S, Vref, fr, Vesc) {   // disponible en reposo (Vref) y, si Vesc, voltaje, m³∞ y corriente regenerativa bajo el escalón
  return TRAMOS.map(([a, b]) => { let g = 0, gd = 0, gdE = 0, v0 = 0, v1 = 0, n = 0, Ireg = 0
    M.inst.forEach((I, q) => { if (I.nombre !== 'para') return; const d = M.arbol.comps[I.k].dist_um; if (d < a || d >= b) return
      const G = I.ch.gates, j = nm => G.findIndex(x => x.nombre === nm), hs = V => G[j('h')].inf(V) * (0.81 * (fr ? fr[q][j('s1')] : G[j('s1')].inf(V)) + 0.19 * (fr ? fr[q][j('s2')] : G[j('s2')].inf(V)))
      g += I.g; gd += I.g * hs(Vref[I.k]); v0 += Vref[I.k]; n++
      if (Vesc) { const V = Vesc[I.k], ge = I.g * hs(V); gdE += ge; v1 += V; Ireg += ge * mInf3(V) * (ENa - V) } })
    const o = { tramo: `${a}–${b}`, gNa_nS: r(g, 0), disp_nS: r(gd, 1) }
    if (Vesc && n) Object.assign(o, { V_esc: r(v1 / n, 1), sube_mV: r((v1 - v0) / n, 1), Ireg_pA: r(Ireg, 1) })
    return o }) }
function fila(nombre, cambios, opc = {}) {
  const t0 = Date.now(), { M, N, S } = celula(cambios, opc)
  const Rp = (I0, V0) => { const u = S.resolver({ Iinj: I0 + 1, V0 }), d = S.resolver({ Iinj: I0 - 1, V0 }); return r((u.V[0] - d.V[0]) / 2 * 1000, 0) }
  const disp = Vs => S.dispZona(S.resolver({ Vs, V0: N.Vreposo }).V).hs
  const d65 = disp(-65), q45 = S.resolver({ Vs: -45.3, V0: N.Vreposo }), Ib = q45.Is
  const fr65 = S.congelar(N.Vreposo, { para: ['s1', 's2'] }), fr45 = S.congelar(q45.V, { para: ['s1', 's2'] })
  const e65 = S.resolver({ Iinj: 100, fr: fr65, V0: N.Vreposo }), e45 = S.resolver({ Iinj: Ib + 100, fr: fr45, V0: q45.V })
  const R45 = Rp(Ib, q45.V), pl = barre(S, fr65, -65, 0, N.Vreposo)
  let gNa = 0; for (const I of M.inst) if (I.nombre === 'para') gNa += I.g
  const o = { opcion: nombre, gNa_total_nS: r(gNa, 0), R_65: Rp(0, N.Vreposo), hs_zona_65: r(d65, 3), robustez_pct: `${r(100 * (disp(-62) / d65 - 1), 1)} / ${r(100 * (disp(-68) / d65 - 1), 1)}`,
    I_b_45: r(Ib, 1), R_45: R45, estable_45: R45 > 0, pliegue_s_desde_65: pl.pliegue === 'no hasta −5' ? 'no' : pl.pliegue === null ? `no converge desde ${pl.no_converge_desde}` : `${pl.pliegue} mV, +${pl.necesario_pA} pA`,
    escalon100_desde65: { soma: r(e65.V[0], 1), residuo: +e65.residuo.toExponential(0), tramos: porTramo(M, S, N.Vreposo, fr65, e65.V) },
    escalon100_desde45b: { soma: r(e45.V[0], 1), residuo: +e45.residuo.toExponential(0), tramos: porTramo(M, S, q45.V, fr45, e45.V) }, s: r((Date.now() - t0) / 1000, 1) }
  o.Ireg_total_desde65 = r(o.escalon100_desde65.tramos.reduce((a, x) => a + (x.Ireg_pA || 0), 0), 1)
  o.Ireg_total_desde45 = r(o.escalon100_desde45b.tramos.reduce((a, x) => a + (x.Ireg_pA || 0), 0), 1)
  console.log(JSON.stringify({ ...o, escalon100_desde65: undefined, escalon100_desde45b: undefined }))
  console.log('   desde −65:', o.escalon100_desde65.tramos.map(x => `${x.tramo}: ${x.disp_nS} nS, ${x.V_esc} mV, ${x.Ireg_pA} pA`).join(' | '))
  console.log('   desde −45:', o.escalon100_desde45b.tramos.map(x => `${x.tramo}: ${x.disp_nS} nS, ${x.V_esc} mV, ${x.Ireg_pA} pA`).join(' | '))
  return { o, M, N, S } }

const SOLO = process.env.SOLO || null
const out = { membrana: 'F1-S en margen (candidatos/f1s_margen: Rm 1,0 / 50)', filas: [] }
const teh = fila('TEH1 (v2)', { para_s: 'TEH1' }); out.filas.push(teh.o)
if (SOLO !== 'cercano') {
// conductancias para la transferencia en frecuencia (fuga + pendiente de los canales en −65) de la membrana F1 y de la v2
{ const exp = (M, N, S) => ({ gL: Array.from(M.gL), gch: Array.from({ length: M.nc }, (_, k) => (S.Ich(k, N.Vreposo[k] + 0.01, null) - S.Ich(k, N.Vreposo[k] - 0.01, null)) / 0.02) })
  const v2 = E.hacerCelula(E.CANDS[0]), Sv2 = E.solver(v2.M, v2.N)
  out.transf_in = { f1: exp(teh.M, teh.N, teh.S), v2: exp(v2.M, v2.N, Sv2) } }
for (const [vh, ds] of [[-49.5, -5], [-44.5, 0], [-39.5, 5]]) for (const g of [30, 60, 120])
  out.filas.push(fila(`(ii) V½ ${vh}, g_Na ${g}${vh === -44.5 && g === 60 ? ' = (i)' : ''}`, { para_s: 'Wang', para_ds_mV: ds, gNa_nSpF: g, gKdr_nSpF: 2.5 * g }).o)
for (const k of [0.8, 1.2, 1.6]) out.filas.push(fila(`(iv) Wang + KCNQ ${k} nS/pF`, { para_s: 'Wang' }, { kcnq: k }).o)
} else out.transf_in = JSON.parse(fs.readFileSync(path.join(__dirname, 'm3_f2_tabla_f1.json'), 'utf8')).transf_in
const gZona = teh.o.gNa_total_nS
out.filas.push(fila('sodio CERCANO (20–66 µm, mismo g_Na total), V½ −49,5', { para_s: 'Wang', para_ds_mV: -5, zona_banda_um: [20, 66.5] }, { gNaTotal: gZona }).o)
out.filas.push(fila('sodio CERCANO (20–66 µm, mismo g_Na total), TEH1', { para_s: 'TEH1', zona_banda_um: [20, 66.5] }, { gNaTotal: gZona }).o)
if (SOLO === 'cercano') { const prev = JSON.parse(fs.readFileSync(path.join(__dirname, 'm3_f2_tabla_f1.json'), 'utf8')); prev.filas = prev.filas.filter(x => !/CERCANO/.test(x.opcion)).concat(out.filas.filter(x => /CERCANO/.test(x.opcion))); fs.writeFileSync(path.join(__dirname, 'm3_f2_tabla_f1.json'), JSON.stringify(prev, null, 1)) }
else fs.writeFileSync(path.join(__dirname, 'm3_f2_tabla_f1.json'), JSON.stringify(out, null, 1))
