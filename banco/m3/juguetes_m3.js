// banco/m3/juguetes_m3.js — PRUEBA DE LOS JUGUETES de las reglas de cálculo de la misión 3 (MISION §3 tarea 0.5; §4.1). Matemático, 28/11/2026.
// No simula nada. Todo cambio en juicio.js, bootstrap.js, elegir.js, puntuacion_directa.js o puntuacion_red.js se commitea solo si esto sale «TODO BIEN».
//
// Qué comprueba (cada línea dice BIEN o MAL; al final, el total):
//  1. juicio.js: cuentas a mano (z, recuentos σ = max(1, √real), Wilson, bandas, estados y excesos).
//  2. Los tres juguetes de la 3C (perfecto, 1 disparo, 40 disparos; familias A, B, C de matematicas/juguetes_puntuacion.js), con 3 s y 6 s,
//     en B-fiel y en B-ΔV: el exceso de R1–R8 los ordena perfecto < 1 disparo < 40 disparos, y el perfecto CUMPLE todo.
//     Decisión de rama de la Fase 1 (ramaFase1, 3 semillas): el perfecto PASA, los otros (y el callado) NO PASAN.
//     «Perfecto con Poisson» (tasa de la 3C real con ruido de Poisson): su probabilidad de pasar la rama con 3 y con 6 semillas.
//     Y puntuar() (la D de la misión 2) no ha cambiado: D(V6) = 2,444 y D(V9-A) = 2,339 con los JSON de la v2.
//  3. Cuatro juguetes de la red (bloque A): «perfecta», «muda» (la 115447 no responde), «interruptor» (cada Full 150 Hz o nada) y «reposo» (+5 Hz):
//     solo la perfecta tiene exceso 0; la muda falla A2-r y A2-g; la de reposo falla A1; la interruptor falla A2-r.
//  4. Dos comparaciones EMPAREJADAS (20 semillas con azar común entre candidatos, como en el banco):
//     (a) con diferencia real (+6 disparos por semilla) → el IC emparejado excluye el 0 y gana el bueno; (b) sin diferencia (los dos con la
//         misma ley) → el IC emparejado contiene el 0 (empate). Que sin emparejar se pierde la diferencia se ve en el punto 5 con los datos reales.
//     Y elegir.js con dos expedientes de juguete decide en el bloque correcto.
//  5. Reproduce a los jueces: D(V6) − D(V9-A) emparejado = +0,105 [percentil 0,046–0,203] (02-juez-matematico-d.js).
//  --cobertura: además, 100 repeticiones del caso sin diferencia (400 remuestreos cada una): falsos «gana» ≈ 5 % (tarda ≈ 1–2 min).
// Uso (el revisor): cd equipo && nice -n 10 timeout 900 ~/.local/opt/node/bin/node banco/m3/juguetes_m3.js [--cobertura]
'use strict'
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process')
const E = path.join(__dirname, '..', '..'), J = require('./juicio.js'), BS = require('./bootstrap.js')
const PD = require(path.join(E, 'banco', 'f3', 'puntuacion_directa.js')), PR = require(path.join(E, 'banco', 'f3', 'puntuacion_red.js'))
let bien = 0, mal = 0
const ok = (c, txt) => { c ? bien++ : mal++; console.log(`${c ? 'BIEN' : 'MAL '}  ${txt}`) }
const cerca = (a, b, t = 1e-3) => Math.abs(a - b) <= t
const prng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const normal = u => () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u())

console.log('== 1. juicio.js (cuentas a mano)')
{ const z = J.zValor([1, 2, 3], 0, 1); ok(cerca(z.z, 2 / Math.sqrt(1 + 1 / 3), 1e-3) && z.estado === 'CUMPLE', `zValor [1,2,3] frente a 0 ± 1: z = 2/√(1+1/3) = 1,732 → ${z.z} ${z.estado}`)
  const r = J.zRecuento([1, 1, 1], 8); ok(cerca(r.z, -7 / Math.sqrt(8), 1e-3) && r.estado === 'SIN DECIDIR', `recuento 1 frente a 8: σ = √8, z = −2,475 → ${r.z} ${r.estado}`)
  ok(J.sigmaRecuento(0) === 1 && J.sigmaRecuento(0.5) === 1 && cerca(J.sigmaRecuento(9), 3), 'σ de recuento = max(1, √real): 0 → 1; 0,5 → 1; 9 → 3')
  const w = J.wilson(18, 20); ok(cerca(w[0], 0.6990, 1e-3) && cerca(w[1], 0.9721, 1e-3), `Wilson 95 % de 18/20 = [0,699 ; 0,972] → ${w.map(x => x.toFixed(4))}`)
  const p1 = J.zProporcion(19, 20, 0.95), p2 = J.zProporcion(17, 20, 0.95), p3 = J.zProporcion(15, 20, 0.95), p4 = J.zProporcion(20, 20, 0.95)
  ok(p1.estado === 'CUMPLE' && p2.estado === 'SIN DECIDIR' && p3.estado === 'FALLA' && p4.z === 0, `proporción frente a 95 %: 19/20 ${p1.estado} (${p1.z}), 17/20 ${p2.estado} (${p2.z}), 15/20 ${p3.estado} (${p3.z}), 20/20 z = ${p4.z}`)
  const b1 = J.zBanda(0.7, 0.1, [0.4, 1]), b2 = J.zBanda(0.15, 0.1, [0.4, 1]), b3 = J.zBanda(1.4, 0.1, [0.4, 1]); ok(b1.z === 0 && cerca(b2.z, -2.5) && b2.estado === 'SIN DECIDIR' && b3.estado === 'FALLA', `banda 40–100 %: 0,7 dentro (z ${b1.z}); 0,15 ± 0,1 → z −2,5 ${b2.estado}; 1,4 ± 0,1 → z +4 ${b3.estado}`)
  ok(J.exceso(1.5) === 0 && cerca(J.exceso(-2.5), 0.5) && J.exceso(-50) === 48 && J.exceso(-Infinity) === J.tolerancias().z_tope - 2, `exceso = max(0, |z| − 2) SIN recorte (M3-03): 1,5 → 0; −2,5 → 0,5; −50 → 48; solo ∞ → ${J.tolerancias().z_tope - 2}`)
  { const X = J.exceso(-50), Y = J.exceso(-7) + J.exceso(-7); ok(X > Y, `sin recorte no se invierte la elección (revisión C2): un fallo de z −50 suma ${X} > dos de z −7 suman ${Y}`) }
  const n = J.zValor([], 5, 1); ok(n.estado === 'FALLA', 'rasgo que no se puede medir en ninguna semilla → FALLA') }

console.log('\n== 2. Juguetes de la 3C (perfecto, 1 disparo, 40 disparos)')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'jug_m3_')), NODE = process.execPath
for (const DUR of [3, 6]) {
  const dir = path.join(TMP, 'd' + DUR); execFileSync(NODE, [path.join(E, 'matematicas', 'juguetes_puntuacion.js'), dir, 'DUR=' + DUR])
  const lee = n => JSON.parse(fs.readFileSync(path.join(dir, `f2c_jug_${n}.json`), 'utf8')).semillas
  for (const ver of ['fiel', 'dV']) for (const fam of ['A', 'B', 'C']) {
    const x = ['perfecto', '1disparo', '40disparos'].map(t => PD.rasgosM3(lee(`${fam}_${t}`), { DUR, version: ver }))
    const todo = Object.values(x[0].R).every(j => j.estado === 'CUMPLE')
    ok(x[0].exceso_B < x[1].exceso_B && x[1].exceso_B < x[2].exceso_B && todo, `${DUR} s · B-${ver} · familia ${fam}: exceso perfecto ${x[0].exceso_B} < 1 disparo ${x[1].exceso_B} < 40 disparos ${x[2].exceso_B}; perfecto cumple los 8: ${todo}`) }
  { const r3 = PD.rasgosM3(lee('B_1disparo').slice(0, 3), { DUR, version: 'fiel' }), sin7 = J.sumaExcesos(Object.fromEntries(Object.entries(r3.R).filter(([k]) => k !== 'R7')))
    ok(r3.R.R7.informativo && r3.exceso_B === sin7, `${DUR} s · rasgosM3 con 3 semillas: R7 «informativo, no decide» (${r3.R.R7.k}/3, z ${r3.R.R7.z}) y fuera del exceso (${r3.exceso_B})`) }
  const tres = n => lee(n).slice(0, 3), rama = ['A_perfecto', 'B_1disparo', 'B_40disparos', 'D_callado'].map(n => PD.ramaFase1(tres(n), { DUR }).veredicto)
  ok(rama[0] === 'PASA' && rama.slice(1).every(v => v === 'NO PASA'), `${DUR} s · decisión de rama con 3 semillas: perfecto ${rama[0]}, 1 disparo ${rama[1]}, 40 disparos ${rama[2]}, callado ${rama[3]}`) }
// «Perfecto con Poisson» (revisión fase 0 §5.1): la tasa de la 3C real (4, 2, 1 y 1 disparos por cuarto del escalón) con ruido de Poisson.
//  En una semilla cumple R7 con p = P(N4 ≥ 1)·… ≈ 0,497. Se mide con 4 000 pruebas su probabilidad de pasar la rama con 3 y con 6 semillas.
{ const DUR = 3, cuartos = [4, 2, 1, 1], u = prng(4242), N = normal(u)
  const pois = l => { let k = 0, p = Math.exp(-l), c = p, x = u(); while (x > c) { k++; p *= l / k; c += p } return k }
  const sem = (i, cu) => { const t = []; cu.forEach((l, q) => { for (let k = pois(l); k > 0; k--) t.push((q + u()) * DUR / 4) }); t.sort((a, b) => a - b)
    return { semilla: i, D2_disp_antes: 0, tiempos: t, D14_altura_soma: t.length ? 29.1 + N() : NaN } }
  let p3 = 0, sd3 = 0, p6 = 0, k7 = 0, nR = 4000
  for (let i = 0; i < nR; i++) { const S = Array.from({ length: 6 }, (_, q) => sem(q + 1, cuartos)), a = PD.ramaFase1(S.slice(0, 3), { DUR })
    k7 += PD.ramaFase1(S.slice(0, 1), { DUR }).R7.cumplen
    if (a.veredicto === 'PASA') { p3++; p6++ } else if (a.veredicto === 'SIN DECIDIR') { sd3++; if (PD.ramaFase1(S, { DUR }).veredicto === 'PASA') p6++ } }
  const P = x => +(x / nR).toFixed(3)
  ok(Math.abs(P(k7) - 0.497) < 0.03, `perfecto con Poisson: cumple R7 en una semilla con p = ${P(k7)} (cuenta: 0,497)`)
  ok(P(p3) > 0.4 && P(p3) < 0.6 && P(p6) > 0.6 && P(p6) < 0.8, `perfecto con Poisson: pasa con 3 semillas P = ${P(p3)} (SIN DECIDIR ${P(sd3)}); con la ampliación a 6, P = ${P(p6)}`)
  console.log(`      PROBABILIDAD DE PASE DEL PERFECTO CON POISSON: con 3 semillas ${P(p3)} · con 3 + 3 (pasa con ≥ 3 de 6 en R7) ${P(p6)}`)
  // ráfaga y silencio (todo en el primer cuarto): 0/3 en R7 → NO PASA siempre, sin ampliar
  let rs = 0; for (let i = 0; i < 500; i++) { const S = Array.from({ length: 3 }, (_, q) => sem(q + 1, [8, 0, 0, 0])); if (PD.ramaFase1(S, { DUR }).veredicto === 'NO PASA') rs++ }
  ok(rs === 500, `ráfaga y silencio con Poisson (8 disparos en el primer cuarto): NO PASA en ${rs} de 500, sin ampliar`)
  const uno = PD.ramaFase1([sem(1, [4, 2, 1, 1]), sem(2, [8, 0, 0, 0]), sem(3, [8, 0, 0, 0])].map((s, q) => q === 0 ? { ...s, tiempos: [0.085, 0.297, 0.435, 0.502, 1.041, 1.443, 2.111, 2.991] } : s), { DUR })
  ok(uno.R7.estado === 'sin decidir' && uno.veredicto !== 'PASA', `R7 en 1 de 3 → R7 «${uno.R7.estado}», veredicto ${uno.veredicto} (SIN DECIDIR si R4 y R6 no fallan)`) }
const F_V6 = path.join(E, 'banco', 'resultados', 'f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json'), F_V9 = path.join(E, 'banco', 'resultados', 'f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json')
const S6 = JSON.parse(fs.readFileSync(F_V6, 'utf8')).semillas, S9 = JSON.parse(fs.readFileSync(F_V9, 'utf8')).semillas
{ const a = PD.puntuar(S6, { DUR: 3 }).distancia, b = PD.puntuar(S9, { DUR: 3 }).distancia; ok(a === 2.444 && b === 2.339, `puntuar() sin cambios: D(V6) ${a} (2,444), D(V9-A) ${b} (2,339)`) }

console.log('\n== 3. Juguetes de la red (bloque A)')
const IDX = [7178, 58146, 110077, 115447]
function corridaRed(semilla, tasa) { // tasa(c, t_ms desde el olor) en Hz; reposo 2 s, olor a los 2 s, 1 s
  const u = prng(semilla * 7919 + 13), full = IDX.map((idx, c) => { const ts = []; for (let t = 0; t < 3000; t++) if (u() < tasa(c, t - 2000, u) / 1000) ts.push(t + u()); return { k: c, idx, tipo: 'lLN2F_b', es7178: idx === 7178, ts } })
  return { semilla, j: { semilla, t_olor_ms: 2000, olor_ms: 1000, full } } }
const perfil = t => t < 20 ? 0 : 120 * Math.exp(-(t - 20) / 80) + 25 * Math.exp(-(t - 20) / 300)
const REDES = {
  perfecta: () => (c, t) => t < 0 ? 0 : perfil(t) * (c === 3 ? 0.7 : 1.1),
  muda: () => (c, t) => t < 0 ? 0 : c === 3 ? 0 : perfil(t) * 1.33,
  interruptor: (s) => { const u = prng(s * 31 + 7), resp = IDX.map(() => u() < 0.6); return (c, t) => t < 0 ? 0 : resp[c] ? perfil(t) * 1.6 : 0 },
  reposo: () => (c, t) => (t < 0 ? 5 : 0) + (t < 0 ? 0 : perfil(t) * (c === 3 ? 0.7 : 1.1)) }
const resA = {}
for (const [nom, f] of Object.entries(REDES)) { const cor = Array.from({ length: 20 }, (_, i) => corridaRed(i + 1, f(i + 1)))
  resA[nom] = PR.bloqueA_m3(PR.prepararA_m3(cor)); const m = resA[nom]
  console.log(`      ${nom}: exceso A ${m.exceso_A} · A1 ${m.A1.estado} · A2-r ${m.A2r.estado} (${m.A2r.z}) · A2-m ${m.A2m.estado} ${m.A2m.valor} Hz · A2-g ${m.A2g.estado} (${m.A2g.valor}) · desglose: ${m.porCelula.map(c => c.idx + ' ' + c.responden + '/20').join(', ')}`) }
ok(resA.perfecta.exceso_A === 0, `la perfecta tiene exceso 0 (${resA.perfecta.exceso_A})`)
ok(resA.muda.A2r.estado === 'FALLA' && resA.muda.A2r.peor_celula === 115447 && resA.muda.A2g.estado === 'FALLA' && resA.muda.A2m.estado === 'CUMPLE', 'la muda: A2-m CUMPLE (la media engaña) pero A2-r y A2-g FALLAN, y el desglose señala la 115447')
ok(resA.reposo.A1.estado === 'FALLA' && resA.interruptor.A2r.estado === 'FALLA', `reposo +5 Hz: A1 ${resA.reposo.A1.estado}; interruptor: A2-r ${resA.interruptor.A2r.estado}`)
ok(['muda', 'interruptor', 'reposo'].every(n => resA[n].exceso_A > resA.perfecta.exceso_A), 'las tres malas tienen más exceso que la perfecta')

console.log('\n== 4. Dos comparaciones emparejadas (azar común por semilla)')
const T3C = [0.169, 0.594, 0.870, 1.004, 2.081, 2.885, 4.222, 5.981]
function semilla3C(s, n, u, N) { const DUR = 3, K = 0.5, t = []
  for (let k = 0; k < n; k++) t.push(Math.min(DUR - 0.01, Math.max(0.01, (k < 8 ? T3C[k] * K : 0.1 + (DUR - 0.2) * u()) + 0.02 * N())))
  t.sort((a, b) => a - b); const sem = { semilla: s, D2_disp_antes: 0, D17_disp: 0, D17_v: -61.8 + 0.3 * N(), tiempos: t, D1_v_antes: -45.31 + 0.3 * N(), D3_meseta: -23.57 + 0.3 * N(),
    D11_vmax: -17.6 + 0.3 * N(), D15_v_01: -44.9 + 0.3 * N(), D15_min: -46.1 + 0.3 * N(), D15_media_08_18: -45.9 + 0.3 * N(), DD_deriva: -0.09 + 0.05 * N(), D4_v30: -29.3 + 0.5 * N(), D4_v50f3: -27.2 + 0.5 * N(), D4_v100: -25.5 + 0.5 * N(),
    D5_cambio: -0.69 + 0.3 * N(), D12_antesTardios: 0.67 + 0.3 * N(), D14_altura_soma: 27.5 + N() }
  return sem }
// azar común: la «excitabilidad» e_s de cada semilla la comparten los dos candidatos (como el ruido de la red con la misma semilla)
function par(dif, sem0) { const uC = prng(sem0), NC = normal(uC), e = Array.from({ length: 20 }, () => 3 * NC())
  const hace = (base, s0) => { const u = prng(s0), N = normal(u); return e.map((es, i) => semilla3C(i + 1, Math.max(1, Math.round(base + es + 0.7 * N())), u, N)) }
  return { X: hace(8, sem0 + 1), Y: hace(8 + dif, sem0 + 2) } }
const fD = S => ks => PD.puntuar(ks.map(k => S[k - 1]), { DUR: 3 }).distancia, fB = S => ks => PD.rasgosM3(ks.map(k => S[k - 1]), { DUR: 3 }).exceso_B, ks20 = Array.from({ length: 20 }, (_, i) => i + 1)
{ const { X, Y } = par(6, 101), rD = BS.emparejado(ks20, fD(X), fD(Y)), rB = BS.emparejado(ks20, fB(X), fB(Y))
  // sin emparejar (el error de la misión 2): bootstrap independiente de cada uno
  const iX = BS.simple(ks20, fD(X), { semilla: 11 }), iY = BS.simple(ks20, fD(Y), { semilla: 12 }), solapan = iX.basico[1] >= iY.basico[0] && iY.basico[1] >= iX.basico[0]
  ok(rD.excluye_0 && rD.signo < 0, `(a) con diferencia real (+6 disparos por semilla, 8 frente a 14): D(X) − D(Y) = ${rD.valor} [básico ${rD.basico.join(' a ')}] → excluye el 0, gana X`)
  console.log(`      exceso B: X − Y = ${rB.valor} [básico ${rB.basico.join(' a ')}]; sin emparejar, D(X) ${iX.valor} [${iX.basico.join('–')}] y D(Y) ${iY.valor} [${iY.basico.join('–')}] ${solapan ? 'SE SOLAPAN (el método viejo diría «empate»)' : 'no se solapan'}`) }
{ const { X, Y } = par(0, 202), rD = BS.emparejado(ks20, fD(X), fD(Y)), rB = BS.emparejado(ks20, fB(X), fB(Y))
  ok(!rD.excluye_0 && !rB.excluye_0, `(b) sin diferencia: D(X) − D(Y) = ${rD.valor} [básico ${rD.basico.join(' a ')}]; exceso B ${rB.valor} [${rB.basico.join(' a ')}] → contienen el 0 (empate)`) }
{ const { X, Y } = par(6, 101), dir = path.join(TMP, 'elegir'); fs.mkdirSync(dir)
  const esc = (n, S) => { const f = path.join(dir, `f2c_${n}.json`); fs.writeFileSync(f, JSON.stringify({ duracion_escalon_s: 3, semillas: S })); return f }
  const ex = (n, S, cal) => { const f = path.join(dir, `exp_${n}.json`); fs.writeFileSync(f, JSON.stringify({ nombre: n, parametros_calibrados: cal, B: [{ etiqueta: 'fiel', archivo: esc(n, S), dur: 3, version: 'fiel' }] })); return f }
  const run = (a, b, et) => execFileSync(NODE, [path.join(__dirname, 'elegir.js'), a, b, '--bloques', 'B,D', '--B', '500', '--prueba', '--sal', path.join(dir, `ver_${et}.json`)]).toString()
  run(ex('bueno', X, 5), ex('malo', Y, 3), 'real'); const v1 = JSON.parse(fs.readFileSync(path.join(dir, 'ver_real.json'))).pares[0].veredicto
  ok(v1.resultado === 'GANA' && v1.ganador === 'bueno' && ['B', 'D'].includes(v1.bloque), `elegir.js, diferencia real: ${v1.resultado} ${v1.ganador} en el bloque ${v1.bloque} (aunque el malo tiene menos ⚪)`)
  // M3-12: sin --prueba, elegir.js rechaza archivos sin «_comprobar_», con «_elegir_» o con semillas < 101
  const rechaza = (a, b) => { try { execFileSync(NODE, [path.join(__dirname, 'elegir.js'), a, b, '--bloques', 'B', '--B', '50', '--sal', path.join(dir, 'ver_rech.json')], { stdio: 'pipe' }); return null } catch (e) { return String(e.stderr) } }
  const exNom = (n, S, nomF, cal) => { const f = path.join(dir, nomF); fs.writeFileSync(f, JSON.stringify({ duracion_escalon_s: 3, version_prueba: 'fiel', manera: 'corriente', corriente_escalon_pA: 100, semillas: S }))
    const e = path.join(dir, `exp_${n}.json`); fs.writeFileSync(e, JSON.stringify({ nombre: n, parametros_calibrados: cal, B: [{ archivo: f, manera: 'corriente', corriente_pA: 100, dur: 3, version: 'fiel' }] })); return e }
  const r1 = rechaza(exNom('e1', X, 'f2c_bfiel_x_elegir_a.json', 5), exNom('e2', Y, 'f2c_bfiel_y_elegir_a.json', 3))
  const S101 = X.map((s, i) => ({ ...s, semilla: 101 + i })), r2 = rechaza(exNom('e3', X, 'f2c_bfiel_x_comprobar_a.json', 5), exNom('e4', S101, 'f2c_bfiel_y_comprobar_a.json', 3))
  const r3 = rechaza(exNom('e5', S101, 'f2c_bfiel_x_comprobar_b.json', 5), exNom('e6', S101, 'f2c_bfiel_y_comprobar_b.json', 3))
  // M3-08: B-fiel solo con RUIDO_BFIEL=ttx45; un B con sus 4 condiciones pero con otro ruido se rechaza, y con ttx45 pasa esa comprobación
  const ex4 = (n, ruido) => { const B = [['corriente', 100], ['corriente', 125], ['sello', 100], ['sello', 125]].map(([m, I]) => { const f = path.join(dir, `f2c_bfiel_${n}_${m}_i${I}_dur3_comprobar_opc-RUIDO_BFIEL${ruido}-SEMILLAS20.json`)
      fs.writeFileSync(f, JSON.stringify({ duracion_escalon_s: 3, version_prueba: 'fiel', manera: m, corriente_escalon_pA: I, huella: { entorno: { RUIDO_BFIEL: ruido } }, semillas: S101 })); return { archivo: f, manera: m, corriente_pA: I, dur: 3, version: 'fiel' } })
    const e = path.join(dir, `exp4_${n}.json`); fs.writeFileSync(e, JSON.stringify({ nombre: n, parametros_calibrados: 5, B })); return e }
  const r4 = rechaza(ex4('r1', 'sint'), ex4('r2', 'sint')), r5 = rechaza(ex4('r3', 'ttx45'), ex4('r4', 'ttx45'))
  ok(r4 && /RUIDO_BFIEL=ttx45/.test(r4) && r5 === null, `elegir.js (Fase 3) rechaza B-fiel con otro ruido (RUIDO_BFIEL=sint: ${!!r4}) y acepta el calibrado con TTX (ttx45: ${r5 === null ? 'pasa' : r5.slice(0, 80)})`)
  ok(r1 && /RECHAZADO .*_elegir_/.test(r1) && r2 && /fuera de 101–120/.test(r2) && r3 && /exactamente/.test(r3), `elegir.js (Fase 3, sin --prueba) rechaza «_elegir_» (${!!r1}), semillas < 101 (${!!r2}) y un B sin sus 4 condiciones (${!!r3})`)
  // M3-13: C con ruido de Salman, 5 semillas emparejadas, decide por bootstrap como los demás (no con una diferencia exacta de 0,001)
  { const u = prng(77), N = normal(u), ruidoS = Array.from({ length: 5 }, () => ({ R: 8 * N(), t: 10 * N(), f: 2 * N() }))
    // azar común por semilla (ruidoS) + un azar propio de cada candidato (otra pieza, mismo ruido de base: correlados, no idénticos)
    const cS = (n, fi0) => { const f = path.join(dir, `c_${n}.json`), up = prng(n.charCodeAt(1) * 131), Np = normal(up)
      fs.writeFileSync(f, JSON.stringify({ tipo: 'salman_por_semilla', entrada: `salman_${n}.json`, semillas: ruidoS.map((r, i) => ({ semilla: i + 1, medidas: { R_MOhm: 70 + r.R + 2 * Np(), tau_lenta_ms: 40 + r.t + 3 * Np(), FI_total_0a350: Math.max(0, fi0 + r.f + Np()) }, informa: {} })) }))
      const e = path.join(dir, `expc_${n}.json`); fs.writeFileSync(e, JSON.stringify({ nombre: n, parametros_calibrados: 5, C: { archivo: f } })); return e }
    const vc = (a, b, et) => { execFileSync(NODE, [path.join(__dirname, 'elegir.js'), a, b, '--bloques', 'C', '--prueba', '--B', '500', '--sal', path.join(dir, `ver_${et}.json`)]); return JSON.parse(fs.readFileSync(path.join(dir, `ver_${et}.json`))).pares[0] }
    const p1 = vc(cS('c1', 20), cS('c2', 20.0045), 'c_poco'), p2 = vc(cS('c3', 20), cS('c4', 40), 'c_mucho')
    ok(!p1.filas[0].decide && p1.veredicto.resultado === 'EMPATE' && p2.filas[0].decide && p2.veredicto.ganador === 'c3', `C con ruido y 5 semillas emparejadas: Δ = ${p1.filas[0].diferencia} → no decide (empate); Δ = ${p2.filas[0].diferencia} [${p2.filas[0].IC95_basico.join(' a ')}] → decide (gana ${p2.veredicto.ganador})`) }
  run(ex('uno', X, 5), ex('otro', X, 3), 'igual'); const v2 = JSON.parse(fs.readFileSync(path.join(dir, 'ver_igual.json'))).pares[0].veredicto
  ok(v2.resultado === 'GANA' && v2.ganador === 'otro' && v2.bloque === 'sencillez', `elegir.js, el mismo modelo dos veces: empate en B y D → ${v2.resultado} ${v2.ganador} por ${v2.bloque} (3 ⚪ frente a 5)`) }

console.log('\n== 5. Reproducir a los jueces con los JSON de la v2')
{ const m6 = Object.fromEntries(S6.map(s => [String(s.semilla), s])), m9 = Object.fromEntries(S9.map(s => [String(s.semilla), s])), com = BS.comunes(m6, m9).comunes
  const r = BS.emparejado(com, ks => PD.puntuar(ks.map(k => m6[k]), { DUR: 3 }).distancia, ks => PD.puntuar(ks.map(k => m9[k]), { DUR: 3 }).distancia)
  const iA = BS.simple(com, ks => PD.puntuar(ks.map(k => m6[k]), { DUR: 3 }).distancia), iB = BS.simple(com, ks => PD.puntuar(ks.map(k => m9[k]), { DUR: 3 }).distancia, { semilla: 8 })
  ok(iA.percentil[0] <= iB.percentil[1] && iB.percentil[0] <= iA.percentil[1], `sin emparejar (el error de la misión 2) los intervalos sueltos se solapan: V6 [${iA.percentil.join('–')}], V9-A [${iB.percentil.join('–')}] → «empate» falso`)
  ok(r.valor === 0.105 && cerca(r.percentil[0], 0.046) && cerca(r.percentil[1], 0.203), `D(V6) − D(V9-A) emparejado = ${r.valor} [percentil ${r.percentil.join('–')}] (jueces: +0,105 [0,046–0,203]); oficial (básico) [${r.basico.join('–')}], BC [${r.bc.join('–')}]: excluye el 0 → V9-A mejor en D`) }

if (process.argv.includes('--cobertura')) { console.log('\n== Cobertura (100 repeticiones sin diferencia, 400 remuestreos)')
  let fp = 0; for (let i = 0; i < 100; i++) { const { X, Y } = par(0, 1000 + 17 * i); if (BS.emparejado(ks20, fD(X), fD(Y), { B: 400, semilla: i + 1 }).excluye_0) fp++ }
  ok(fp <= 12, `falsos «gana» sin diferencia real: ${fp} de 100 (esperado ≈ 5; aceptable ≤ 12)`) }

fs.rmSync(TMP, { recursive: true, force: true })
console.log(`\n${mal ? 'HAY FALLOS' : 'TODO BIEN'}: ${bien} bien, ${mal} mal`); process.exit(mal ? 1 : 0)
