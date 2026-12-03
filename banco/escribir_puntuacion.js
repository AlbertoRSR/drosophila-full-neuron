// Escribe banco/puntuacion.json (monitor del laboratorio: máx. 8 filas, con la lectura que PUNTÚA) y la tabla completa en markdown (salida estándar)
// a partir de resultados de banco_full.js; si un resultado trae las dos lecturas, salen las dos columnas (vectorial puntúa; png solo informa).
// Ligero (solo lee JSON): se puede correr con node directo.  Uso: node escribir_puntuacion.js resultados/<etiqueta>.json [otro.json ...]
const fs = require('fs'), path = require('path')
const rs = process.argv.slice(2).map(p => ({ p, j: JSON.parse(fs.readFileSync(p, 'utf8')) }))
const f = (x, d = 2) => (x === null || x === undefined || isNaN(x)) ? '—' : (+x).toFixed(d).replace('.', ',')
const mk = c => c === null ? '—' : c ? '✔' : '✘'
const cols = []; for (const r of rs) { const L = r.j.lecturas || { png: { tabla: r.j.tabla } }; for (const [n, o] of Object.entries(L)) cols.push({ et: `${r.j.cfg.etiqueta} · ${n}${n === 'vector' ? ' (puntúa)' : n === 'png' && r.j.lecturas ? ' (informa)' : ''}`, t: o.tabla }) }
const MON = [['D10_total', 'Disparos (D10)', 0], ['D7_primer', '1.er disparo s (D7)', 2], ['D8_grupo_05_1', 'Grupo 0,5–1 s (D8)', 0], ['D9_tras2', 'Tras 2 s (D9)', 0],
  ['D9_ultimo', 'Último s (D9)', 2], ['D11_vmax', 'Máx. sin disparo mV (D11)', 1], ['D13_sd_antes', 'Ruido antes sd (D13)', 2], ['D17_disp', 'Reposo: disparos (D17)', 0]]
const t0 = cols[0].t
const filas = MON.map(([k, nom, d]) => { const t = t0.find(x => x.k === k); return t ? [nom, f(t.real, d), mk(t.cumple), `${f(t.media, d === 0 ? 1 : d)} [${f(t.p5, d)}–${f(t.p95, d)}]`] : [nom, '—', '—', '—'] })
fs.writeFileSync(path.join(__dirname, 'puntuacion.json'), JSON.stringify(filas))
let md = `| ID | Diana | Tipo | ${cols.map(c => c.et + ': real · media [5–95 %] · cumple').join(' | ')} |\n|---|---|---|${cols.map(() => '---|').join('')}\n`
for (const t of t0) md += `| ${t.id} | ${t.nom} | ${t.tipo} | ${cols.map(c => { const u = c.t.find(x => x.k === t.k); return u ? `${f(u.real)} · ${f(u.media)} [${f(u.p5)} – ${f(u.p95)}] ${mk(u.cumple)}` : '—' }).join(' | ')} |\n`
md += `| | **Comprobaciones ✔** | | ${cols.map(c => { const x = c.t.filter(u => u.tipo.startsWith('COMP') && u.cumple !== null); return `**${x.filter(u => u.cumple).length} de ${x.length}**` }).join(' | ')} |\n`
console.log(md)
