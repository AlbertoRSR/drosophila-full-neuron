// ingenieria/v2_criba.js — V2 (ingeniero, 26/11/2026): CRIBA BARATA de la zona de disparo detrás del cuello en el motor 2 (motor2/full2.js vía banco/f2/f2lib.js; nada se cambia).
// Para cada R_c (unión cuerpo–zona, por F2_MOD_JSON {"parche":{"uniones":[{"R_MOhm":R_c},{"nS":"despejar"}]}}) y cada escalón (40/50/60 pA):
//   célula de la 3C con sello y unión zona–ramas despejados (rPasivaPara 'protocolo', como cadena.js); escalón de DUR ms (6000) desde el equilibrio con el sello;
//   (a) SIN ruido y (b) con ruido de corriente OU de D6 (σ de ruidoD6 escalado a 1,71 mV) y NS semillas. Mide: disparos en el escalón, primer disparo,
//   V del cuerpo y de la zona en la meseta (300–DUR ms), h∞ disponible no se calcula (se da V de la zona), altura del disparo en el cuerpo (pico − V 1 ms antes).
// Uso: banco/turno.sh ingenieria/v2_criba.js BASE=B2|r4 RC=51,150,250,350,450 [PASOS=40,50,60] [NS=3] [DUR=6000]
'use strict'
const fs = require('fs'), path = require('path')
const L = require(path.join(__dirname, '..', 'banco', 'f2', 'f2lib.js'))
const ENV = process.env
const BASES = { B2: [{ h: 'Ping', ka: 3.5, P: 0, tau: 3580, s: 'TEH1' }, { gNa: 256, gKdr: 0.1, A: 1 }], r4: [{ h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, { gNa: 60, gKdr: 30, A: 3 }] }
const [combo, dens] = BASES[ENV.BASE || 'B2'], RCS = (ENV.RC || '51,150,250,350,450').split(',').map(Number), PASOS = (ENV.PASOS || '40,50,60').split(',').map(Number)
const NS = +(ENV.NS || 3), DUR = +(ENV.DUR || 6000)
function corre(c3, I, sig, taui, semilla) {
  const S = L.F2.crearSola(c3.P, { dt: 0.05, dtSub: 0.025 }); L.equilibrioSello(S, c3)
  const n = S.neurona, M = n.M, kZ = M.ix('siz'), kC = M.kEl, Rs = c3.Rsello, u = L.azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u())
  const a = Math.exp(-1 / taui), bb = Math.sqrt(1 - a * a); let eta = sig * gau(), Ic = 0; const ts = []; S.onSpike((i, t) => ts.push(t))
  const vC = [], vZ = []; const ms = () => { eta = a * eta + sig * bb * gau(); S.setCurrent(0, Ic + eta + 1000 * (0 - S.v(0)) / Rs); S.run(1); vC.push(n.V[kC]); vZ.push(n.V[kZ]) }
  for (let q = 0; q < 2000; q++) ms(); const t0 = S.t, iA = vC.length; Ic = I; for (let q = 0; q < DUR; q++) ms(); Ic = 0; for (let q = 0; q < 1000; q++) ms()
  const sp = ts.filter(t => t > t0 && t <= t0 + DUR).map(t => t - t0), med = (v, a_, b_) => v.slice(iA + a_, iA + b_).reduce((x, y) => x + y, 0) / (b_ - a_)
  const alt = sp.map(t => { const k = iA + Math.floor(t); const base = vC[k - 1]; return Math.max(...vC.slice(k, k + 6)) - base })
  return { n: sp.length, primero_s: sp.length ? +(sp[0] / 1000).toFixed(3) : null, tras2s: sp.filter(t => t > 2000 * DUR / 6000).length, antes: ts.filter(t => t <= t0).length,
    Vcuerpo_antes: +(vC.slice(iA - 1000, iA).reduce((x, y) => x + y, 0) / 1000).toFixed(2), Vzona_antes: +(vZ.slice(iA - 1000, iA).reduce((x, y) => x + y, 0) / 1000).toFixed(2),
    Vcuerpo_30: +vC[iA + 29].toFixed(2), Vcuerpo_meseta: +med(vC, 300, DUR).toFixed(2), Vzona_meseta: +med(vZ, 300, DUR).toFixed(2), altura_mV: alt.length ? +(alt.reduce((x, y) => x + y, 0) / alt.length).toFixed(2) : null }
}
const out = { script: 'ingenieria/v2_criba.js', base: ENV.BASE || 'B2', combo, dens, DUR, NS, corrida: ENV.CORRIDA || null, filas: [] }
for (const Rc of RCS) for (const I of PASOS) {
  ENV.F2_MOD_JSON = JSON.stringify({ parche: { uniones: [{ R_MOhm: Rc }, { nS: 'despejar' }] } })
  const c3 = L.celula3C(combo, dens, I, [], 'protocolo'); const fila = { Rc, I }
  if (c3.imposible) { fila.imposible = c3.imposible; out.filas.push(fila); console.log(JSON.stringify(fila)); continue }
  fila.Rsello = +c3.Rsello.toFixed(0); fila.union_zona_ramas_nS = c3.union_nS; fila.R_zona_ramas_MOhm = +(1000 / c3.union_nS).toFixed(0)
  try { fila.sin_ruido = corre(c3, I, 0, 20, 1)
    const rz = L.ruidoD6(c3, { paso: I, equilibrio: true, en: null }), sig = rz.sig * 1.71 / rz.real_sd; fila.ruido = { sig: +sig.toFixed(3), taui: rz.taui ?? rz.tau ?? 20 }
    fila.con_ruido = []; for (let s = 1; s <= NS; s++) fila.con_ruido.push(corre(c3, I, sig, fila.ruido.taui, s))
  } catch (e) { fila.error = String(e.message || e) }
  out.filas.push(fila); console.log(JSON.stringify({ Rc, I, Rzr: fila.R_zona_ramas_MOhm, sin: fila.sin_ruido && [fila.sin_ruido.n, fila.sin_ruido.Vzona_meseta, fila.sin_ruido.altura_mV], con: fila.con_ruido && fila.con_ruido.map(r => [r.n, r.primero_s, r.tras2s, r.antes, r.altura_mV]), err: fila.error }))
}
delete ENV.F2_MOD_JSON
const nom = `v2criba_${out.base}_${ENV.CORRIDA || Date.now()}.json`
fs.writeFileSync(path.join(__dirname, '..', 'banco', 'resultados', nom), JSON.stringify(out, null, 1)); console.log('ESCRITO ' + nom)
