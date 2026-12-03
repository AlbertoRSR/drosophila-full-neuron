// motor3/pruebas/m5_montaje.js — pruebas de montaje de la ronda 5 (ingeniero, 23/11/2026). Simula la neurona → PC (turno.sh). Uso: PARTE=1 | 2 | 3
// 1: igualdad r5 = r4 (motor3/full3_r4.js = full3.js.bak-20261123-1443) bit a bit: todo apagado, y con m3_ruido_sinaptico encendido a ruido 0. Candidato r4.
// 2: primarias conductoras (×1 y ×0,5): pasivo estacionario a 40 y 50 pA, reposo libre; 3C sin ruido informativa si es posible.
// 3: ruido sináptico: calibración completa (ruido3.ruidoD6) con el candidato r4 + física + coste; y una 3C con ese ruido (5 semillas, informativa).
'use strict'
const path = require('path'), E = path.join(__dirname, '..', '..'), P = process.env.PARTE || '1'
const F3 = require('../full3.js'), R4 = P === '1' ? require('../full3_r4.js') : null
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
delete process.env.EN; const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const combo = { h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, dens = { gNa: 60, gKdr: 30, A: 1 }
const corre = (S, Rs, ms = 5000) => { let n = 0, mx = 0; S.onSpike(() => n++); for (let q = 0; q < ms; q++) { S.setCurrent(0, (q >= 2000 ? 50 : 0) + 1000 * (0 - S.v(0)) / Rs); S.run(1) } return n }
if (P === '1') { const T = L.tabla(combo, dens, ['EK_3C', 'm3_distal_200']); T.motor3.tau_fuga_ms = 167.1558508406937
  for (const conR of [false, true]) { const Ta = JSON.parse(JSON.stringify(T)); Ta._P_usado = T._P_usado; Ta._variantes = T._variantes; if (conR) Ta.motor3.ruido_sinaptico = { E_exc_mV: 0, E_inh_mV: -74, tipos: 'sinapsis-tipo-7178.json' }
    const Sa = F3.crearSola(Ta), Sb = R4.crearSola(JSON.parse(JSON.stringify(T))); let mx = 0, na = 0, nb = 0; Sa.onSpike(() => na++); Sb.onSpike(() => nb++)
    for (let q = 0; q < 5000; q++) { for (const S of [Sa, Sb]) { if (conR && S === Sa) S.setRuidoSinaptico(0, 0, 0); S.setCurrent(0, (q >= 2000 ? 50 : 0) + 1000 * (0 - S.v(0)) / 1283.95); S.run(1) } mx = Math.max(mx, Math.abs(Sa.v(0) - Sb.v(0)), Math.abs(Sa.vZona() - Sb.vZona())) }
    console.log(`M5-1 ${conR ? 'R encendido con ruido 0' : 'todo apagado'}: dif. máx. ${mx} mV · disparos ${na}/${nb} → ${mx === 0 && na === nb ? 'BIT A BIT ✓' : '✗'}`) } }
if (P === '2') for (const ex of [['m3_distal_200', 'm3_primarias_conductoras'], ['m3_distal_200', 'm3_primarias_conductoras', 'm3_conductoras_x05']]) for (const g of [60, 30]) {
  const T = L.tabla(combo, { ...dens, gNa: g }, ['EK_3C', ...ex]); let r50 = null
  for (const I of [40, 50]) { try { const r = F3.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: I, Esello: 0, medida: 'estacionario' }); if (I === 50) r50 = r; console.log(`M5-2 ${ex.slice(1).join('+')} g_Na ${g}: pasivo ${I} pA POSIBLE · sello ${f(r.Rsello / 1000)} GΩ · τ_fuga ${f(r.tau_fuga_ms, 0)} ms`) } catch (e) { console.log(`M5-2 ${ex.slice(1).join('+')} g_Na ${g}: pasivo ${I} pA IMPOSIBLE · ${e.message.slice(0, 120)}`) } }
  if (r50) { const S = F3.crearSola(r50.P), n = S.neurona; console.log(`   reposo libre ${f(n.Vreposo[0])} mV (residuo ${n.residuoEstacionario.toExponential(1)}); 3C sin ruido (informativa): ${corre(S, r50.Rsello)} disparos`) } }
if (P === '3') { require('../ruido3.js').instalar(L)
  const t0 = Date.now(), c3 = L.celula3C(combo, dens, 50, ['m3_distal_200', 'm3_ruido_sinaptico'], 'protocolo'); if (c3.imposible) { console.log('IMPOSIBLE', c3.imposible); process.exit(0) }
  console.log(`pasivo: sello ${f(c3.Rsello)} MΩ, τ_fuga ${f(c3.union_nS)} ms (${f((Date.now() - t0) / 1000, 0)} s)`)
  const u0 = process.cpuUsage(), w0 = Date.now(), rz = L.ruidoD6(c3, { paso: 50, dtSub: 0.025, equilibrio: true }), cpu = process.cpuUsage(u0)
  console.log(`M5-3 calibración: τ ${rz.taui} ms · θ ${rz.theta}° · σ_e ${f(rz.sigma_e_nS, 3)} nS · σ_i ${f(rz.sigma_i_nS, 3)} nS · χ² ${f(rz.chi2)} · D13 predicha ${f(rz.d13_segunda)} (real ${f(rz.real_D13)}) · borde τ ${rz.borde_tau} θ ${rz.borde_theta} · ${rz.fisico.veredicto} (fuga ramas ${f(rz.fisico.fuga_ramas_nS)} nS; 3σ_e ${f(rz.fisico.tres_sigma_e_nS)}, 3σ_i ${f(rz.fisico.tres_sigma_i_nS)}; peor compartimento ×${f(rz.fisico.peor_compartimento_cociente)}) · CPU ${f((cpu.user + cpu.system) / 1e6, 0)} s, pared ${f((Date.now() - w0) / 1000, 0)} s`)
  console.log('   malla (τ, θ, χ², D13 pred):', rz.filas.map(x => `${x.taui}/${x.theta}:${f(x.chi2, 1)}/${f(x.d13_pred)}`).join(' '))
  const sig = rz.sig * 1.71 / rz.real_sd, d = []; for (let s = 1; s <= 5; s++) { const o = L.corre3C(c3, { paso: 50, sig, taui: rz.taui, semilla: s, equilibrio: true }), m = L.medir3C(o); d.push([m.D10_total, m.D7_primer, m.D2_disp_antes, m.D6_sd, m.D13_sd_antes].map(x => f(x, 3))) }
  console.log('   3C con ese ruido (informativa; D10, D7, D2, D6 sd, D13 sd):', JSON.stringify(d)) }
