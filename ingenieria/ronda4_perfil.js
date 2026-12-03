// ingenieria/ronda4_perfil.js — ronda 4 (ingeniero, 23/11/2026): voltaje LOCAL a lo largo del árbol del motor 3 (B1-m3) cuando el soma está en −45,3 (antes del
// escalón) y en −24 (meseta), y disponibilidad / ventana del sodio en cada sitio con las curvas medidas. Solo estacionarios (soma fijado) → REMOTO=0.
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), F3 = require(path.join(E, 'motor3', 'full3.js'))
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), f = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const b = (V, vh, k) => 1 / (1 + Math.exp((vh - V) / k))
const H = { Ping: V => b(V, -48.3, -6.1), ODowd: V => b(V, -40, -6) }, S = { TEH1: V => b(V, -60.2, -5), Wang: V => b(V, -44.5, -5.6) }, G = V => b(V, -25, 3.5)   // g∞ = m∞³ (k_a 3,5)
const T = L.tabla({ h: 'Ping', ka: 3.5, P: 0, tau: 3580, s: 'TEH1' }, { gNa: 58, gKdr: 10, A: 1 }, ['EK_3C']); T.motor3.tau_fuga_ms = 1133.34
const M = F3.compilarModelo(T), n = new F3.Neurona(M, { dt: 0.05 }), A = M.arbol
// sitios: el compartimento del camino principal (zona) a cada distancia, y la media de las ramas ponderada por sinapsis (donde llega el olor)
const cerca = (d, cl) => { let best = -1; A.comps.forEach((c, i) => { if (cl && c.clase !== cl) return; if (best < 0 || Math.abs(c.dist_um - d) < Math.abs(A.comps[best].dist_um - d)) best = i }); return best }
const sitios = [['soma', 0], ['tronco 40 µm', cerca(40, 'siz')], ['fin tronco 64', cerca(64, 'siz')], ['primaria 100', cerca(100, 'siz')], ['primaria 145', cerca(145, 'siz')], ['núcleo ~200', cerca(200, 'ramas')], ['núcleo ~250', cerca(250, 'ramas')], ['núcleo ~300', cerca(300, 'ramas')]]
console.log('B1-m3 (τ_fuga 1133 ms). V local con el soma fijado (estado estacionario; la corriente entra por el soma):')
const rest = n.Vreposo
for (const vs of [-45.3, -24]) { const fij = new Float64Array(M.nc).fill(NaN); fij[0] = vs; const V = n.estacionario(null, null, fij)
  const vr = M.wSin.reduce((s, w, k) => s + w * V[k], 0)
  console.log(`\n soma ${vs} mV (reposo libre: soma ${f(rest[0])}; ramas ponderadas por sinapsis ahora ${f(vr)} mV)`)
  for (const [nom, k] of sitios) { const v = V[k], fr = (v - rest[k]) / (vs - rest[0])
    console.log(`   ${nom.padEnd(15)} (${f(A.comps[k].dist_um, 0)} µm) V ${f(v)} mV (fracción del salto del soma ${f(fr, 2)}) · disponible h·s: Ping×TEH1 ${(H.Ping(v) * S.TEH1(v)).toExponential(1)} | O'Dowd×Wang ${(H.ODowd(v) * S.Wang(v)).toExponential(1)} · ventana g∞·h·s: P×T ${(G(v) * H.Ping(v) * S.TEH1(v)).toExponential(1)} | O×W ${(G(v) * H.ODowd(v) * S.Wang(v)).toExponential(1)}`) } }
// Rin local (lo que hace falta de sodio para disparar allí) con el soma libre
console.log('\n Rin local (soma libre, estacionario lineal; MΩ):')
const fij = new Float64Array(M.nc).fill(NaN), V0 = n.estacionario(), dI = 1
for (const [nom, k] of sitios) { const Ic = new Float64Array(M.nc); Ic[k] = dI; const V1 = n.estacionario(Ic, V0); console.log(`   ${nom.padEnd(15)} ${f((V1[k] - V0[k]) / dI * 1000, 0)} MΩ`) }
