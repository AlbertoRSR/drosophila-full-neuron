// banco/m3b/pruebas/igualdad_v3.js — PRUEBA DE IGUALDAD BIT A BIT de modelos/full-v3 con la entrega (misión 3 bis, 0.6; técnico, 04/12/2026).
// Es MONTAJE (no es del examen: ningún bloque B, S, N, A, R; nada se puntúa ni se mira, solo huellas). Tres comprobaciones:
//   1. archivos: modelos/full-v3/{full.js, parametros.json, nucleo/**} con la misma sha256 que entrega/full-v3/;
//   2. aislada: la célula de la ENTREGA (V6.celulaV6 → F3.crearPoblacion, como nucleo_v6/full.js) y la de modelos/full-v3 por el contrato
//      (banco/m3b/aislada.js), con la MISMA corriente al azar del banco (OU, semilla SEMILLA), 2 s: huella sha256 del voltaje de cada paso;
//   3. red: la copia de la red con el gancho de SIEMPRE (configurar de entrega/full-v3/full.js) y con modelos/full-v3 por el contrato
//      (banco/m3b/red.js): 300 ms de reposo + 200 ms de olor de prueba (+20 Hz, no es el X4): huella del voltaje de las 4 Full cada ms y
//      tiempos de disparo de las Full.
// Uso: banco/turno.sh banco/m3b/pruebas/igualdad_v3.js SEMILLA=9001 PARTE=andamiaje TIPO=montaje LOCAL=1
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), A = require(path.join(EQ, 'banco', 'm3b', 'azar.js'))
const AI = require(path.join(EQ, 'banco', 'm3b', 'aislada.js')), R = require(path.join(EQ, 'banco', 'm3b', 'red.js'))
const S = +(process.env.SEMILLA || 9001)
if (S >= 121 && S <= 140) throw new Error('igualdad_v3: las semillas 121–140 son del torneo')
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const res = { prueba: 'igualdad_v3', semilla: S, casos: {} }
// 1. archivos
{
  const E = path.join(EQ, 'entrega', 'full-v3'), Mo = path.join(EQ, 'modelos', 'full-v3'), dif = []
  const lista = ['full.js', 'parametros.json', ...C.archivosDe(path.join(E, 'nucleo')).map(f => path.relative(E, f))]
  for (const r of lista) { const a = sha(path.join(E, r)), b = fs.existsSync(path.join(Mo, r)) ? sha(path.join(Mo, r)) : 'falta'; if (a !== b) dif.push(r) }
  res.casos.archivos = { igual: dif.length === 0, archivos: lista.length, distintos: dif }
}
// 2. aislada: corriente OU del banco (media 0, σ 40 pA, τ 5 ms) en el electrodo, 2 s, dt 0,1 ms
{
  const dt = 0.1, pasos = 20000, ruido = (sem) => { const g = A.ruidoBanco(sem, 1), ou = A.ou({ media: 0, sigma: 40, tau_ms: 5, dt_ms: dt }); return () => ou.paso(g.paso()[0]) }
  // a) la ENTREGA, como la montaba nucleo_v6/full.js (sin pasar por el contrato)
  const V6 = require(path.join(EQ, 'entrega', 'full-v3', 'nucleo', 'nucleo_v6', 'v6.js')), par = JSON.parse(fs.readFileSync(path.join(EQ, 'entrega', 'full-v3', 'parametros.json'), 'utf8'))
  const k = C.constantesMotor(), c = V6.celulaV6(par.valores, { contexto: 'red' })
  const n = V6.F3.crearPoblacion([0], c.P, { dt, dtSub: par.valores.dtSub_ms ?? 0.025, theta: 0.5, tausExc: k.tausExc, tauInhI: k.tauInhI, V0ref: [-63], Enic: k.Enic }).neus[0]
  const ha = crypto.createHash('sha256'), b1 = new Float64Array(1), I1 = ruido(S), ent = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null }
  let da = 0; for (let q = 0; q < pasos; q++) { ent.Iel = I1(); da += n.paso(ent); b1[0] = n.V[n.M.kEl]; ha.update(Buffer.from(b1.buffer)) }
  // b) modelos/full-v3 por el contrato, con el banco aislado: el mismo OU en un tramo por paso (Iel constante en el paso)
  const I2 = ruido(S), hb = crypto.createHash('sha256'), b2 = new Float64Array(1), m = C.cargarModelo('modelos/full-v3')
  const opc = C.opcionesBanco({ dt, contexto: 'aislada', celulas: [{ indice_cerebro: 7178 }], V0ref: [-63] }); opc.registro = null
  const cel = C.validarPoblacion(m.mod.crearPoblacion([0], m.par, opc), 1).neus[0], e2 = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null, gSello: 0, ESello: 0, ruido: null }
  let db = 0; for (let q = 0; q < pasos; q++) { e2.Iel = I2(); db += cel.paso(e2); b2[0] = cel.v(); hb.update(Buffer.from(b2.buffer)) }
  const sa = ha.digest('hex'), sb = hb.digest('hex')
  res.casos.aislada = { igual: sa === sb && da === db, sha_entrega: sa, sha_contrato: sb, disparos_iguales: da === db, pasos }
  // c) y el banco aislado de verdad (aislada.simular) con Iel = 0: debe dar el mismo voltaje que la entrega sin corriente
  const n0 = V6.F3.crearPoblacion([0], c.P, { dt, dtSub: par.valores.dtSub_ms ?? 0.025, theta: 0.5, tausExc: k.tausExc, tauInhI: k.tauInhI, V0ref: [-63], Enic: k.Enic }).neus[0]
  const h0 = crypto.createHash('sha256'), e0 = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null }
  for (let q = 0; q < 5000; q++) { n0.paso(e0); b1[0] = n0.V[n0.M.kEl]; h0.update(Buffer.from(b1.buffer)) }
  const r0 = AI.simular({ modelo: m, protocolo: { nombre: 'igualdad_reposo', bloque: 'andamiaje', dt, tramos: [{ ms: 500 }] }, semilla: S })
  res.casos.aislada_banco = { igual: h0.digest('hex') === r0.sha256_v_todos_los_pasos, pasos: r0.pasos }
}
// 3. red
{
  const tramos = [{ ms: 300 }, { ms: 200, olor_extra_Hz: 20 }]
  const fullE = require(path.join(EQ, 'entrega', 'full-v3', 'full.js')), parE = JSON.parse(fs.readFileSync(path.join(EQ, 'entrega', 'full-v3', 'parametros.json'), 'utf8'))
  const a = R.simularRed({ modelo: null, semilla: S, tramos, configurarOriginal: red => fullE.configurar(red, parE), grabarV: false })
  const b = R.simularRed({ modelo: C.cargarModelo('modelos/full-v3'), semilla: S, tramos, grabarV: false })
  const ts = x => JSON.stringify(x.full.map(f => f.ts))
  res.casos.red = { igual: a.sha256_v_full_1ms === b.sha256_v_full_1ms && ts(a) === ts(b) && JSON.stringify(a.hist_10ms) === JSON.stringify(b.hist_10ms),
    sha_v_gancho_siempre: a.sha256_v_full_1ms, sha_v_contrato: b.sha256_v_full_1ms, disparos_full_iguales: ts(a) === ts(b),
    resto_de_la_red_igual: JSON.stringify(a.hist_10ms) === JSON.stringify(b.hist_10ms), tramos, version_contrato: b.version_poblacion }
}
res.todo_igual = Object.values(res.casos).every(c => c.igual)
const corrida = process.env.CORRIDA || Date.now()
const etq = HU.anotar(res, { enNombre: ['SEMILLA'] })
const nom = `igualdad_v3_s${S}${etq}_${corrida}.json`
fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], corridas_red: 2, corridas_aisladas: 3, maquina: res.huella.maquina }))
console.log('ESCRITO m3b/' + nom + ' ' + JSON.stringify(Object.fromEntries(Object.entries(res.casos).map(([k, c]) => [k, c.igual]))) + (res.todo_igual ? ' TODO IGUAL' : ' DISTINTO'))
process.exitCode = res.todo_igual ? 0 : 1
