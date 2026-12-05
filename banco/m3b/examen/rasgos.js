// banco/m3b/examen/rasgos.js — JUNTA LOS RASGOS DE UN CANDIDATO (misión 3 bis, 0.5; matemático, 04/12/2026).
// De los resultados de la cola (banco/resultados/m3b/: aislada_*, red_*, robustez_*) de UN modelo, saca los valores de cada rasgo por
// semilla con banco/m3b/examen/medidas.js, comprueba que las corridas fueron fieles (estado de partida) y escribe
//   banco/registros/m3b/rasgos_<modelo>_<fecha>.json  = { candidato, ajustado_con, numeros_libres, fuentes, fidelidad, valores: { rasgo: { semillas, valores } } }
// Uso: node banco/m3b/examen/rasgos.js modelos/<x> [archivos de resultados …]   (sin archivos: todos los de ese modelo con semillas _comprobar_)
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const M = require(path.join(__dirname, 'medidas.js'))

function agregar(V, rasgo, semilla, valor) { (V[rasgo] = V[rasgo] || { semillas: [], valores: [] }); V[rasgo].semillas.push(semilla); V[rasgo].valores.push(valor) }

/** resultados: [{ archivo, res }]. Devuelve { valores, fidelidad }. */
function extraer(resultados) {
  const V = {}, fid = [], robust = {}, noFiel = new Set()
  for (const { archivo, res } of resultados) {
    const s = res.semilla, nom = (res.protocolo || '') + (res.variante ? 'robustez' : res.full ? 'red' : '')
    if (res.variante) { (robust[res.variante.id] = robust[res.variante.id] || []).push(res); continue }
    if (res.full) {                                       // A-red
      for (const [k, v] of Object.entries(M.medirA(res))) if (!k.includes('_picos')) agregar(V, k, s, v)
      agregar(V, 'J6', s, M.medirAjusteRed(res).J6); continue
    }
    const P = res.protocolo_def || {}
    if (/^B-3c-/.test(P.nombre)) {
      const b = M.medirB(res), dec = P.decide !== false
      if (Math.abs(b._fiel.V_antes_mV - (P.V_objetivo_mV ?? -45.3)) > 1) fid.push(`${archivo}: V antes del escalón ${b._fiel.V_antes_mV.toFixed(2)} mV (objetivo ${P.V_objetivo_mV} ± 1): corrida NO fiel`)
      if (b._fiel.DE_antes_mV !== null && b._fiel.DE_antes_mV < 0.5 * (P.DE_objetivo_mV || 1.09) || b._fiel.DE_antes_mV > 2 * (P.DE_objetivo_mV || 1.09)) fid.push(`${archivo}: DE antes del escalón ${b._fiel.DE_antes_mV.toFixed(2)} mV (objetivo ${P.DE_objetivo_mV}): ruido NO fiel`)
      if (dec) { for (const k of ['R1', 'R3', 'R4', 'R5', 'R7', 'R9', 'R6']) agregar(V, k, s, b[k]); for (const [k, v] of Object.entries(M.medirAjuste3C(res))) agregar(V, k, s, v) }
      else agregar(V, 'B3s', s, { R4: b.R4, R3: b.R3, R5: b.R5 })
    } else if (P.nombre === 'S-salman') {
      const m = M.medirS(res); agregar(V, 'S-pend', s, m['S-pendiente']); agregar(V, 'S-clase', s, m['S-clase']); agregar(V, 'S-reobase', s, m['S-reobase_mV']); agregar(V, 'S-rebote', s, m['S-rebote'])
      for (const [k, v] of Object.entries(M.medirAjusteSalman(res))) agregar(V, k, s, v)
    } else if (P.nombre === 'N-nagel') { for (const [k, v] of Object.entries(M.medirNagel(res))) agregar(V, k, s, v) }
    else if (P.nombre === 'N-seki') { for (const [k, v] of Object.entries(M.medirSeki(res))) agregar(V, k, s, v) }
    else if (P.nombre === 'A3n') {
      const m = M.medirA3n(res); agregar(V, 'A3n', s, m.A3n)
      const o = P.objetivo || {}; let nf = false
      if (m._fiel.V_media_mV === null) { nf = true; fid.push(`${archivo}: V medio no medible (la máscara de ráfagas lo tapa todo): corrida NO fiel`) }
      else if (Number.isFinite(o.V_mV) && Math.abs(m._fiel.V_media_mV - o.V_mV) > 1) { nf = true; fid.push(`${archivo}: V medio en la meseta ${m._fiel.V_media_mV.toFixed(2)} mV (objetivo ${o.V_mV.toFixed(2)} ± 1): corrida NO fiel`) }
      if (m._fiel.V_DE_mV === null || m._fiel.V_DE_mV < 0.5 * (o.DE_mV || 1.37) || m._fiel.V_DE_mV > 2 * (o.DE_mV || 1.37)) nf = true
      if (nf) noFiel.add('A3n')
      if (m._fiel.V_DE_mV !== null && m._fiel.V_DE_mV < 0.5 * (o.DE_mV || 1.37) || m._fiel.V_DE_mV > 2 * (o.DE_mV || 1.37)) fid.push(`${archivo}: DE del voltaje en la meseta ${m._fiel.V_DE_mV.toFixed(2)} mV (objetivo ${o.DE_mV}): ruido no fiel`)
    }
  }
  // ---- R: por variante (sin emparejar por semilla: se resume en un valor por variante)
  const yX4 = rs => { const a = []; for (const r of rs) for (const f of r.full) a.push(f.ts.filter(t => { const x4 = r.tramos.find(x => x.serie === 'X4'); return t >= x4.desde_ms && t < x4.desde_ms + x4.ms }).length); return a.reduce((p, q) => p + q, 0) / a.length }
  for (const [id, rs] of Object.entries(robust)) {
    const A = rs.map(r => M.medirA({ ...r, tramos: r.tramos }))
    const nF = rs[0].full.length
    V[`R-A1-${id}`] = { semillas: null, valores: A.flatMap(a => [...Array(nF).keys()].map(q => a[`A1-${q}`])) }
    V[`R-A2r-${id}`] = { semillas: null, valores: A.flatMap(a => [...Array(nF).keys()].map(q => a[`A2r-${q}`])) }
    V[`R-A2g-${id}`] = { semillas: null, valores: [...Array(nF).keys()].map(q => A.reduce((p, a) => p + a[`A2g-${q}`], 0) / A.length > 0) }
    V[`_yX4-${id}`] = { semillas: null, valores: [yX4(rs)], factor: rs[0].variante.factor * rs[0].variante.entrada, parametro: rs[0].variante.parametro }
  }
  const pares = {}
  for (const k of Object.keys(V).filter(k => k.startsWith('_yX4-'))) { const p = V[k].parametro || 'entrada'; (pares[p] = pares[p] || []).push(V[k]) }
  for (const [p, a] of Object.entries(pares)) if (a.length === 2) {
    const [mas, menos] = a[0].factor > a[1].factor ? a : [a[1], a[0]]
    V[`R-int-${p}`] = { semillas: null, valores: [Math.log((mas.valores[0] + 1) / (menos.valores[0] + 1)) / Math.log(mas.factor / menos.factor)] }
  }
  for (const k of Object.keys(V)) if (k.startsWith('_yX4-')) delete V[k]
  return { valores: V, fidelidad: fid, no_fiel: [...noFiel] }
}

function principal() {
  const dir = process.argv[2]; if (!dir) { console.error('uso: node banco/m3b/examen/rasgos.js modelos/<x> [resultados…]'); process.exit(2) }
  const nombre = path.basename(dir), par = JSON.parse(fs.readFileSync(path.join(EQ, dir, 'parametros.json'), 'utf8'))
  let fs_ = process.argv.slice(3)
  if (!fs_.length) { const d = path.join(EQ, 'banco', 'resultados', 'm3b'); fs_ = fs.readdirSync(d).filter(f => f.includes(`_${nombre}_`) && f.includes('_comprobar')).map(f => path.join(d, f)) }
  const R = fs_.map(f => ({ archivo: path.relative(EQ, path.resolve(f)), res: JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')) }))
  const { valores, fidelidad, no_fiel } = extraer(R)
  // Ruido no calibrado (el guion del banco no convergió: REPARTO §4): lo que depende de ese ruido queda SIN DECIDIR (z = 2,5)
  let reg = {}; try { reg = JSON.parse(fs.readFileSync(path.join(EQ, dir, 'registro.json'), 'utf8')) } catch (e) {}
  const no_calibrado = Array.isArray(reg.no_calibrado) ? [...reg.no_calibrado] : []
  if (reg['3C'] && reg['3C'].calibrado === false && !no_calibrado.includes('3C')) no_calibrado.push('3C')            // forma del guion del técnico
  if (reg.Salman && reg.Salman.calibrado === false && !no_calibrado.includes('Salman')) no_calibrado.push('Salman')
  if (reg.libre && reg.libre.ruido_A3n_calibrado === false && !no_calibrado.includes('A3n')) no_calibrado.push('A3n')
  // M3B-35: fuera de concurso (anexo) por variable de entorno, sin tocar el modelo: FUERA_DE_CONCURSO=1 ROTULO='…'
  const fuera = process.env.FUERA_DE_CONCURSO === '1'
  const out = { candidato: nombre, fuera_de_concurso: fuera, rotulo: fuera ? (process.env.ROTULO || 'fuera de concurso') : undefined, no_calibrado, no_fiel, carpeta: dir, control: ['full-v3', 'ln-generica'].includes(nombre), ajustado_con: par.ajustado_con || [], depende_de_J4: par.depende_de_J4 || [], numeros_libres: (par.numeros_libres || {}).n ?? null,
    fuentes: R.map(r => r.archivo), fidelidad, valores }
  const od = path.join(EQ, 'banco', 'registros', 'm3b'); fs.mkdirSync(od, { recursive: true })
  const f = path.join(od, `rasgos_${nombre}_${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}.json`)
  fs.writeFileSync(f, JSON.stringify(out, null, 1)); console.log('ESCRITO ' + path.relative(EQ, f) + (fidelidad.length ? '\nAVISOS DE FIDELIDAD:\n  ' + fidelidad.join('\n  ') : ''))
}
module.exports = { extraer }
if (require.main === module) principal()
