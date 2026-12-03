// motor2/pruebas/reposo_p0.js (técnico, 23/11/2026): ¿en cuántos de los 395 puntos P 0 (fase 2) el reposo() VIEJO de full2.js no convergía? (residuo > 1e-6 pA)
//   Con el pasivo estacionario de cada punto (A 3, EK de la 3C). Compara con el reposo nuevo. Sin simular la dinámica (solo álgebra), pero va al PC por tamaño.
'use strict'
const fs = require('fs'), path = require('path'), N = require('../full2.js'), O = require('./full2_antes_est.js')
const lista = fs.readFileSync(path.join(__dirname, '..', 'pasivo_f3', 'todos_p0.txt'), 'utf8').split('\n').filter(Boolean), T0 = N.cargarTabla()
const resid = (n, V) => { const M = n.M, dp = n.depEq(V); let r = 0; for (let k = 0; k < M.nc; k++) { let I = -M.gL[k] * (V[k] - M.EL[k]) + (k > 0 ? M.gu[k - 1] * (V[k - 1] - V[k]) : 0) + (k < M.nc - 1 ? M.gu[k] * (V[k + 1] - V[k]) : 0); for (const S of M.inst) if (S.k === k) I -= n.corrienteEq(S, V[k], dp); r = Math.max(r, Math.abs(I)) } return r }
let malos = 0, n = 0; const out = []
for (const b of lista) { const [, h, ka, P, tau, s, gNa, gK] = b.split('_'), dens = { cuerpo: { kca_A: 3 / 15.94 }, siz: { para: +gNa, shab: +gK, kca_A: 3 / 15.94 } }
  let T = N.aplicarVariantes({ ...T0, variantes: { ...T0.variantes, d: { parche: { densidades_nSporPF: dens } } } }, ['EK_3C', 'd']); T = N.variantePara(T, { h, ka: +ka, P: 0, s, tauLenta_ms: +tau })
  let r; try { r = N.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'estacionario' }) } catch (e) { out.push(`${b}\tpasivo imposible`); continue }
  n++; const nv = new O.Neurona(O.compilarModelo(r.P), { dt: 0.05 }), rv = resid(nv, nv.Vreposo); let nn = null, err = ''
  try { nn = new N.Neurona(N.compilarModelo(r.P), { dt: 0.05 }) } catch (e) { err = e.message }
  if (rv > 1e-6) malos++
  out.push(`${b}\tviejo ${Array.from(nv.Vreposo, x => x.toFixed(2)).join('/')} residuo ${rv.toExponential(1)}\tnuevo ${nn ? Array.from(nn.Vreposo, x => x.toFixed(2)).join('/') : 'ERROR ' + err}`) }
console.log(out.join('\n')); console.log(`RESUMEN: ${n} puntos con pasivo estacionario; reposo viejo SIN converger en ${malos}`)
