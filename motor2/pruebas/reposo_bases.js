// motor2/pruebas/reposo_bases.js (técnico, 23/11/2026): reposo propio de las bases B1 y B2 (etapa 0 de la fase 3) con el estacionario arreglado, y 5 s sueltas desde él
'use strict'
const { F2, cabecera } = require('./comun.js'); cabecera('REPOSO de B1/B2')
const T0 = F2.cargarTabla(), bases = { B1: { h: 'Ping', ka: 5, tau: 1500, s: 'TEH1', gNa: 181.019, gK: 30 }, B2: { h: 'Ping', ka: 3.5, tau: 3580, s: 'TEH1', gNa: 256, gK: 0.1 } }
for (const [bn, b] of Object.entries(bases)) { const dens = { cuerpo: { kca_A: 3 / 15.94 }, siz: { para: b.gNa, shab: b.gK, kca_A: 3 / 15.94 } }
  let T = F2.aplicarVariantes({ ...T0, variantes: { ...T0.variantes, d: { parche: { densidades_nSporPF: dens } } } }, ['EK_3C', 'd']); T = F2.variantePara(T, { h: b.h, ka: b.ka, P: 0, s: b.s, tauLenta_ms: b.tau })
  const r = F2.rPasivaPara(T, { Vantes: -45.3, dV: 21.75, Ipaso: 50, Esello: 0, medida: 'estacionario' }), S = F2.crearSola(r.P, { dt: 0.05 }); let sp = 0; S.onSpike(() => sp++)
  const v0 = S.reposoV(), tr = []; for (let q = 0; q < 5; q++) { S.run(1000); tr.push(S.v(0).toFixed(2)) }
  console.log(`${bn}: reposo ${v0.map(x => x.toFixed(2)).join(' / ')} mV (residuo ${S.neurona.residuoEstacionario.toExponential(1)} pA) · suelta 5 s: disparos ${sp}, cuerpo cada 1 s ${tr.join(' · ')} mV`) }
