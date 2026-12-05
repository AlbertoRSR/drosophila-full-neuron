// banco/m3b/juicio.js — LA REGLA DE CÁLCULO DEL EXAMEN 3b (misión 3 bis, 0.5; matemático, 04/12/2026; MISION §2.1).
//   z = (media del modelo − real) / σ,  σ = √(σ_lectura² + σ_entre_células² + σ_modelo²),  σ_modelo = DE/√n
//   |z| ≤ 2 CUMPLE · 2 < |z| ≤ 3 SIN DECIDIR · |z| > 3 FALLA
// Sí/no (Wilson), pendientes (t entre semillas), variabilidad (un modelo no cumple por ruidoso), elasticidad (bloque R) y «no medible»:
// reglas exactas en banco/m3b/tolerancias.json → regla_z. Valores reales: banco/m3b/examen/reales_ajuste.json y (sellado)
// datos/3b/comprobacion/matematico/reales_comprobacion.json.
// Uso:  node banco/m3b/juicio.js banco/registros/m3b/rasgos_<x>_<fecha>.json [--solo-ajuste]
//       → tabla en pantalla y banco/registros/m3b/juicio_<x>_<fecha>.json.  Comprueba con banco/m3b/huellas.js que todas las corridas
//         del candidato son de UNA máquina y con las mismas opciones (salvo las variables propias de cada protocolo).
// Como módulo: juzgarCandidato(rasgos, { semillas }) — lo usa elegir.js en cada remuestreo.
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..')
const TOL = JSON.parse(fs.readFileSync(path.join(__dirname, 'tolerancias.json'), 'utf8'))
const DISTINTAS = ['PROTO', 'BLOQUE', 'TRAMOS', 'VARIANTE']

let _reales = null
/** Valores reales. Los de comprobación solo si se pide (Fase 3 o juguetes); sin ellos, solo se juzga el ajuste. */
function reales({ comprobacion = true, fuente = null } = {}) {
  if (fuente) return fuente
  if (_reales && (_reales._comp || !comprobacion)) return _reales
  const aj = JSON.parse(fs.readFileSync(path.join(__dirname, 'examen', 'reales_ajuste.json'), 'utf8')).rasgos
  let co = {}
  const fc = path.join(EQ, 'datos', '3b', 'comprobacion', 'matematico', 'reales_comprobacion.json')
  if (comprobacion) co = JSON.parse(fs.readFileSync(fc, 'utf8')).rasgos
  _reales = { ...aj, ...co, _comp: comprobacion }; return _reales
}

const media = a => a.reduce((s, x) => s + x, 0) / a.length
const de = a => (a.length > 1 ? Math.sqrt(a.reduce((s, x) => s + (x - media(a)) ** 2, 0) / (a.length - 1)) : 0)
const veredicto = z => (z === null || z === undefined ? 'INFORMA' : Math.abs(z) <= 2 ? 'CUMPLE' : Math.abs(z) <= 3 ? 'SIN DECIDIR' : 'FALLA')
const r = (x, n = 3) => (x === null || x === undefined || !Number.isFinite(x) ? x : +x.toFixed(n))

/** Intervalo de Wilson (95 %) de una proporción. */
function wilson(k, n, z = 1.96) {
  if (!n) return [0, 1]
  const p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
  return [Math.max(0, c - h), Math.min(1, c + h)]
}

/** Juzga UN rasgo numérico. vals: valores del modelo (uno por semilla; null = no medible). */
function juzgarNumero({ real, sl, se, vals, log = false, recuento = false, unilateral = false }) {
  if (vals.some(v => v === null || v === undefined || !Number.isFinite(v))) return { n: vals.length, z: 2.5, veredicto: 'SIN DECIDIR', no_medible: true }
  const x = log ? vals.map(Math.log) : vals, rr = log ? Math.log(real) : real
  if (recuento) sl = Math.max(1, Math.sqrt(Math.abs(real)))
  const m = media(x), d = de(x), sm = d / Math.sqrt(x.length), s = Math.sqrt(sl * sl + se * se + sm * sm)
  let z = s > 0 ? (m - rr) / s : (m === rr ? 0 : Infinity)
  if (unilateral) z = Math.max(0, -z)   // solo cuenta quedarse por DEBAJO del mínimo
  const lim = 2 * Math.sqrt(sl * sl + se * se), varOk = unilateral || x.length < 2 || d <= lim
  return { n: x.length, media: log ? Math.exp(m) : m, de: d, real, sigma: { lectura: sl, entre: se, modelo: sm, total: s }, z, veredicto: veredicto(z),
    variabilidad: { de_modelo: d, limite: lim, ok: varOk, z: varOk ? 0 : Math.min(6, 3 + (d / lim - 1) * 3) } }
}
/** Sí/no con Wilson. vals: booleanos. */
function juzgarSiNo({ vals, umbral }) {
  const n = vals.length, k = vals.filter(Boolean).length, p = n ? k / n : 0, w = wilson(k, n)
  const ver = p >= umbral - 1e-12 ? 'CUMPLE' : w[1] < umbral ? 'FALLA' : 'SIN DECIDIR'
  let z = 0
  if (ver !== 'CUMPLE') { const se = Math.sqrt(Math.max(umbral * (1 - umbral), 0.25 / Math.max(n, 1)) / Math.max(n, 1)); z = Math.min(6, (umbral - p) / se); if (ver === 'FALLA') z = Math.max(z, 3.01); else z = Math.min(Math.max(z, 2.01), 3) }
  return { n, k, p, wilson: w, umbral, z, veredicto: ver }
}
/** Pendiente (o diferencia) que debe ser > 0: t entre semillas; z equivalente = max(0, 4 − t). */
function juzgarPendiente({ vals }) {
  if (vals.some(v => v === null || v === undefined || !Number.isFinite(v))) return { n: vals.length, z: 4, veredicto: 'FALLA', no_medible: true }
  const m = media(vals), d = de(vals), n = vals.length
  const t = d > 0 ? m / (d / Math.sqrt(n)) : (m > 0 ? Infinity : -Infinity)
  const z = Math.max(0, 4 - t)
  return { n, media: m, de: d, t, z: Number.isFinite(z) ? z : 6, veredicto: veredicto(Number.isFinite(z) ? z : 6) }
}

/** Datos reales de un rasgo y su σ. clase: la del modelo (para S-pend). */
function realDe(cod, R, clase) {
  const x = R[cod]
  if (cod === 'S-pend') { const c = R.S && R.S[clase || 'grandes']; return c ? { real: c.pendiente_media, sl: 0, se: c.pendiente_DE } : null }
  if (!x) return null
  if (x.escala === 'log') return { real: x.real, sl: x.sigma_lectura_log, se: x.sigma_entre_log, log: true }
  return { real: x.real, sl: x.sigma_lectura ?? 0, se: x.sigma_entre ?? 0 }
}

/** Juzga a un candidato. rasgos: el archivo de examen/rasgos.js. semillas: si se da, las semillas (con repetición) del remuestreo:
 *  los rasgos que van por semilla toman esas; los demás (una sola corrida o resumen de R) quedan fijos. */
function juzgarCandidato(rasgos, { semillas = null, R = null, soloAjuste = false } = {}) {
  R = R || reales({ comprobacion: !soloAjuste })
  const V = rasgos.valores, out = []
  const tomar = cod => {
    const v = V[cod]; if (!v) return null
    if (!semillas || !v.semillas) return v.valores
    const mapa = new Map(v.semillas.map((s, i) => [s, v.valores[i]]))
    if (v.semillas.length === 1) return v.valores                // corrida única (determinista): fija
    return semillas.map(s => mapa.get(s)).filter(x => x !== undefined)
  }
  const claseS = (() => { const c = (V['S-clase'] || {}).valores || []; const g = c.filter(x => x === 'grandes').length, p = c.filter(x => x === 'pequenos').length; return g + p === 0 ? null : g >= p ? 'grandes' : 'pequenos' })()
  const nc = rasgos.no_calibrado || []
  // registro no calibrado (REPARTO §4): lo que depende de él queda SIN DECIDIR (z = 2,5), sin fallar la puerta
  const depende = (cod, def) => (nc.includes('3C') && def.bloque === 'B') || (nc.includes('A3n') && cod === 'A3n') ||
    (nc.includes('Salman') && (def.bloque === 'S' || ['J1-tau', 'J3-S', 'J4'].includes(cod))) ||
    ((rasgos.no_fiel || []).includes('A3n') && cod === 'A3n')   // M3B-12: A3n no fiel → SIN DECIDIR, nunca mejor
  for (const [cod, def] of Object.entries(TOL.rasgos)) {
    if (soloAjuste && def.bloque !== 'ajuste') continue
    const claves = def.por_full ? Object.keys(V).filter(k => new RegExp(`^${cod}-\\d+$`).test(k)).sort()
      : def.bloque === 'R' ? Object.keys(V).filter(k => k.startsWith(cod + '-')).sort() : [cod]
    if ((!claves.length || (claves.length === 1 && !V[claves[0]])) && def.decide && def.tipo !== 'informa' && depende(cod, def)) { out.push({ codigo: cod, bloque: def.bloque, tipo: def.tipo, decide: true, z: 2.5, veredicto: 'SIN DECIDIR', nota: 'registro no calibrado: sin corrida' }); continue }
    if (!claves.length || (claves.length === 1 && !V[claves[0]])) { if (def.decide) out.push({ codigo: cod, bloque: def.bloque, tipo: def.tipo, decide: true, falta: true, z: 6, veredicto: 'FALLA', nota: 'sin corrida: el rasgo no se midió' }); continue }
    for (const k of claves) {
      const vals = tomar(k)
      let j
      if (def.tipo === 'informa') j = { valores: vals, z: null, veredicto: 'INFORMA' }
      else if (def.tipo === 'si_no') j = juzgarSiNo({ vals, umbral: def.umbral })
      else if (def.tipo === 'pendiente') j = juzgarPendiente({ vals })
      else if (def.tipo === 'elasticidad') { const e = vals[0]; const z = Number.isFinite(e) ? 3 * Math.abs(e) / 5 : 6; j = { e, z, veredicto: veredicto(z) } }
      else {
        if (cod === 'S-pend' && !claseS) j = { z: 2.5, veredicto: 'SIN DECIDIR', no_medible: true, nota: 'el modelo no dispara en el protocolo de Salman' }
        else { const rd = realDe(cod, R, claseS); j = rd ? juzgarNumero({ ...rd, vals, recuento: !!def.recuento, unilateral: def.tipo === 'numero_min' }) : { z: null, veredicto: 'INFORMA', nota: 'sin valor real cargado' } }
        if (cod === 'S-pend') j.clase = claseS
      }
      // ruido del registro no calibrado (REPARTO §4): B depende del ruido de la 3C; A3n, del suyo → SIN DECIDIR (z = 2,5), sin fallar la puerta
      // «no calibrado» NUNCA mejora un veredicto (revisión del examen, 4.ª ronda): medible → z = max(|z|, 2,5); no medible → 2,5
      if (def.decide && def.tipo !== 'informa' && depende(cod, def)) {
        const zm = j.z === null || j.z === undefined || j.no_medible ? 2.5 : Math.max(Math.abs(j.z), 2.5)
        j = { ...j, z: zm, veredicto: veredicto(zm), nota: 'registro no calibrado' }
      }
      out.push({ codigo: k, base: cod, bloque: def.bloque, tipo: def.tipo, decide: !!def.decide && def.tipo !== 'informa', ...j })
      if (def.decide && j.variabilidad && !j.variabilidad.ok)
        out.push({ codigo: k + '-var', base: cod, bloque: def.bloque, tipo: 'variabilidad', decide: true, z: j.variabilidad.z, veredicto: veredicto(j.variabilidad.z), nota: `DE del modelo ${r(j.variabilidad.de_modelo)} > ${r(j.variabilidad.limite)}` })
    }
  }
  return out
}

/** Resumen por bloque: puerta (todas las exigencias que deciden con |z| ≤ 3) y Σz². */
function porBloque(juicio) {
  const B = {}
  for (const j of juicio) {
    if (!j.decide) continue
    const b = (B[j.bloque] = B[j.bloque] || { suma_z2: 0, n: 0, falla: [], puerta: true })
    const z = j.z === null || j.z === undefined ? 0 : Math.min(Math.abs(j.z), 6)
    b.suma_z2 += z * z; b.n++
    if (j.veredicto === 'FALLA') { b.puerta = false; b.falla.push(j.codigo) }
  }
  return B
}

/** Huellas: todas las corridas de un candidato, de una sola máquina y con las mismas opciones. */
function comprobarHuellas(rasgos, { exigir = true } = {}) {
  const HU = require(path.join(__dirname, 'huellas.js'))
  const res = rasgos.fuentes.map(f => JSON.parse(fs.readFileSync(path.join(EQ, f), 'utf8')))
  if (res.length < 2) return { ok: true, motivos: [] }
  return exigir ? (HU.exigirComparables(res, { distintas: DISTINTAS }), { ok: true }) : HU.comparables(res, { distintas: DISTINTAS })
}

function tabla(juicio) {
  const L = ['| Rasgo | Bloque | Tipo | Modelo | Real | z | Veredicto |', '|---|---|---|---|---|---|---|']
  for (const j of juicio) L.push(`| ${j.codigo} | ${j.bloque} | ${j.tipo}${j.decide ? '' : ' (informa)'} | ${j.media !== undefined ? r(j.media) : j.p !== undefined ? `${j.k}/${j.n}` : j.t !== undefined ? 't=' + r(j.t, 2) : j.e !== undefined ? 'e=' + r(j.e, 2) : ''} | ${j.real !== undefined ? r(j.real) : j.umbral !== undefined ? '≥ ' + j.umbral : ''} | ${j.z === null || j.z === undefined ? '—' : r(j.z, 2)} | ${j.veredicto}${j.no_medible ? ' (no medible)' : ''}${j.falta ? ' (falta)' : ''} |`)
  return L.join('\n')
}

module.exports = { juzgarCandidato, juzgarNumero, juzgarSiNo, juzgarPendiente, porBloque, wilson, reales, comprobarHuellas, tabla, veredicto, TOL }

if (require.main === module) {
  const f = process.argv[2]; if (!f) { console.error('uso: node banco/m3b/juicio.js <rasgos.json> [--solo-ajuste]'); process.exit(2) }
  const rasgos = JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')), soloAjuste = process.argv.includes('--solo-ajuste')
  comprobarHuellas(rasgos)
  if (rasgos.fidelidad && rasgos.fidelidad.length) console.log('AVISOS DE FIDELIDAD (el revisor decide si la corrida vale):\n  ' + rasgos.fidelidad.join('\n  '))
  const J = juzgarCandidato(rasgos, { soloAjuste }), B = porBloque(J)
  console.log(tabla(J)); console.log('\nPor bloque:', JSON.stringify(Object.fromEntries(Object.entries(B).map(([k, v]) => [k, { puerta: v.puerta, suma_z2: r(v.suma_z2, 2), falla: v.falla }]))))
  const od = path.join(EQ, 'banco', 'registros', 'm3b'); fs.mkdirSync(od, { recursive: true })
  const o = path.join(od, `juicio_${rasgos.candidato}_${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}.json`)
  fs.writeFileSync(o, JSON.stringify({ candidato: rasgos.candidato, fuente: f, solo_ajuste: soloAjuste, juicio: J, por_bloque: B }, null, 1)); console.log('ESCRITO ' + path.relative(EQ, o))
}
