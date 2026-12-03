// matematicas/v8.js — V8, optimizador global sobre V6 (matemático, 27/11/2026; PLAN-2 §P2-44 y §P2-46). Ligero: no simula; prepara candidatos,
// los puntúa con banco/f3/puntuacion_directa.js (la oficial, DUR=3) y propone la siguiente generación. Las simulaciones van por banco/turno.sh.
// Pregunta: «¿qué tendría que ser verdad para cumplir R (y después A y C)?». Lo que salga es una FAMILIA de soluciones y requisitos ⚪ refutables.
//
// Espacio (márgenes biológicos amplios; informes/matematicas-v8.md §1). DS_MIN=-25 amplía ds si el mejor queda en el borde (L-33; P2-60: la lenta de DUM a −70 🟢):
//   gNa 20–160 nS/pF (log) · ratioK = g_Kdr/g_Na 1–5 (log) · dh −14…+10 mV · ds −18…+5 mV · R 160–300 MΩ (log) · τ de entrada lenta 1–10 s (log)
// Orden (P2-67): A1 + A2, después A3 en continuo (tasas a 0,3 y 0,55 s y cociente de S6F frente a la S6E), después la 3C. Red calibrada de P2-66 desde la tanda 2.
// Presupuesto (60): tanda 1 = 24 + 3 en la red; tandas 2–4 = 8 + 3 en la red cada una. A manda: los 3 mejores de cada tanda por la 3C pasan por la red
//   (integrar.js FULL_TIPOS=b, olor de 2 s, 1 semilla) y la siguiente se genera con A delante y la 3C de desempate.
// Método: tanda 1 = 24 puntos de hipercubo latino (el de menor correlación de 200) en el cubo unidad; tandas 2–4 = 8 puntos cada una, normales alrededor de los
// mejores (media y covarianza de los 6 mejores por el orden oficial: rasgos de 6, luego distancia), en el cubo unidad, con la covarianza ×1,5 (exploración).
// Uso:  node matematicas/v8.js generar 1            → candidatos v8_t1_00…23 y banco/registros/m2/v8/tanda1.txt
//       node matematicas/v8.js puntuar              → banco/registros/m2/v8/resultados.json y tabla
//       node matematicas/v8.js red 1                → los 3 mejores de la tanda 1 a la red (banco/registros/m2/v8/red_t1.txt)
//       node matematicas/v8.js generar 2 [n=8]      → alrededor de los mejores (A delante)
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..'), CAND = path.join(EQ, 'entrega', 'full-v2', 'candidatos'), REG = path.join(EQ, 'banco', 'registros', 'm2', 'v8')
const P = require(path.join(EQ, 'banco', 'f3', 'puntuacion_directa.js'))
fs.mkdirSync(REG, { recursive: true })
const ESP = [
  ['gNa_nSpF', 20, 160, 'log'], ['ratioK', 1, 5, 'log'], ['para_dh_mV', -14, 10, 'lin'], ['para_ds_mV', +(process.env.DS_MIN || -18), 5, 'lin'],
  ['R_objetivo_MOhm', 160, 300, 'log'], ['para_tauLenta_ms', 1000, 10000, 'log'], ['para_tauh_rec_ms', 1.5, 10, 'log'], ['para_P_frac', 0.027, 0.10, 'log']]
// 8.ª dimensión (P2-61): sodio persistente, fracción MEDIDA del pico con el protocolo de Wang (biologia-v3-sodio §1: 1,5–10 %). Con suelo 0, la
// ventana del propio modelo ya mide 0,0264 (técnico, MONTAJE OK P_frac): margen útil 0,027–0,10. La tanda 1 (suelo 0) cuenta como 0,0264 (u ≈ 0).
// Si en un candidato la ventana ya pasa de la fracción pedida (v6.js da error), se valida al generar y se deja con suelo 0 (para_P_frac null).
// la 7.ª dimensión (τ de recuperación de h; P2-55) entró después de lanzar la tanda 1: allí vale 4,6 ms (O'Dowd 🟢) y en el cubo se le da
// una dispersión inicial para que las tandas siguientes la exploren (TAUH_SD).
const TAUH_DEF = 4.6, TAUH_SD = 0.25
const deCubo = u => Object.fromEntries(ESP.map(([k, a, b, t], i) => [k, t === 'log' ? Math.exp(Math.log(a) + u[i] * (Math.log(b) - Math.log(a))) : a + u[i] * (b - a)]))
const aCubo = x => ESP.map(([k, a, b, t]) => t === 'log' ? (Math.log(x[k]) - Math.log(a)) / (Math.log(b) - Math.log(a)) : (x[k] - a) / (b - a))
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b) } return r }
const PRIMOS = [2, 3, 5, 7, 11, 13], SALTO = [0.137, 0.291, 0.443, 0.619, 0.771, 0.913]   // salto fijo (reproducible)
let s0 = 20261127; const rnd = () => { s0 = (s0 * 1664525 + 1013904223) >>> 0; return s0 / 4294967296 }
const normal = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd())
const r3 = x => +x.toFixed(3)

function escribirCandidato(nombre, x, nota) {
  const base = JSON.parse(fs.readFileSync(path.join(CAND, 'v6', 'parametros.json'), 'utf8')), v = base.valores
  v.gNa_nSpF = r3(x.gNa_nSpF); v.gKdr_nSpF = r3(x.gNa_nSpF * x.ratioK); v.para_dh_mV = r3(x.para_dh_mV); v.para_ds_mV = r3(x.para_ds_mV)
  v.R_objetivo_MOhm = r3(x.R_objetivo_MOhm); v.para_tauLenta_ms = r3(x.para_tauLenta_ms)
  if (x.para_tauh_rec_ms != null) v.para_tauh_rec_ms = r3(x.para_tauh_rec_ms)
  if (x.para_P_frac != null) { v.para_P_frac = +x.para_P_frac.toFixed(4); v.para_P = 0 } else if ('para_P_frac' in x) v.para_P_frac = null
  base._que = `V8 (matemático, informes/matematicas-v8.md): copia de candidatos/v6; ${nota}. Exploración ⚪ (§C 27/11), no calibración.`
  const d = path.join(CAND, nombre); fs.mkdirSync(d, { recursive: true })
  fs.writeFileSync(path.join(d, 'parametros.json'), JSON.stringify(base, null, 1))
  fs.writeFileSync(path.join(d, 'full.js'), `// Candidato ${nombre} (V8, matemático): la V6 con otros valores de parametros.json.\n'use strict'\nconst base = require(require('path').join(__dirname, '..', 'v6', 'full.js'))\nmodule.exports = { ...base, nombre: '${nombre}' }\n`) }

function puntuar() {
  const R = path.join(EQ, 'banco', 'resultados'), filas = []
  for (const f of fs.readdirSync(R).filter(f => /^f2c_v6_v8_t\d+_\d+_pdV_dur3_.*\.json$/.test(f))) {
    const j = JSON.parse(fs.readFileSync(path.join(R, f), 'utf8')), nombre = f.match(/^f2c_v6_(v8_t\d+_\d+)_/)[1]
    const p = P.puntuar(j.semillas, { DUR: 3 }); if (!p) continue
    const v = j.parametros && (j.parametros.valores || j.parametros) || JSON.parse(fs.readFileSync(path.join(CAND, nombre, 'parametros.json'), 'utf8')).valores
    const x = { gNa_nSpF: v.gNa_nSpF, ratioK: v.gKdr_nSpF / v.gNa_nSpF, para_dh_mV: v.para_dh_mV || 0, para_ds_mV: v.para_ds_mV || 0, R_objetivo_MOhm: v.R_objetivo_MOhm, para_tauLenta_ms: v.para_tauLenta_ms, para_tauh_rec_ms: v.para_tauh_rec_ms ?? TAUH_DEF, para_P_frac: v.para_P_frac ?? 0.0264 }
    filas.push({ nombre, archivo: f, x, u: aCubo(x), I_dV_pA: j.I_dV_pA, ...p }) }
  // A manda (MISION §1.2; orden del director, 27/11): si el candidato tiene corrida en la red (integrar.js, FULL_TIPOS=b, olor de 2 s), se puntúa
  // con puntuacion_red.js (--criba, 1 semilla) y el orden es: rasgos de A (los no medidos, −1), luego rasgos de la 3C, luego distancia.
  const rj = path.join(REG, 'red.json'), red = {}
  try { const { execFileSync } = require('child_process'); execFileSync(process.execPath, [path.join(EQ, 'banco', 'f3', 'puntuacion_red.js'), '--criba', '--patron', '^integrar_v8_', '--json', rj], { stdio: 'ignore' })
    for (const g of JSON.parse(fs.readFileSync(rj, 'utf8')).filas) red[g.grupo.replace('·soloB', '')] = g } catch (e) { }
  // P2-67: orden = (1) A1 + A2 cumplidos (con --criba, «≈» cuenta), (2) A3 en continuo: raíz media de z² de la tasa a 0,3 s (≈ 12,4 ± 6,15), a 0,55 s
  // (≈ 3,9 ± 1,6) y el cociente de S6F (0,007 ± 0,063), menor es mejor, (3) rasgos de la 3C, (4) D. Los no medidos en la red van detrás.
  const zA3 = m => { if (!m) return Infinity; const zs = [[m.r300, 12.4, 6.15], [m.r550, 3.9, 1.6], [m.cociente, 0.007, 0.063]].map(([x, r, e]) => Number.isFinite(x) ? (x - r) / e : 10); return Math.sqrt(zs.reduce((a, z) => a + z * z, 0) / zs.length) }
  for (const f of filas) { const g = red[f.nombre]; f.A = g ? { A12: [g.R.A1, g.R.A2].filter(x => x === true || x === 'sin decidir').length, A3z: +zA3(g.lLN2F_b_olor2s).toFixed(2), rasgos: g.rasgosA, R: g.R, reposo: +g.lLN2F_b.reposo.toFixed(1), pico: +g.lLN2F_b.pico.toFixed(1), cociente: g.lLN2F_b_olor2s && Number.isFinite(g.lLN2F_b_olor2s.cociente) ? +g.lLN2F_b_olor2s.cociente.toFixed(3) : null } : null }
  filas.sort((a, b) => ((b.A ? b.A.A12 : -1) - (a.A ? a.A.A12 : -1)) || ((a.A ? a.A.A3z : Infinity) - (b.A ? b.A.A3z : Infinity)) || (b.rasgos - a.rasgos) || (a.distancia - b.distancia))
  fs.writeFileSync(path.join(REG, 'resultados.json'), JSON.stringify({ fecha: new Date().toISOString(), filas }, null, 1))
  console.log('pos A(red)        rasgos  dist  total tras1 primer altura | gNa  K/Na   dh    ds    R   τlenta | nombre')
  filas.forEach((f, i) => console.log(`${String(i + 1).padStart(3)}  ${f.A ? ('A12 ' + f.A.A12 + ' A3z ' + f.A.A3z + ' ' + f.A.reposo + '/' + f.A.pico).padEnd(24) : '—'.padEnd(24)} ${f.rasgos}/6  ${f.distancia.toFixed(2).padStart(5)} ${String(f.resumen.total).padStart(5)} ${String(f.resumen.tras2).padStart(5)} ${String(f.resumen.primer ?? '—').padStart(6)} ${String(f.resumen.altura ?? '—').padStart(5)} | ${f.x.gNa_nSpF.toFixed(0).padStart(4)} ${f.x.ratioK.toFixed(2)} ${f.x.para_dh_mV.toFixed(1).padStart(5)} ${f.x.para_ds_mV.toFixed(1).padStart(5)} ${f.x.R_objetivo_MOhm.toFixed(0)} ${f.x.para_tauLenta_ms.toFixed(0).padStart(5)} | ${f.nombre} [${Object.entries(f.R).map(([k, y]) => k + (y === null ? '—' : y ? '✓' : '✗')).join(' ')}]`))
  return filas }

function generar(t, n) {
  const lista = []
  // tanda 1: hipercubo latino (una permutación independiente por dimensión, semilla fija). Con 24 puntos, Halton en bases 11 y 13 dejaba R y τ lenta
  // casi alineadas (correlación ≈ 1): se descarta. Se elige, de 200 hipercubos, el de menor correlación máxima entre dimensiones.
  if (t === 1) { if (fs.existsSync(path.join(REG, 'tanda1.txt')) && !process.env.REHACER) throw new Error('la tanda 1 ya está generada y lanzada (REHACER=1 para forzar)'); let mejor = null
    for (let r = 0; r < 200; r++) { const cols = ESP.map(() => { const p = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]] } return p.map(k => (k + rnd()) / n) })
      let cmax = 0; for (let a = 0; a < cols.length; a++) for (let b = a + 1; b < cols.length; b++) { const ma = cols[a].reduce((x, y) => x + y) / n, mb = cols[b].reduce((x, y) => x + y) / n; let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { sab += (cols[a][i] - ma) * (cols[b][i] - mb); saa += (cols[a][i] - ma) ** 2; sbb += (cols[b][i] - mb) ** 2 } cmax = Math.max(cmax, Math.abs(sab / Math.sqrt(saa * sbb))) }
      if (!mejor || cmax < mejor[0]) mejor = [cmax, cols] }
    console.log(`hipercubo latino: correlación máxima entre dimensiones ${mejor[0].toFixed(3)}`)
    for (let i = 0; i < n; i++) lista.push(mejor[1].map(c => c[i])) }
  else {
    if (!('para_P_frac' in JSON.parse(fs.readFileSync(path.join(CAND, 'v6', 'parametros.json'), 'utf8')).valores)) throw new Error('v6.js aún no tiene para_P_frac (MONTAJE OK P_frac del técnico): sin él la 8.ª dimensión se ignoraría')
    if (!('para_tauh_rec_ms' in JSON.parse(fs.readFileSync(path.join(CAND, 'v6', 'parametros.json'), 'utf8')).valores)) throw new Error('v6.js aún no tiene para_tauh_rec_ms (MONTAJE OK τ_rec del técnico): sin él la 7.ª dimensión se ignoraría')
    const filas = puntuar(), mej = filas.slice(0, 6); if (mej.length < 3) throw new Error('hacen falta ≥ 3 puntuados')
    const D = ESP.length, mu = Array.from({ length: D }, (_, d) => mej.reduce((s, f) => s + f.u[d], 0) / mej.length)
    const C = Array.from({ length: D }, (_, a) => Array.from({ length: D }, (_, b) => 1.5 * mej.reduce((s, f) => s + (f.u[a] - mu[a]) * (f.u[b] - mu[b]), 0) / (mej.length - 1) + (a === b ? 0.002 : 0)))
    for (const nom of ['para_tauh_rec_ms', 'para_P_frac']) { const k = ESP.findIndex(e => e[0] === nom); if (C[k][k] < TAUH_SD ** 2) C[k][k] = TAUH_SD ** 2 }   // dimensiones nuevas   // dimensión nueva: sin dispersión en la tanda 1
    const L = C.map(r => r.slice()); for (let i = 0; i < D; i++) for (let j = 0; j <= i; j++) { let s = C[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(Math.max(s, 1e-9)) : s / L[j][j] } for (let i = 0; i < D; i++) for (let j = i + 1; j < D; j++) L[i][j] = 0
    s0 = 20261127 + 1000 * t
    for (let i = 0; i < n; i++) { const z = Array.from({ length: D }, normal); lista.push(mu.map((m, a) => Math.min(1, Math.max(0, m + L[a].reduce((s, l, b) => s + l * z[b], 0))))) } }
  const V6 = require(path.join(CAND, 'v6', 'v6.js'))
  const nombres = lista.map((u, i) => { const nom = `v8_t${t}_${String(i).padStart(2, '0')}`, x = deCubo(u); let nota = `tanda ${t}, punto ${i}, u = ${u.map(x => x.toFixed(3)).join(',')}`
    escribirCandidato(nom, x, nota)
    if (t > 1) { const pf = path.join(CAND, nom, 'parametros.json'), par = JSON.parse(fs.readFileSync(pf, 'utf8'))
      try { V6.tablaV6(par.valores, { contexto: '3c' }) } catch (e) { if (!/P_frac|ventana|frac/i.test(e.message)) throw e
        x.para_P_frac = null; escribirCandidato(nom, x, nota + `; para_P_frac ${par.valores.para_P_frac} imposible con su ventana (${e.message.slice(0, 80)}): suelo 0`); console.log(`${nom}: P_frac imposible → suelo 0`) } }
    return nom })
  fs.writeFileSync(path.join(REG, `tanda${t}.txt`), nombres.join('\n') + '\n')
  fs.writeFileSync(path.join(REG, `diseno_t${t}.json`), JSON.stringify(lista.map((u, i) => ({ nombre: nombres[i], u, x: deCubo(u) })), null, 1))
  console.log(`tanda ${t}: ${n} candidatos → banco/registros/m2/v8/tanda${t}.txt`) }

// los 3 mejores de una tanda (por la 3C) que aún no tienen corrida en la red → banco/registros/m2/v8/red_t<t>.txt
function paraRed(t) { const filas = puntuar().filter(f => f.nombre.startsWith(`v8_t${t}_`) && !f.A).sort((a, b) => b.rasgos - a.rasgos || a.distancia - b.distancia).slice(0, 3)
  fs.writeFileSync(path.join(REG, `red_t${t}.txt`), filas.map(f => f.nombre).join('\n') + '\n'); console.log(`a la red (tanda ${t}): ${filas.map(f => f.nombre).join(' ')}`)
  // desde la tanda 2, la red calibrada de P2-66 (suelo del cansancio 0,10; LN exc → Full × 0,4)
  const extra = t >= 2 ? ' K_LNEXC_FULL=0.4' : ''   // P2-69: la red de juicio es la actual con solo LN exc → Full × 0,4 (el cansancio CANS_LN_* NO se adopta)
  fs.writeFileSync(path.join(REG, `cola_red_t${t}.txt`), filas.map(f => `red_${f.nombre}|entrega/full-v2/integrar.js CANDIDATO=entrega/full-v2/candidatos/${f.nombre} FULL_TIPOS=b OLOR_MS=2000 SEMILLA=12345${extra}`).join('\n') + '\n') }
const [cmd, a, b] = process.argv.slice(2)
if (cmd === 'generar') generar(+a, +(b || (+a === 1 ? 24 : 8)))
else if (cmd === 'puntuar') puntuar()
else if (cmd === 'red') paraRed(+a)
else console.log('uso: node matematicas/v8.js generar <tanda> [n] | puntuar')
