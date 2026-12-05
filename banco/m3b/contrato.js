// banco/m3b/contrato.js — EL CONTRATO DE NEURONA EN EL BANCO (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5.1; modelos/CONTRATO.md).
// Lo usan el banco aislado (aislada.js) y la copia de la red (red.js). Tres cosas:
//   1. cargarModelo(carpeta): lee modelos/<nombre>/{modelo.js, parametros.json, LEEME.md}, comprueba que cumplen el contrato y da su huella;
//   2. validarPoblacion(pob, n): comprueba en marcha que la población creada tiene lo que el contrato pide;
//   3. gancho(modelo, opc): convierte un modelo del contrato en el módulo que espera el GANCHO `full2` de la copia del motor
//      (motor2/flybrain-real.js; o.full2.modulo). El gancho del motor NO cambia: el adaptador le da los nombres que ya lee
//      (n.V[n.M.kEl | kDis | kSin], n.paso, n.reposo, n.Vreposo…). Nada de opciones nuevas en v6.js ni en el motor.
// Constantes del motor (τ de las corrientes sinápticas y E nicotínica): se leen del texto de motor2/flybrain-real.js, para que el banco
// aislado use exactamente las mismas que la red.
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')

/** Constantes sinápticas del motor (las mismas que pasa el gancho full2): tausExc, tauInhI, Enic. */
function constantesMotor() {
  const t = fs.readFileSync(path.join(EQ, 'motor2', 'flybrain-real.js'), 'utf8')
  const num = re => { const m = t.match(re); if (!m) throw new Error('contrato: no encuentro ' + re + ' en motor2/flybrain-real.js'); return +m[1] }
  return { tausExc: [num(/TAU_SUBIDA = ([\d.]+)/), num(/TAU_ACH = ([\d.]+)/), num(/TAU_ACH_LENTA = ([\d.]+)/)], tauInhI: num(/TAU_INH = ([\d.]+)/),
    Enic: num(/E_NICOTINICO = ([\d.]+)/) }
}

/** Lista de archivos de código y datos de la carpeta del modelo (para su huella), sin .bak. Solo las extensiones que la cola copia al
 *  espejo del PC y de servercasa (remoto/puente_pc.py, EXT), para que la huella de la carpeta sea la misma en las dos máquinas. */
const EXT = ['.js', '.json', '.npy', '.gz', '.txt', '.csv', '.mjs', '.cjs']
function archivosDe(dir) {
  const out = []
  const rec = d => { for (const f of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (f.name.startsWith('.') || f.name.includes('.bak')) continue
    if (!f.isDirectory() && !EXT.includes(path.extname(f.name))) continue
    const p = path.join(d, f.name); if (f.isDirectory()) rec(p); else out.push(p) } }
  rec(dir); return out
}

/** Carga un modelo del contrato. carpeta: ruta (relativa a equipo/ o absoluta). Lanza un error claro si algo falta. */
function cargarModelo(carpeta) {
  const abs = path.isAbsolute(carpeta) ? carpeta : path.join(EQ, carpeta)
  const fMod = path.join(abs, 'modelo.js'), fPar = path.join(abs, 'parametros.json'), fLee = path.join(abs, 'LEEME.md')
  // LEEME.md se exige aquí; en el espejo del PC o de servercasa no está (solo se copian .js, .json…), y allí no se exige
  for (const f of process.env.LAB_ESPEJO ? [fMod, fPar] : [fMod, fPar, fLee]) if (!fs.existsSync(f)) throw new Error(`contrato: falta ${path.relative(EQ, f)} (modelos/CONTRATO.md)`)
  const mod = require(fMod), par = JSON.parse(fs.readFileSync(fPar, 'utf8'))
  if (typeof mod.crearPoblacion !== 'function') throw new Error(`contrato: ${path.relative(EQ, fMod)} no exporta crearPoblacion(idx, parametros, opc)`)
  if (typeof mod.nombre !== 'string' || !mod.nombre) throw new Error('contrato: el modelo debe exportar «nombre»')
  if (!par.valores || typeof par.valores !== 'object') throw new Error('contrato: parametros.json necesita «valores»')
  if (!par.origen || typeof par.origen !== 'object') throw new Error('contrato: parametros.json necesita «origen» (origen y uso de cada número)')
  // recuento de números libres (MISION §2.6): en parametros.json («numeros_libres») o, para no tocar un control congelado, en numeros_libres.json
  const fLib = path.join(abs, 'numeros_libres.json')
  const libres = par.numeros_libres || (fs.existsSync(fLib) ? JSON.parse(fs.readFileSync(fLib, 'utf8')) : null)
  if (!libres || !Array.isArray(libres.cuales) || !(Number.isInteger(libres.n) || (libres.n === null && mod.control === true)))
    throw new Error('contrato: falta «numeros_libres»: { n (entero; null solo en un control, hasta que lo cuente el matemático), cuales: [...] } (MISION §2.6)')
  const huella = {}; for (const f of archivosDe(abs)) huella[path.relative(abs, f).split(path.sep).join('/')] = sha(f)
  const total = crypto.createHash('sha256').update(JSON.stringify(huella)).digest('hex')
  return { mod, par, carpeta: abs, info: { carpeta: path.relative(EQ, abs).split(path.sep).join('/'), nombre: path.basename(abs), nombre_modulo: mod.nombre,
    nativo_red: !!mod.nativoRed, control: mod.control === true, numeros_libres: libres.n, sha_modelo: sha(fMod), sha_parametros: sha(fPar), sha_carpeta: total, archivos: huella } }
}

/** Comprueba la población creada por un modelo (lo que el contrato pide de cada célula). */
function validarPoblacion(pob, n) {
  if (!pob || !Array.isArray(pob.neus) || pob.neus.length !== n) throw new Error(`contrato: crearPoblacion debe devolver { neus: [${n} células], version }`)
  if (typeof pob.version !== 'string' || !pob.version) throw new Error('contrato: la población necesita «version» (texto, con la huella de su código)')
  pob.neus.forEach((c, q) => { for (const f of ['paso', 'v', 'vRamas', 'reposo', 'describir']) if (typeof c[f] !== 'function') throw new Error(`contrato: la célula ${q} no tiene ${f}()`) })
  return pob
}

/** Opciones que el banco pasa a crearPoblacion (las mismas en la red y aislada, salvo «contexto» y «celulas»). */
function opcionesBanco({ dt, dtSub = null, contexto, celulas, V0ref, conRuido = false }) {
  const k = constantesMotor()
  return { dt, dtSub, contexto, celulas, V0ref, conRuido, tausExc: k.tausExc, tauInhI: k.tauInhI, Enic: k.Enic }
}

/** Adaptador al gancho full2 del motor. dtSub: null = el del modelo (el que el motor pase se ignora: el modelo decide su subpaso). */
function gancho(modelo, { dtSub = null, celulas = null } = {}) {
  let ultima = null
  return {
    get poblacion() { return ultima },
    crearPoblacion(idx, _param, o) {
      const opc = { dt: o.dt, dtSub, contexto: 'red', celulas: celulas || idx.map(i => ({ indice_red: i })), V0ref: Array.from(o.V0ref), conRuido: false,
        tausExc: Array.from(o.tausExc), tauInhI: o.tauInhI, Enic: o.Enic }
      const pob = validarPoblacion(modelo.mod.crearPoblacion(Array.from(idx), modelo.par, opc), idx.length)
      ultima = pob
      const neus = pob.neus.map(c => {
        const V = new Float64Array(3), M = { kEl: 0, kDis: 1, kSin: 2, nc: 3, nom: ['electrodo', 'zona', 'ramas'], C: [], gu: [], gL: [],
          ix: d => { throw new Error(`contrato: setCurrentEn(${d}) no está en el contrato (usa la corriente del electrodo)`) } }
        const pon = () => { V[0] = c.v(); V[1] = typeof c.vZona === 'function' ? c.vZona() : V[0]; V[2] = c.vRamas() }
        pon()
        const n = { V, M, Isitio: new Float64Array(3), tCruces: [], get Vreposo() { return Float64Array.of(V[0], V[1], V[2]) }, contrato: c,
          paso(e) { const k = c.paso(e); pon(); return k }, reposo() { c.reposo(); pon() },
          corrientes() { return typeof c.corrientes === 'function' ? c.corrientes() : {} } }
        return n
      })
      return { neus, version: 'contrato:' + modelo.info.nombre + ' · ' + pob.version }
    },
  }
}

module.exports = { cargarModelo, validarPoblacion, opcionesBanco, gancho, constantesMotor, archivosDe, EQ }
