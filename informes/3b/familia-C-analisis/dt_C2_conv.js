// Convergencia: misma prueba con dtSub = 0,025, 0,0125, 0,00625 y 0,003125 ms (dt del banco 0,1, 0,05, 0,025, 0,0125). Diferencia RMS entre pasos sucesivos.
const path = require('path'), EQ = path.join(__dirname, '..', '..', '..')
const C = require(path.join(EQ, 'banco/m3b/contrato.js')), AI = require(path.join(EQ, 'banco/m3b/aislada.js'))
const m = C.cargarModelo(path.resolve(EQ, process.env.MODELO_C || 'modelos/full-C2')); Object.assign(m.par.valores, JSON.parse(process.argv[2] || '{}'))
const tramos = () => { const T = [{ ms: 300 }, { ms: 500, Iel: 30 }]; for (let q = 0; q < 1000; q++) T.push({ ms: 1, Iel: 120 * (q + 0.5) / 1000 }); T.push({ ms: 300 }); return T }
const vs = [], ds = []
for (const f of [1, 2, 4, 8]) { const r = AI.simular({ modelo: m, protocolo: { nombre: 'c', bloque: 'andamiaje', dt: 0.1 / f, dtSub: m.par.valores.dtSub_ms / f, grabar_cada_ms: 1, tramos: tramos() }, semilla: 9100 }); vs.push(r.resultado[0].v); ds.push(r.resultado[0].disparos.length) }
const rms = (x, y) => Math.sqrt(x.reduce((s, _, i) => s + (x[i] - y[i]) ** 2, 0) / x.length)
console.log('disparos', ds.join(' '), '| RMS dt–dt/2', rms(vs[0], vs[1]).toFixed(2), ' dt/2–dt/4', rms(vs[1], vs[2]).toFixed(2), ' dt/4–dt/8', rms(vs[2], vs[3]).toFixed(2), 'mV')
