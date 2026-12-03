// motor3/banco3.js — ADAPTADOR: corre los bancos de motor2 (banco/f2/*.js, que usan banco/f2/f2lib.js) con el MOTOR 3 sin tocarlos. Ingeniero, 23/11/2026.
// Uso: turno.sh motor3/banco3.js SCRIPT=banco/f2/d7.js H=… KA=… (las mismas variables que el banco)
// Qué hace: (1) pone motor3/full3.js en lugar de motor2/full2.js en la caché de require (f2lib lo carga por esa ruta); (2) añade el bloque motor3 a la tabla
//   (full3.cargarTabla); (3) SHAS() registra full3.js, el árbol y parametros-full3.json; (4) las salidas y mallas van a nombres con prefijo m3_
//   (banco/resultados/m3_f2_…, banco/f2/mallas/m3_f2_malla_…) para no pisar las de motor2. Variantes del motor 3: M3_VARIANTES=m3_solo_tronco,m3_Ri103 (se
//   añaden a EXTRA del banco, que aplicarVariantes ya admite). Lo que f2lib llama «unión» es, en el motor 3, τ de la fuga (ms): ver full3.rPasivaPara.
'use strict'
const path = require('path'), fs = require('fs'), crypto = require('crypto'), E = path.join(__dirname, '..')
const F3 = require('./full3.js'); require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'full2', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
if (process.env.RUIDO3 === 'sinaptico') process.env.M3_VARIANTES = [process.env.M3_VARIANTES, 'm3_ruido_sinaptico'].filter(Boolean).join(',')   // ronda 5: ruido de conductancia en las ramas
if (process.env.M3_VARIANTES) process.env.EXTRA = [process.env.EXTRA, process.env.M3_VARIANTES].filter(Boolean).join(',')
const re = p => (typeof p === 'string' ? p.replace(/([\\/])resultados([\\/])f2/, '$1resultados$2m3_f2').replace(/([\\/])mallas([\\/])f2_malla/, '$1mallas$2m3_f2_malla') : p)
for (const fn of ['writeFileSync', 'readFileSync', 'existsSync']) { const o = fs[fn].bind(fs); fs[fn] = (p, ...r) => o(re(p), ...r) }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'), S0 = L.SHAS
if (process.env.RUIDO3 === 'sinaptico') require('./ruido3.js').instalar(L)   // sustituye corre3C, reposo, ruidoD6 y calibrarEN (cadena.js y d7.js los llaman por L.*)
L.SHAS = () => ({ ...S0(), motor: 'motor3', ruido3: process.env.RUIDO3 === 'sinaptico' ? sha(path.join(__dirname, 'ruido3.js')) : null, full3: sha(path.join(__dirname, 'full3.js')), arbol: sha(path.join(__dirname, 'arbol-7178.json')), parametros_full3: sha(path.join(__dirname, 'parametros-full3.json')), m3_variantes: process.env.M3_VARIANTES || null })
const S = process.env.SCRIPT; if (!S) throw new Error('banco3: falta SCRIPT=banco/f2/<script>.js')
require(path.resolve(E, S))
