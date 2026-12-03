// ingenieria/m3_fcrit.js — MISIÓN 3, 0.7 (ingeniero, 28/11/2026). SIN SIMULAR. ¿Cuánto sodio lento (s1, s2) tiene que perderse para que el escalón deje de
// cruzar el pliegue de la I–V (fin del disparo repetitivo)? Con s1 y s2 = f × su valor en la partida (h, m y potasios en equilibrio; modo 's' de
// m3_estacionario.js), se busca f_crit tal que el pliegue esté justo en la corriente del escalón. Si f_crit ≥ 1: el escalón no llega al pliegue (0 disparos
// salvo el ruido). Si f_crit < 1: hay disparo repetitivo hasta que s cae a f_crit. Se calibra con la 3C ΔV de la misión 2 (desde −65, 116,5 pA).
// Uso: nice timeout 600 node ingenieria/m3_fcrit.js   → ingenieria/m3_fcrit.json
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js')
const r = (x, d = 3) => +x.toFixed(d)
const out = { guion: 'ingenieria/m3_fcrit.js', fecha: new Date().toISOString(), casos: [] }
for (const c of [E.CANDS[0], E.CANDS[3]]) {   // V9-A y V9-B son el finalista hasta el primer disparo (estado estacionario idéntico)
  const { M, N } = E.hacerCelula(c), S = E.solver(M, N)
  const q45 = S.resolver({ Vs: E.VOBJ }), Ib = q45.Is, gA = Ib / -E.VOBJ
  const base = (V) => S.congelar(V, { para: ['s1', 's2'] })
  const escala = (fr, f) => fr.map(a => (a === null ? null : a.map(x => (Number.isNaN(x) ? x : x * f))))
  // pliegue con s × f; devuelve corriente de escalón necesaria (sobre la de partida) o Infinity si no hay pliegue hasta −5 mV
  const nec = (fr0, f, gS, Vd, I0) => { const u = E.pliegue(S, { fr: escala(fr0, f), gS, Vdesde: Vd, paso: 0.5 }); return u.hay ? u.I_pA - I0 : Infinity }
  const casos = [['dV_desde_65', base(N.Vreposo), 0, -65, 0, [116.5]], ['b_45', base(q45.V), 0, E.VOBJ, Ib, [100, 125]], ['a_45', base(q45.V), gA, E.VOBJ, 0, [100, 125]]]
  for (const [nom, fr0, gS, Vd, I0, Is] of casos) for (const P of Is) {
    let lo = 0.02, hi = 1, nlo = nec(fr0, lo, gS, Vd, I0), nhi = nec(fr0, hi, gS, Vd, I0), f = null
    if (nhi > P) f = '≥1 (no llega al pliegue)'; else if (nlo <= P) f = '<0,02'
    else { for (let it = 0; it < 16; it++) { const m = Math.sqrt(lo * hi), n = nec(fr0, m, gS, Vd, I0); if (n > P) lo = m; else hi = m } f = r(Math.sqrt(lo * hi)) }
    // tiempo para que s total (0,81 s1 + 0,19 s2, que tienden a s∞ ≈ 0 durante el disparo) baje a f: s(t)/s0 = 0,81 e^(−t/161) + 0,19 e^(−t/3580)
    let t = null; if (typeof f === 'number') { if (f <= 0.19) { let a = 0, z = 20000; for (let k = 0; k < 80; k++) { const m = (a + z) / 2; if (0.81 * Math.exp(-m / 161.45) + 0.19 * Math.exp(-m / 3580) > f) a = m; else z = m } t = r(a, 0) } else t = r(-161.45 * Math.log((f - 0.19 * 1) / 0.81 + 0), 0) }
    const res = { candidato: c.nombre, caso: nom, escalon_pA: P, necesario_con_s_entera_pA: r(nhi, 1), f_crit: f, t_fin_ms_sin_suelo: t }
    out.casos.push(res); console.log(JSON.stringify(res))
  }
}
fs.writeFileSync(path.join(__dirname, 'm3_fcrit.json'), JSON.stringify(out, null, 1))
