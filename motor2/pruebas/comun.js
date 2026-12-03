// motor2/pruebas/comun.js — utilidades de las pruebas P0–P3 (técnico, 22/11/2026)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const D = path.join(__dirname, '..'), F2 = require(path.join(D, 'full2.js'))
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const tabla = () => F2.cargarTabla(path.join(D, 'parametros-full2.json'))
const juego = () => F2.aplicarVariantes({ ...tabla(), variantes: { juego: JSON.parse(fs.readFileSync(path.join(__dirname, 'juego_prueba.json'))) } }, ['juego'])
const cabecera = nom => { console.log(`${nom} · ${new Date().toISOString()} · full2.js sha256 ${sha(path.join(D, 'full2.js'))} · motor2/flybrain-real.js sha256 ${sha(path.join(D, 'flybrain-real.js'))} · tabla ${sha(path.join(D, 'parametros-full2.json')).slice(0, 12)}…`) }
function ou(seed, tau, sd) { let s = seed >>> 0, x = 0; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
  const g = () => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()) }
  return dt => { const e = Math.exp(-dt / tau); x = x * e + sd * Math.sqrt(1 - e * e) * g(); return x } }
module.exports = { F2, D, sha, tabla, juego, cabecera, ou }
