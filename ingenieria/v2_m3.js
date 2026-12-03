// ingenieria/v2_m3.js — V2, CORRIDA DE CONFIRMACIÓN con los cimientos nuevos (PLAN-2 §P2-29, §P2-30). Ingeniero, 26/11/2026.
// Motor 3 (árbol real de la 7178), SIN sello (vetado, P2-26), τ de la fuga (Rm uniforme) despejada para R de entrada RIN (100 MΩ), reposo propio (≈ −62).
// Zona de disparo (Para + K de la zona) en ZONA = tronco (20–66 µm) | d66 (distal desde 66 µm) | d100 (distal desde 100 µm). Canales: los del r4 (O'Dowd 3,5, Wang,
// g_Na 60, g_Kdr 30, A 3) ⚪. Escalón con (a) la corriente que da ΔV 21,7 mV en el soma (estacionario) y (b) 50 pA; DUR 6 y 3 s. Ruido de corriente OU calibrado con
// D6 (ruidoD6). La 3C se compara en ΔV: el trazo del soma se desplaza para que el «antes» quede en −45,3 mV (el de la 3C) antes de medir (P2-26).
// Salida con el formato de semillas de banco/f2/cadena.js (tiempos, D14_altura_soma, D17_disp, D17_v) → banco/f3/puntuacion_directa.js (puntuar).
// Uso: banco/turno.sh motor3/banco3.js SCRIPT=ingenieria/v2_m3.js ZONA=tronco|d66|d100 [RIN=100] [NS=8]
'use strict'
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..')
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), PD = require(path.join(E, 'banco', 'f3', 'puntuacion_directa.js'))
const env = process.env, RIN = +(env.RIN || 100), NS = +(env.NS || 8), ZONA = env.ZONA || 'tronco'
const medirK = (() => { const sv = env.SCRIPT; delete env.SCRIPT; try { return require(path.join(E, 'banco', 'm2', 'v1_cadena.js')).medirK } finally { if (sv !== undefined) env.SCRIPT = sv } })()
const combo = { h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, dens = { gNa: 60, gKdr: 30, A: 3 }
const ZP = { tronco: { zona: 'tronco' }, d66: { zona: 'distal', zona_desde_um: 66 }, d100: { zona: 'distal', zona_desde_um: 100 } }[ZONA]
if (!ZP) throw new Error('ZONA=tronco|d66|d100')
env.F2_MOD_JSON = JSON.stringify({ parche: { motor3: ZP } })
const T0 = L.tabla(combo, dens, ['EK_3C'])
const conTau = tau => { const P = JSON.parse(JSON.stringify(T0)); P.motor3.tau_fuga_ms = tau; P._variantes = T0._variantes; P._P_usado = T0._P_usado; return P }
// reposo y R de entrada (pendiente I–V por debajo del reposo, estacionario)
const reposoDe = P => { let a = -90, b = -40, fa = L.Ipara(P, a); for (let it = 0; it < 60; it++) { const m = (a + b) / 2, fm = L.Ipara(P, m); if (fa * fm <= 0) b = m; else { a = m; fa = fm } } return (a + b) / 2 }
const rinDe = P => { const v0 = reposoDe(P); return { v0, R: 1000 * 4 / (L.Ipara(P, v0) - L.Ipara(P, v0 - 4)) } }   // MΩ (Ipara en pA)
let lo = 2, hi = 2000; for (let it = 0; it < 40; it++) { const m = Math.sqrt(lo * hi), r = rinDe(conTau(m)).R; if (r > RIN) hi = m; else lo = m }
const tau = Math.sqrt(lo * hi), P = conTau(tau), { v0, R } = rinDe(P)
const I217 = L.Ipara(P, v0 + 21.7) - L.Ipara(P, v0)   // corriente que deja el soma 21,7 mV por encima del reposo (estacionario)
const c3 = { P, Rsello: Infinity, union_nS: tau, Pusado: T0._P_usado }
const out = { script: 'ingenieria/v2_m3.js', corrida: env.CORRIDA || null, shas: L.SHAS(), zona: ZONA, combo, dens, RIN_objetivo: RIN, tau_fuga_ms: tau, R_medida: R, reposo: v0, I_dV21_7: I217, casos: [] }
console.log(JSON.stringify({ ZONA, tau, R, v0, I217 }))
for (const paso of [Math.round(I217 * 10) / 10, 50]) {
  const rz = L.ruidoD6(c3, { paso, equilibrio: false, en: null }), sig = rz.sig * 1.71 / rz.real_sd
  for (const DUR of [6, 3]) { const K = DUR / 6, caso = { paso, DUR, sig, taui: rz.taui, semillas: [] }
    for (let s = 1; s <= NS; s++) { const o = L.corre3C(c3, { paso, sig, taui: rz.taui, semilla: s, dur: DUR * 1000, en: null })
      const vpre = o.v.slice(0, 1800).reduce((a, b) => a + b, 0) / 1800, sh = -45.3 - vpre; const oS = { ...o, v: o.v.map(x => x + sh) }   // ΔV respecto a la 3C
      const m = DUR === 6 ? L.medir3C(oS) : medirK(L.B.LECT.vector.leer(oS), oS.sp, oS.off, K)
      const cols = L.B.LECT.vector.leer(oS), mid = cols.lo.map((x, k) => (x + cols.hi[k]) / 2), col = t => { let b = 0; for (let k = 1; k < cols.T.length; k++) if (Math.abs(cols.T[k] - t) < Math.abs(cols.T[b] - t)) b = k; return mid[b] }
      m.D4_v30 = col(0.030 * K); m.D4_v50f3 = col(0.050 * K); m.D4_v100 = col(0.100 * K)
      const alt = []; for (const t of o.sp.filter(x => x >= 0 && x < o.off)) { const k = Math.round(t * 1000) + 1800; let pk = -1e9, b = 1e9; for (let j = k - 3; j <= k + 6; j++) if (o.v[j] !== undefined) pk = Math.max(pk, o.v[j]); for (let j = k - 20; j < k - 3; j++) if (o.v[j] !== undefined) b = Math.min(b, o.v[j]); alt.push(pk - b) }
      const z = L.reposo(c3, { sig, taui: rz.taui, semilla: s, en: null }), { tiempos, ...mm } = m
      caso.semillas.push({ semilla: s, ...mm, tiempos, D14_altura_soma: alt.length ? alt.reduce((a, b) => a + b, 0) / alt.length : NaN, D17_disp: z.n, D17_v: z.v, desplazamiento_mV: sh, n_escalon: o.sp.filter(x => x >= 0 && x < o.off).length }) }
    caso.puntuacion = PD.puntuar(caso.semillas, { DUR }); out.casos.push(caso)
    console.log(JSON.stringify({ ZONA, paso, DUR, rasgos: caso.puntuacion && caso.puntuacion.rasgos, R: caso.puntuacion && caso.puntuacion.R, resumen: caso.puntuacion && caso.puntuacion.resumen, dist: caso.puntuacion && caso.puntuacion.distancia })) } }
delete env.F2_MOD_JSON
fs.writeFileSync(path.join(E, 'banco', 'resultados', `v2m3_${ZONA}_R${RIN}_${env.CORRIDA || Date.now()}.json`), JSON.stringify(out))
