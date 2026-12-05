// banco/m3b/pruebas/puerta.js — PRUEBA DE LA PUERTA DE LA COMPROBACIÓN (misión 3 bis, 0.6; técnico, 04/12/2026). No simula nada: solo lógica,
// en un arenero (carpeta temporal con un examen de mentira). Ligero: node banco/m3b/pruebas/puerta.js → «TODO OK» y código 0.
'use strict'
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..', '..'), PU = require(path.join(EQ, 'banco', 'm3b', 'puerta.js'))
const R = fs.mkdtempSync(path.join(os.tmpdir(), 'puerta-')), M3B = path.join(R, 'banco', 'm3b'); fs.mkdirSync(M3B, { recursive: true })
const sha = t => crypto.createHash('sha256').update(t).digest('hex')
let fallos = 0
const caso = (txt, esperado, a) => { const r = PU.permitido({ raiz: R, env: {}, ...a }); const ok = r.ok === esperado; if (!ok) fallos++
  console.log(`${ok ? '  OK   ' : '  FALLA'} ${txt}: ${r.ok ? 'se puede' : 'NO'} (${r.motivo})`) }
const v3 = { nombre: 'full-v3', carpeta: 'modelos/full-v3', control: true }, candA = { nombre: 'a1', carpeta: 'modelos/a1', control: false }
caso('andamiaje con semilla 9001', true, { bloque: 'andamiaje', semillas: [9001], modelo: candA })
caso('ajuste de un candidato', true, { bloque: 'ajuste', semillas: [7], modelo: candA })
caso('semilla 125 fuera de la comprobación', false, { bloque: 'andamiaje', semillas: [125], modelo: candA })
caso('bloque B sobre el control SIN examen congelado', false, { bloque: 'B', semillas: [1], modelo: v3 })
fs.writeFileSync(path.join(M3B, 'juicio.js'), '// juicio de mentira\n')
fs.writeFileSync(path.join(M3B, 'examen-3b.json'), JSON.stringify({ etiqueta: 'examen-3b', commit: 'abc', archivos: { 'banco/m3b/juicio.js': sha('// juicio de mentira\n') } }))
caso('bloque B sobre el control con el examen congelado (Fase 1)', true, { bloque: 'B', semillas: [1], modelo: v3 })
caso('bloque A sobre la LN genérica (control)', true, { bloque: 'A', semillas: [3], modelo: { nombre: 'ln-generica', carpeta: 'modelos/ln-generica', control: true } })
caso('bloque B sobre el control con semilla 125 sin FASE=3', false, { bloque: 'B', semillas: [125], modelo: v3 })
caso('bloque S sobre un CANDIDATO sin FASE=3', false, { bloque: 'S', semillas: [1], modelo: candA })
caso('bloque S sobre un candidato con FASE=3 y SIN orden', false, { bloque: 'S', semillas: [121], modelo: candA, env: { FASE: '3' } })
fs.writeFileSync(path.join(M3B, 'ORDEN-FASE3.json'), JSON.stringify({ ok_revisor: 'informes/3b/revision-candidatos.md', candidatos: ['modelos/a1'], maquina: 'servercasa', firmado: 'director', fecha: '2026-12-20', examen_3b: 'abc' }))
caso('candidato en la orden, FASE=3, en servercasa', true, { bloque: 'S', semillas: [121], modelo: candA, env: { FASE: '3' }, maquina: 'servercasa' })
caso('candidato en la orden, FASE=3, pero en el PC', false, { bloque: 'S', semillas: [121], modelo: candA, env: { FASE: '3' }, maquina: 'PC' })
caso('candidato que NO está en la orden', false, { bloque: 'S', semillas: [121], modelo: { nombre: 'b9', carpeta: 'modelos/b9' }, env: { FASE: '3' }, maquina: 'servercasa' })
fs.writeFileSync(path.join(M3B, 'juicio.js'), '// juicio de mentira, CAMBIADO\n')
caso('examen cambiado después de congelarlo', false, { bloque: 'B', semillas: [1], modelo: v3 })
// y en el equipo de verdad, hoy: ningún bloque de comprobación puede correr (el examen no está congelado)
const hoy = PU.permitido({ bloque: 'B', semillas: [1], modelo: v3 }); if (hoy.ok && !fs.existsSync(path.join(EQ, 'banco', 'm3b', 'examen-3b.json'))) fallos++
console.log(`  equipo/ hoy: bloque B sobre full-v3 → ${hoy.ok ? 'se puede' : 'NO'} (${hoy.motivo})`)
fs.rmSync(R, { recursive: true, force: true })
console.log('RESULTADO:', fallos ? `${fallos} FALLOS` : 'TODO OK'); process.exitCode = fallos ? 1 : 0
