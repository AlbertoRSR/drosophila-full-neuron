// ingenieria/m3_iv_wang.js — MISIÓN 3, 0.7 (ingeniero). SIN SIMULAR. Curva I–V del soma con TODO en equilibrio (rampa lenta) para el finalista y el control
// Wang, de −70 a −20 mV, y las ramas estables con la corriente de la manera b (y con el sello de la manera a). Uso: nice timeout 300 node ingenieria/m3_iv_wang.js
'use strict'
const fs = require('fs'), path = require('path'), E = require('./m3_estacionario.js'), out = {}
for (const c of [E.CANDS[0], E.CANDS[3]]) {
  const { M, N } = E.hacerCelula(c), S = E.solver(M, N), q45 = S.resolver({ Vs: E.VOBJ }), Ib = q45.Is, gA = Ib / -E.VOBJ
  const iv = []; let V0 = null; for (let v = -70; v <= -20.001; v += 0.5) { const q = S.resolver({ Vs: v, V0 }); V0 = q.V; iv.push({ V: v, I: +q.Is.toFixed(2), Vz: +S.zona(q.V).toFixed(2) }) }
  // ramas con Ib (manera b) e I_a(V) = I(V) − gA·(0 − V) = 0 (manera a): cruces y pendiente
  const ramas = (fI) => { const rr = []; for (let i = 1; i < iv.length; i++) { const a = fI(iv[i - 1]), b2 = fI(iv[i]); if (a * b2 <= 0) rr.push({ V: +(iv[i - 1].V + 0.5 * a / (a - b2)).toFixed(2), estable: b2 > a }) } return rr }
  out[c.nombre] = { Ib: +Ib.toFixed(2), gA: +gA.toFixed(3), ramas_b: ramas(p => p.I - Ib), ramas_a: ramas(p => p.I + gA * p.V), iv: iv.filter((p, i) => i % 2 === 0) }
  console.log(c.nombre, JSON.stringify({ Ib: out[c.nombre].Ib, ramas_b: out[c.nombre].ramas_b, ramas_a: out[c.nombre].ramas_a }))
  console.log(iv.filter((p, i) => i % 4 === 0).map(p => `${p.V}:${p.I}`).join(' '))
}
fs.writeFileSync(path.join(__dirname, 'm3_iv.json'), JSON.stringify(out, null, 1))
