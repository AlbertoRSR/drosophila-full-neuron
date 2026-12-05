// banco/m3b/elegir.js — EL PROGRAMA QUE DECIDE EL TORNEO 3b (misión 3 bis, 0.5; matemático, 04/12/2026; MISION §2.5).
// Entrada: los archivos de rasgos (banco/m3b/examen/rasgos.js) de TODOS los candidatos y controles. Pasos, por este orden:
//   0. Una máquina y mismas opciones en TODO (banco/m3b/huellas.js) y mismas semillas de comprobación para todos (emparejado).
//   1. PUERTA ABSOLUTA por bloque (B, S, N, A, R): ninguna exigencia que decide con veredicto FALLA. Si ningún candidato la pasa entera:
//      «ninguno pasa» con la frase acotada de MISION §4.12, ANTES de ordenar.
//   2. Σz² por bloque (z equivalentes de tolerancias.json → regla_z) y COMPARACIÓN EMPAREJADA por semilla: 2000 remuestreos de las semillas
//      comunes (las mismas para todos en cada remuestreo), IC 95 % de la diferencia de Σz² para cada par, todos contra todos (controles incluidos).
//   3. Cada par se decide por bloques en el orden B → S → A → R → N: el primer bloque cuyo IC excluye el 0 decide. Si ninguno: empate en
//      comprobación → AIC/BIC sobre el ajuste (Σz²_ajuste + 2k, + k·ln n) → menos números libres.
//   4. GANA el candidato (no control) que no pierde contra nadie; si hay varios, desempata el mismo paso 3; si hay ciclos, el de más victorias
//      menos derrotas (y luego AIC). Se dice si algún control gana a todos los candidatos.
//   5. PLIEGUES: «validación» si el candidato pasa la puerta en al menos un bloque cuya fuente NO usó para ajustar (parametros.json →
//      ajustado_con); si no, «calibración, no validación».
//   6. Escribe banco/registros/m3b/eleccion_<fecha>.json. El director lo copia y no lo argumenta.
// Uso: node banco/m3b/elegir.js rasgos_a.json rasgos_b.json … [--semilla-bootstrap 20261204] [--juguete]
//      (fuera de concurso, M3B-35: rasgos con «fuera_de_concurso: true» y «rotulo»; se juzga y compara, pero no gana, no desempata y no tiene AIC/BIC)
//      (--juguete: sin comprobar huellas, para los juguetes de banco/m3b/examen/juguetes.js; --liston: solo controles, Fase 1)
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..')
const J = require(path.join(__dirname, 'juicio.js'))
// M3B-13: con las células de Salman de identidad no verificada (banco/m3b/examen/identidad.json), S sale de la puerta y va al final del orden
const IDENT = JSON.parse(fs.readFileSync(path.join(__dirname, 'examen', 'identidad.json'), 'utf8'))
const SALMAN_OK = IDENT.salman === 'compatible'
const ORDEN = SALMAN_OK ? ['B', 'S', 'A', 'R', 'N'] : ['B', 'A', 'R', 'S', 'N']
const PUERTA = SALMAN_OK ? ORDEN : ORDEN.filter(b => b !== 'S')
const J_SALMAN = ['J1-tau', 'J3-S', 'J4']   // «tipo no verificado»: AIC con y sin ellos
const FUENTE_BLOQUE = { B: ['J2-V0', 'J2-salto', 'J2-meseta', 'J3-3C'], S: ['J1-tau', 'J3-S', 'J4'], A: ['J6'], N: ['Seki2010', 'Nagel2016'], R: [] }   // N: quien declare en ajustado_con que usó Seki o Nagel no valida con N
const NB = 2000
const DET_MIN = 4   // M3B-11

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
const semillasDe = ras => { const S = new Set(); for (const v of Object.values(ras.valores)) if (v.semillas && v.semillas.length > 1) v.semillas.forEach(s => S.add(s)); return [...S].sort((a, b) => a - b) }
const pc = (a, q) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.max(0, Math.floor(q * b.length)))] }

function elegir(lista, { semillaBoot = 20261204, juguete = false, R = null, liston = false } = {}) {
  const avisos = []
  // --liston (M3B-11): solo controles; se comparan como si fueran candidatos (la Fase 1 no tiene candidatos)
  if (liston) { lista = lista.map(r => ({ ...r, control: false })); avisos.push('modo listón: controles comparados como candidatos') }
  if (!lista.some(r => !r.control && !r.fuera_de_concurso)) throw new Error('elegir: no hay candidatos (solo controles o fuera de concurso): usa --liston')
  // formato (revisor, 12.ª ronda): ajustado_con y depende_de_J4 son LISTAS de textos; ajustado_con con los códigos del examen
  const CODIGOS = new Set(['J1-tau', 'J2-V0', 'J2-salto', 'J2-meseta', 'J3-3C', 'J3-S', 'J4', 'J6', 'Seki2010', 'Nagel2016'])
  for (const r of lista) {
    if (!Array.isArray(r.ajustado_con) || r.ajustado_con.some(x => typeof x !== 'string' || !CODIGOS.has(x))) throw new Error(`elegir: ${r.candidato}: ajustado_con debe ser una LISTA de códigos ${[...CODIGOS].join(', ')}`)
    if (r.depende_de_J4 !== undefined && !Array.isArray(r.depende_de_J4)) throw new Error(`elegir: ${r.candidato}: depende_de_J4 debe ser una lista`)
  }
  // ---- 0. comparables
  if (!juguete) {
    const HU = require(path.join(__dirname, 'huellas.js'))
    const res = lista.flatMap(r => r.fuentes.map(f => JSON.parse(fs.readFileSync(path.join(EQ, f), 'utf8'))))
    HU.exigirComparables(res, { distintas: ['PROTO', 'BLOQUE', 'TRAMOS', 'VARIANTE'] })
  }
  const S0 = semillasDe(lista[0])
  for (const r of lista) { const s = semillasDe(r); if (s.join() !== S0.join()) throw new Error(`elegir: ${r.candidato} no tiene las mismas semillas (${s.join(',')}) que ${lista[0].candidato} (${S0.join(',')}): no se puede emparejar`) }
  if (!juguete && S0.some(s => s < 121 || s > 140)) avisos.push('semillas fuera de 121–140: esto NO es el torneo (MISION §4.8)')
  // ---- 1. juicio completo y puerta
  const nombres = lista.map(r => r.candidato)
  const jui = lista.map(r => J.juzgarCandidato(r, { R })), blo = jui.map(J.porBloque)
  const aj = lista.map(r => J.juzgarCandidato(r, { R, soloAjuste: true }))
  const puerta = lista.map((r, i) => Object.fromEntries(ORDEN.map(b => [b, blo[i][b] ? blo[i][b].puerta : false])))
  const pasaTodo = puerta.map(p => PUERTA.every(b => p[b]))
  // M3B-35: un candidato «fuera de concurso» (anexo) se juzga, entra en los pares y en los pliegues, pero NO gana ni desempata ni entra en AIC/BIC
  const candidatos = lista.map((r, i) => i).filter(i => !lista[i].control && !lista[i].fuera_de_concurso)
  const ningunoPasa = !candidatos.some(i => pasaTodo[i])
  // ---- 2. remuestreo emparejado
  const u = rng(semillaBoot), boot = lista.map(() => ORDEN.reduce((o, b) => ((o[b] = []), o), {}))
  for (let k = 0; k < NB; k++) {
    const s = S0.map(() => S0[Math.floor(u() * S0.length)])
    lista.forEach((r, i) => { const B = J.porBloque(J.juzgarCandidato(r, { semillas: s, R })); for (const b of ORDEN) boot[i][b].push(B[b] ? B[b].suma_z2 : NaN) })
  }
  const sz = blo.map(B => Object.fromEntries(ORDEN.map(b => [b, B[b] ? +B[b].suma_z2.toFixed(3) : null])))
  const k = lista.map(r => (r.fuera_de_concurso ? null : r.numeros_libres)), Saj = aj.map(a => a.filter(x => x.decide).reduce((s, x) => s + Math.min(Math.abs(x.z ?? 0), 6) ** 2, 0)), nAj = aj[0].filter(x => x.decide).length
  const SajSin = aj.map(a => a.filter(x => x.decide && !J_SALMAN.includes(x.codigo)).reduce((s, x) => s + Math.min(Math.abs(x.z ?? 0), 6) ** 2, 0))
  const nUsaSalman = lista.map(r => (r.ajustado_con || []).filter(x => J_SALMAN.includes(x)).length)
  const aicSin = SajSin.map((s, i) => (k[i] === null ? null : s + 2 * Math.max(0, k[i] - 0)))
  const aic = Saj.map((s, i) => (k[i] === null ? null : s + 2 * k[i])), bic = Saj.map((s, i) => (k[i] === null ? null : s + k[i] * Math.log(Math.max(nAj, 1))))
  if (lista.length > 1) { const o1 = nombres.filter((_, i) => aic[i] !== null).sort((x, y) => aic[nombres.indexOf(x)] - aic[nombres.indexOf(y)]).join('>'), o2 = nombres.filter((_, i) => aicSin[i] !== null).sort((x, y) => aicSin[nombres.indexOf(x)] - aicSin[nombres.indexOf(y)]).join('>')
    if (o1 !== o2) avisos.push(`el orden por AIC cambia sin J1-tau/J3-S/J4 (tipo no verificado): ${o1} frente a ${o2}`) }
  // ---- 3. pares
  const pares = []
  for (let a = 0; a < lista.length; a++) for (let b = a + 1; b < lista.length; b++) {
    const por = {}; let decide = null
    for (const bl of ORDEN) {
      const d = boot[a][bl].map((x, q) => x - boot[b][bl][q]).filter(Number.isFinite)
      if (!d.length) { por[bl] = null; continue }
      const ic = [pc(d, 0.025), pc(d, 0.975)]; por[bl] = { dif: +(sz[a][bl] - sz[b][bl]).toFixed(3), ic: ic.map(x => +x.toFixed(3)) }
      // v3 (M3B-11): un bloque determinista (IC de anchura 0: S, N, R sin semillas) solo decide con |ΔΣz²| ≥ 4 (un rasgo a 2σ); si no, empate
      const det = Math.abs(ic[1] - ic[0]) < 1e-9
      if (det) por[bl].determinista = true
      if (!decide && (ic[0] > 0 || ic[1] < 0) && (!det || Math.abs(sz[a][bl] - sz[b][bl]) >= DET_MIN)) decide = { bloque: bl, gana: ic[1] < 0 ? nombres[a] : nombres[b] }
    }
    if (!decide) {
      if (aic[a] !== null && aic[b] !== null && Math.abs(aic[a] - aic[b]) > 2) decide = { bloque: 'AIC (ajuste)', gana: aic[a] < aic[b] ? nombres[a] : nombres[b] }
      else if (k[a] !== null && k[b] !== null && k[a] !== k[b]) decide = { bloque: 'menos números libres', gana: k[a] < k[b] ? nombres[a] : nombres[b] }
      else decide = { bloque: 'empate', gana: null }
    }
    pares.push({ a: nombres[a], b: nombres[b], por_bloque: por, decide })
  }
  // ---- 4. ganador
  const gana = n => pares.filter(p => p.decide.gana === n).length, pierde = n => pares.filter(p => (p.a === n || p.b === n) && p.decide.gana && p.decide.gana !== n).length
  const elegibles = candidatos.filter(i => pasaTodo[i])
  const pool = (elegibles.length ? elegibles : candidatos).map(i => nombres[i])
  const invictos = pool.filter(n => pares.filter(p => (p.a === n || p.b === n) && pool.includes(p.a) && pool.includes(p.b)).every(p => p.decide.gana === n || p.decide.gana === null))
  let ganador = null, como = ''
  if (invictos.length === 1) { ganador = invictos[0]; como = 'no pierde contra ningún otro candidato' }
  else {
    const base = invictos.length ? invictos : pool
    const orden = [...base].sort((x, y) => (gana(y) - pierde(y)) - (gana(x) - pierde(x)) || (aic[nombres.indexOf(x)] ?? 1e9) - (aic[nombres.indexOf(y)] ?? 1e9))
    ganador = orden[0]; como = invictos.length ? `varios invictos (${invictos.join(', ')}): victorias − derrotas, luego AIC` : 'ciclo: victorias − derrotas, luego AIC'
  }
  const controlesGanan = lista.map((r, i) => i).filter(i => (lista[i].control || lista[i].fuera_de_concurso) && candidatos.every(c => pares.some(p => ((p.a === nombres[i] && p.b === nombres[c]) || (p.b === nombres[i] && p.a === nombres[c])) && p.decide.gana === nombres[i]))).map(i => nombres[i])
  // ---- 5. pliegues
  const pliegues = lista.map((r, i) => {
    const usados = new Set(r.ajustado_con || [])
    const libres = ORDEN.filter(b => b !== 'R' && FUENTE_BLOQUE[b].every(x => !usados.has(x)))
    const valida = libres.filter(b => puerta[i][b])
    return { candidato: r.candidato, ajustado_con: [...usados], bloques_de_fuente_no_usada: libres, pasa_en_ellos: valida,
      marca: valida.length ? 'validación' : 'calibración, no validación',
      nota_S: SALMAN_OK ? null : 'el pliegue con Salman es «otra población» (identidad no verificada, M3B-13)', depende_de_J4: r.depende_de_J4 || [] }
  })
  const frase = ningunoPasa ? 'NINGUNO PASA: «no ha salido un candidato que pase la puerta absoluta en todos los bloques (condiciones: examen-3b congelado, semillas ' + S0.join(',') + ', una máquina; fallos: ' + candidatos.map(i => `${nombres[i]} → ${PUERTA.filter(b => !puerta[i][b]).join('/')}`).join('; ') + ')». Se ordena igualmente, entre todos los candidatos, para informar.' : null
  return { fecha: new Date().toISOString(), juguete_sin_huellas: !!juguete, modo: liston ? 'listón' : 'torneo', semillas: S0, remuestreos: NB, semilla_bootstrap: semillaBoot, avisos, ninguno_pasa: frase,
    puerta: Object.fromEntries(nombres.map((n, i) => [n, { ...puerta[i], todo: pasaTodo[i] }])),
    suma_z2: Object.fromEntries(nombres.map((n, i) => [n, sz[i]])),
    ajuste: Object.fromEntries(nombres.map((n, i) => [n, { suma_z2: +Saj[i].toFixed(3), k: k[i], n: nAj, AIC: aic[i] === null ? null : +aic[i].toFixed(2), BIC: bic[i] === null ? null : +bic[i].toFixed(2),
      sin_J_Salman: { suma_z2: +SajSin[i].toFixed(3), AIC: aicSin[i] === null ? null : +aicSin[i].toFixed(2), nota: 'J1-tau, J3-S y J4 fuera: tipo no verificado (M3B-13)' },
      depende_de_J4: lista[i].depende_de_J4 || [] }])),
    identidad_salman: IDENT.salman, orden_bloques: ORDEN, bloques_de_la_puerta: PUERTA,
    pares, ganador, como, controles_que_ganan_a_todos: controlesGanan, pliegues,
    fuera_de_concurso: Object.fromEntries(lista.filter(r => r.fuera_de_concurso).map(r => [r.candidato, r.rotulo || 'fuera de concurso'])),
    juicio: Object.fromEntries(nombres.map((n, i) => [n, jui[i]])) }
}

module.exports = { elegir, ORDEN, FUENTE_BLOQUE }

if (require.main === module) {
  const args = process.argv.slice(2), juguete = args.includes('--juguete'), liston = args.includes('--liston')
  const iS = args.indexOf('--semilla-bootstrap'), sb = iS >= 0 ? +args[iS + 1] : 20261204
  const fs_ = args.filter((a, i) => !a.startsWith('--') && !(iS >= 0 && i === iS + 1))
  if (fs_.length < 2) { console.error('uso: node banco/m3b/elegir.js rasgos_1.json rasgos_2.json …'); process.exit(2) }
  const E = elegir(fs_.map(f => JSON.parse(fs.readFileSync(path.resolve(f), 'utf8'))), { semillaBoot: sb, juguete, liston })
  const od = path.join(EQ, 'banco', 'registros', 'm3b'); fs.mkdirSync(od, { recursive: true })
  const o = path.join(od, `eleccion_${E.fecha.slice(0, 16).replace(/[-:T]/g, '')}${juguete ? '_juguete' : ''}${liston ? '_liston' : ''}.json`)
  fs.writeFileSync(o, JSON.stringify(E, null, 1))
  if (E.ninguno_pasa) console.log(E.ninguno_pasa)
  console.log('Puerta:', JSON.stringify(E.puerta)); console.log('Σz²:', JSON.stringify(E.suma_z2)); console.log('Ajuste:', JSON.stringify(E.ajuste))
  for (const p of E.pares) console.log(`${p.a} frente a ${p.b}: ${p.decide.gana ?? 'empate'} (${p.decide.bloque})`)
  console.log(`GANADOR: ${E.ganador} (${E.como})`); console.log('Pliegues:', E.pliegues.map(p => `${p.candidato}: ${p.marca}`).join('; '))
  for (const [n, r] of Object.entries(E.fuera_de_concurso || {})) console.log(`FUERA DE CONCURSO: ${n} — ${r}`)
  if (E.controles_que_ganan_a_todos.length) console.log('AVISO: un control gana a todos los candidatos: ' + E.controles_que_ganan_a_todos.join(', '))
  console.log('ESCRITO ' + path.relative(EQ, o))
}
