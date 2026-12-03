// banco/m3/igualdad_nucleo.js — PRUEBA DE IGUALDAD BIT A BIT de la separación código / candidatos (MISION §3, tarea 0.3; técnico, 28/11/2026).
// Para cada candidato (carpeta con full.js + parametros.json) construye la célula por los TRES caminos que usa el equipo y guarda huellas exactas:
//   · red:    full.js → configurar(red de 4 Full falsa) → red.o.full2 (lo que recibe el motor de la red): huella de la tabla compilada, dtSub, θ;
//   · 3c:     v6.js celulaV6(v, {contexto:'3c', ruido:true}) (el camino de banco/m2/v6_banco.js PROTO=3c);
//   · salman: v6.js celulaV6(v, {contexto:'salman'}) (PROTO=salman).
// y con la célula de «red» y la de «3c» corre 600 ms a 150 pA (dt 0,05 ms, v cada 1 ms): huella de los bits de la traza (Float64) y disparos.
// Uso (por la cola; el árbol tarda > 2 min en el servidor):
//   banco/turno.sh banco/m3/igualdad_nucleo.js ETIQUETA=antes V6=<ruta de v6.js> CANDS=<carpeta>,<carpeta>,…
//   banco/turno.sh banco/m3/igualdad_nucleo.js ETIQUETA=despues V6=… CANDS=… REF=banco/resultados/<archivo «antes»> PAREJAS=0:0,1:1,…
//     PAREJAS = qué candidato de REF (índice) corresponde a cada uno de CANDS (índice); sin PAREJAS, el mismo orden.
// Veredicto: IGUAL (cada pareja, todas las huellas) y DISTINTAS (las células de CANDS entre sí: tabla y traza distintas, dos a dos).
// Salida: banco/resultados/igualdad_nucleo_<ETIQUETA>_<CORRIDA>.json. No es ciencia: no cuenta en el presupuesto (se apunta en el DIARIO).
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..'), env = process.env
let H = null; try { H = require(path.join(EQ, 'banco', 'huella.js')) } catch (e) { /* antes de la tarea 0.2 no existe */ }
const I = require(path.join(EQ, 'entrega', 'full-v2', 'integrar.js'))
const V6 = require(path.resolve(EQ, env.V6 || 'nucleo_v6/v6.js'))
const CANDS = (env.CANDS || '').split(',').filter(Boolean)
if (!CANDS.length) throw new Error('igualdad_nucleo: CANDS=<carpeta>,<carpeta>,…')
const sha = x => crypto.createHash('sha256').update(x).digest('hex')

/** Huella de una traza: los bits exactos de los Float64 del voltaje del soma. */
function trazaHuella(P, dtSub) {
  const S = V6.F3.crearSola(P, { dt: 0.05, dtSub }), v = new Float64Array(600); let n = 0
  S.onSpike(() => n++); S.setCurrent(0, 150)
  for (let q = 0; q < 600; q++) { S.run(1); v[q] = S.v() }
  return { disparos: n, sha_traza: sha(Buffer.from(v.buffer)), v_final: v[599] }
}

/** R de entrada (−20 pA, como Salman), reposo y E_fuga del pasivo despejado (para las pruebas de montaje de F1). */
const resumenPasivo = q => (q ? { R_MOhm: q.R_medida_MOhm, reposo_mV: q.reposo_mV, E_fuga_mV: q.E_fuga_mV, tau_fuga_ms: q.tau_fuga_ms, medida: q.medida } : null)

/** Las huellas de un candidato por los tres caminos. */
function huellasCandidato(dir) {
  const c = I.cargarCandidato(dir), v = c.par.valores
  const red = { n: 4, fullK: [0, 1, 2, 3], k7178: 0, membrana: {}, o: { propia: { I: new Float32Array(4) } }, equipo: EQ, info: {} }
  c.mod.configurar(red, c.par)
  const f2 = red.o.full2, c3 = V6.celulaV6(v, { contexto: '3c', ruido: true, escalaRuido: 1 }), cs = V6.celulaV6(v, { contexto: 'salman' })
  return { carpeta: c.info.carpeta, nombre_modulo: c.info.nombre_modulo, full_tipos: c.mod.fullTipos || null,
    sha_valores: sha(JSON.stringify(v)),
    red: { sha_tabla: sha(JSON.stringify(f2.param)), dtSub: f2.dtSub, theta: f2.theta, ...trazaHuella(f2.param, f2.dtSub) },
    pasivo: { red: resumenPasivo(red.info.v6 && red.info.v6.pasivo), c3: resumenPasivo(c3.pasivo), salman: resumenPasivo(cs.pasivo) },
    c3: { sha_tabla: sha(JSON.stringify(c3.P)), sha_pasivo: sha(JSON.stringify(c3.pasivo)), ...trazaHuella(c3.P, v.dtSub_ms || 0.025) },
    salman: { sha_tabla: sha(JSON.stringify(cs.P)), sha_pasivo: sha(JSON.stringify(cs.pasivo)) } }
}

const CAMPOS = ['red.sha_tabla', 'red.dtSub', 'red.theta', 'red.sha_traza', 'red.disparos', 'c3.sha_tabla', 'c3.sha_pasivo', 'c3.sha_traza',
  'c3.disparos', 'salman.sha_tabla', 'salman.sha_pasivo']
const leer = (o, k) => k.split('.').reduce((a, b) => a[b], o)

const t0 = Date.now(), cels = CANDS.map(huellasCandidato)
const out = { prueba: 'igualdad_nucleo (MISION 0.3)', etiqueta: env.ETIQUETA || 'sin_etiqueta', v6: env.V6 || 'nucleo_v6/v6.js', celulas: cels }
// DISTINTAS: las células de CANDS, dos a dos (tabla de la red y traza de la red y de la 3C)
out.distintas = []
for (let a = 0; a < cels.length; a++) for (let b = a + 1; b < cels.length; b++) {
  const igualCampos = ['red.sha_tabla', 'red.sha_traza', 'c3.sha_traza'].filter(k => leer(cels[a], k) === leer(cels[b], k))
  out.distintas.push({ a: cels[a].carpeta, b: cels[b].carpeta, distintas: igualCampos.length === 0, campos_iguales: igualCampos })
}
// IGUAL: frente al archivo de referencia («antes»)
if (env.REF) {
  const ref = JSON.parse(fs.readFileSync(path.resolve(EQ, env.REF), 'utf8'))
  const par = env.PAREJAS ? env.PAREJAS.split(',').map(s => s.split(':').map(Number)) : cels.map((_, k) => [k, k])
  out.ref = env.REF; out.igual = par.map(([r, k]) => {
    const dif = CAMPOS.filter(c => leer(ref.celulas[r], c) !== leer(cels[k], c))
    return { antes: ref.celulas[r].carpeta, despues: cels[k].carpeta, igual: dif.length === 0, campos_distintos: dif }
  })
}
out.veredicto = { distintas_todas: out.distintas.every(x => x.distintas), igual_todas: out.igual ? out.igual.every(x => x.igual) : null }
out.segundos = (Date.now() - t0) / 1000
if (H) H.anotar(out, { enNombre: [] })
const corrida = env.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '')
const nom = `igualdad_nucleo_${out.etiqueta}_${corrida}.json`
fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out, null, 1))
console.log('MANIFIESTO ' + JSON.stringify({ prueba: 'igualdad_nucleo', candidatos: CANDS, no_es_ciencia: true }))
for (const c of cels) console.log(c.carpeta, 'red', c.red.disparos, c.red.sha_traza.slice(0, 12), '· 3c', c.c3.disparos, c.c3.sha_traza.slice(0, 12))
console.log('DISTINTAS dos a dos:', out.veredicto.distintas_todas, '· IGUAL a la referencia:', out.veredicto.igual_todas)
console.log('ESCRITO ' + nom)
