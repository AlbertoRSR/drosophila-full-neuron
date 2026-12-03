// banco/huella.js — HUELLA DE CADA RESULTADO (misión 3, tarea 0.2; técnico, 28/11/2026; revisión externa 2, 05 §3.4).
// Lo que guarda (campo «huella» del JSON de resultados; misión 3 bis: también «maquina», PC | servercasa):
//   · commit_al_ejecutar: el commit de equipo/ cuando el PC RECOGE el trabajo (remoto/puente_pc.py lo pasa en COLA_COMMIT; el PC
//     sincroniza el espejo justo después) o, en el servidor, el de este momento (git). Con los archivos sin guardar en ese momento.
//   · codigo: sha256 de TODOS los archivos de código que cargó el proceso (require.cache al acabar + el script principal).
//   · datos: sha256 de los demás archivos leídos con fs.readFileSync (tablas, árboles, .gz de la red…), desde que se cargó este módulo.
//   · entorno: TODAS las variables del trabajo (CANS_*, K_*, CANDIDATO, SEMILLA…), sin las del sistema.
//   · opciones_en_nombre: el resumen de las variables que NO dice ya el nombre del archivo, para ponerlo en el nombre.
// banco/manifiesto.py comprueba después, archivo a archivo, que el código coincide con el de commit_al_ejecutar («codigo_verificado»).
// Uso (cárgalo ANTES que lo demás, para que vea todas las lecturas):
//   const H = require(path.join(EQ, 'banco', 'huella.js'))
//   …; const etq = H.anotar(res, { enNombre: ['CANDIDATO', 'SEMILLA'] }); nombre = `x_${cand}_s${S}${etq}_${CORRIDA}.json`
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..')
// En el PC el espejo reproduce ~/jarvis-hud dentro de LAB_ESPEJO; las rutas se guardan relativas a esa raíz (iguales en los dos).
const RAIZ = process.env.LAB_ESPEJO || path.join(EQ, '..', '..', '..', '..')
// Variables del sistema (servidor con systemd-run, PC con la app de Jarvis) que no son opciones del trabajo.
const SISTEMA = new Set(['PATH', 'HOME', 'LANG', 'LANGUAGE', 'USER', 'LOGNAME', 'SHELL', 'PWD', 'OLDPWD', 'TERM', 'SHLVL', '_',
  'DBUS_SESSION_BUS_ADDRESS', 'INVOCATION_ID', 'JOURNAL_STREAM', 'MANAGERPID', 'SYSTEMD_EXEC_PID', 'NOTIFY_SOCKET',
  'MEMORY_PRESSURE_WATCH', 'MEMORY_PRESSURE_WRITE', 'ELECTRON_RUN_AS_NODE', 'LAB_ESPEJO', 'LAB_ESCRITOS', 'SystemRoot',
  'COLA_COMMIT', 'COLA_SUCIO', 'COLA_MAQUINA', 'MAIL', 'TMPDIR', 'TZ', 'EDITOR', 'COLORTERM', 'TERM_PROGRAM', 'SSH_AUTH_SOCK'])
// … ni de las herramientas, ni NADA que pueda ser un secreto (se guarda solo el nombre en «variables_omitidas»).
const esSistema = k => SISTEMA.has(k) || /^(LC_|XDG_|SSH_|CREDENTIALS_|MEMORY_PRESSURE_|CLAUDE|AI_AGENT|GIT_|GSM_|COREPACK_|npm_|VSCODE_|TERM_)/.test(k)
  || /TOKEN|SECRET|PASSW|API_?KEY|AUTH|COOKIE|CREDENTIAL|SESSION|SOCK/i.test(k)
  // las de Windows (el PC de Alberto: la app las hereda del sistema)
  || /^(HOMEDRIVE|HOMEPATH|LOGONSERVER|SYSTEMDRIVE|SYSTEMROOT|TEMP|TMP|USERDOMAIN.*|USERNAME|USERPROFILE|WINDIR|APPDATA|LOCALAPPDATA|COMPUTERNAME|OS|PROCESSOR_.*|NUMBER_OF_PROCESSORS|PROGRAMDATA|PROGRAMFILES.*|PROGRAMW6432|COMMONPROGRAMFILES.*|PUBLIC|ALLUSERSPROFILE|COMSPEC|PATHEXT|DRIVERDATA|ONEDRIVE.*|PSMODULEPATH|SESSIONNAME)$/i.test(k)
// Variables que no hace falta repetir en el nombre: el id de la corrida, las de la cola y PARTE (contabilidad, banco 9a4dbec).
const NUNCA_EN_NOMBRE = new Set(['CORRIDA', 'COLA_TOPE_S', 'PARTE'])   // PARTE: paso de la 2B para presupuesto.js (va en el JSON)

const leidos = new Set()
const leerOriginal = fs.readFileSync
fs.readFileSync = function (p, ...resto) {   // apunta qué archivos se leen (solo rutas de texto; los descriptores, no)
  if (typeof p === 'string') leidos.add(path.resolve(p))
  return leerOriginal.call(this, p, ...resto)
}

const shaArchivo = f => crypto.createHash('sha256').update(leerOriginal(f)).digest('hex')
const relRaiz = f => path.relative(RAIZ, f).split(path.sep).join('/')

/** Commit de equipo/ al ejecutar: el que trae el trabajo de la cola, o git en el servidor. */
function commitAlEjecutar() {
  if (process.env.COLA_COMMIT) return { commit_al_ejecutar: process.env.COLA_COMMIT,
    sucio_al_ejecutar: (process.env.COLA_SUCIO || '').split(',').filter(Boolean),
    commit_origen: 'servidor, en el momento en que el PC recogió el trabajo (el PC sincroniza justo después)' }
  try {
    const cp = require('child_process'), g = a => cp.execFileSync('git', ['-C', EQ, ...a], { encoding: 'utf8' })
    return { commit_al_ejecutar: g(['rev-parse', 'HEAD']).trim(),   // status SIN recortar: cada línea empieza por 2 letras de estado y un espacio
      sucio_al_ejecutar: g(['status', '--porcelain', '--untracked-files=no']).split('\n').filter(Boolean).map(l => l.slice(3)),
      commit_origen: 'git del servidor al acabar la corrida' }
  } catch (e) { return { commit_al_ejecutar: null, sucio_al_ejecutar: [], commit_origen: 'sin commit: ' + e.message.slice(0, 120) } }
}

/** Máquina que corrió (misión 3 bis, MISION §5.2): la que pone la cola (COLA_MAQUINA = PC | servercasa) o, fuera de la cola, el
 *  nombre del ordenador (en servercasa, «servercasa»). banco/m3b/huellas.js rechaza comparar resultados de máquinas distintas. */
function maquina() {
  if (process.env.COLA_MAQUINA) return process.env.COLA_MAQUINA
  const h = require('os').hostname(); return h === 'servercasa' ? 'servercasa' : (process.env.LAB_ESPEJO ? 'PC' : h)
}

/** Variables del trabajo (todas, menos las del sistema), en orden. */
function entorno() {
  return Object.fromEntries(Object.keys(process.env).filter(k => !esSistema(k)).sort().map(k => [k, process.env[k]]))
}

/** Resumen para el nombre de archivo de las variables que no están ya en él: '' o '_opc-K1v1-K2v2' (o un sha si es largo). */
function etiquetaNombre(enNombre = []) {
  const ya = new Set([...enNombre, ...NUNCA_EN_NOMBRE]), e = entorno()
  const ks = Object.keys(e).filter(k => !ya.has(k))
  if (!ks.length) return ''
  const t = ks.map(k => k + String(e[k]).replace(/[^A-Za-z0-9.+]/g, '~')).join('-')
  return '_opc-' + (t.length <= 60 ? t : 'sha' + crypto.createHash('sha256').update(JSON.stringify(ks.map(k => [k, e[k]]))).digest('hex').slice(0, 10))
}

/** La huella completa, calculada AHORA (llámala al acabar, justo antes de escribir el resultado). */
function huella({ enNombre = [] } = {}) {
  const codigo = {}, datos = {}
  const cod = new Set([...Object.keys(require.cache), require.main && require.main.filename].filter(Boolean))
  for (const f of [...cod].sort()) { try { codigo[relRaiz(f)] = shaArchivo(f) } catch (e) { codigo[relRaiz(f)] = 'no se pudo leer' } }
  for (const f of [...leidos].sort()) {
    if (cod.has(f)) continue
    try { if (fs.statSync(f).isFile()) datos[relRaiz(f)] = shaArchivo(f) } catch (e) { /* ya no existe o no es archivo */ }
  }
  return { ...commitAlEjecutar(), donde: process.env.LAB_ESPEJO ? 'PC o trabajador local (ver maquina)' : 'servidor', maquina: maquina(), hora: new Date().toISOString(),
    node: process.version, plataforma: process.platform, script: require.main ? relRaiz(require.main.filename) : null,
    entorno: entorno(), variables_omitidas: Object.keys(process.env).filter(esSistema).sort(), opciones_en_nombre: etiquetaNombre(enNombre), codigo, datos }
}

/** Pone la huella en el objeto de resultados (campo «huella») y devuelve la etiqueta para el nombre del archivo. */
function anotar(obj, opc = {}) {
  obj.huella = huella(opc)
  return obj.huella.opciones_en_nombre
}

/** sha256 corto de un archivo, para sustituir los textos de versión fijos (p. ej. motor3/full3.js). */
function version(f) { return path.basename(f) + ' sha256:' + shaArchivo(f).slice(0, 16) }

module.exports = { huella, anotar, etiquetaNombre, entorno, version, maquina }
