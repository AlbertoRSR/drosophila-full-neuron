// banco/m2/prueba_tolerancia.js — comprobación de la tolerancia del dato en rPasivaPara (técnico, 26/11/2026; PLAN-2 P2-15,
// informes/matematicas-tolerancias.md §5). Solo despeja el pasivo (no simula semillas) del finalista de la ronda 6.
// Uso: turno.sh motor3/banco3.js SCRIPT=banco/m2/prueba_tolerancia.js PASO=60 PASIVO_TOL=dato|vieja [GNA=60 GKDR=90 A=4]
// Valores por defecto = finalista 60/90 (banco/registros/fase3/final.md, ronda 6): r4 distal 200 µm, O'Dowd × Wang, g_r 4.
'use strict'
const L = require('../f2/f2lib.js'), env = process.env
const combo = { h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }   // r4 (ronda 6)
const dens = { gNa: +(env.GNA || 60), gKdr: +(env.GKDR || 90), A: +(env.A || 4) }
const PASO = +(env.PASO || 60), EXTRA = (env.EXTRA || 'm3_distal_200').split(',')
const t0 = Date.now(), c3 = L.celula3C(combo, dens, PASO, EXTRA, 'protocolo')
const r = c3.imposible ? { imposible: c3.imposible }
  : { Rsello: c3.Rsello, union_o_tau: c3.union_nS, via: c3.info.via, Vantes: c3.info.Vantes_medida, dV: c3.info.dV_medida,
    disparos: c3.info.disparos, tolerancia: c3.info.tolerancia }
console.log('MANIFIESTO ' + JSON.stringify({ corriente_pA: PASO, dens, tolerancia: env.PASIVO_TOL || 'vieja' }))
console.log('PASIVO ' + JSON.stringify({ PASO, dens, tol: env.PASIVO_TOL || 'vieja', ...r, segundos: (Date.now() - t0) / 1000 }))
