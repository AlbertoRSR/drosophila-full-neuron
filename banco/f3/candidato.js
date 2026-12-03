// Fase 3 (adendas 7b / 8): comprobación de UN candidato antes del final: reposo libre (estacionario sin sello ni corriente; raíz estable más cercana a −62)
//   y pasivo posible en la 3C (rPasivaPara 'protocolo') a 40, 50 y 60 pA. Uso (motor 3): turno.sh motor3/banco3.js SCRIPT=banco/f3/candidato.js H= KA= P= TAU= S= GNA= GKDR= [M3_VARIANTES=] ETIQ=
const L = require('../f2/f2lib.js'), env = process.env, fs = require('fs')
const combo = { h: env.H, ka: env.KA ? +env.KA : null, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, dens = { gNa: +env.GNA, gKdr: +env.GKDR, A: 1 }, EXTRA = env.EXTRA ? env.EXTRA.split(',') : []
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), combo, dens, extra: EXTRA, pasos: {} }
for (const p of [50, 40, 60]) { const c3 = L.celula3C(combo, dens, p, EXTRA, 'protocolo'); out.pasos[p] = c3.imposible ? { imposible: c3.imposible } : { Rsello: c3.Rsello, union: c3.union_nS, quitados: c3.disparosQuitados }
  if (p === 50 && !c3.imposible) { const RL = L.reposoLibre(c3.P); out.reposoLibre = { raices: RL.raices.map(r => ({ v: r.v, estable: r.estable })), elegida: RL.elegida ? RL.elegida.v : null } } }
out.pasa = !!(out.reposoLibre && out.reposoLibre.elegida != null && out.reposoLibre.elegida < -55 && [40, 50, 60].every(p => !out.pasos[p].imposible))
fs.writeFileSync(__dirname + `/../resultados/f3cand_${env.ETIQ}.json`, JSON.stringify(out, null, 1)); console.log(env.ETIQ, out.pasa ? 'PASA' : 'NO PASA', JSON.stringify(out.reposoLibre), JSON.stringify(Object.fromEntries(Object.entries(out.pasos).map(([k, v]) => [k, v.imposible ? 'imposible' : 'ok']))))
