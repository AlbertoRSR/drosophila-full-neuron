// ingenieria/t1_lnB.js — (ingeniero, 27/11; revisor, revision2-propuesta-red.md) Sin simular: para cada LN (ALLN) de la copia, en el orden de la red,
// cuántas sinapsis recibe de las 4 LN2F_b (signo incluido). Sirve para separar, en la fase R de a4_bateria.js, las LN que reciben de la Full de las que no.
'use strict'
const fs = require('fs'), path = require('path'), EQ = path.join(__dirname, '..')
const { construirRed } = require(path.join(EQ, 'entrega', 'full-v2', 'integrar.js')), red = construirRed(path.join(EQ, 'motor2', 'flybrain-real.js'))
const { sub, cl, tp, n, rowptr, post, w } = red, tipo = k => String(tp[sub[k]] || '').replace(/"/g, '')
const B = red.fullTodas.filter(k => /lLN2F_b/.test(tipo(k))), recibe = new Float64Array(n)
for (const j of B) for (let e = rowptr[j]; e < rowptr[j + 1]; e++) recibe[post[e]] += w[e]
const L = []; for (let k = 0; k < n; k++) if (cl[sub[k]] === 'ALLN') L.push([tipo(k), sub[k], recibe[k]])
fs.writeFileSync(path.join(EQ, 'banco', 'resultados', `t1_lnB_${process.env.CORRIDA || Date.now()}.json`), JSON.stringify({ columnas: ['tipo', 'idx', 'sinapsis_desde_LN2F_b'], filas: L }))
console.log('LN', L.length, 'reciben de LN2F_b', L.filter(x => x[2] !== 0).length)
