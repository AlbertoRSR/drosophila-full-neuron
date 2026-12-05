// informes/3b/familia-B-cuentas/f2/bifurcacion.js — P4 de la familia B: puntos fijos, estabilidad y tipo de excitabilidad, SIN datos.
// Modelador B, 04/12/2026. Es una propiedad del modelo (no se compara con ningún dato): curva I–V estacionaria con corriente continua en el
// árbol (como la sinapsis) y en el soma (como el electrodo), autovalores del jacobiano numérico del sistema completo (Vs, Vd, h, s) en cada
// punto fijo estable, y frecuencia en régimen (deterministas, 3 s, se cuenta el último segundo) cerca de la corriente umbral: si sale de ~0 Hz
// de forma continua → clase 1 (silla-nodo); si salta a una frecuencia finita → clase 2 (Hopf) o biestable.
// Uso: nice -n 10 node informes/3b/familia-B-cuentas/f2/bifurcacion.js ENTRADA=salida/umbral_<…>.json
'use strict'
const path = require('path'), fs = require('fs'), os = require('os')
const U = require('./umbral.js'), AI = require(path.join(__dirname, '..', '..', '..', '..', 'banco/m3b/aislada.js'))
const arg = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')))
const fe = path.resolve(__dirname, arg.ENTRADA), E = JSON.parse(fs.readFileSync(fe)), R = E.resultado
const over = { ...R.over, EL_mV: R.EL_mV }, m = U.modelo(over), p = m.par.valores
const boltz = (V, Vh, k) => 1 / (1 + Math.exp((V - Vh) / k))
const ar = p.areas_um2['7178'], cm = p.Cm_uF_cm2 * 0.01, uno = p.variante === 'B1', enSoma = p.variante === 'B2s'
const Cs = uno ? (ar[0] + ar[1]) * cm : ar[0] * cm, Cd = ar[1] * cm, Gs = Cs / p.tau_m_ms, Gd = Cd / p.tau_m_ms, Gc = p.gamma * Gd
const hI = V => boltz(V, p.h_V12_mV + p.dNa_mV, p.h_k_mV), sI = V => p.con_lenta ? boltz(V, p.s_V12_mV + p.dNa_mV, p.s_k_mV) : 1
const th = (h, s) => p.VT_mV - p.dT_mV * Math.log(s * (p.p_persist + (1 - p.p_persist) * h))   // como modelo.js v2
const eif = (V, G, h, s) => G * p.dT_mV * Math.exp(Math.min((V - th(h, s)) / p.dT_mV, 30))
const tauI = pts => { const xs = pts.map(q => q[0] + p.dNa_mV), ls = pts.map(q => Math.log(q[1] * p.factor_tau)); return V => { if (V <= xs[0]) return Math.exp(ls[0]); if (V >= xs.at(-1)) return Math.exp(ls.at(-1)); let i = 0; while (V > xs[i + 1]) i++; const f = (V - xs[i]) / (xs[i + 1] - xs[i]); return Math.exp(ls[i] + f * (ls[i + 1] - ls[i])) } }
const tH = tauI(p.tau_h_puntos_ms), tS = tauI(p.tau_s_puntos_ms)
/** RHS del sistema (B2: [Vs, Vd, h, s]; B1: [V, h, s]) con corriente Is en el soma e Id en el árbol. */
function rhs(x, Is, Id) {
  if (uno) { const [V, h, s] = x; return [(-Gs * (V - p.EL_mV) + eif(V, Gs, h, s) + Is + Id) / Cs, (hI(V) - h) / tH(V), p.con_lenta ? (sI(V) - s) / tS(V) : 0] }
  const [Vs, Vd, h, s] = x, Ve = enSoma ? Vs : Vd
  return [(-Gs * (Vs - p.EL_mV) + Gc * (Vd - Vs) + Is + (enSoma ? eif(Vs, Gs, h, s) : 0)) / Cs,
          (-Gd * (Vd - p.EL_mV) + Gc * (Vs - Vd) + Id + (enSoma ? 0 : eif(Vd, Gd, h, s))) / Cd,
          (hI(Ve) - h) / tH(Ve), p.con_lenta ? (sI(Ve) - s) / tS(Ve) : 0]
}
/** Puntos fijos para corriente (Is, Id): se barre el voltaje de la zona de disparo y se resuelve el resto (lineal) en estado estacionario. */
function curvaIV(dondeSoma, Vs_) {
  const out = []
  for (let Ve = -70; Ve <= 0.001; Ve += 0.1) {
    const h = hI(Ve), s = sI(Ve)
    let I
    if (uno) I = Gs * (Ve - p.EL_mV) - eif(Ve, Gs, h, s)
    else if (!enSoma) {   // zona en el árbol: Vd = Ve; el soma en equilibrio pasivo
      if (dondeSoma) { // corriente en el soma: Id = 0 → Gd(Vd−EL) − Gc(Vs−Vd) − eif = 0 → Vs; luego Is
        const Vs = Ve + (Gd * (Ve - p.EL_mV) - eif(Ve, Gd, h, s)) / Gc; I = Gs * (Vs - p.EL_mV) - Gc * (Ve - Vs) }
      else { const Vs = (Gs * p.EL_mV + Gc * Ve) / (Gs + Gc); I = Gd * (Ve - p.EL_mV) - Gc * (Vs - Ve) - eif(Ve, Gd, h, s) }
    } else {              // zona en el soma: Vs = Ve
      if (dondeSoma) { const Vd = (Gd * p.EL_mV + Gc * Ve) / (Gd + Gc); I = Gs * (Ve - p.EL_mV) - Gc * (Vd - Ve) - eif(Ve, Gs, h, s) }
      else { const Vd = Ve + (Gs * (Ve - p.EL_mV) - Gc * 0 - eif(Ve, Gs, h, s)) / Gc; I = Gd * (Vd - p.EL_mV) - Gc * (Ve - Vd) }
    }
    out.push([+Ve.toFixed(2), I])
  }
  return out
}
function jacobiano(x, Is, Id) { const f0 = rhs(x, Is, Id); return x.map((_, j) => { const y = x.slice(); y[j] += 1e-6; return rhs(y, Is, Id).map((v, i) => (v - f0[i]) / 1e-6) }) }
function autovalores(J) {   // matriz pequeña: QR sin desplazamientos (suficiente para el signo de la parte real)
  const n = J.length; let A = J[0].map((_, i) => J.map(r => r[i]))   // J[j][i] → A[i][j]
  for (let it = 0; it < 400; it++) {
    const Q = A.map(r => r.map(() => 0)), Rm = A.map(r => r.map(() => 0)), V = A[0].map((_, j) => A.map(r => r[j]))
    for (let j = 0; j < n; j++) { let v = V[j].slice(); for (let k = 0; k < j; k++) { const qk = Q.map(r => r[k]); const d = qk.reduce((a, q, i) => a + q * V[j][i], 0); Rm[k][j] = d; v = v.map((x, i) => x - d * qk[i]) }
      const nr = Math.hypot(...v); Rm[j][j] = nr; for (let i = 0; i < n; i++) Q[i][j] = v[i] / (nr || 1) }
    A = Rm.map(r => Q[0].map((_, j) => r.reduce((a, x, k) => a + x * Q[k][j], 0)))
  }
  const ev = []; for (let i = 0; i < n; i++) { if (i < n - 1 && Math.abs(A[i + 1][i]) > 1e-6) { const a = A[i][i], b = A[i][i + 1], c = A[i + 1][i], d = A[i + 1][i + 1], tr = a + d, det = a * d - b * c, disc = tr * tr / 4 - det
      if (disc < 0) { ev.push([tr / 2, Math.sqrt(-disc)], [tr / 2, -Math.sqrt(-disc)]); i++; continue } } ev.push([A[i][i], 0]) }
  return ev
}
function frecuencia(Is, Id) {
  const tr = [{ ms: 3000, Iel: Is }]
  const proto = { nombre: 'P4', bloque: 'ajuste', dt: 0.1, grabar_cada_ms: 10, tramos: tr }
  // corriente en el árbol: se pasa como inhI constante no sirve (cae); se usa exc con τ enorme no es posible: se inyecta en el soma o, para el
  // árbol, se simula con el RHS propio (Euler exponencial no hace falta: Euler con 0,01 ms y el mismo disparo que modelo.js)
  if (Id === 0) { const r = AI.simular({ modelo: m, protocolo: proto, semilla: 9701 }); return r.resultado[0].disparos.filter(t => t > 2000).length }
  let x = uno ? [R.EL_mV, hI(R.EL_mV), sI(R.EL_mV)] : [-45.3, -45.3, hI(-45.3), sI(-45.3)], n = 0, hasta = -1, fase = 0, t = 0
  const dt = 0.01, ie = uno ? 0 : (enSoma ? 0 : 1), ih = uno ? 1 : 2
  for (; t < 3000; t += dt) {
    if (fase && t >= hasta) { if (fase === 1) { fase = 2; hasta += p.tref_ms - p.tpico_ms; x[ie] = p.Vr_mV ?? p.EL_mV } else fase = 0 }
    const f = rhs(x, 0, Id); for (let i = 0; i < x.length; i++) if (!(fase && (i === ie || i >= ih))) x[i] += dt * f[i]
    if (!fase && x[ie] >= p.Vcut_mV) { if (t > 2000) n++; x[ih + 1] *= 1 - p.delta;   /* δ sobre s, como modelo.js v2 */ fase = 1; hasta = t + p.tpico_ms; x[ie] = p.Vpico_mV }
  }
  return n
}
const res = { entrada: path.relative(path.join(__dirname, '..', '..', '..', '..'), fe), variante: p.variante, maquina: os.hostname(), fecha: new Date().toISOString(), corridas_x_semilla_cola: 0 }
for (const [nom, dondeSoma] of [['arbol', false], ['soma', true]]) {
  const iv = curvaIV(dondeSoma)
  // primer pliegue (dI/dV ≤ 0) por encima del reposo: corriente umbral estática (silla-nodo de la rama estable)
  let k = iv.findIndex(([V], i) => V > -45.3 && i > 0 && iv[i][1] <= iv[i - 1][1])
  const pliegue = k > 0 ? { V_mV: iv[k - 1][0], I_pA: iv[k - 1][1] } : null
  // estabilidad en puntos de la rama baja
  const est = []
  for (const frac of [0, 0.5, 0.9, 0.99]) {
    if (!pliegue) break
    const I = frac * pliegue.I_pA, j = iv.findIndex(([, x]) => x >= I), Ve = iv[j][0]
    const Is = dondeSoma ? I : 0, Id = dondeSoma ? 0 : I
    // punto fijo completo por Newton simple a partir de la rama
    let x = uno ? [Ve, hI(Ve), sI(Ve)] : (enSoma ? [Ve, (Gd * p.EL_mV + Gc * Ve + Id) / (Gd + Gc), hI(Ve), sI(Ve)] : [(Gs * p.EL_mV + Gc * Ve + Is) / (Gs + Gc), Ve, hI(Ve), sI(Ve)])
    for (let it = 0; it < 50; it++) { const f = rhs(x, Is, Id), J = jacobiano(x, Is, Id); /* paso de Newton con eliminación gaussiana */
      const n = x.length, A = Array.from({ length: n }, (_, i) => [...J.map(r => r[i]), -f[i]])
      for (let c = 0; c < n; c++) { let piv = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r; [A[c], A[piv]] = [A[piv], A[c]]
        for (let r = 0; r < n; r++) if (r !== c) { const fct = A[r][c] / A[c][c]; for (let q = c; q <= n; q++) A[r][q] -= fct * A[c][q] } }
      const d = A.map((r, i) => r[n] / r[i]); x = x.map((v, i) => v + d[i]); if (Math.max(...d.map(Math.abs)) < 1e-10) break }
    const ev = autovalores(jacobiano(x, Is, Id))
    est.push({ fraccion_de_I_pliegue: frac, I_pA: +I.toFixed(3), V_zona: +x[uno ? 0 : (enSoma ? 0 : 1)].toFixed(2), autovalores_1_ms: ev.map(([a, b]) => [+a.toFixed(5), +b.toFixed(5)]), estable: ev.every(([a]) => a < 0) })
  }
  // sin pliegue: la rama de puntos fijos es única; se recorre (estabilidad y frecuencia en régimen) a voltajes de la zona −44 … 0 mV
  if (!pliegue) {
    const rama = []
    for (const Vz of [-44, -42, -40, -37, -34, -30, -25, -20, -15, -10, -5, 0]) {
      const j = iv.findIndex(([V]) => V >= Vz), I = iv[j][1], Is = dondeSoma ? I : 0, Id = dondeSoma ? 0 : I, Ve = iv[j][0]
      const x = uno ? [Ve, hI(Ve), sI(Ve)] : (enSoma ? [Ve, (Gd * p.EL_mV + Gc * Ve + Id) / (Gd + Gc), hI(Ve), sI(Ve)] : [(Gs * p.EL_mV + Gc * Ve + Is) / (Gs + Gc), Ve, hI(Ve), sI(Ve)])
      const ev = autovalores(jacobiano(x, Is, Id))
      rama.push({ V_zona: Vz, I_pA: +I.toFixed(2), estable: ev.every(([a]) => a < 0), autovalores_1_ms: ev.map(([a, b]) => [+a.toFixed(5), +b.toFixed(5)]), Hz_ultimo_s_de_3: frecuencia(Is, Id) })
    }
    res[nom] = { pliegue: null, monotona: iv.every((q, i) => i === 0 || q[1] > iv[i - 1][1]), rama }; continue
  }
  // frecuencia cerca del pliegue
  const fI = pliegue ? [0.9, 0.98, 1.0, 1.02, 1.05, 1.1, 1.2, 1.5].map(f => [f, frecuencia(dondeSoma ? f * pliegue.I_pA : 0, dondeSoma ? 0 : f * pliegue.I_pA)]) : null
  res[nom] = { pliegue, estabilidad: est, frecuencia_Hz_vs_fraccion_del_pliegue: fI }
}
const f = path.join(__dirname, 'salida', 'bifurcacion_' + path.basename(fe).replace(/^umbral_/, ''))
fs.writeFileSync(f, JSON.stringify(res, null, 1)); console.log(f); console.log(JSON.stringify({ arbol: res.arbol, soma: res.soma }))
