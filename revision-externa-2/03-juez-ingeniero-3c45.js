// 03-juez-ingeniero-3c45.js — juez ingeniero, 2.ª revisión externa (28/11/2026). SOLO LECTURA del modelo; una sola célula, sin ruido.
// ESTADO: NO EJECUTADO. En el servidor, montar la célula y simular 1 s no terminó en 120 s; se deja como propuesta para el PC (por banco/turno.sh).
// La Full ENTREGADA (entrega/full-v2/parametros.json, contexto '3c') con el escalón de la 3C desde dos estados de partida:
//   A) desde su reposo (−65 mV), como la puntúa el equipo (ΔV);
//   B) llevada antes a −45,3 mV (el voltaje real antes del escalón en la 3C) con corriente continua durante HOLD_S segundos.
// En los dos se añade la misma corriente I_PASO (pA) durante PASO_S segundos y se cuentan disparos y voltajes.
// Uso: nice timeout 300 node revision-externa-2/03-juez-ingeniero-3c45.js [I_PASO=117] [HOLD_S=12] [PASO_S=3]
'use strict'
const path = require('path'), EQ = path.join(__dirname, '..')
const V6 = require(path.join(EQ, 'entrega/full-v2/candidatos/v6/v6.js'))
const v = require(path.join(EQ, 'entrega/full-v2/parametros.json')).valores
const I_PASO = +(process.argv[2] || 117), HOLD_S = +(process.argv[3] || 12), PASO_S = +(process.argv[4] || 3)
const { P } = V6.celulaV6(v, { contexto: '3c' })
function corre(Ihold) {
  const S = V6.F3.crearSola(P, { dt: 0.05 }); const ts = []; S.onSpike((i, t) => ts.push(t))
  S.setCurrent(0, Ihold); S.run(HOLD_S * 1000); const t0 = HOLD_S * 1000
  const vPre = S.v(), dHold = ts.length
  S.setCurrent(0, Ihold + I_PASO); let vs = []
  for (let q = 0; q < PASO_S * 1000; q++) { S.run(1); vs.push(S.v()) }
  const tp = ts.filter(t => t > t0).map(t => +((t - t0) / 1000).toFixed(3))
  const sorted = [...vs].sort((a, b) => a - b)
  return { Ihold, vPre: +vPre.toFixed(2), disparos_en_mantenimiento: dHold, disparos_escalon: tp.length, primeros: tp.slice(0, 6), ultimo: tp[tp.length - 1] ?? null,
    v_mediana_escalon: +sorted[Math.floor(sorted.length / 2)].toFixed(2) }
}
const t0 = Date.now()
const A = corre(0); console.log('A desde el reposo:', JSON.stringify(A))
// corriente de mantenimiento para −45,3: dos tanteos lineales
let I1 = 100, r1 = corre(I1), I2 = I1 + (-45.3 - r1.vPre) / ((r1.vPre - A.vPre) / I1), r2 = corre(I2)
console.log('tanteo:', JSON.stringify(r1)); console.log('B desde −45 mV:', JSON.stringify(r2)); console.error('segundos', (Date.now() - t0) / 1000)
