// Fase 2, calibración paso (ii) (adenda 3): en UN punto candidato, célula de la 3C con rPasivaPara 'protocolo' (se apuntan los disparos quitados),
//   se REPITEN umbral y anchura de Seki con esa célula, se calibra el ruido (R3, D6) y D7 (30 semillas, 50 pA).
// Uso: turno.sh banco/f2/d7.js H= KA= P= TAU= S= GNA= GKDR= [EXTRA=] [AS=3 | 1,8] [NS=30]
const L = require('./f2lib.js'), env = process.env, fs = require('fs')
const combo = { h: env.H, ka: env.KA ? +env.KA : null, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, gNa = +env.GNA, gKdr = +env.GKDR, NS = +(env.NS || 30)
const EXTRA = env.EXTRA ? env.EXTRA.split(',') : [], EQ = env.EQ === '1', SUF = (EXTRA.length ? '_x' + EXTRA.join('+') : '') + (EQ ? '_eq' : '')   // EQ=1: adenda 4 (equilibrio con el sello)
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), combo, extra: EXTRA, equilibrio: EQ, gNa, gKdr, porA: {} }
for (const A of (env.AS || '3').split(',').map(Number)) {
  const c3 = L.celula3C(combo, { gNa, gKdr, A }, 50, EXTRA, 'protocolo'); if (c3.imposible) { out.porA[A] = { imposible: c3.imposible }; console.log(A, 'IMPOSIBLE', c3.imposible); continue }
  const sk = out.seki || L.sekiUmbral(L.celulaSeki(c3)); out.seki = sk
  const rz = out.ruido || L.ruidoD6(c3, { equilibrio: EQ }); out.ruido = rz   // ruido calibrado una vez (con la primera A) y usado igual en las demás
  const d7 = []; for (let s = 1; s <= NS; s++) { const o = L.corre3C(c3, { paso: 50, sig: rz.sig, taui: rz.taui, semilla: s, dur: 6000, hasta1: true, equilibrio: EQ }); if (EQ && !out.eq) out.eq = o.eq; ({ }); const t = o.sp.find(x => x >= 0); d7.push(t === undefined ? null : t) }
  out.porA[A] = { P_usado: c3.Pusado, via: c3.via, disparosQuitados: c3.disparosQuitados, Rsello: c3.Rsello, union: c3.union_nS, d7, lp_D7: L.LP.D7(d7.map(x => x === null ? NaN : x)) }
  console.log(JSON.stringify({ A, umbral: sk.umbral, anchura: sk.anchura, quitados: c3.disparosQuitados, sig: rz.sig, taui: rz.taui, d7: d7.map(x => x === null ? null : +x.toFixed(4)) })) }
fs.writeFileSync(__dirname + `/../resultados/f2_d7_${L.comboTexto(combo)}${SUF}_s${combo.s}_g${gNa}_k${gKdr}_a${(env.AS || '3').replace(',', '-')}.json`, JSON.stringify(out, null, 1))
