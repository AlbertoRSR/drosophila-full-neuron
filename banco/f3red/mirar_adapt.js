// Diagnóstico ligero (no simula): qué neuronas de la red tienen cada pieza de adaptación (A–F) y sus valores en las 8 Full. Para montar la Full de la fase 1 en la red.
const fs = require('fs'), zlib = require('zlib'), ML = '~/jarvis-hud/lab/motor/'
const ab = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }
const { leerAdapt, leerMembrana } = require('~/jarvis-hud/fly/fusion/ln/equipo/motor/flybrain-real.js')
const A = leerAdapt(ab(ML + 'adapt-fusion.bin.gz')), M = leerMembrana(ab(ML + 'membrana2-fusion.bin.gz'))
for (const [k, v] of Object.entries(A)) { const o = {}; for (const [q, x] of Object.entries(v)) { if (x && x.length > 100) { let nz = 0; for (const y of x) if (y) nz++; o[q] = `array ${x.length}, no nulos ${nz}, 7178=${x[7178]}` } else o[q] = x } console.log(k, JSON.stringify(o)) }
console.log('membrana 7178', ['R', 'C', 'C2', 'tau', 'V0', 'dist'].map(q => q + '=' + M[q][7178]).join(' '))
