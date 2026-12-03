// banco/m3/elegir.js — CÓMO SE DECIDE «MEJOR» (MISION §2.2), como programa. Matemático, 28/11/2026 (tarea 0.5). No simula.
// El director copia su veredicto; no lo argumenta de nuevo.
//
// 1. Exceso de cada exigencia que decide = max(0, |z| − 2) (banco/m3/juicio.js).
// 2. Bloques, EN ESTE ORDEN:
//    A      suma de excesos de A1, A2-r, A2-m, A2-g (banco/f3/puntuacion_red.js → bloqueA_m3)
//    B      B-fiel: suma de excesos de R1–R8 (banco/f3/puntuacion_directa.js → rasgosM3, version 'fiel'); con varias condiciones del protocolo
//           (sello flojo / corriente constante × 100 / 125 pA a la duración oficial) vale la MEDIA de las condiciones dadas
//    C      Salman: suma de excesos de las medidas del archivo C (formato abajo)
//    D      distancia D a la 3C (puntuar().distancia: raíz de la media de z², sin excesos), media de las condiciones dadas
// 3. En cada bloque: diferencia A − B EMPAREJADA por semilla (las semillas comunes a los dos candidatos), IC 95 % por bootstrap emparejado
//    (2 000 remuestreos, banco/m3/bootstrap.js, intervalo «básico»). Si el IC no contiene el 0, gana el de menor valor y se acaba.
//    Si lo contiene, se pasa al bloque siguiente. Menos de 3 semillas comunes en un bloque: ese bloque no puede decidir (INCOMPLETO).
// 4. Empate en los cuatro: gana el de MENOS parámetros ⚪ calibrados (campo «parametros_calibrados» del expediente). Si también empatan: EMPATE.
// 5. Escribe el veredicto en banco/registros/m3/eleccion_<fecha>[_<etiqueta>].json, con la orden, el commit, y la huella de cada archivo leído.
//
// EXPEDIENTE de un candidato (JSON):
//   { "nombre": "V9-A", "parametros_calibrados": 6, "parametros_calibrados_lista": ["…"],
//     "A": { "archivos": ["banco/resultados/integrar_….json", …] },                  // una corrida de red por semilla
//     "B": [ { "etiqueta": "sello_100pA", "archivo": "banco/resultados/f2c_….json", "dur": 3, "version": "fiel" }, … ],
//     "C": { "archivo": "…json" },        // { "semillas": [ { "semilla": 1, "medidas": { "tau_ms": 12, … } } ], "reales": { "tau_ms": { "real": 10, "sigma_dato": 2, "recuento": false, "origen": "…" } } }
//     "D": [ { "archivo": "…f2c….json", "dur": 3 } ] }                                // si falta, se usan los archivos de B
//   Las rutas son relativas a equipo/.
// Uso: node banco/m3/elegir.js <exp1.json> <exp2.json> [<exp3.json> …] [--bloques A,B,C,D] [--B 2000] [--semilla 7] [--etiqueta texto] [--sal ruta.json] [--prueba]
//   Sin --prueba (Fase 3): solo archivos «_comprobar_» con semillas 101–120 y B con sus 4 condiciones y RUIDO_BFIEL=ttx45 (M3-08); si no, ERROR (M3-12). En el expediente, cada bloque
//   puede dar «archivos», «archivo» o «patron» (regex del nombre en banco/resultados o en «dir»). C: la salida de banco/m3/c_salman_semillas.py (Salman con ruido, 5 semillas).
//   Con --bloques distinto de A,B,C,D el veredicto se marca «NO VALE PARA LA FASE 3» (solo pruebas). Con más de 2 candidatos: todos contra todos
//   y orden por victorias (Fase 3.1: los dos finalistas).
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process')
const E = path.join(__dirname, '..', '..')
const J = require('./juicio.js'), BS = require('./bootstrap.js')
const PD = require(path.join(E, 'banco', 'f3', 'puntuacion_directa.js')), PR = require(path.join(E, 'banco', 'f3', 'puntuacion_red.js'))
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const abs = f => path.isAbsolute(f) ? f : path.join(E, f)
const leidos = {}
const leer = f => { const a = abs(f); leidos[path.relative(E, a)] = sha(a); return JSON.parse(fs.readFileSync(a, 'utf8')) }
const ORDEN = ['A', 'B', 'C', 'D']

// Prepara cada bloque de un candidato: { semillas: Set, f(claves) → número }
// ─── Fase 3 (M3-12, MISION §9): modo ESTRICTO por defecto. Sin --prueba, elegir.js RECHAZA (error) cualquier archivo que no lleve «_comprobar_»
// en el nombre, que lleve «_elegir_», o con una semilla fuera de 101–120; y en B exige las 4 condiciones fijadas (3 s, maneras a/b × 100/125 pA, fiel).
// Con --prueba no comprueba nada de eso y el veredicto queda «NO VALE PARA LA FASE 3».
// Ruido de B-fiel (M3-08): en la Fase 3 solo vale el calibrado con TTX, RUIDO_BFIEL=ttx45. Se lee de la huella (huella.entorno.RUIDO_BFIEL) y del
// nombre (…RUIDO_BFIEL<x>…); si los dos están, tienen que coincidir. Sin ninguno de los dos: «sin dato», que en modo estricto se rechaza.
const RUIDO_BFIEL_F3 = 'ttx45'
function ruidoBfiel(f, j) { const h = j.huella && j.huella.entorno && j.huella.entorno.RUIDO_BFIEL, m = path.basename(f).match(/RUIDO_BFIEL([A-Za-z0-9.]+?)(?:-|_|\.json)/), n = m ? m[1] : undefined
  if (h != null && n != null && String(h) !== n) return `incoherente (huella ${h}, nombre ${n})`
  return h != null ? String(h) : n != null ? n : 'sin dato' }
const SEM_F3 = Array.from({ length: 20 }, (_, i) => String(101 + i)), C5 = SEM_F3.slice(0, 5), COND_B = ['corriente:100', 'corriente:125', 'sello:100', 'sello:125']
let ESTRICTO = true
function comprobarArchivo(f, semillas) {
  if (!ESTRICTO) return
  const b = path.basename(f)
  if (/_elegir_/.test(b) || !/_comprobar_/.test(b)) throw new Error(`RECHAZADO ${b}: en la Fase 3 solo entran archivos «_comprobar_» (M3-12); usa --prueba para pruebas`)
  const malas = semillas.map(String).filter(k => !SEM_F3.includes(k))
  if (malas.length) throw new Error(`RECHAZADO ${b}: semillas ${malas.join(',')} fuera de 101–120 (las de elegir no entran en la elección, M3-12)`)
}
// archivos de un bloque: lista explícita («archivos» / «archivo») o patrón («patron», regex sobre el nombre, en «dir» o banco/resultados)
function resolver(spec, nombre) {
  if (spec.archivos) return spec.archivos
  if (spec.archivo) return [spec.archivo]
  if (spec.patron) { const D = abs(spec.dir || 'banco/resultados'), re = new RegExp(spec.patron), L = fs.readdirSync(D).filter(f => re.test(f)).sort().map(f => path.relative(E, path.join(D, f)))
    if (!L.length) throw new Error(`${nombre}: ningún archivo con el patrón ${spec.patron} en ${path.relative(E, D)}`); return L }
  throw new Error(`${nombre}: falta «archivos», «archivo» o «patron»`) }
// C (Salman, M3-13): con el ruido de base de Salman y 5 semillas 101–105 emparejadas (banco/m3/c_salman_semillas.py); R, τ lenta y F–I DECIDEN
// (z con el SEM de las 7 Full de Salman, hoja7, la misma medida que el modelo); umbral y altura solo informan (MISION §2.1 C). Decide como los demás
// bloques: bootstrap emparejado de las semillas comunes, IC 95 % sin el 0.
function realesC() { const j = leer('banco/salman_7full.json'), cs = j.celulas.filter(c => c.conjunto === 'hoja7').map(c => c.resumen_oficial), n = cs.length
  const est = xs => { const m = J.media(xs), sd = J.sd(xs); return { real: +m.toFixed(4), sigma_dato: +(sd / Math.sqrt(n)).toFixed(4), de: +sd.toFixed(4), n } }
  const tot = c => c.FI.filter(f => f.dI_pA >= 0 && f.dI_pA <= 350).reduce((a, f) => a + f.n_media, 0)
  const fi = est(cs.map(tot)); fi.sigma_dato = +Math.max(fi.sigma_dato, J.sigmaRecuento(fi.real)).toFixed(4)
  return { R_MOhm: est(cs.map(c => c.R_MOhm)), tau_lenta_ms: est(cs.map(c => c.tau2_lenta_ms_mediana)), FI_total_0a350: { ...fi, nota: 'disparos sumados en ΔI = 0…350 pA; σ = max(SEM, max(1, √real))' } } }
function preparar(exp) {
  const P = {}, nom = exp.nombre
  if (exp.A) { const fA = resolver(exp.A, nom + ' A')
    const corr = fA.map(f => { const j = leer(f); comprobarArchivo(f, [j.semilla]); return { semilla: String(j.semilla), j } }), vistas = new Set()
    for (const c of corr) { if (vistas.has(c.semilla)) throw new Error(`${nom}: bloque A con la semilla ${c.semilla} dos veces (una corrida por semilla)`); vistas.add(c.semilla) }
    const pre = PR.prepararA_m3(corr), m = Object.fromEntries(pre.map(x => [x.semilla, x]))
    P.A = { semillas: Object.keys(m), archivos: fA, f: ks => PR.bloqueA_m3(ks.map(k => m[k]), { completo: false }).exceso_A, detalle: ks => PR.bloqueA_m3(ks.map(k => m[k])) } }
  // una condición de B/D puede venir en varios archivos (trozos de semillas): se juntan; semilla repetida = error
  const mapaF2c = (c, et) => { const m = {}, fs_ = resolver(c, et), metas = []
    for (const f of fs_) { const j = leer(f), S = j.semillas; comprobarArchivo(f, S.map(s => s.semilla ?? s.seed)); metas.push({ f, manera: j.manera, I: j.corriente_escalon_pA, dur: j.duracion_escalon_s, ver: j.version_prueba, ruido: ruidoBfiel(f, j) })
      for (const s of S) { const k = String(s.semilla ?? s.seed); if (k in m) throw new Error(`${f}: semilla ${k} repetida en la condición ${et}`); m[k] = s } }
    return { m, archivos: fs_, metas } }
  const inter = Ls => Ls.reduce((a, L) => a.filter(k => L.includes(k)))
  if (Array.isArray(exp.B) && exp.B.length) {
    const cs = exp.B.map(c => { const r = mapaF2c(c, `${nom} B ${c.etiqueta || ''}`); return { ...c, version: c.version || 'fiel', dur: c.dur || 3, m: r.m, archivos: r.archivos, metas: r.metas } })
    if (ESTRICTO) { const tiene = cs.map(c => `${c.manera}:${c.corriente_pA}`).sort()
      if (tiene.join() !== [...COND_B].sort().join()) throw new Error(`RECHAZADO ${nom}: B tiene que llevar exactamente ${COND_B.join(', ')} (M3-12); lleva ${tiene.join(', ')}`)
      for (const c of cs) for (const x of c.metas) if (x.ruido !== (c.ruido_bfiel || RUIDO_BFIEL_F3) || (c.ruido_bfiel && c.ruido_bfiel !== RUIDO_BFIEL_F3))
        throw new Error(`RECHAZADO ${x.f}: el ruido de B-fiel tiene que ser RUIDO_BFIEL=${RUIDO_BFIEL_F3} (calibrado con TTX, M3-08); lleva ${x.ruido}`)
      for (const c of cs) for (const x of c.metas) if (x.manera !== c.manera || x.I !== c.corriente_pA || x.dur !== 3 || c.dur !== 3 || x.ver !== 'fiel' || c.version !== 'fiel')
        throw new Error(`RECHAZADO ${x.f}: no es B-fiel ${c.manera} ${c.corriente_pA} pA 3 s (lleva ${x.ver} ${x.manera} ${x.I} pA ${x.dur} s)`) }
    P.B = { semillas: inter(cs.map(c => Object.keys(c.m))), condiciones: cs.map(c => `${c.etiqueta || c.manera + '_' + c.corriente_pA} (${c.version}, ${c.dur} s)`), noFiel: cs.some(c => c.version !== 'fiel'),
      f: ks => J.media(cs.map(c => PD.rasgosM3(ks.map(k => c.m[k]), { DUR: c.dur, version: c.version }).exceso_B)),
      detalle: ks => cs.map(c => ({ condicion: c.etiqueta || `${c.manera}_${c.corriente_pA}`, archivos: c.archivos, ...PD.rasgosM3(ks.map(k => c.m[k]), { DUR: c.dur, version: c.version }) })) } }
  if (exp.C) { const [fC] = resolver(exp.C, nom + ' C'), C = leer(fC)
    if (C.tipo === 'salman_por_semilla') {   // banco/m3/c_salman_semillas.py: Salman con ruido de base, una medida por semilla (M3-13)
      const seC = C.semillas.map(x => String(x.semilla)); comprobarArchivo(String(C.entrada), seC)
      if (ESTRICTO && seC.slice().sort().join() !== C5.slice().sort().join()) P._aviso = (P._aviso || '') + `C: no están las 5 semillas 101–105 (${seC.join(',')}); `
      const RC = realesC(), m = Object.fromEntries(C.semillas.map(x => [String(x.semilla), x]))
      const juzga = ks => ({ ...Object.fromEntries(Object.keys(RC).map(k => [k, J.zValor(ks.map(q => m[q].medidas[k]), RC[k].real, RC[k].sigma_dato)])), informa: { reales: RC, entrada: C.entrada, por_semilla: ks.map(q => ({ semilla: q, ...m[q].informa })) } })
      P.C = { semillas: seC, archivos: [fC], f: ks => J.sumaExcesos(Object.fromEntries(Object.entries(juzga(ks)).filter(([k]) => k !== 'informa'))), detalle: juzga } }
    else { const m = Object.fromEntries(C.semillas.map(s => [String(s.semilla), s.medidas]))   // formato genérico por semilla
      const juzga = ks => Object.fromEntries(Object.entries(C.reales).map(([k, r]) => { const xs = ks.map(q => m[q][k]); return [k, r.recuento ? J.zRecuento(xs, r.real) : J.zValor(xs, r.real, r.sigma_dato)] }))
      P.C = { semillas: Object.keys(m), f: ks => J.sumaExcesos(juzga(ks)), detalle: juzga } } }
  const Dl = (Array.isArray(exp.D) && exp.D.length) ? exp.D : (Array.isArray(exp.B) ? exp.B : [])
  if (Dl.length) { const cs = Dl.map(c => { const r = mapaF2c(c, `${nom} D`); return { dur: c.dur || 3, m: r.m, etiqueta: c.etiqueta || `${c.manera}_${c.corriente_pA}` } })
    P.D = { semillas: inter(cs.map(c => Object.keys(c.m))), f: ks => J.media(cs.map(c => PD.puntuar(ks.map(k => c.m[k]), { DUR: c.dur }).distancia)),
      detalle: ks => cs.map(c => ({ condicion: c.etiqueta, D: PD.puntuar(ks.map(k => c.m[k]), { DUR: c.dur }).distancia })) } }
  if (ESTRICTO) for (const b of ['A', 'B', 'D']) if (P[b] && P[b].semillas.slice().sort().join() !== SEM_F3.slice().sort().join()) P._aviso = (P._aviso || '') + `${b}: no están las 20 semillas 101–120 (${P[b].semillas.length}); `
  return P }

function comparar(e1, e2, P1, P2, bloques, opc) {
  const filas = []
  for (const b of bloques) {
    if (!P1[b] || !P2[b]) { filas.push({ bloque: b, estado: 'INCOMPLETO', motivo: `falta el bloque ${b} en ${!P1[b] ? e1.nombre : e2.nombre}` }); return { filas, veredicto: { resultado: 'INCOMPLETO', bloque: b, motivo: filas[filas.length - 1].motivo } } }
    const s2 = new Set(P2[b].semillas), com = P1[b].semillas.filter(k => s2.has(k)).sort((x, y) => +x - +y)
    if (com.length < 3) { filas.push({ bloque: b, estado: 'INCOMPLETO', semillas_comunes: com, motivo: `${com.length} semillas comunes (< 3, MISION §4.7)` }); return { filas, veredicto: { resultado: 'INCOMPLETO', bloque: b, motivo: filas[filas.length - 1].motivo } } }
    const r = BS.emparejado(com, P1[b].f, P2[b].f, opc)
    const fila = { bloque: b, semillas_comunes: com, fuera: { [e1.nombre]: P1[b].semillas.filter(k => !com.includes(k)), [e2.nombre]: P2[b].semillas.filter(k => !com.includes(k)) },
      valor: { [e1.nombre]: r.A, [e2.nombre]: r.B_ }, diferencia: r.valor, IC95_basico: r.basico, IC95_percentil: r.percentil, IC95_bc: r.bc, P_dif_mayor_0: r.P_mayor_que_0,
      decide: r.excluye_0, detalle: { [e1.nombre]: P1[b].detalle(com), [e2.nombre]: P2[b].detalle(com) } }
    if (b === 'B' && (P1.B.noFiel || P2.B.noFiel)) fila.aviso = 'hay condiciones que no son B-fiel: este bloque no vale para decidir en la misión 3'
    filas.push(fila)
    if (r.excluye_0) { const g = r.signo > 0 ? e2 : e1, p = r.signo > 0 ? e1 : e2
      return { filas, veredicto: { resultado: 'GANA', ganador: g.nombre, perdedor: p.nombre, bloque: b, motivo: `bloque ${b}: ${e1.nombre} − ${e2.nombre} = ${r.valor} [IC 95 % básico ${r.basico.join(' a ')}], no contiene el 0; gana el de menor ${b === 'D' ? 'distancia' : 'exceso'}` } } } }
  const c1 = e1.parametros_calibrados, c2 = e2.parametros_calibrados
  if (!Number.isFinite(c1) || !Number.isFinite(c2)) return { filas, veredicto: { resultado: 'INCOMPLETO', bloque: 'sencillez', motivo: 'empatan en los bloques; falta «parametros_calibrados» en algún expediente' } }
  if (c1 !== c2) { const g = c1 < c2 ? e1 : e2, p = c1 < c2 ? e2 : e1
    return { filas, veredicto: { resultado: 'GANA', ganador: g.nombre, perdedor: p.nombre, bloque: 'sencillez', motivo: `empate en ${bloques.join(', ')}; ${g.nombre} tiene menos parámetros ⚪ calibrados (${Math.min(c1, c2)} frente a ${Math.max(c1, c2)})` } } }
  return { filas, veredicto: { resultado: 'EMPATE', motivo: `empate en ${bloques.join(', ')} y en parámetros ⚪ calibrados (${c1})` } } }

if (require.main === module) {
  const arg = process.argv.slice(2), opt = (k, d) => arg.includes(k) ? arg[arg.indexOf(k) + 1] : d
  ESTRICTO = !arg.includes('--prueba')
  const VAL = ['--bloques', '--B', '--semilla', '--etiqueta', '--sal'], exps = arg.filter((a, i) => /\.json$/.test(a) && !VAL.includes(arg[i - 1]))
  if (exps.length < 2) { console.error('uso: node banco/m3/elegir.js <exp1.json> <exp2.json> […] [--bloques A,B,C,D] [--B 2000] [--semilla 7] [--etiqueta x] [--sal ruta]'); process.exit(1) }
  const bloques = opt('--bloques', 'A,B,C,D').split(',').map(s => s.trim().toUpperCase()).filter(Boolean)
  if (bloques.some(b => !ORDEN.includes(b))) throw new Error('--bloques: solo A, B, C, D')
  bloques.sort((a, b) => ORDEN.indexOf(a) - ORDEN.indexOf(b))
  const opc = { B: +opt('--B', 2000), semilla: +opt('--semilla', 7) }
  const E_ = exps.map(f => ({ ...leer(f), _archivo: f })), P = E_.map(preparar)
  const pares = []
  for (let i = 0; i < E_.length; i++) for (let k = i + 1; k < E_.length; k++) pares.push({ entre: [E_[i].nombre, E_[k].nombre], ...comparar(E_[i], E_[k], P[i], P[k], bloques, opc) })
  const victorias = Object.fromEntries(E_.map(e => [e.nombre, 0])); for (const p of pares) if (p.veredicto.resultado === 'GANA') victorias[p.veredicto.ganador]++
  const orden = Object.entries(victorias).sort((a, b) => b[1] - a[1]).map(([n, v]) => ({ nombre: n, victorias: v }))
  let commit = null, sucio = null; try { commit = execSync('git rev-parse HEAD', { cwd: E }).toString().trim(); sucio = execSync('git status --porcelain -- banco/m3 banco/f3', { cwd: E }).toString().trim() || null } catch { }
  const codigo = ['banco/m3/elegir.js', 'banco/m3/juicio.js', 'banco/m3/bootstrap.js', 'banco/f3/puntuacion_directa.js', 'banco/f3/puntuacion_red.js'].map(f => [f, sha(path.join(E, f))])
  const valeFase3 = ESTRICTO && bloques.join(',') === 'A,B,C,D' && !P.some(p => (p.B && p.B.noFiel) || p._aviso)
  const ahora = new Date(), d2 = x => String(x).padStart(2, '0'), sello = `${ahora.getFullYear()}${d2(ahora.getMonth() + 1)}${d2(ahora.getDate())}-${d2(ahora.getHours())}${d2(ahora.getMinutes())}${d2(ahora.getSeconds())}`   // hora local
  const salida = { fecha: ahora.toISOString(), orden: 'node banco/m3/elegir.js ' + arg.join(' '), commit, codigo_sin_commit: sucio, huellas_codigo: Object.fromEntries(codigo),
    tolerancias: { ruta: path.relative(E, J.tolerancias()._ruta), sha256: J.tolerancias()._sha256 }, bootstrap: { ...opc, intervalo: 'básico (2θ̂ − cuantiles), 95 %' },
    bloques, vale_para_fase3: valeFase3, aviso: valeFase3 ? null : 'NO VALE PARA LA FASE 3: ' + (!ESTRICTO ? 'modo --prueba; ' : '') + (bloques.join(',') !== 'A,B,C,D' ? 'no se usaron los cuatro bloques; ' : '') + P.map(p => p._aviso || '').join(''), estricto: ESTRICTO,
    candidatos: E_.map(e => ({ nombre: e.nombre, expediente: e._archivo, parametros_calibrados: e.parametros_calibrados ?? null })), pares, orden_por_victorias: orden, archivos_leidos: leidos }
  const sal = opt('--sal') ? path.resolve(opt('--sal')) : path.join(E, 'banco', 'registros', 'm3', `eleccion_${sello}${opt('--etiqueta') ? '_' + opt('--etiqueta').replace(/[^\w.-]+/g, '-') : ''}.json`)
  fs.mkdirSync(path.dirname(sal), { recursive: true }); fs.writeFileSync(sal, JSON.stringify(salida, null, 1))
  for (const p of pares) { console.log(`\n== ${p.entre.join(' frente a ')}`)
    for (const f of p.filas) console.log(f.estado === 'INCOMPLETO' ? `  ${f.bloque}: INCOMPLETO (${f.motivo})` : `  ${f.bloque}: ${Object.entries(f.valor).map(([n, v]) => n + ' ' + v).join(' · ')} · diferencia ${f.diferencia} [IC 95 % básico ${f.IC95_basico.join(' a ')}; percentil ${f.IC95_percentil.join(' a ')}] · ${f.semillas_comunes.length} semillas comunes → ${f.decide ? 'DECIDE' : 'no decide (contiene el 0)'}${f.aviso ? ' · AVISO ' + f.aviso : ''}`)
    console.log(`  VEREDICTO: ${p.veredicto.resultado}${p.veredicto.ganador ? ' → ' + p.veredicto.ganador : ''} (${p.veredicto.motivo})`) }
  if (E_.length > 2) console.log('\nOrden por victorias: ' + orden.map(o => `${o.nombre} ${o.victorias}`).join(' · '))
  if (!valeFase3) console.log('\n' + salida.aviso)
  console.log('→ ' + path.relative(E, sal)) }

module.exports = { preparar, comparar }
