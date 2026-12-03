// Fase 2, calibración: planificador/evaluador ligero (no simula). Uso: node banco/f2/plan.js d7 | curva | veredicto
//  d7:     puntos de la malla con |z| ≤ 2 en umbral y anchura (solo esos pueden ser admisibles: adenda 1) → lista «H KA P TAU S GNA GKDR» sin D7 hecho.
//  curva:  (combinación, s, g_Kdr) con algún punto que pasa D7 (|z| ≤ 2) → lista «H KA P TAU S GKDR» sin curva hecha.
//  veredicto: log-prob conjunta por punto × A, condición absoluta, admisibles = mejor − 2 → banco/registros/fase2/calibracion-v2.md y resultados/f2_admisibles_v2.json
const fs = require('fs'), d = __dirname + '/../resultados/', R = __dirname + '/../registros/fase2/', fase = process.argv[2]
const SHA_V2 = 'ad3299a7', LISTA = process.env.LISTA || __dirname + '/combos_v2_orden.txt'
const combos = fs.readFileSync(LISTA, 'utf8').split('\n').filter(l => l.trim()).map(l => { const [h, ka, P, tau, X] = l.split(' '); return { h, ka: +ka, P: P === '0' ? 0 : P, tau: +tau, X: X || '', linea: l } })
const ct = c => `h${c.h}_ka${c.ka}_P${c.P}_t${c.tau}${c.X ? '_x' + c.X : ''}`, ctb = c => `h${c.h}_ka${c.ka}_P${c.P}_t${c.tau}`, Z = { umbral: [-36.0, 7.9], anchura: [2.12, 0.40] }
const z = (k, x) => Number.isFinite(x) ? Math.abs(x - Z[k][0]) / Z[k][1] : Infinity
const lpN = (x, mu, se) => Number.isFinite(x) ? -0.5 * ((x - mu) / se) ** 2 : -1e6
const lin = [], filas = [], adm = {}
for (const c of combos) { const f = d + `f2_malla_${ct(c)}.json`; if (!fs.existsSync(f)) { filas.push(`| ${ct(c)} | malla pendiente |`); continue }
  const M = JSON.parse(fs.readFileSync(f, 'utf8')); if (!M.shas.full2.startsWith(SHA_V2)) { filas.push(`| ${ct(c)} | ⚠ malla de OTRA versión (${M.shas.full2.slice(0, 8)}): rehacer |`); if (fase === 'malla') lin.push(c.linea); continue }
  const ok = M.puntos.filter(p => !p.imposible && z('umbral', p.umbral) <= 2 && z('anchura', p.anchura) <= 2)
  const imp = M.puntos.filter(p => p.imposible).length, conTh = M.puntos.filter(p => !p.imposible && z('umbral', p.umbral) <= 2).length
  const puntos = []
  for (let p of ok) { const fd = d + `f2_d7_${ct(c)}_s${p.s}_g${p.gNa}_k${p.gKdr}_a3.json`, X = c.X ? ' ' + c.X : ''
    if (!fs.existsSync(fd)) { if (fase === 'd7') lin.push(`${c.h} ${c.ka} ${c.P} ${c.tau} ${p.s} ${p.gNa} ${p.gKdr}${X}`); puntos.push({ ...p, d7: null }); continue }
    const DD = JSON.parse(fs.readFileSync(fd, 'utf8')), D = DD.porA['3'] || {}, sk = DD.seki || {};
    if (D.imposible || !(z('umbral', sk.umbral) <= 2 && z('anchura', sk.anchura) <= 2)) { puntos.push({ ...p, d7: null, saleProtocolo: D.imposible || 'umbral/anchura fuera con el pasivo protocolo' }); continue }
    p = { ...p, umbral: sk.umbral, anchura: sk.anchura, quitados: D.disparosQuitados };
    const v = (D.d7 || []).filter(x => x !== null), mu = v.reduce((a, b) => a + b, 0) / (v.length || 1), sd = Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / Math.max(1, v.length - 1)), se = Math.sqrt(sd * sd + 0.0004)
    puntos.push({ ...p, d7: { mu, sd, validas: v.length, n: (D.d7 || []).length, z: v.length >= 0.5 * (D.d7 || []).length ? Math.abs(0.169 - mu) / se : Infinity, lp: D.lp_D7 } }) }
  const conD7 = puntos.filter(p => p.d7 && p.d7.z <= 2), grupos = [...new Set(conD7.map(p => p.s + '|' + p.gKdr))]
  const tot = []
  for (const gk of grupos) { const [s, gKdr] = gk.split('|'), fc = d + `f2_curva_${ct(c)}_s${s}_k${gKdr}.json`
    if (!fs.existsSync(fc)) { if (fase === 'curva') lin.push(`${c.h} ${c.ka} ${c.P} ${c.tau} ${s} ${gKdr}${c.X ? ' ' + c.X : ''}`); continue }
    const C = JSON.parse(fs.readFileSync(fc, 'utf8'))
    for (const p of conD7.filter(q => q.s === s && q.gKdr === +gKdr)) for (const a of C.porA) if (a.chi2 <= 11.07) tot.push({ s, gNa: p.gNa, gKdr: p.gKdr, A: a.A, umbral: p.umbral, anchura: p.anchura, d7: p.d7.mu, chi2: a.chi2,
      lp: lpN(p.umbral, -36, 3.95) + lpN(p.anchura, 2.12, 0.20) + p.d7.lp - 0.5 * a.chi2, P_usado: p.P_usado }) }
  tot.sort((a, b) => b.lp - a.lp); const best = tot[0], A = best ? tot.filter(t => t.lp >= best.lp - 2) : []
  adm[ct(c)] = { combo: c, admisibles: A, calibrable: !!best }
  const bordes = A.filter(t => t.gNa <= 4.01 || t.gNa >= 255 || t.A === 1 || t.A === 8 || t.gKdr === 0.1 || t.gKdr === 10).length
  filas.push(`| ${ct(c)} | ${M.puntos.length} (${imp} imposibles) | ${conTh} | ${ok.length} | ${puntos.filter(p => p.d7).length}/${ok.length} | ${conD7.length} | ${tot.length} | ${best ? 'SÍ' : '**no calibrable**'} | ${A.length}${bordes ? ` (${bordes} en borde)` : ''} | ${best ? `${best.s} g ${best.gNa} k ${best.gKdr} A ${best.A}: θ ${best.umbral.toFixed(1)}, w ${best.anchura.toFixed(2)}, D7 ${best.d7.toFixed(3)}, χ² ${best.chi2.toFixed(1)}` : ''} |`) }
if (fase === 'd7' || fase === 'curva' || fase === 'malla') { fs.writeFileSync(R + `plan_${fase}.txt`, lin.join('\n') + (lin.length ? '\n' : '')); console.log(`${fase}: ${lin.length} pendientes → registros/fase2/plan_${fase}.txt`) }
const txt = `# Fase 2 · calibración conjunta (banco, ${new Date().toISOString()})\n\nRegla: banco/examen/reglas/20261122-133329-banco-fase2-calibracion-v2.md + adenda 1 (134145). Columnas: puntos de la malla · con umbral |z| ≤ 2 · con umbral y anchura |z| ≤ 2 · D7 corridos · con D7 |z| ≤ 2 · puntos×A con χ² ≤ 11,07 · calibrable · admisibles (mejor − 2) · mejor punto.\n\n| Combinación | malla | umbral ok | +anchura ok | D7 hechos | +D7 ok | +curva ok | calibrable | admisibles | mejor |\n|---|---|---|---|---|---|---|---|---|---|\n${filas.join('\n')}\n`
fs.writeFileSync(R + 'calibracion-v2.md', txt); fs.writeFileSync(d + 'f2_admisibles_v2.json', JSON.stringify({ fecha: new Date().toISOString(), adm }, null, 1)); if (fase === 'veredicto') console.log(txt)
