// banco/m3b/congelar.js — CONGELA EL BANCO O EL EXAMEN (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §0.5–0.6 y §4.1).
// Escribe banco/m3b/<que>-3b.json con la sha256 de cada archivo y el commit del que salen (todos tienen que estar guardados en git y sin
// cambios), para que banco/m3b/puerta.js compruebe en cada corrida —también en el espejo del PC y de servercasa, sin git— que no han cambiado.
// Después: git add banco/m3b/<que>-3b.json && git commit … && git tag <que>-3b (la etiqueta apunta al commit que contiene el json).
//   node banco/m3b/congelar.js banco                 → la lista BANCO de abajo
//   node banco/m3b/congelar.js examen [archivos…]    → los archivos dados o, por defecto, juicio.js, elegir.js, tolerancias.json y
//                                                       banco/m3b/examen/** (los protocolos del examen) que existan
// Para cambiar algo congelado: se descongela por escrito (MISION §4.1: se vuelve a juzgar a todos y se apunta en §10) y se vuelve a congelar.
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process')
const EQ = path.join(__dirname, '..', '..')
const BANCO = ['banco/m3b/azar.js', 'banco/m3b/contrato.js', 'banco/m3b/puerta.js', 'banco/m3b/huellas.js', 'banco/m3b/aislada.js', 'banco/m3b/red.js',
  'banco/m3b/congelar.js', 'banco/m3b/copia_bruto.sh', 'banco/huella.js', 'banco/manifiesto.py', 'banco/turno.sh', 'banco/presupuesto.js',
  'remoto/remoto.py', 'remoto/puente_pc.py', 'remoto/trabajador_local.py', 'motor2/flybrain-real.js', 'entrega/full-v2/integrar.js',
  'motor2/datos_red/opciones_al.js']
const que = process.argv[2]
if (!['banco', 'examen'].includes(que)) { console.error('uso: node banco/m3b/congelar.js banco | examen [archivos…]'); process.exit(2) }
let lista = process.argv.slice(3)
if (que === 'banco') lista = BANCO
if (que === 'examen' && !lista.length) {
  lista = ['banco/m3b/juicio.js', 'banco/m3b/elegir.js', 'banco/m3b/tolerancias.json'].filter(f => fs.existsSync(path.join(EQ, f)))
  const d = path.join(EQ, 'banco', 'm3b', 'examen'); if (fs.existsSync(d)) { const rec = p => fs.readdirSync(p, { withFileTypes: true }).forEach(f => { const q = path.join(p, f.name); if (f.isDirectory()) rec(q); else lista.push(path.relative(EQ, q)) }); rec(d) }
}
if (!lista.length) { console.error('congelar: no hay archivos'); process.exit(2) }
const g = a => cp.execFileSync('git', ['-C', EQ, ...a], { encoding: 'utf8' }).trim()
const sucios = g(['status', '--porcelain', '--', ...lista]); if (sucios) { console.error('congelar: hay archivos sin guardar en git:\n' + sucios); process.exit(3) }
for (const f of lista) { try { g(['ls-files', '--error-unmatch', f]) } catch (e) { console.error('congelar: no está en git: ' + f); process.exit(3) } }
const archivos = Object.fromEntries(lista.sort().map(f => [f, crypto.createHash('sha256').update(fs.readFileSync(path.join(EQ, f))).digest('hex')]))
const out = { etiqueta: `${que}-3b`, commit: g(['rev-parse', 'HEAD']), fecha: new Date().toISOString(), quien: process.env.ROL || 'técnico', archivos,
  _que: `Huellas de ${que}-3b (banco/m3b/congelar.js). banco/m3b/puerta.js comprueba que no cambian. Descongelar = MISION §4.1.` }
fs.writeFileSync(path.join(EQ, 'banco', 'm3b', `${que}-3b.json`), JSON.stringify(out, null, 1) + '\n')
console.log(`banco/m3b/${que}-3b.json: ${lista.length} archivos del commit ${out.commit.slice(0, 12)}. Ahora: git add, commit y git tag ${que}-3b`)
