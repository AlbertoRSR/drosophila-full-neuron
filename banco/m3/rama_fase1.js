// banco/m3/rama_fase1.js — DECISIÓN DE RAMA DE LA FASE 1 (MISION §3 1.1 y §9 / M3-03), firmada por el matemático. No simula.
// Lee los B-fiel de la 1.1 (banco/resultados/f2c_bfiel_*_elegir_*.json), aplica ramaFase1() y rasgosM3() (banco/f3/puntuacion_directa.js) y escribe
// banco/registros/m3/rama_fase1_<fecha>.json con la orden, el commit, la huella de cada archivo y el veredicto. La rama:
//   PASA (→ 2A) si el finalista O V9-A pasa en al menos UNA condición (manera × corriente del protocolo); si alguna queda SIN DECIDIR → 3 semillas más;
//   si no → NO PASA (→ 2B). Wang es control: solo informa.
// Uso (el revisor): node banco/m3/rama_fase1.js [--patron <regex>]
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process')
const E = path.join(__dirname, '..', '..'), P = require(path.join(E, 'banco', 'f3', 'puntuacion_directa.js'))
const arg = process.argv.slice(2), re = new RegExp(arg.includes('--patron') ? arg[arg.indexOf('--patron') + 1] : '^f2c_bfiel_.*_elegir_.*\\.json$'), R = path.join(E, 'banco', 'resultados')
const filas = []
for (const f of fs.readdirSync(R).filter(f => re.test(f)).sort()) { const txt = fs.readFileSync(path.join(R, f)), j = JSON.parse(txt), DUR = j.duracion_escalon_s
  if (j.version_prueba !== 'fiel') continue
  const r = P.ramaFase1(j.semillas, { DUR }), m = P.rasgosM3(j.semillas, { DUR, version: 'fiel' })
  const cand = /wang/.test(f) ? 'Wang (control)' : /v9a/.test(f) ? 'V9-A' : 'finalista'
  filas.push({ archivo: f, sha256: crypto.createHash('sha256').update(txt).digest('hex'), candidato: cand, manera: j.manera, corriente_pA: j.corriente_escalon_pA, DUR, semillas: r.lista_semillas,
    disparos: r.disparos, R1: r.R1, R4: r.R4, R6: r.R6, R7: r.R7, veredicto: r.veredicto, R2_partida: m.R.R2, R8_meseta: m.R.R8, exceso_B: m.exceso_B,
    disparos_rampa: j.semillas.map(s => (s.disparos_rampa || []).length), disparos_espera: j.semillas.map(s => (s.disparos_espera || []).length), R_efectiva_MOhm: j.semillas.map(s => s.R_efectiva_MOhm) }) }
const teh1 = filas.filter(x => x.candidato !== 'Wang (control)')
const rama = teh1.some(x => x.veredicto === 'PASA') ? 'PASA → Fase 2A' : teh1.some(x => x.veredicto === 'SIN DECIDIR') ? 'SIN DECIDIR → 3 semillas más en las condiciones SIN DECIDIR' : 'NO PASA → Fase 2B'
let commit = null; try { commit = execSync('git rev-parse HEAD', { cwd: E }).toString().trim() } catch { }
const d = new Date(), z = x => String(x).padStart(2, '0'), sello = `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`
const sal = path.join(E, 'banco', 'registros', 'm3', `rama_fase1_${sello}.json`)
fs.writeFileSync(sal, JSON.stringify({ fecha: d.toISOString(), orden: 'node banco/m3/rama_fase1.js ' + arg.join(' '), commit, firma: 'matemático', condiciones_TEH1: teh1.length, rama, filas }, null, 1))
for (const x of filas) console.log(`${x.candidato.padEnd(15)} ${String(x.manera).padEnd(9)} ${String(x.corriente_pA).padStart(3)} pA ${x.DUR} s · disparos ${x.disparos.join('/')} · R1 ${x.R1 ? 'sí' : 'no'} · R4 ${x.R4.estado} · R6 ${x.R6.estado} · R7 ${x.R7.cumplen}/${x.R7.de} ${x.R7.estado} → ${x.veredicto}`)
console.log(`\nRAMA (${teh1.length} condiciones TEH1): ${rama}\n→ ${path.relative(E, sal)}`)
