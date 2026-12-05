// informes/3b/recuentos-cuentas/k_honrado.js — matemático (M3B-37). Copia los archivos de rasgos de la F3 para el ANEXO informativo de elegir.js,
// con el k HONRADO de cada candidato (recuentos-f2-A/B/C.md: A2 11, B-sinJ4 10, C 13) y la marca «calibración, no validación».
// No toca los modelos ni el examen congelado; solo escribe *_anexo.json junto a los originales.
// Uso: node informes/3b/recuentos-cuentas/k_honrado.js banco/registros/m3b/rasgos_<x>_<fecha>.json …
'use strict'
const fs = require('fs'), path = require('path')
const K = { 'full-A2': 11, 'full-B-sinJ4': 10, 'full-C': 13 }
for (const f of process.argv.slice(2)) {
  const r = JSON.parse(fs.readFileSync(f, 'utf8'))
  if (K[r.candidato] !== undefined) { r.numeros_libres_declarado = r.numeros_libres; r.numeros_libres = K[r.candidato]; r.rotulo = 'calibración, no validación (k honrado, informes/3b/recuentos-f2-*.md)'; r.fuera_de_concurso = false }
  const o = f.replace(/\.json$/, '_anexo.json'); fs.writeFileSync(o, JSON.stringify(r, null, 1)); console.log('ESCRITO ' + o + (K[r.candidato] ? ` k=${K[r.candidato]}` : ' (control)'))
}
