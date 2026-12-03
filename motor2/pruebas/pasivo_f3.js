// motor2/pruebas/pasivo_f3.js (técnico, 23/11/2026; PLAN §14.2.5): rPasivaPara 'protocolo' en UN candidato de la fase 2 (mismos argumentos que banco/f2/d7.js).
//   Uso: banco/turno.sh motor2/pruebas/pasivo_f3.js H= KA= P= TAU= S= GNA= GKDR= [A=3] [INICIO=reposo|equilibrio]
//   → una línea RES: vía (newton | respaldo), sello, unión, medida, disparos, o el motivo de «sin solución». Tabla como banco/f2/f2lib.celula3C (EK de la 3C).
'use strict'
const L = require('../../banco/f2/f2lib.js'), env = process.env, t0 = Date.now()
const combo = { h: env.H, ka: +env.KA, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, inicio = env.INICIO || 'reposo'
let res
try { const T = L.tabla(combo, { gNa: +env.GNA, gKdr: +env.GKDR, A: +(env.A || 3) }, ['EK_3C']), r = L.F2.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'protocolo', protocolo: { inicio } })
  res = { via: r.via, inicio, Rsello: r.Rsello, union: r.union_nS, Vantes: r.Vantes_medida, dV: r.dV_medida, disparos: r.disparos, it: r.iteraciones } }
catch (e) { res = { inicio, imposible: e.message } }
console.log('RES ' + JSON.stringify({ combo, gNa: +env.GNA, gKdr: +env.GKDR, ...res, s: (Date.now() - t0) / 1000 }))
