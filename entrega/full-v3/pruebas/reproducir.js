// entrega/full-v3/pruebas/reproducir.js — REPRODUCE UNA SEMILLA GUARDADA del candidato final CON EL CÓDIGO DE LA ENTREGA (MISION §2.3.6; revisión 2,
// 05 §3.8; técnico, 03/12/2026). Se corre desde la carpeta SUELTA (entrega/full-v3 copiada fuera del equipo). La Full sale SOLO de nucleo/ de esa
// carpeta; la red y el banco (integrar.js, motor2, banco/m2/v6_banco.js, banco/m3/bfiel.js), del equipo (EQUIPO), sin cambiarlos.
//   red:   integrar.js con CANDIDATO = la carpeta suelta, SEMILLA y OLOR_MS como el guardado → compara Full (disparos), histogramas, poblaciones, V 7178.
//   bfiel: v6_banco.js PROTO=bfiel con las mismas variables que el guardado y SEMILLA0 = la semilla; redirige nucleo_v6/v6.js del equipo al de la
//          carpeta suelta (Module._resolveFilename) → compara la escala del ruido y TODOS los campos de esa semilla.
// Uso: node pruebas/reproducir.js red|bfiel <resultado guardado> [semilla]   ·   banco/turno.sh <ruta>/pruebas/reproducir.js MODO=red|bfiel REF=<…> [SEMILLA_REP=101]
//   escribe su propio resultado en EQUIPO/banco/resultados (TIPO=montaje) y dice IGUAL o la lista de diferencias. Sale 0 si IGUAL.
'use strict'
const fs = require('fs'), path = require('path'), Module = require('module')
// En el PC (LAB_ESPEJO) el equipo es el del espejo: en Windows, path.resolve('/home/…') daría C:\\home\\… y el preload no lo traduce
const SUELTA = path.join(__dirname, '..'), EQ = process.env.EQUIPO || (process.env.LAB_ESPEJO ? path.join(process.env.LAB_ESPEJO, 'fly', 'fusion', 'ln', 'equipo') : '~/jarvis-hud/fly/fusion/ln/equipo')
const [MODO, REF, SEM] = process.argv.length > 2 ? process.argv.slice(2) : [process.env.MODO, process.env.REF, process.env.SEMILLA_REP]   // turno.sh pasa variables
if (!['red', 'bfiel'].includes(MODO) || !REF) { console.error('uso: node pruebas/reproducir.js red|bfiel <resultado guardado> [semilla]'); process.exit(2) }
if (SUELTA.startsWith(EQ + path.sep)) console.error('AVISO: la carpeta no está suelta (está dentro del equipo); la prueba vale como igualdad, no como «funciona sola»')
const ref = JSON.parse(fs.readFileSync(path.resolve(EQ, REF), 'utf8')), envRef = (ref.huella && ref.huella.entorno) || {}
const corrida = 'reproducir-' + MODO + '-' + Date.now().toString(36)
const nuevo = () => fs.readdirSync(path.join(EQ, 'banco', 'resultados')).filter(f => f.includes(corrida)).map(f => path.join(EQ, 'banco', 'resultados', f))[0]
const dif = []
const igual = (a, b, donde) => { const x = JSON.stringify(a), y = JSON.stringify(b); if (x !== y) dif.push(donde) }

if (MODO === 'red') {
  Object.assign(process.env, { CANDIDATO: SUELTA, SEMILLA: String(ref.semilla), OLOR_MS: String(ref.olor_ms), TIPO: 'montaje', CORRIDA: corrida })
  for (const k of ['SIN_CORTE_FULL', 'K_LNEXC_FULL', 'CANS_LN_SUELO', 'CANS_LN_TAU', 'CANS_LN_F', 'FULL_TIPOS', 'REPOSO_MV']) if (envRef[k] !== undefined) process.env[k] = envRef[k]
  // integrar.js solo corre como script principal (y no se toca: lo usa la cola): se lanza aparte, con el candidato = la carpeta suelta
  require('child_process').execFileSync(process.execPath, [path.join(EQ, 'entrega', 'full-v2', 'integrar.js')], { env: process.env, stdio: 'inherit' })
} else {
  const v6eq = require.resolve(path.join(EQ, 'nucleo_v6', 'v6.js')), v6su = path.join(SUELTA, 'nucleo', 'nucleo_v6', 'v6.js'), res = Module._resolveFilename   // resuelta: en el PC, el espejo
  Module._resolveFilename = function (req, ...a) { const r = res.call(this, req, ...a); return r === v6eq ? v6su : r }
  const s = +(SEM || envRef.SEMILLA0 || 1)
  for (const k of ['MANERA', 'I_PA', 'DUR', 'MANT_PA', 'SELLO_NS', 'RUIDO_BFIEL', 'RAMPA_S', 'ESPERA_S']) if (envRef[k] !== undefined) process.env[k] = envRef[k]
  Object.assign(process.env, { CANDIDATO: SUELTA, PROTO: 'bfiel', SEMILLA0: String(s), SEMILLAS: '1', TIPO: 'montaje', CORRIDA: corrida })
  require(path.join(EQ, 'banco', 'm2', 'v6_banco.js'))
}
const f = nuevo(); if (!f) { console.error('no se escribió el resultado'); process.exit(1) }
const out = JSON.parse(fs.readFileSync(f, 'utf8'))
const codigoSuelta = Object.keys((out.huella && out.huella.codigo) || {}).filter(k => k.includes('nucleo'))
if (MODO === 'red') {
  igual(out.full.map(x => [x.k, x.ts]), ref.full.map(x => [x.k, x.ts]), 'disparos de las Full')
  igual(out.hist_10ms, ref.hist_10ms, 'histogramas'); igual(out.poblaciones, ref.poblaciones, 'poblaciones'); igual(out.v7178_olor_1ms, ref.v7178_olor_1ms, 'V de la 7178')
} else {
  igual(out.ruido.sig_nS, ref.ruido.sig_nS, 'escala del ruido'); igual(out.ruido_ttx45, ref.ruido_ttx45, 'calibración ttx45')
  const a = out.semillas[0], b = ref.semillas.find(x => x.semilla === a.semilla)
  if (!b) dif.push('la semilla no está en el guardado')
  else for (const k of Object.keys(b)) if (k !== 'traza_1ms' && k !== 'traza_zona_1ms') igual(a[k], b[k], 'semilla ' + a.semilla + ': ' + k)
}
console.log(`reproducir ${MODO}: ${dif.length ? 'DISTINTO en ' + dif.join(', ') : 'IGUAL bit a bit'} · guardado ${path.basename(REF)} · nuevo ${path.basename(f)}`)
console.log('código de la Full usado:', codigoSuelta.join(', ') || '(ninguno con «nucleo»)')
process.exitCode = dif.length ? 1 : 0
