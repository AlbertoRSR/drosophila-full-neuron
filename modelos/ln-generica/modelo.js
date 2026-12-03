// modelos/ln-generica/modelo.js — CONTROL: la LN GENÉRICA del motor (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §0.4).
// Es la neurona de umbral que la copia del motor (motor2/flybrain-real.js) usa para TODA LN, con los datos de la red de la propia célula
// (membrana de dos partes, adaptación, corriente propia y disparo: lab/motor/*.gz y motor2/datos_red/opciones_al.js). No tiene números propios.
//   · EN LA RED (nativoRed): banco/m3b/red.js NO instala el gancho full2 para este modelo: las Full se quedan con la neurona del motor, tal
//     cual (es literalmente «la LN genérica del motor», sin ninguna traducción).
//   · AISLADA: un motor de UNA neurona (createBrainReal con la fila de la célula, sin conectoma) con las mismas opciones por neurona que en la
//     red (membrana, adapt, propia, disparo). El electrodo, el sello y el ruido del banco entran como corriente al empezar cada paso del motor:
//     I = Iel + gS·(ES − V) + ge·(Ee − V) + gi·(Ei − V), con V el voltaje del electrodo (explícito, paso del motor). Las entradas sinápticas
//     (exc, inhI, cond) no se admiten aisladas: en la red las pone el propio motor.
// Célula: opc.celulas[q].indice_cerebro (por defecto 7178, una lLN2F_b). El paso es el del motor (opc.dt); el motor no tiene subpasos (dtSub se ignora).
'use strict'
const fs = require('fs'), zlib = require('zlib'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const MOTOR = path.join(EQ, 'motor2', 'flybrain-real.js'), ML = '~/jarvis-hud/lab/motor/', DR = path.join(EQ, 'motor2', 'datos_red')
const sha16 = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16)
const VERSION = 'ln-generica/modelo.js sha256:' + sha16(__filename) + ' · motor ' + sha16(MOTOR)
const leerGz = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }

let DATOS = null
function datos() {   // tablas del cerebro (solo lectura), una vez por proceso
  if (DATOS) return DATOS
  const { leerMembrana, leerAdapt } = require(MOTOR)
  const M = leerMembrana(leerGz(ML + 'membrana2-fusion.bin.gz')), A = leerAdapt(leerGz(ML + 'adapt-fusion.bin.gz'))
  const P = leerGz(ML + 'propia-fusion.bin.gz'), PN_ = new DataView(P).getUint32(4, true)
  const filas = zlib.gunzipSync(fs.readFileSync(path.join(DR, 'neuronas_fusion.csv.gz'))).toString().trim().split('\n'), h = filas[0].split(',')
  const tp = new Map(); for (let k = 1; k < filas.length; k++) { const c = filas[k].split(','); tp.set(+c[h.indexOf('indice')], (c[h.indexOf('tipo')] || '').replace(/"/g, '')) }
  DATOS = { M, A, PI: new Float32Array(P.slice(8, 8 + 4 * PN_)), PR: new Uint8Array(P, 8 + 4 * PN_, PN_), tp }
  return DATOS
}

class Celula {
  constructor(i, opc) {
    const D = datos(), { createBrainReal } = require(MOTOR), uno = a => (a ? Float32Array.of(a[i]) : null)
    const tipo = D.tp.get(i) || ''
    if (!/^lLN|LN/.test(tipo)) throw new Error(`ln-generica: la célula ${i} (${tipo}) no es una LN`)
    const membrana = { R: uno(D.M.R), C: uno(D.M.C), C2: uno(D.M.C2), tau: uno(D.M.tau), V0: uno(D.M.V0), dist: uno(D.M.dist) }
    const adapt = {}; for (const [k, v] of Object.entries(D.A)) { adapt[k] = { ...v }; for (const q of ['rho', 'c', 'gamma']) if (v[q] && v[q].length) adapt[k][q] = uno(v[q]) }
    const o = { dt: opc.dt, clases: Uint8Array.of(4), adapt, propia: { I: Float32Array.of(D.PI[i]), enResto: Uint8Array.of(D.PR[i]) } }
    // las opciones por neurona de la red (disparo: refractario y soma aparte) con la MISMA regla que la red (opciones_al.js), para esta célula
    const AL = require(path.join(DR, 'opciones_al.js'))({ sub: [i], cl: { [i]: 'ALLN' }, tx: { [i]: '' }, tp: { [i]: tipo }, pos: new Map([[i, 0]]), N: i + 1, glo: () => '', completo: false }, {})
    AL.aplicar(o)
    this.b = createBrainReal(membrana, null, o); this.i = i; this.tipo = tipo; this.dt = opc.dt; this.tDisparos = []
    this.b.onSpike((_, t) => { this.k++; this.tDisparos.push(t) }); this.k = 0
  }
  reposo() { this.b.reset(); this.tDisparos.length = 0 }
  paso(ent) {
    if ((ent.exc && ent.exc.some(x => x !== 0)) || ent.inhI || ent.nCond) throw new Error('ln-generica aislada: las entradas sinápticas las pone el motor en la red')
    const v = this.b.v(0)
    let I = (ent.Iel || 0) + (ent.Igap || 0)
    if (ent.gSello) I += ent.gSello * (ent.ESello - v)
    if (ent.ruido) I += ent.ruido.ge * (ent.ruido.Ee - v) + ent.ruido.gi * (ent.ruido.Ei - v)
    this.b.setCurrent(0, I); this.k = 0; this.b.run(this.dt)
    if (this.tDisparos.length > 4096) this.tDisparos.splice(0, 2048)
    return this.k
  }
  v() { return this.b.v(0) }
  vZona() { return this.b.vZona(0) }
  vRamas() { return this.b.v2(0) }
  describir() { return { nombre: 'ln-generica', familia: 'control (neurona de umbral del motor)', celula: this.i, tipo: this.tipo, membrana: this.b.membrana(0), version: VERSION } }
}

module.exports = {
  nombre: 'ln-generica',
  control: true,
  nativoRed: true,   // en la red, banco/m3b/red.js deja las Full con la neurona del motor (sin gancho)
  crearPoblacion(idx, parametros, opc) {
    if (opc.contexto === 'red') throw new Error('ln-generica: en la red es nativa (red.js no debe instalar el gancho)')
    const cel = (opc.celulas || idx.map(() => ({}))).map(c => (c && c.indice_cerebro != null ? c.indice_cerebro : 7178))
    return { neus: cel.map(i => new Celula(i, opc)), version: VERSION }
  },
}
