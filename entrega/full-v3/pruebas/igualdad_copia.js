// entrega/full-v3/pruebas/igualdad_copia.js — IGUALDAD BIT A BIT de la célula de la ENTREGA (nucleo/ copiado) con la del equipo (MISION §2.3.6;
// técnico, 29/11/2026). ESQUELETO: falta el candidato final; se corre por la cola (el árbol tarda > 2 min en el servidor).
// Construye la célula por los caminos de la red, la 3C y Salman (como banco/m3/igualdad_nucleo.js) y corre 600 ms a 150 pA; guarda la huella de la
// tabla compilada, del pasivo y de los bits de la traza.
//   Modo «equipo» (dentro de equipo/): compara la entrega con candidatos/<CANDIDATO_EQUIPO> + nucleo_v6/ del equipo y escribe huellas_esperadas.json.
//   Modo «suelta» (la carpeta copiada a otro sitio, SIN el equipo): compara con huellas_esperadas.json. Así se demuestra que funciona sola.
// Falta añadir (otra prueba, con la red): reproducir una semilla guardada de la red y una de la 3C (revisión 2, 05 §3.8).
// Uso: banco/turno.sh entrega/full-v3/pruebas/igualdad_copia.js CANDIDATO_EQUIPO=candidatos/<final>      (modo equipo)
//      node pruebas/igualdad_copia.js                                                                   (modo suelta, desde la carpeta copiada)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const ENT = path.join(__dirname, '..'), sha = x => crypto.createHash('sha256').update(x).digest('hex')
const ESPERADAS = path.join(__dirname, 'huellas_esperadas.json')

/** Huellas de una célula: v6.js (de un núcleo) + parametros.json. */
function huellas(v6ruta, par) {
  const V6 = require(v6ruta), v = par.valores, out = {}
  const traza = P => { const S = V6.F3.crearSola(P, { dt: 0.05, dtSub: v.dtSub_ms || 0.025 }), a = new Float64Array(600); let n = 0
    S.onSpike(() => n++); S.setCurrent(0, 150); for (let q = 0; q < 600; q++) { S.run(1); a[q] = S.v() } return { disparos: n, sha_traza: sha(Buffer.from(a.buffer)) } }
  for (const [k, opc] of [['red', { contexto: 'red' }], ['c3', { contexto: '3c', ruido: true, escalaRuido: 1 }], ['salman', { contexto: 'salman' }]]) {
    const c = V6.celulaV6(v, opc); out[k] = { sha_tabla: sha(JSON.stringify(c.P)), sha_pasivo: sha(JSON.stringify(c.pasivo)), ...(k === 'salman' ? {} : traza(c.P)) }
  }
  return out
}

const parEnt = JSON.parse(fs.readFileSync(path.join(ENT, 'parametros.json'), 'utf8'))   // falta hasta que esté el candidato final
const ent = huellas(path.join(ENT, 'nucleo', 'nucleo_v6', 'v6.js'), parEnt)
const EQ = path.join(ENT, '..', '..'), enEquipo = fs.existsSync(path.join(EQ, 'nucleo_v6', 'v6.js')) && process.env.CANDIDATO_EQUIPO
let ref, modo
if (enEquipo) {
  modo = 'equipo'; const cdir = path.resolve(EQ, process.env.CANDIDATO_EQUIPO)
  const parEq = JSON.parse(fs.readFileSync(path.join(cdir, 'parametros.json'), 'utf8'))
  if (JSON.stringify(parEq.valores) !== JSON.stringify(parEnt.valores)) throw new Error('igualdad_copia: los «valores» de la entrega y del candidato del equipo no son iguales')
  ref = huellas(path.join(EQ, 'nucleo_v6', 'v6.js'), parEq)
  fs.writeFileSync(ESPERADAS, JSON.stringify({ candidato_equipo: process.env.CANDIDATO_EQUIPO, fecha: new Date().toISOString(), huellas: ref }, null, 1))
} else { modo = 'suelta'; ref = JSON.parse(fs.readFileSync(ESPERADAS, 'utf8')).huellas }
const dif = []; for (const k of Object.keys(ref)) for (const c of Object.keys(ref[k])) if (ref[k][c] !== ent[k][c]) dif.push(`${k}.${c}`)
console.log(`igualdad_copia (${modo}):`, dif.length ? 'DISTINTA en ' + dif.join(', ') : 'IGUAL bit a bit (tabla, pasivo y traza en red, 3C y Salman)')
process.exitCode = dif.length ? 1 : 0
