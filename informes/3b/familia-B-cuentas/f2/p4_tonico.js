// informes/3b/familia-B-cuentas/f2/p4_tonico.js — P4 rehecho (revisión del candidato B, 2.ª ronda): ¿dispara en TÓNICO con corriente constante?
// Propiedad del modelo, sin datos y sin registro ni ruido (bloque «andamiaje»), con el CÓDIGO DEL MODELO tal cual (banco aislado; nada de un
// integrador propio). (1) Escalones constantes de 6 s en el SOMA (electrodo) y en el ÁRBOL (corriente sináptica mantenida: exc con τ enorme);
// se cuentan los disparos de los últimos 2 s (equilibrio). (2) Rampa lenta de 0 a Imax en 20 s y vuelta a 0 en 20 s (soma): corriente del
// primer y del último disparo de la rampa → histéresis = biestabilidad. Modelador B, 04/12/2026.
// Uso: nice -n 10 node informes/3b/familia-B-cuentas/f2/p4_tonico.js modelos/full-B-sinJ4 [modelos/full-B …]
'use strict'
const path = require('path'), fs = require('fs'), os = require('os')
const EQ = path.join(__dirname, '..', '..', '..', '..'), C = require(path.join(EQ, 'banco/m3b/contrato.js')), AI = require(path.join(EQ, 'banco/m3b/aislada.js'))
function arbol(m, I) {   // corriente sostenida en el árbol: el contrato la reparte como exc con su τ; con τ enorme es constante
  const opc = C.opcionesBanco({ dt: 0.1, dtSub: null, contexto: 'aislada', celulas: [{ indice_cerebro: 7178, tipo: 'lLN2F_b' }], V0ref: [-63] }); opc.tausExc = [1e12, 1e12, 1e12]
  const c = m.mod.crearPoblacion([0], m.par, opc).neus[0]; let n = 0
  for (let k = 0; k < 60000; k++) { const s = c.paso({ exc: [I, 0, 0] }); if (k >= 40000) n += s } return n / 2
}
function soma(m, I) { const r = AI.simular({ modelo: m, protocolo: { nombre: 'p4', bloque: 'andamiaje', dt: 0.1, grabar_cada_ms: 10, tramos: [{ ms: 6000, Iel: I }] }, semilla: 9801 })
  return r.resultado[0].disparos.filter(t => t > 4000).length / 2 }
function rampa(m, Imax) {
  const T = []; for (let q = 0; q < 200; q++) T.push({ ms: 100, Iel: Imax * (q + 0.5) / 200 }); for (let q = 199; q >= 0; q--) T.push({ ms: 100, Iel: Imax * (q + 0.5) / 200 })
  const ts = AI.simular({ modelo: m, protocolo: { nombre: 'p4r', bloque: 'andamiaje', dt: 0.1, grabar_cada_ms: 10, tramos: T }, semilla: 9801 }).resultado[0].disparos
  const I = t => t < 20000 ? Imax * t / 20000 : Imax * (40000 - t) / 20000
  const sube = ts.filter(t => t < 20000), baja = ts.filter(t => t >= 20000)
  return { I_primer_disparo_subiendo: sube.length ? +I(sube[0]).toFixed(1) : null, I_ultimo_disparo_bajando: baja.length ? +I(baja.at(-1)).toFixed(1) : null }
}
const out = { guion: 'informes/3b/familia-B-cuentas/f2/p4_tonico.js', maquina: os.hostname(), fecha: new Date().toISOString(), corridas_x_semilla_cola: 0, modelos: {} }
for (const dir of process.argv.slice(2)) {
  const m = C.cargarModelo(dir), r = { sha_modelo: m.info.sha_modelo, delta: m.par.valores.delta, soma_Hz: {}, arbol_Hz: {} }
  for (const I of [5, 10, 15, 20, 25, 30, 40, 60, 120]) r.soma_Hz[I] = soma(m, I)
  for (const I of [20, 50, 100, 150, 200, 300, 500]) r.arbol_Hz[I] = arbol(m, I)
  r.rampa_soma_0_120pA = rampa(m, 120)
  out.modelos[dir] = r; console.log(dir, JSON.stringify(r))
}
fs.writeFileSync(path.join(__dirname, 'salida', 'p4_tonico.json'), JSON.stringify(out, null, 1))
