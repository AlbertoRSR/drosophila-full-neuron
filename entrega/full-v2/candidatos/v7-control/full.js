// Candidato V7-CONTROL: la misma V7 (../v7/full.js) con R 46 MΩ y τ 28 ms (medianas de Salman), control obligatorio (PLAN-2 P2-25).
'use strict'
const base = require(require('path').join(__dirname, '..', 'v7', 'full.js'))
module.exports = { ...base, nombre: 'v7-control' }
