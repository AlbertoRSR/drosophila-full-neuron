// Candidato v6c_R200_na120_k300: la V6 con los «valores» de su parametros.json. Usa el MISMO v6.js que la 3C (../v6/v6.js; unificado 27/11, técnico):
// antes llevaba su propia copia de v6.js (solo le faltaban opciones nuevas apagadas; tablas compiladas idénticas, comprobado).
'use strict'
const base = require(require('path').join(__dirname, '..', 'v6', 'full.js'))
module.exports = { ...base, nombre: 'v6c_R200_na120_k300' }
