const L = require('./f2lib.js'), fs = require('fs')
const combo = { h: 'ODowd', ka: 4.3, P: 0, s: 'Wang', tau: 3580 }, c3 = L.celula3C(combo, { gNa: 16, gKdr: 0.1, A: 3 }), Ps = L.celulaSeki(c3)
const Ih = L.Ipara(Ps, -63.8), S = L.F2.crearSola(Ps, { dt: 0.05 }); const ts = []; S.onSpike((i, c) => ts.push(c))
for (let q = 0; q < 8000; q++) { S.setCurrent(0, Ih); S.run(1) }
S.grabar(0, 1); for (let q = 0; q < 3000; q++) { S.setCurrent(0, Ih + 24); S.run(1) }
const g = S.grabacion(); console.log(Object.keys(g), g.t.length, 'disparos', ts.map(x => x - 8000))
const i1 = g.siz.findIndex(x => x > -10); console.log('i1', i1)
for (let i = Math.max(0, i1 - 100); i < i1 + 200; i += 10) console.log((g.t[i] - 8000).toFixed(2), g.cuerpo[i].toFixed(2), g.siz[i].toFixed(2), g.ramas[i].toFixed(2))
console.log('media', g.cuerpo.reduce((a, b) => a + b, 0) / g.cuerpo.length, 'min/max cuerpo', Math.min(...g.cuerpo), Math.max(...g.cuerpo), 'max siz', Math.max(...g.siz))
for (let i = 0; i < g.t.length; i += 4000) console.log('t', (g.t[i] - 8000).toFixed(0), g.cuerpo[i].toFixed(2), g.siz[i].toFixed(2))
