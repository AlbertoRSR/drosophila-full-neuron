// motor2/pruebas/seki_b1.js (técnico, 23/11/2026; PLAN §14.18): umbral y anchura de Seki de un punto P 0 con full2 ARREGLADO (estacionario con residuo comprobado).
//   Mismo camino que banco/f2/d7.js: célula de la 3C con rPasivaPara 'protocolo' (A 3) → celulaSeki → sekiUmbral. Uso: PUNTO=d7_<h>_<ka>_0_<tau>_<s>_<gNa>_<gKdr>
//   Dice además de qué estado ARRANCA la simulación de Seki: sekiUmbral usa sola() = crearSola, que empieza en n.reposo() (reposo LIBRE), y luego 8 s con Ih.
'use strict'
const L = require('../../banco/f2/f2lib.js'), [, h, ka, P, tau, s, gNa, gKdr] = process.env.PUNTO.split('_')
const combo = { h, ka: +ka, P: 0, tau: +tau, s }, c3 = L.celula3C(combo, { gNa: +gNa, gKdr: +gKdr, A: 3 }, 50, [], 'protocolo')
if (c3.imposible) { console.log('SEKI ' + JSON.stringify({ punto: process.env.PUNTO, imposible: c3.imposible })); return }
const Ps = L.celulaSeki(c3), S0 = L.F2.crearSola(Ps, { dt: 0.05 }), rep = S0.reposoV(), res = S0.neurona.residuoEstacionario
const sk = L.sekiUmbral(Ps)
console.log('SEKI ' + JSON.stringify({ punto: process.env.PUNTO, full2: L.SHAS().full2.slice(0, 8), pasivo: { via: c3.info && c3.info.via, Rsello: c3.Rsello, union: c3.union_nS, disparosQuitados: c3.disparosQuitados }, arranqueSeki: { reposoLibre_mV: rep.map(x => +x.toFixed(2)), residuo_pA: res }, umbral: sk.umbral, anchura: sk.anchura, I: sk.I, Ih: sk.Ih, vBase: sk.vBase }))
