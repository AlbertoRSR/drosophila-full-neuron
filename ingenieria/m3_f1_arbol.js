// ingenieria/m3_f1_arbol.js — F1 (Fase 2B, ingeniero, 28/11/2026). Exporta el árbol PASIVO de la célula v2 (motor 3, 283 compartimentos) para el cálculo
// lineal de ingenieria/m3_f1_pasivo.py: C (pF), conductancia axial con el padre (nS), padre, clase (cuerpo/siz/ramas), distancia al soma (µm), área (µm²),
// peso de sinapsis de entrada (FlyWire) y la fuga del modelo v2 (gL, nS; τ_fuga 26,5 ms). Sin simular. Uso: nice timeout 120 node ingenieria/m3_f1_arbol.js
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js')
const { M, N } = E.hacerCelula(E.CANDS[0]), S = E.solver(M, N)
// conductancia de pendiente de los canales en reposo (−65) por compartimento, para comprobar que «pasivo» es buena aproximación
const gch = new Float64Array(M.nc); for (let k = 0; k < M.nc; k++) gch[k] = (S.Ich(k, N.Vreposo[k] + 0.01, null) - S.Ich(k, N.Vreposo[k] - 0.01, null)) / 0.02
const out = { nota: 'árbol de la 7178 reducido (motor3), célula v2 contexto 3c', Ri_Ohm_cm: M.T3.motor3.Ri_Ohm_cm, Cm_uFcm2: M.T3.motor3.Cm_uFcm2,
  C_pF: Array.from(M.C), gax_nS: Array.from(M.gax), padre: Array.from(M.par), clase: M.clases, dist_um: M.arbol.comps.map(c => c.dist_um || 0),
  area_um2: M.arbol.comps.map(c => c.area_um2), wSin: Array.from(M.wSin), gL_v2_nS: Array.from(M.gL), gch_reposo_nS: Array.from(gch), kZona: Array.from(M.kZona),
  nombre: M.arbol.comps.map(c => c.nombre) }
fs.writeFileSync(path.join(__dirname, 'm3_f1_arbol.json'), JSON.stringify(out))
const sum = a => a.reduce((x, y) => x + y, 0)
console.log('nc', M.nc, 'C total', sum(out.C_pF).toFixed(1), 'pF', 'gL total', sum(out.gL_v2_nS).toFixed(2), 'nS', 'g canales reposo', sum(gch).toFixed(3), 'nS',
  'clases', JSON.stringify(Object.fromEntries(['cuerpo', 'siz', 'ramas'].map(c => [c, +sum(out.C_pF.filter((x, i) => out.clase[i] === c)).toFixed(1)]))))
