// Repite en local la prueba de paso a la mitad de banco/m3b/pruebas/numericas.js sobre un modelo y enseña DÓNDE se separan las trazas.
const path = require('path'), EQ = path.join(__dirname, '..', '..', '..')
const C = require(path.join(EQ, 'banco/m3b/contrato.js')), AI = require(path.join(EQ, 'banco/m3b/aislada.js'))
const m = C.cargarModelo(path.join(EQ, process.env.MODELO_C || 'modelos/full-C2')); Object.assign(m.par.valores, JSON.parse(process.argv[2] || '{}'))
const tramos = () => { const T = [{ ms: 300 }, { ms: 500, Iel: 30 }]; for (let q = 0; q < 1000; q++) T.push({ ms: 1, Iel: 120 * (q + 0.5) / 1000 }); T.push({ ms: 300 }); return T }
const sub = m.par.valores.dtSub_ms
const a = AI.simular({ modelo: m, protocolo: { nombre: 'dt', bloque: 'andamiaje', dt: 0.1, dtSub: null, grabar_cada_ms: 1, tramos: tramos() }, semilla: 9100 })
const b = AI.simular({ modelo: m, protocolo: { nombre: 'dt2', bloque: 'andamiaje', dt: 0.05, dtSub: sub / 2, grabar_cada_ms: 1, tramos: tramos() }, semilla: 9100 })
const va = a.resultado[0].v, vb = b.resultado[0].v
let rms = 0; for (let i = 0; i < va.length; i++) rms += (va[i] - vb[i]) ** 2; rms = Math.sqrt(rms / va.length)
const lin = []; for (let t = 0; t < va.length; t += 100) lin.push(`${t}:${va[t].toFixed(2)}/${vb[t].toFixed(2)}`)
let primero = -1; for (let i = 0; i < va.length; i++) if (Math.abs(va[i] - vb[i]) > 0.5) { primero = i; break }
console.log('rms', rms.toFixed(3), 'mV; primera diferencia > 0,5 mV en t =', primero, 'ms (I =', primero > 800 ? (120 * (primero - 800) / 1000).toFixed(1) : '30/0', 'pA)')
console.log(lin.join(' '))
