// V9-A (ingeniero, 27/11): parámetros del finalista v6t_R200_na60_k150 + para_uso. CORREGIDO 27/11 23:00: usa candidatos/v6/full.js (v6.js NUEVO,
// con usoSodio); antes reutilizaba la carpeta v6t_R200_na60_k150, que lleva una copia VIEJA de v6.js sin la pieza A (en la red la pieza no se aplicaba).
'use strict'
const base = require('../../../entrega/full-v2/candidatos/v6/full.js')
module.exports = { ...base, nombre: 'v9a_K100_t230' }
