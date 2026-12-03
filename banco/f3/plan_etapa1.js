// Fase 3, etapa 1 (cribado): planificador ligero (no simula). Uso: node banco/f3/plan_etapa1.js malla|curva|cadena
//   Bases: banco/f3/bases.txt (2 líneas «H KA 0 TAU S GNA GKDR» = B1, B2; de seleccionar_bases.js + convergencia del pasivo 'protocolo').
//   Puntos: banco/f3/modulos.json (sin PENDIENTES). Por punto: malla reducida (si «malla»: s de la base, g_Na base × {0,5; 0,71; 1; 1,41; 2}, g_Kdr de siempre),
//   curva (AS 1,2,3,4) y 3C (50 pA, D6 1,71, 30 semillas, equilibrio) con g_r = la de mejor LL de Seki (inicial + tardía + ceros, pesos de la regla).
//   Si el módulo movió el umbral, g_Na/g_Kdr = los de mejor LL de umbral y anchura (DE 7,9 / 0,40) en su malla.
// Escribe banco/registros/fase3/etapa1_<fase>.txt: una línea por trabajo = «guion VAR=valor …» (lo lanza banco/f3/correr_f3.sh).
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..', '..'), d = E + '/banco/resultados/', R = E + '/banco/registros/fase3/'; fs.mkdirSync(R, { recursive: true })
const fase = process.argv[2], MOD = JSON.parse(fs.readFileSync(__dirname + '/modulos.json', 'utf8'))
const pend = JSON.stringify(MOD).includes('PENDIENTE'); if (pend) console.log('⚠ modulos.json tiene PENDIENTES: solo se planifican los puntos ya definidos')
const bases = fs.readFileSync(__dirname + '/bases.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map((l, i) => { let t = l.split(/\s+/), nom = 'B' + (i + 1); if (/^B\d/.test(t[0])) { nom = t[0]; t = t.slice(1) } const [h, ka, P, tau, s, gNa, gKdr, mallaBase] = t; return { nom, h, ka: +ka, P: 0, tau: +tau, s, gNa: +gNa, gKdr: +gKdr, mallaBase } })
const ct = c => `h${c.h}_ka${c.ka}_P${c.P}_t${c.tau}`
const puntos = []; for (const [m, L] of Object.entries(MOD)) if (!m.startsWith('_')) for (const p of L) if (typeof p === 'object') puntos.push({ modulo: m, ...p })
const D4 = JSON.parse(fs.readFileSync(E + '/banco/seki2_panel4.json', 'utf8')).paneles.D4, fi = D4.lleno.map(p => Math.max(0, p.f_Hz)), si = D4.lleno.map(p => p.SE_Hz + 0.05), ft = D4.hueco.map(p => Math.max(0, p.f_Hz)), st = D4.hueco.map(p => p.SE_Hz + 0.05)
const z2 = (x, m, e) => Number.isFinite(x) ? ((x - m) / e) ** 2 : 1e6
const llCurva = a => -0.5 * 0.6 * ([3, 4, 5, 6, 7].reduce((s, k) => s + z2(a.curva[k], fi[k], si[k]), 0) + [5, 6, 7].reduce((s, k) => s + z2(a.tardia[k], ft[k], st[k]), 0) + z2(a.tardia[3], ft[3], st[3]) + z2(a.tardia[4], ft[4], st[4]))
const lin = [], faltan = []
for (const b of bases) for (const p of puntos) {
  const combo = { ...b, P: p.P ?? 0 }, nm = `${b.nom}_${p.nom}`, modE = p.mod ? `F2_MOD_JSON=${JSON.stringify(p.mod)}` : '', base = `H=${b.h} KA=${b.ka} P=${combo.P} TAU=${b.tau} MODNOM=${nm} ${modE}`.trim()
  let gNa = b.gNa, gKdr = b.gKdr
  const fm = d + `f2_malla_${ct(combo)}_m${nm}.json`
  if (p.malla) { if (!fs.existsSync(fm)) { if (fase === 'malla') lin.push(`banco/f2/malla.js ${base} SS=${b.s} GNA=${[0.5, 0.7071, 1, 1.4142, 2].map(x => +(b.gNa * x).toFixed(3)).join(',')}`); else faltan.push(nm + ' malla'); continue }
    const M = JSON.parse(fs.readFileSync(fm, 'utf8')), ok = M.puntos.filter(q => !q.imposible && Number.isFinite(q.umbral) && Number.isFinite(q.anchura)).map(q => ({ ...q, ll: -0.5 * ((q.umbral + 36) / 7.9) ** 2 - 0.5 * ((q.anchura - 2.12) / 0.40) ** 2 })).sort((x, y) => y.ll - x.ll)
    if (!ok.length) { faltan.push(nm + ' (malla sin puntos válidos: fuera)'); continue } gNa = ok[0].gNa; gKdr = ok[0].gKdr }
  const fc = d + `f2_curva_${ct(combo)}_m${nm}_s${b.s}_k${gKdr}.json`
  if (!fs.existsSync(fc)) { if (fase === 'curva') lin.push(`banco/f2/curva.js ${base} S=${b.s} GKDR=${gKdr} AS=1,2,3,4${!p.malla && b.mallaBase ? ' MALLA_M=' + b.mallaBase : ''}`); else if (fase === 'cadena') faltan.push(nm + ' curva'); continue }
  const C = JSON.parse(fs.readFileSync(fc, 'utf8')), A = C.porA.map(a => ({ A: a.A, ll: llCurva(a) })).sort((x, y) => y.ll - x.ll)[0].A
  if (fase === 'cadena' && !fs.readdirSync(d).some(f => f.startsWith(`f2c_${ct(combo)}_m${nm}_s${b.s}_g${gNa}_k${gKdr}_a${A}_p50_d1.71`))) lin.push(`banco/f2/cadena.js ${base} S=${b.s} GNA=${gNa} GKDR=${gKdr} A=${A} PASO=50 D6=1.71`)
}
fs.writeFileSync(R + `etapa1_${fase}.txt`, lin.join('\n') + (lin.length ? '\n' : '')); console.log(`${fase}: ${lin.length} trabajos → registros/fase3/etapa1_${fase}.txt${faltan.length ? ' · esperan: ' + faltan.join(', ') : ''}`)
