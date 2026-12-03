// H13 (copia de h12_eval.js; regla 20261122-064501: decide también DD, deriva de la meseta con disparos, margen ±0,15), veredicto (banco, 22/11/2026). Ligero, sin simular. Uso: node banco/h13_eval.js
// Reglas: H12 v3 FINAL (20261122-032337), orden (032518), criterio global (032237).
//  - Por combinación: mezcla con pesos iguales de TODAS sus corridas de la 3C admisibles (umbral × A que pasan D7 con la v3b) × 40/50/60 pA,
//    30 semillas cada una (mismo nº de semillas → juntar semillas = pesos iguales).
//  - Deciden D11 (D11_vmax), D12 (D12_antesTardios) y D15 (D15_v_01, D15_min, D15_media_08_18): 5 comprobaciones, margen ±0,5 mV, lectura vectorial.
//    Juicio de cada una el de banco_full.js: real dentro de [p5 − margen, p95 + margen] y ≥ 50 % de semillas válidas.
//  - «Una semilla hace de real»: cada semilla de la mezcla se juzga contra las demás → distribución de fallos de un modelo verdadero; la combinación
//    CUMPLE si los fallos de la real ≤ su percentil 95. Supuesto ⚪ del banco: una semilla sin valor en una diana (p. ej. D12 sin disparos tardíos)
//    no cuenta como fallo en esa diana (igual que banco_full.js, que da «—»).
//  - Por diana: mediana de la mezcla frente a la real y p-valor por rangos (1 + nº de semillas igual o más lejos de la mediana)/(N + 1).
//  - Informan: D8, D9, D10, pausa 1–2 s (V_1a2), D16. «X de N» por corrida suelta: solo información.
//  - Veredicto H13 (regla 064501): «SE APOYA» si cumple ≥ 1/3 de la sub-malla CENTRAL (g 0,45; curvas W y D; entrada 3,58 y 2,33 s → 4);
//    si solo cumple en extremos → «compatible solo en el borde»; nunca se adopta una combinación; sin diana ciega no hay adopción.
const fs = require('fs'), d = __dirname + '/resultados/'
const DEC = ['D11_vmax', 'D12_antesTardios', 'D15_v_01', 'D15_min', 'D15_media_08_18', 'DD_deriva'], INF = ['D8_grupo_05_1', 'D9_tras2', 'D10_total', 'V_1a2', 'D16_isi_mediana', 'D16_isi_max']
const M = { DD_deriva: 0.15, D11_vmax: 0.5, D12_antesTardios: 0.5, D15_v_01: 0.5, D15_min: 0.5, D15_media_08_18: 0.5, D8_grupo_05_1: 0, D9_tras2: 0, D10_total: 0, V_1a2: 0, D16_isi_mediana: 't', D16_isi_max: 't' }
const marg = (k, r) => M[k] === 't' ? Math.max(0.02, 0.012 * Math.abs(r)) : M[k]
function pct(a, p) { const s = a.filter(x => !isNaN(x) && x !== null).sort((x, y) => x - y); if (!s.length) return NaN; const i = p * (s.length - 1), f = Math.floor(i); return s[f] + (s[Math.min(f + 1, s.length - 1)] - s[f]) * (i - f) }
const juzga = (k, r, xs) => { if (r === null || r === undefined || isNaN(r)) return null; const v = xs.filter(x => x !== null && !isNaN(x)); if (v.length < 0.5 * xs.length) return false; const m = marg(k, r); return r >= pct(xs, 0.05) - m - 1e-9 && r <= pct(xs, 0.95) + m + 1e-9 }
const fallos = (R, S) => DEC.filter(k => juzga(k, R[k], S.map(s => s[k])) === false).length
function prueba(S, R) { const fr = fallos(R, S), nul = S.map((s, i) => fallos(s, S.filter((_, j) => j !== i))), p95 = pct(nul, 0.95)
  const por = {}; for (const k of [...DEC, ...INF]) { const xs = S.map(s => s[k]).filter(x => x !== null && !isNaN(x)), me = pct(xs, 0.5), r = R[k]
    por[k] = { real: r, mediana: me, p5: pct(xs, 0.05), p95: pct(xs, 0.95), validas: xs.length, n: S.length, cumple: juzga(k, r, S.map(s => s[k])), p: xs.length ? (1 + xs.filter(x => Math.abs(x - me) >= Math.abs(r - me) - 1e-12).length) / (xs.length + 1) : NaN } }
  return { fallosReal: fr, p95nulo: p95, mediaNulo: nul.reduce((a, b) => a + b, 0) / nul.length, cumple: fr <= p95 + 1e-9, por } }
const combos = fs.readFileSync(__dirname + '/h13_combos.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split(' ')[0])
const central = n => /^H13_g0\.45_/.test(n)
const EV = JSON.parse(fs.readFileSync(d + 'pob_eval.json', 'utf8')).res
const out = {}, filas = []
for (const n of combos) {
  const d7 = fs.readdirSync(d).filter(f => f.startsWith(`H13D7_${n}_u`) && f.endsWith('.json'))
  const adm = d7.filter(f => JSON.parse(fs.readFileSync(d + f)).lecturas.vector.tabla.find(x => x.k === 'D7_primer').cumple).map(f => f.slice(6 + n.length, -5)).filter(x => EV[n] && EV[n].margen.includes(+x.split('_a')[1]))   // «_uU_aA», solo A del margen v6d vigente
  const corr = []; let falta = 0, o_rep = 0
  for (const s of adm) for (const P of [40, 50, 60]) { const f = d + `H13base_${n}${s}_p${P}.json`; if (!fs.existsSync(f)) { falta++; continue } const j = JSON.parse(fs.readFileSync(f)), fr = d + `H13rep_${n}${s}_p${P}.json`, rep = fs.existsSync(fr) ? JSON.parse(fs.readFileSync(fr)).lecturas.vector.semillas : []; if (rep.length) o_rep++
    corr.push({ et: `${s}_p${P}`, R: j.lecturas.vector.real, S: [...j.lecturas.vector.semillas, ...rep], sha: j.sha256.slice(0, 8) }) }
  const o = { repetidas: o_rep, central: central(n), d7corridas: d7.length, admisibles: adm, corridas: corr.length, falta }
  if (corr.length) { const S = corr.flatMap(c => c.S); o.mezcla = prueba(S, corr[0].R); o.sueltas = corr.map(c => ({ et: c.et, ...prueba(c.S, c.R), por: undefined })); o.sha = [...new Set(corr.map(c => c.sha))] }
  out[n] = o
}
const f1 = x => x === undefined || x === null || isNaN(x) ? '—' : x.toFixed(2)
let s = `# H13: veredicto por combinación (banco, ${new Date().toISOString()})\n\nDeciden D11, D12, D15 y DD (6 comprobaciones) sobre la MEZCLA de umbral × A admisibles × 40/50/60 pA. «Fallos real ≤ p95 nulo» = cumple.\n\n| Combinación | central | D7 corridas | admisibles (u·A) | fallos real / p95 nulo | CUMPLE | X de N sueltas | D11 med (real) | D12 med (real) | D15 v01 · mín · 0,8–1,8 med (real) | D8 · D9 · D10 · pausa med | D16 mayor | DD med (real) |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n`
for (const [n, o] of Object.entries(out)) { const m = o.mezcla
  if (!m) { s += `| ${n} | ${o.central ? 'sí' : ''} | ${o.d7corridas} | ${o.admisibles.join(' ') || 'ninguna'} | — | ${o.d7corridas && !o.admisibles.length ? '**no** (sin umbral admisible)' : 'pendiente'} | — | | | | | |\n`; continue }
  const p = m.por; s += `| ${n} | ${o.central ? 'sí' : ''} | ${o.d7corridas} | ${o.admisibles.join(' ')}${o.falta ? ` (faltan ${o.falta})` : ''} | ${m.fallosReal} / ${f1(m.p95nulo)}${o.repetidas ? ` (60 semillas)` : ''} | ${m.cumple ? '**sí**' : 'no'} | ${o.sueltas.filter(x => x.cumple).length}/${o.sueltas.length} | ${f1(p.D11_vmax.mediana)} (${f1(p.D11_vmax.real)}) ${p.D11_vmax.cumple ? '✔' : '✘'} | ${f1(p.D12_antesTardios.mediana)} (${f1(p.D12_antesTardios.real)}) ${p.D12_antesTardios.cumple === null ? '—' : p.D12_antesTardios.cumple ? '✔' : '✘'} | ${['D15_v_01', 'D15_min', 'D15_media_08_18'].map(k => f1(p[k].mediana) + (p[k].cumple ? '✔' : '✘')).join(' · ')} (${['D15_v_01', 'D15_min', 'D15_media_08_18'].map(k => f1(p[k].real)).join(' · ')}) | ${['D8_grupo_05_1', 'D9_tras2', 'D10_total', 'V_1a2'].map(k => f1(p[k].mediana)).join(' · ')} | ${f1(p.D16_isi_max.mediana)} | ${f1(p.DD_deriva.mediana)} (${f1(p.DD_deriva.real)}) ${p.DD_deriva.cumple ? '✔' : '✘'} |\n` }
const ev = Object.entries(out).filter(([, o]) => o.mezcla || (o.d7corridas && !o.admisibles.length)), ok = ev.filter(([, o]) => o.mezcla && o.mezcla.cumple)
const C = ev.filter(([, o]) => o.central), Cok = C.filter(([, o]) => o.mezcla && o.mezcla.cumple)
const grupo = re => { const g = ev.filter(([n]) => re.test(n)); return `${g.filter(([, o]) => o.mezcla && o.mezcla.cumple).length} de ${g.length}` }
s += `\n**Cumplen: ${ok.length} de ${ev.length}** evaluadas (de ${combos.length}). g 0,225: ${grupo(/_g0\.225_/)} · g 0,45: ${grupo(/_g0\.45_/)} · g 0,9: ${grupo(/_g0\.9_/)}.\n**Sub-malla central (g 0,45, 4): ${Cok.length} de ${C.length}**${Cok.length ? ': ' + Cok.map(([n]) => n).join(', ') : ''}. Umbral de «se apoya»: ≥ 1/3 (≥ 2 de 4).\n`
if (ok.length) s += `Cumplen: ${ok.map(([n]) => n).join(', ')}\n`
// medianas de la sub-malla central (mediana de las medianas de cada combinación) frente a la real
const R0 = Object.values(out).find(o => o.mezcla)
if (R0) { s += `\nMedianas frente a la real (mediana de las medianas por combinación; rango entre combinaciones):\n`
  for (const [nom, G] of [['central', C], ['toda la malla', ev]]) { const g = G.filter(([, o]) => o.mezcla); if (!g.length) continue
    s += `- ${nom} (${g.length} con 3C): ` + [...DEC, ...INF].map(k => { const v = g.map(([, o]) => o.mezcla.por[k].mediana).filter(x => !isNaN(x)); return `${k} ${f1(pct(v, 0.5))} [${f1(Math.min(...v))}–${f1(Math.max(...v))}] (real ${f1(R0.mezcla.por[k].real)})` }).join(' · ') + '\n' } }
fs.writeFileSync(__dirname + '/registros/h13/veredicto.md', s); fs.writeFileSync(d + 'h13_eval.json', JSON.stringify({ fecha: new Date().toISOString(), out }, null, 1))
console.log(s)
