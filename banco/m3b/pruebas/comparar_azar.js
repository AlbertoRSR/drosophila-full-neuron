// banco/m3b/pruebas/comparar_azar.js — compara dos resultados de igualdad_azar.js (PC y servercasa). Ligero (no simula): se corre a mano.
// Escribe banco/resultados/m3b/comparar_azar_<fecha>.json y dice IGUAL / DISTINTO por huella. Comprueba también que banco/m3b/huellas.js
// RECHAZA compararlos (son de máquinas distintas): así se ve que la comprobación de «una sola máquina» funciona.
// Uso: node banco/m3b/pruebas/comparar_azar.js <resultado_pc.json> <resultado_servercasa.json>
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..'), HU = require(path.join(EQ, 'banco', 'm3b', 'huellas.js'))
const [a, b] = process.argv.slice(2).map(f => JSON.parse(fs.readFileSync(f, 'utf8')))
const casos = {}; for (const k of Object.keys(a.huellas)) casos[k] = a.huellas[k] === b.huellas[k]
const ref = {}; for (const k of Object.keys(a.referencia_no_portable)) ref[k] = a.referencia_no_portable[k] === b.referencia_no_portable[k]
const hc = HU.comparables([a, b])
const out = { maquinas: [a.huella.maquina, b.huella.maquina], node: [a.huella.node, b.huella.node], semilla: [a.semilla, b.semilla], portable_igual: casos,
  todo_igual: Object.values(casos).every(Boolean), referencia_Math_igual: ref, huellas_js_rechaza_mezclar: !hc.ok && hc.motivos.some(m => /mezcla máquinas/.test(m)), motivos_huellas_js: hc.motivos,
  archivos: process.argv.slice(2).map(f => path.relative(EQ, f)) }
const nom = path.join(EQ, 'banco', 'resultados', 'm3b', `comparar_azar_${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}.json`)
fs.writeFileSync(nom, JSON.stringify(out, null, 1))
console.log(JSON.stringify(out, null, 1)); console.log((out.todo_igual ? 'IGUAL bit a bit' : 'DISTINTO') + ' → ' + path.relative(EQ, nom))
process.exitCode = out.todo_igual && out.huellas_js_rechaza_mezclar ? 0 : 1
