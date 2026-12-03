// Vuelve a puntuar un resultado guardado con la medida ACTUAL de la(s) real(es) (p. ej. tras corregir real_traza.json o real_vector.json) sin volver a simular. Ligero.
// Uso: node repuntuar.js resultados/<etiqueta>.json   (resultados viejos sin «lecturas»: se repuntúan con la lectura png)
const fs = require('fs'), B = require('./banco_full.js'), p = process.argv[2], j = JSON.parse(fs.readFileSync(p, 'utf8'))
const lect = j.lecturas || { png: { real: j.real, tabla: j.tabla, semillas: j.semillas } }
for (const [L, o] of Object.entries(lect)) { const R = B.LECT[L].real(); o.real = B.medir(R.cols, R.sp, R.off, B.LECT[L]); o.tabla = B.tabla(o.real, o.semillas, j.cfg, L)
  console.log(`— lectura ${L}`); for (const t of o.tabla) console.log(t.id, t.nom, t.real?.toFixed?.(2), t.media?.toFixed?.(2), t.p5?.toFixed?.(2), t.p95?.toFixed?.(2), t.cumple) }
const P = j.lecturas ? Object.keys(lect)[0] : 'png'; j.real = lect[P].real; j.tabla = lect[P].tabla; if (j.lecturas) j.lecturas = lect; j.repuntuado = new Date().toISOString()
fs.writeFileSync(p, JSON.stringify(j, null, 1))
