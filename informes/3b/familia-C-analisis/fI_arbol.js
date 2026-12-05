// Tasa de disparo con una conductancia excitadora constante en el ÁRBOL (E = 0 mV, como una sinapsis nicotínica), sin ruido, 1 s.
// Diagnóstico de J6 (full-C casi no responde al olor en la red). Uso: MODELO_C=modelos/full-C node fI_arbol.js
const A = require('./ajuste.js'), m = A.cargar(JSON.parse(process.argv[2] || '{}'))
const out = []
for (const g of [0, 1, 2, 4, 8, 16, 32, 64]) {
  const cel = m.mod.crearPoblacion([0], m.par, { dt: 0.1, dtSub: null, tausExc: [], tauInhI: 1 }).neus[0]
  let n = 0, n1 = 0, Vmax = -1e9, Vfin = 0
  for (let i = 0; i < 12000; i++) { const ent = { Iel: 0, nCond: i >= 2000 ? 1 : 0, cond: [g, 1e12, 0] }; const k = cel.paso(ent); if (i >= 2000) { n += k; if (i < 2500) n1 += k } ; if (i >= 2000) Vmax = Math.max(Vmax, cel.vRamas()); Vfin = cel.vRamas() }
  out.push(`g ${g} nS: ${n} disp/s (primeros 50 ms: ${n1}); V_árbol final ${Vfin.toFixed(1)}`)
}
console.log(process.env.MODELO_C || 'modelos/full-C'); console.log(out.join('\n'))
