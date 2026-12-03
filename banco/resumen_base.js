// Resumen de la línea base (lectura vectorial, la que puntúa): por diana COMP, ✔/✘ y media del modelo en cada corrida. Ligero. Uso: node banco/resumen_base.js [patrón]
const fs = require('fs'), d = __dirname + '/resultados/', re = new RegExp(process.argv[2] || '^base_.*\\.json$')
const fs_ = fs.readdirSync(d).filter(f => re.test(f)).sort(), R = fs_.map(f => ({ f: f.replace('.json', '').replace('base_', ''), j: JSON.parse(fs.readFileSync(d + f)) }))
const t0 = R[0].j.lecturas.vector.tabla, f2 = (x, n = 2) => isNaN(x) || x === null ? '—' : (+x).toFixed(n)
console.log('diana · real · ' + R.map(r => r.f).join(' · '))
for (let i = 0; i < t0.length; i++) {
  const t = t0[i]; if (!t.tipo.startsWith('COMP') && t.k !== 'D5_cambio' && t.k !== 'D3_meseta' && t.k !== 'D6_sd') continue
  console.log(`${t.id} ${t.k} · ${f2(t.real)} · ` + R.map(r => { const u = r.j.lecturas.vector.tabla[i]; return `${f2(u.media)}${u.cumple === null ? '' : u.cumple ? '✔' : '✘'}${u.marginal ? '≈' : ''}` }).join(' · '))
}
console.log('COMP ✔ · ' + R.map(r => { const c = r.j.lecturas.vector.tabla.filter(x => x.tipo.startsWith('COMP') && x.cumple !== null); return c.filter(x => x.cumple).length + '/' + c.length }).join(' · '))
console.log('sha · ' + [...new Set(R.map(r => r.j.sha256.slice(0, 8)))].join(','))
