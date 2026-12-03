// Candidato V6-TEH1 (diagnóstico, PLAN-2 P2-45; biologia-v6.md §6.1): la misma V6 con Para + TEH1 de Wang 2013 (h∞ −51,7/5, s∞ −60,2/5,
// activación −41,1/4,6). Solo cambian los «valores» de parametros.json.
'use strict'
const base = require(require('path').join(__dirname, '..', 'v6', 'full.js'))
module.exports = { ...base, nombre: 'v6-teh1' }
