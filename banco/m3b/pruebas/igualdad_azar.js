// banco/m3b/pruebas/igualdad_azar.js — EL RUIDO DEL BANCO ES PORTABLE (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5.2).
// Se corre UNA vez en el PC (SOLO_PC=1) y UNA en servercasa (LOCAL=1); pruebas/comparar_azar.js compara las huellas: deben ser IGUALES bit
// a bit. Es MONTAJE: no hay modelo de la Full ni protocolo del examen (solo el juguete modelos/ejemplo con el ruido del banco).
// Huellas sha256 de: (a) 10^6 normales de 3 semillas; (b) logP, expP y cos/sen portables en una rejilla; (c) un OU de 10^6 pasos;
// (d) modelos/ejemplo en banco/m3b/aislada.js, 2 s con ruido de conductancia y corriente (voltaje de todos los pasos y disparos).
// Además, como referencia, la huella de Math.cos/Math.log/Math.exp en la misma rejilla (las que NO usa el banco): si difiere entre máquinas,
// queda demostrado por qué no se usan.
// Uso: banco/turno.sh banco/m3b/pruebas/igualdad_azar.js SEMILLA=9002 PARTE=andamiaje TIPO=montaje LOCAL=1   (y otra con SOLO_PC=1)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const A = require(path.join(EQ, 'banco', 'm3b', 'azar.js')), C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), AI = require(path.join(EQ, 'banco', 'm3b', 'aislada.js'))
const S = +(process.env.SEMILLA || 9002)
if (S >= 121 && S <= 140) throw new Error('igualdad_azar: las semillas 121–140 son del torneo')
const hash = f => { const h = crypto.createHash('sha256'), b = new Float64Array(1); f(x => { b[0] = x; h.update(Buffer.from(b.buffer)) }); return h.digest('hex') }
const res = { prueba: 'igualdad_azar', semilla: S, huellas: {} }
for (const s of [S, S + 1, S + 2]) res.huellas['normales_1e6_s' + s] = hash(put => { const g = A.generador(s); for (let i = 0; i < 1e6; i++) put(g.normal()) })
const rejilla = Array.from({ length: 20001 }, (_, i) => (i + 0.5) / 20001)
res.huellas.logP = hash(put => rejilla.forEach(u => put(A.logP(u))))
res.huellas.expP = hash(put => rejilla.forEach(u => put(A.expP(-20 * u))))
res.huellas.cosSen2pi = hash(put => rejilla.forEach(u => { const [c, s] = A.cosSen2pi(u); put(c); put(s) }))
res.huellas.ou_1e6 = hash(put => { const g = A.generador(S), o = A.ou({ media: 1, sigma: 0.5, tau_ms: 3, dt_ms: 0.1 }); for (let i = 0; i < 1e6; i++) put(o.paso(g.normal())) })
res.referencia_no_portable = { Math_log: hash(put => rejilla.forEach(u => put(Math.log(u)))), Math_exp: hash(put => rejilla.forEach(u => put(Math.exp(-20 * u)))),
  Math_cos: hash(put => rejilla.forEach(u => put(Math.cos(2 * Math.PI * u * 37.3)))) }
const P = { nombre: 'igualdad_azar_juguete', bloque: 'andamiaje', dt: 0.1, celulas: [{}, {}],
  tramos: [{ ms: 500 }, { ms: 1500, Iel: 10, ruido: { mediaE: 1, sigmaE: 0.5, mediaI: 2, sigmaI: 0.8, tau_ms: 3, Ee: 0, Ei: -75 } }] }
const r = AI.simular({ modelo: C.cargarModelo('modelos/ejemplo'), protocolo: P, semilla: S })
res.huellas.juguete_aislada_v = r.sha256_v_todos_los_pasos
res.huellas.juguete_aislada_disparos = crypto.createHash('sha256').update(JSON.stringify(r.resultado.map(x => x.disparos_exactos))).digest('hex')
res.juguete_normales_sacadas = r.ruido.normales_sacadas
const corrida = process.env.CORRIDA || Date.now()
const etq = HU.anotar(res, { enNombre: ['SEMILLA'] })
const nom = `igualdad_azar_s${S}_${res.huella.maquina}${etq}_${corrida}.json`
fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], maquina: res.huella.maquina }))
console.log('ESCRITO m3b/' + nom + ' ' + res.huella.maquina + ' juguete ' + res.huellas.juguete_aislada_v.slice(0, 16))
