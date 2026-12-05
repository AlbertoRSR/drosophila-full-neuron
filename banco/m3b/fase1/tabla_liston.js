// banco/m3b/fase1/tabla_liston.js — TABLA DEL LISTÓN DE LA FASE 1 (matemático, 04/12/2026; MISION §3 Fase 1; M3B-10).
// Lee los archivos de rasgos de los dos controles, los juzga con banco/m3b/juicio.js (congelado, sin tocar), los compara con
// banco/m3b/elegir.js en memoria (los dos como candidatos: elegir.js no tiene «modo listón») y escribe, SELLADO:
//   datos/3b/comprobacion/f1/liston.md  y  datos/3b/comprobacion/f1/eleccion_liston_F1.json
// Uso: node banco/m3b/fase1/tabla_liston.js banco/registros/m3b/rasgos_full-v3_<f>.json banco/registros/m3b/rasgos_ln-generica_<f>.json
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const J = require(path.join(EQ, 'banco', 'm3b', 'juicio.js')), E = require(path.join(EQ, 'banco', 'm3b', 'elegir.js'))
const fr = process.argv.slice(2); if (fr.length !== 2) { console.error('uso: tabla_liston.js rasgos_v3.json rasgos_ln.json'); process.exit(2) }
const L = fr.map(f => { const r = JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')); r._archivo = f; return r })
const r2 = (x, n = 2) => (x === null || x === undefined ? '—' : typeof x === 'number' ? (Number.isFinite(x) ? +x.toFixed(n) : String(x)) : typeof x === 'boolean' ? (x ? 'sí' : 'no') : JSON.stringify(x))
const out = ['# SELLADO — Listón de la Fase 1: full-v3 y ln-generica con el examen 3b · matemático · ' + new Date().toISOString().slice(0, 16),
  '', '*M3B-10: los modeladores no leen esto hasta la Fase 3. Se rehace con `node banco/m3b/fase1/tabla_liston.js ' + fr.join(' ') + '`. Juicio con `banco/m3b/juicio.js` (examen-3b congelado); semillas _elegir_ 1001–1005; R con 1 semilla por variante (M3B-07).*', '']
for (const r of L) {
  const jj = J.juzgarCandidato({ ...r, control: false }), B = J.porBloque(jj)
  out.push(`## ${r.candidato}`, '', `Fuentes: ${r.fuentes.length} corridas. Avisos de fidelidad: ${r.fidelidad.length ? r.fidelidad.map(x => x.replace(/^.*\//, '')).join('; ') : 'ninguno'}. no_calibrado: ${JSON.stringify(r.no_calibrado || [])}.`, '')
  out.push('| Bloque | Puerta | Σz² | Fallan |', '|---|---|---|---|')
  for (const [b, v] of Object.entries(B)) out.push(`| ${b} | ${v.puerta ? 'pasa' : '**no pasa**'} | ${r2(v.suma_z2)} | ${v.falla.join(', ') || '—'} |`)
  out.push('', '| Rasgo | Bloque | Decide | Modelo (media o k/n o t) | Real | z | Veredicto | Por semilla (o por variante) |', '|---|---|---|---|---|---|---|---|')
  for (const j of jj) {
    const v = r.valores[j.codigo] || r.valores[j.base] || null
    const ps = v ? (v.semillas ? v.semillas.map((s, i) => `${s}:${r2(v.valores[i])}`).join(' ') : v.valores.map(x => r2(x)).join(' ')) : '—'
    const mod = j.media !== undefined ? r2(j.media, 3) : j.p !== undefined ? `${j.k}/${j.n}` : j.t !== undefined ? 't=' + r2(j.t) : j.e !== undefined ? 'e=' + r2(j.e) : '—'
    out.push(`| ${j.codigo} | ${j.bloque} | ${j.decide ? 'sí' : 'no'} | ${mod} | ${j.real !== undefined ? r2(j.real, 3) : j.umbral !== undefined ? '≥ ' + j.umbral : '—'} | ${j.z === null || j.z === undefined ? '—' : r2(j.z)} | ${j.veredicto}${j.no_medible ? ' (no medible)' : ''} | ${ps} |`)
  }
  out.push('')
}
const e = E.elegir(L, { semillaBoot: 20261204, liston: true })
fs.mkdirSync(path.join(EQ, 'datos', '3b', 'comprobacion', 'f1'), { recursive: true })
fs.writeFileSync(path.join(EQ, 'datos', '3b', 'comprobacion', 'f1', 'eleccion_liston_F1.json'), JSON.stringify(e, null, 1))
out.push('## Comparación emparejada (elegir.js, 2000 remuestreos de las 5 semillas comunes, una máquina)', '', e.ninguno_pasa || '', '', '| Par | Bloque | ΔΣz² (v3 − LN) | IC 95 % |', '|---|---|---|---|')
for (const p of e.pares) for (const [b, x] of Object.entries(p.por_bloque)) out.push(`| ${p.a} − ${p.b} | ${b} | ${x ? r2(x.dif) : '—'} | ${x ? x.ic.map(q => r2(q)).join(' a ') : '—'} |`)
out.push('', `Decide el par: **${e.pares[0].decide.gana}** por el bloque ${e.pares[0].decide.bloque}. Avisos: ${e.avisos.join('; ')}. Ajuste: ${JSON.stringify(e.ajuste)}.`, '')
fs.writeFileSync(path.join(EQ, 'datos', '3b', 'comprobacion', 'f1', 'liston.md'), out.join('\n') + '\n')
console.log('ESCRITO datos/3b/comprobacion/f1/liston.md y eleccion_liston_F1.json')
