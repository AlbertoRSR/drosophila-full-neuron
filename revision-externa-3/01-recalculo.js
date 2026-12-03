// revision-externa-3/01-recalculo.js — Auditoría externa 3 (Fable). SOLO LEE. No usa ningún programa del equipo
// (ni juicio.js, ni elegir.js, ni puntuacion_*.js): rehace A, B-fiel, C y la elección desde banco/resultados/*.json.
// Uso: node revision-externa-3/01-recalculo.js   (≈ 5–10 s)
'use strict'
const fs = require('fs'), path = require('path')
const E = path.join(__dirname, '..'), RES = path.join(E, 'banco', 'resultados')
const lee = f => JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'))
const todos = fs.readdirSync(RES)
const media = a => a.reduce((x, y) => x + y, 0) / a.length
const sd = a => { if (a.length < 2) return 0; const m = media(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)) }
const mediana = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2 }
const f1 = x => (Number.isFinite(x) ? x.toFixed(1) : String(x)), f2 = x => (Number.isFinite(x) ? x.toFixed(2) : String(x))
const exc = z => Math.max(0, Math.abs(z) - 2)
const zVal = (xs, real, sdat) => (media(xs) - real) / Math.sqrt(sdat ** 2 + sd(xs) ** 2 / xs.length)
const zProp = (k, n, p0) => Math.min(0, (k / n - p0) / Math.sqrt(p0 * (1 - p0) / n))
const CAND = ['f2r_0_g45', 'f2k_g45_k16'], SEM = Array.from({ length: 20 }, (_, i) => 101 + i)

// ───────────── A: red ─────────────
function hann(ts, t) { let v = 0; for (const s of ts) { const d = s - t; if (d > -75 && d < 75) v += 0.5 * (1 + Math.cos(Math.PI * d / 75)) } return v / 75 * 1000 }
const A = {}
for (const c of CAND) {
  A[c] = {}
  for (const s of SEM) {
    const fl = todos.filter(f => f.startsWith(`integrar_${c}_o1000_s${s}_comprobar_`))
    if (fl.length !== 1) throw new Error(`A ${c} s${s}: ${fl.length} archivos`)
    const j = lee(fl[0]), t0 = j.t_olor_ms, cel = j.full.filter(x => String(x.tipo).replace(/"/g, '') === 'lLN2F_b')
    A[c][s] = cel.map(x => { const rel = x.ts.map(t => t - t0), olor = rel.filter(t => t >= 0 && t <= 1000)
      const cv = []; for (let t = 0; t <= 1000; t++) cv.push(hann(rel, t))
      return { idx: x.idx, reposo: x.ts.filter(t => t > 500 && t <= 2000).length / 1.5, nOlor: olor.length, primero: olor.length ? olor[0] : NaN, ultimo: olor.length ? olor[olor.length - 1] : NaN, pico: Math.max(...cv), cv } })
  }
}
function bloqueA(c, ks) {
  const idxs = A[c][SEM[0]].map(x => x.idx), n = ks.length
  let e = 0; const det = {}
  // A1 y A2-r: peor célula
  let zA1 = 0, zA2r = 0
  for (const i of idxs) { const v = ks.map(k => A[c][k].find(x => x.idx === i))
    zA1 = Math.min(zA1, zProp(v.filter(x => x.reposo <= 1).length, n, 0.95)); zA2r = Math.min(zA2r, zProp(v.filter(x => x.pico >= 20).length, n, 0.9)) }
  // A2-m: pico de la curva media (4 × semillas)
  const cm = new Float64Array(1001); for (const k of ks) for (const x of A[c][k]) for (let t = 0; t <= 1000; t++) cm[t] += x.cv[t] / (4 * n)
  const pico = Math.max(...cm), ps = ks.map(k => { const m = new Float64Array(1001); for (const x of A[c][k]) for (let t = 0; t <= 1000; t++) m[t] += x.cv[t] / 4; return Math.max(...m) })
  const sm = Math.max(sd(ps) / Math.sqrt(n), Math.sqrt(10 * pico / (4 * n))), zA2m = (pico - 83.5) / Math.sqrt(81 + sm * sm)
  // A2-g: pico de la curva media de la 115447 / pico de la curva media de las otras 3
  const cg = new Float64Array(1001), co = new Float64Array(1001)
  for (const k of ks) for (const x of A[c][k]) for (let t = 0; t <= 1000; t++) { if (x.idx === 115447) cg[t] += x.cv[t] / n; else co[t] += x.cv[t] / (3 * n) }
  const a = Math.max(...cg), b = Math.max(...co), r = a / b
  const as = ks.map(k => A[c][k].find(x => x.idx === 115447).pico), bs = ks.map(k => { const m = new Float64Array(1001); for (const x of A[c][k]) if (x.idx !== 115447) for (let t = 0; t <= 1000; t++) m[t] += x.cv[t] / 3; return Math.max(...m) })
  const ma = media(as), mb = media(bs), cov = as.reduce((q, x, i) => q + (x - ma) * (bs[i] - mb), 0) / (n - 1)
  const va = Math.max(sd(as) ** 2 / n, 10 * a / n), vb = Math.max(sd(bs) ** 2 / n, 10 * b / (3 * n)), sr = Math.sqrt(Math.max(0, r * r * (va / a ** 2 + vb / b ** 2 - 2 * (cov / n) / (a * b))))
  const zA2g = r > 1 ? (r - 1) / sr : r < 0.4 ? (r - 0.4) / sr : 0
  e = exc(zA1) + exc(zA2r) + exc(zA2m) + exc(zA2g)
  return { e, zA1, zA2r, pico, zA2m, r, sr, zA2g }
}
console.log('════ A · red (semillas 101–120), recalculado sin código del equipo')
for (const c of CAND) {
  const b = bloqueA(c, SEM); console.log(`\n${c}: exceso_A ${f2(b.e)} · A2-m pico ${f1(b.pico)} Hz z ${f2(b.zA2m)} · A2-g ${f2(b.r)} ± ${f2(b.sr)} z ${f2(b.zA2g)} · zA1 ${f2(b.zA1)} zA2r ${f2(b.zA2r)}`)
  console.log('  célula | calla(≤1Hz) | responde≥20 | ≥40 | pico por semilla: mín·med·máx | disparos en 1 s de olor: mín·med·máx (DE) | último disparo ms: med·máx | corr(nº disparos, semilla) ')
  for (const i of A[c][101].map(x => x.idx)) { const v = SEM.map(k => A[c][k].find(x => x.idx === i)), p = v.map(x => x.pico), nn = v.map(x => x.nOlor), u = v.map(x => x.ultimo).filter(Number.isFinite)
    console.log(`  ${i} | ${v.filter(x => x.reposo <= 1).length}/20 | ${v.filter(x => x.pico >= 20).length}/20 | ${v.filter(x => x.pico >= 40).length}/20 | ${f1(Math.min(...p))}·${f1(mediana(p))}·${f1(Math.max(...p))} | ${Math.min(...nn)}·${mediana(nn)}·${Math.max(...nn)} (${f2(sd(nn))}) | ${f1(mediana(u))}·${f1(Math.max(...u))} | primero med ${f1(mediana(v.map(x => x.primero).filter(Number.isFinite)))}`) }
  // histograma de nº de disparos por célula×semilla
  const h = {}; for (const k of SEM) for (const x of A[c][k]) h[x.nOlor] = (h[x.nOlor] || 0) + 1
  console.log('  nº de disparos en el olor (célula×semilla): ' + Object.entries(h).map(([k, v]) => `${k}:${v}`).join(' '))
  // disparos tras 300 ms
  let tard = 0; for (const k of SEM) for (const x of A[c][k]) tard += x.cv.slice(300).some(v => v > 0) ? 1 : 0
  console.log(`  célula×semilla con algún disparo después de ≈ 0,3 s del inicio del olor: ${tard}/80`)
}

// ───────────── B-fiel ─────────────
const COND = [['corriente', 100], ['corriente', 125], ['sello', 100], ['sello', 125]]
const B = {}, Bmeta = {}
for (const c of CAND) { B[c] = {}; Bmeta[c] = {}
  for (const [m, I] of COND) { const key = `${m}_${I}`, fl = todos.filter(f => f.startsWith(`f2c_bfiel_${c}_${m}_i${I}_dur3_comprobar_`) && /RUIDO_BFIELttx45/.test(f)); B[c][key] = {}; Bmeta[c][key] = []
    for (const f of fl) { const j = lee(f); Bmeta[c][key].push({ f, plataforma: j.huella && j.huella.plataforma, sinRuidoEspera: j.sin_ruido.disparos_espera.length, sinRuidoEsc: j.sin_ruido.disparos_escalon.length, sdTTX: j.ruido_ttx45 && j.ruido_ttx45.sd_comprobacion_mV, vSinRuido: j.sin_ruido.v_soma_fin_espera, mant: j.mantenimiento_pA, sello: j.sello_nS })
      for (const s of j.semillas) { if (B[c][key][s.semilla]) throw new Error('semilla repetida'); B[c][key][s.semilla] = s } }
    if (Object.keys(B[c][key]).length !== 20) throw new Error(`B ${c} ${key}: ${Object.keys(B[c][key]).length} semillas`) } }
const REAL_T = [/* se leen del equipo solo los valores reales, de tolerancias.json */]
const R = { R2: [-45.3, 0.5], R3: [0.085, 0.003], R4: [8, Math.sqrt(8)], R5: [2, Math.sqrt(2)], R6: [29.1, 2.0], R8: [-23.6, 0.4] }
function rasgos(c, key, ks) {
  const S = ks.map(k => B[c][key][k]), n = S.length, T = S.map(s => s.tiempos.filter(t => t >= 0 && t < 3 + 1e-6).sort((a, b) => a - b))
  const z = {}
  z.R1 = zProp(S.filter(s => !(s.D2_disp_antes > 0)).length, n, 0.95)
  z.R2 = zVal(S.map(s => s.D1_v_antes), ...R.R2)
  z.R3 = zVal(T.map(t => t.length ? t[0] : 3), ...R.R3)
  z.R4 = zVal(T.map(t => t.length), ...R.R4)
  z.R5 = zVal(T.map(t => t.filter(x => x > 1.5).length), ...R.R5)
  z.R6 = zVal(S.map(s => s.D14_altura_soma).filter(Number.isFinite), ...R.R6)
  z.R7 = zProp(T.filter(t => t.length && t[t.length - 1] >= 2.25 && t.filter(x => x >= 1.5).length >= 2).length, n, 0.5)
  z.R8 = zVal(S.map(s => s.D3_meseta), ...R.R8)
  return { z, e: Object.values(z).reduce((q, x) => q + exc(x), 0) }
}
const excB = (c, ks) => media(COND.map(([m, I]) => rasgos(c, `${m}_${I}`, ks).e))
console.log('\n════ B-fiel (3 s, ttx45, 20 semillas), recalculado')
for (const c of CAND) { console.log(`\n${c}: exceso_B (media de 4 condiciones) = ${f2(excB(c, SEM))}`)
  for (const [m, I] of COND) { const key = `${m}_${I}`, r = rasgos(c, key, SEM), S = SEM.map(k => B[c][key][k])
    const nEsc = S.map(s => s.tiempos.filter(t => t >= 0 && t <= 3).length), nEsp = S.map(s => s.disparos_espera.length), nUlt = S.map(s => s.disparos_espera.filter(t => t >= -3).length)
    const ant1 = S.map(s => s.D2_disp_antes)
    console.log(`  ${key}: ` + Object.entries(r.z).map(([k, v]) => `${k} ${f2(v)}`).join(' · ') + ` · exceso ${f2(r.e)}`)
    console.log(`     disparos en el escalón (3 s): media ${f1(media(nEsc))} [${Math.min(...nEsc)}–${Math.max(...nEsc)}] = ${f2(media(nEsc) / 3)} Hz · en los 20 s de espera a −45,3: media ${f1(media(nEsp))} = ${f2(media(nEsp) / 20)} Hz · en los 3 s JUSTO antes del escalón: media ${f1(media(nUlt))} = ${f2(media(nUlt) / 3)} Hz · en el último 1 s: ${f1(media(ant1))}`)
    console.log(`     semillas con MÁS disparos en los 3 s de antes que en el escalón: ${S.filter((s, i) => nUlt[i] >= nEsc[i]).length}/20 · altura media ${f1(media(S.map(s => s.D14_altura_soma).filter(Number.isFinite)))} mV · meseta ${f1(media(S.map(s => s.D3_meseta)))} · V antes ${f1(media(S.map(s => s.D1_v_antes)))} · DE del V antes (D13) ${f1(media(S.map(s => s.D13_sd_antes)))} mV · primer disparo: mediana ${f2(mediana(S.map(s => s.tiempos.length ? s.tiempos[0] : 3)))} s, DE ${f2(sd(S.map(s => s.tiempos.length ? s.tiempos[0] : 3)))}`)
    const mt = Bmeta[c][key]
    console.log(`     SIN RUIDO (control guardado en cada archivo): disparos en la espera ${mt.map(x => x.sinRuidoEspera).join('/')} · en el escalón ${mt.map(x => x.sinRuidoEsc).join('/')} · V soma fin de espera ${mt.map(x => x.vSinRuido).join('/')} · plataforma ${[...new Set(mt.map(x => x.plataforma))].join(',')} · DE con TTX ${mt.map(x => f2(x.sdTTX)).join('/')}`)
  } }
// contribución de cada rasgo a la diferencia
console.log('\nContribución de cada rasgo a la diferencia de exceso f2k − f2r (media de las 4 condiciones):')
const contrib = {}; for (const [m, I] of COND) { const a = rasgos('f2k_g45_k16', `${m}_${I}`, SEM).z, b = rasgos('f2r_0_g45', `${m}_${I}`, SEM).z; for (const k of Object.keys(a)) contrib[k] = (contrib[k] || 0) + (exc(a[k]) - exc(b[k])) / 4 }
console.log('  ' + Object.entries(contrib).map(([k, v]) => `${k} ${f2(v)}`).join(' · ') + ` · total ${f2(Object.values(contrib).reduce((a, b) => a + b, 0))}`)

// ───────────── bootstrap emparejado propio (otro generador de azar) ─────────────
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
function boot(ks, fA, fB, nB = 2000, seed = 20261204) { const u = rng(seed), th = fA(ks) - fB(ks), d = []
  for (let b = 0; b < nB; b++) { const k = ks.map(() => ks[Math.floor(u() * ks.length)]); d.push(fA(k) - fB(k)) }
  d.sort((x, y) => x - y); const lo = d[Math.ceil(0.025 * nB) - 1], hi = d[Math.ceil(0.975 * nB) - 1]
  return { th, basico: [2 * th - hi, 2 * th - lo], percentil: [lo, hi], Ppos: d.filter(x => x > 0).length / nB } }
console.log('\n════ Elección: diferencia emparejada f2k − f2r, bootstrap propio (2 000 remuestreos, otro generador y otra semilla de azar)')
const bA = boot(SEM, ks => bloqueA('f2k_g45_k16', ks).e, ks => bloqueA('f2r_0_g45', ks).e, 2000)
console.log(`  A: ${f2(bA.th)} · básico [${f2(bA.basico[0])} a ${f2(bA.basico[1])}] · percentil [${f2(bA.percentil[0])} a ${f2(bA.percentil[1])}] · P(dif>0) ${f2(bA.Ppos)}`)
for (const sd_ of [1, 2, 3]) { const x = boot(SEM, ks => bloqueA('f2k_g45_k16', ks).e, ks => bloqueA('f2r_0_g45', ks).e, 2000, sd_); console.log(`     (otra semilla de azar ${sd_}) A básico [${f2(x.basico[0])} a ${f2(x.basico[1])}] percentil [${f2(x.percentil[0])} a ${f2(x.percentil[1])}]`) }
const bB = boot(SEM, ks => excB('f2k_g45_k16', ks), ks => excB('f2r_0_g45', ks), 2000)
console.log(`  B: ${f2(bB.th)} · básico [${f2(bB.basico[0])} a ${f2(bB.basico[1])}] · percentil [${f2(bB.percentil[0])} a ${f2(bB.percentil[1])}]`)
// B sin R8 y sin R1; B con |z| recortado a 10; B por nº de rasgos FALLA
const excBsin = (quita, tope) => (c, ks) => media(COND.map(([m, I]) => { const z = rasgos(c, `${m}_${I}`, ks).z; return Object.entries(z).filter(([k]) => !quita.includes(k)).reduce((q, [, x]) => q + Math.max(0, Math.min(Math.abs(x), tope || Infinity) - 2), 0) }))
for (const [nom, q, tope] of [['sin R8', ['R8']], ['sin R8 ni R1', ['R8', 'R1']], ['sin R8, R4, R5 (solo R1,R2,R3,R6,R7)', ['R8', 'R4', 'R5']], ['con |z| recortado a 10', [], 10], ['sin R4 ni R5 (los dos rasgos «de recuento»)', ['R4', 'R5']]]) {
  const f = excBsin(q, tope), x = boot(SEM, ks => f('f2k_g45_k16', ks), ks => f('f2r_0_g45', ks), 1000); console.log(`  B ${nom}: ${f2(x.th)} básico [${f2(x.basico[0])} a ${f2(x.basico[1])}]`) }

// ───────────── C · Salman ─────────────
console.log('\n════ C · Salman (−60 pA, ruido de base, semillas 101–105)')
const S7 = JSON.parse(fs.readFileSync(path.join(E, 'banco', 'salman_7full.json'), 'utf8')).celulas.filter(c => c.conjunto === 'hoja7').map(c => ({ n: c.nombre || c.id, ...c.resumen_oficial }))
const fiReal = S7.map(c => c.FI.filter(f => f.dI_pA >= 0 && f.dI_pA <= 350).reduce((a, f) => a + f.n_media, 0)), Rr = S7.map(c => c.R_MOhm), tr = S7.map(c => c.tau2_lenta_ms_mediana)
console.log(`  REAL (7 Full): F–I total 0…350 pA por célula: ${fiReal.map(f1).join(' / ')} → media ${f2(media(fiReal))}, DE ${f2(sd(fiReal))}, SEM ${f2(sd(fiReal) / Math.sqrt(7))}, mediana ${f2(mediana(fiReal))}; células que NO disparan nada: ${fiReal.filter(x => x === 0).length}/7`)
console.log(`  REAL R: ${Rr.join(' / ')} → media ${f2(media(Rr))} SEM ${f2(sd(Rr) / Math.sqrt(7))} · τ lenta: ${tr.join(' / ')} → media ${f2(media(tr))} SEM ${f2(sd(tr) / Math.sqrt(7))}`)
const Cm = {}
for (const c of CAND) { const f = todos.find(x => x.startsWith(`salman_v6_${c}_h-60_comprobar_`)), j = lee(f), eq = JSON.parse(fs.readFileSync(path.join(E, 'banco', 'registros', 'm3', `c_salman_${c}_h-60_comprobar.json`), 'utf8'))
  Cm[c] = {}
  console.log(`\n  ${c} (${j.huella && j.huella.plataforma}; ${j.barridos.length} barridos)`)
  for (const s of [101, 102, 103, 104, 105]) { const bs = j.barridos.filter(b => b.semilla === s), fi = bs.filter(b => b.dI_pA >= 0 && b.dI_pA <= 350)
    const nSim = fi.reduce((a, b) => a + b.disparos_ms.filter(t => t >= b.t_ini_ms && t <= b.t_fin_ms).length, 0), nSimTodo = fi.reduce((a, b) => a + b.disparos_ms.length, 0)
    // R propia: ΔV estacionario (últimos 100 ms del escalón − 50 ms previos) / ΔI en los escalones negativos
    const Rs = bs.filter(b => b.dI_pA < 0).map(b => { const dt = j.dt_ms, i0 = Math.round(b.t_ini_ms / dt), i1 = Math.round(b.t_fin_ms / dt); const base = media(b.v.slice(Math.max(0, i0 - Math.round(50 / dt)), i0)), fin = media(b.v.slice(i1 - Math.round(100 / dt), i1)); return (fin - base) / b.dI_pA * 1000 })
    // por corriente
    const porI = fi.map(b => `${b.dI_pA}:${b.disparos_ms.filter(t => t >= b.t_ini_ms && t <= b.t_fin_ms).length}`).join(' ')
    const alt = fi.flatMap(b => b.altura_umbral_mV || [])
    const e = eq.semillas.find(x => x.semilla === s).medidas
    Cm[c][s] = { nSim, R: media(Rs), fiEq: e.FI_total_0a350, Req: e.R_MOhm, tauEq: e.tau_lenta_ms }
    console.log(`    s${s}: disparos del simulador en los escalones 0…350 pA = ${nSim} (todo el barrido ${nSimTodo}) [${porI}] · detector del equipo ${e.FI_total_0a350} · R mía ${f1(media(Rs))} MΩ (equipo ${e.R_MOhm}) · τ lenta equipo ${e.tau_lenta_ms} · altura sobre umbral mediana ${alt.length ? f1(mediana(alt)) : '—'} mV (n ${alt.length})`) }
}
const realC = { R: [media(Rr), sd(Rr) / Math.sqrt(7)], tau: [media(tr), sd(tr) / Math.sqrt(7)], fi: [media(fiReal), Math.max(sd(fiReal) / Math.sqrt(7), Math.max(1, Math.sqrt(media(fiReal))))] }
for (const c of CAND) { const k = [101, 102, 103, 104, 105]
  const zR = zVal(k.map(s => Cm[c][s].Req), ...realC.R), zT = zVal(k.map(s => Cm[c][s].tauEq), ...realC.tau), zF = zVal(k.map(s => Cm[c][s].fiEq), ...realC.fi), zFs = zVal(k.map(s => Cm[c][s].nSim), ...realC.fi)
  const tm = mediana(k.map(s => Cm[c][s].tauEq)); const zF_DE = (media(k.map(s => Cm[c][s].fiEq)) - media(fiReal)) / sd(fiReal)
  console.log(`  ${c}: zR ${f2(zR)} · zτ(media) ${f2(zT)} · τ mediana ${f1(tm)} → z ${f2((tm - realC.tau[0]) / realC.tau[1])} · zFI(detector equipo) ${f2(zF)} · zFI(contador del simulador) ${f2(zFs)} · exceso_C ${f2(exc(zR) + exc(zT) + exc(zF))} · FI frente a la DE ENTRE CÉLULAS reales (no SEM): ${f2(zF_DE)} DE; frente a la célula que más dispara (${f1(Math.max(...fiReal))}): modelo ${f1(media(k.map(s => Cm[c][s].fiEq)))}`) }
const excC = (c, ks) => exc(zVal(ks.map(s => Cm[c][s].Req), ...realC.R)) + exc(zVal(ks.map(s => Cm[c][s].tauEq), ...realC.tau)) + exc(zVal(ks.map(s => Cm[c][s].fiEq), ...realC.fi))
const bC = boot([101, 102, 103, 104, 105], ks => excC('f2k_g45_k16', ks), ks => excC('f2r_0_g45', ks), 2000)
console.log(`  C emparejado f2k − f2r: ${f2(bC.th)} básico [${f2(bC.basico[0])} a ${f2(bC.basico[1])}]`)
