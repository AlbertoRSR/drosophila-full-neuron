// H13 (copia de h12_plan.js), planificador ligero (banco, 22/11/2026; reglas H12 v3 FINAL, orden 032518, criterio global 032237). Uso:
//   node banco/h13_plan.js d7   → una línea por corrida D7 pendiente: «combinación U A»
//   node banco/h13_plan.js base → una línea por corrida de la 3C pendiente: «combinación U A pA»
// Fase d7: A = margen de la regla v6d (banco/resultados/pob_eval.json, de node banco/pob_eval.js); para cada A del margen, umbral = bases (−60…−20, de 1 en 1)
//   cuya «base → efectivo de Seki» (tabla de la población, ΔI 8 pA, sin ruido; idéntica a banco_seki.js) cae en el margen PRINCIPAL de Seki Tabla 1
//   (−22,2 − 13,8 ± 3,95 → −39,95 … −32,05). Resumen en banco/registros/h13/margenes.txt.
// Fase base: (U, A) que pasan D7 con la regla v3b («cae dentro», 30 semillas, 50 pA) → 40, 50 y 60 pA.
const fs = require('fs'), d = __dirname + '/resultados/', R = __dirname + '/registros/h13/', fase = process.argv[2]
const combos = fs.readFileSync(__dirname + '/h13_combos.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split(' ')[0])
const DI1 = [-22.2 - 13.8 - 3.95, -22.2 - 13.8 + 3.95]
const ev = JSON.parse(fs.readFileSync(d + 'pob_eval.json', 'utf8')).res
const lineas = [], resumen = []
for (const n of combos) {
  const e = ev[n]; if (!e || e.filas.length < 10) { resumen.push(`${n}: población incompleta (${e ? e.filas.length : 0}/10)`); continue }
  const marg = []
  for (const A of e.margen) { const T = JSON.parse(fs.readFileSync(d + `pob_tabla_${n}_a${A}.json`, 'utf8')).filas
    const Us = T.filter(f => !isNaN(f.efectivo) && f.efectivo !== null && f.efectivo >= DI1[0] && f.efectivo <= DI1[1]).map(f => f.base); marg.push({ A, Us }) }
  resumen.push(`${n}: A mejor ${e.mejor}${e.borde ? ' (BORDE de la malla)' : ''} · margen A [${e.margen.join(', ')}] · umbral base por A: ${marg.map(m => `A ${m.A} → [${m.Us.join(', ')}]`).join(' · ')}`)
  for (const m of marg) for (const U of m.Us) {
    const et = `H13D7_${n}_u${-U}_a${m.A}`
    if (fase === 'd7') { if (!fs.existsSync(d + et + '.json')) lineas.push(`${n} ${U} ${m.A}`) }
    else if (fase === 'base') { if (!fs.existsSync(d + et + '.json')) { resumen.push(`  falta D7 ${et}`); continue }
      const t = JSON.parse(fs.readFileSync(d + et + '.json', 'utf8')).lecturas.vector.tabla.find(x => x.k === 'D7_primer')
      if (t.cumple) for (const P of [40, 50, 60]) if (!fs.existsSync(d + `H13base_${n}_u${-U}_a${m.A}_p${P}.json`)) lineas.push(`${n} ${U} ${m.A} ${P}`) }
  }
}
fs.writeFileSync(R + `plan_${fase}.txt`, lineas.join('\n') + (lineas.length ? '\n' : ''))
if (fase === 'd7') fs.writeFileSync(R + 'margenes.txt', resumen.join('\n') + '\n')
console.log(resumen.join('\n')); console.log(`\n${fase}: ${lineas.length} corridas pendientes → banco/registros/h13/plan_${fase}.txt`)
