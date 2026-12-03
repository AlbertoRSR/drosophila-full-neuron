// motor3/pruebas/m3_3_paso.js — PRUEBAS M3-3 (convergencia) y M3-4 (coste) del motor 3 (ingeniero, 23/11/2026). Simula la neurona → PC (turno.sh).
// Célula de MONTAJE (no calibrada ⚪): cinéticas de la base B1 (Ping, k_a 5, P 0, τ 1500, s TEH1) con g_Na 37 nS/pF (≈ la g_Na TOTAL de B1 en motor2 repartida
//   en la zona del motor 3) y g_Kdr 3, A 3 nS; pasivo estacionario (sello y τ_fuga). Uso: CFG=a (dtSub 0,025, θ 0,5) | b (0,0125, θ 0,5) | c (0,025, θ 1).
// Mide: Seki X1 (umbral y anchura) y 3C con ruido fijo (OU 4,9 pA, 80 ms; 10 semillas): primer disparo (D7) y disparos en el escalón (D10).
// Criterio M3-3 (P2 a): las medias cambian entre a y b menos de 1/4 de la dispersión entre semillas (y el umbral de Seki < 0,5 mV, la anchura < 0,1 ms).
// M3-4: tiempo de CPU por subpaso y memoria de la corrida.
'use strict'
const path = require('path'), fs = require('fs'), E = path.join(__dirname, '..', '..'), F3 = require('../full3.js')
require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'full2', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js'))
const CFG = { a: [0.025, 0.5, true], b: [0.0125, 0.5, true], c: [0.025, 1, true], d: [0.025, 0.5, false] }[process.env.CFG || 'a'], dtSub = CFG[0], th = CFG[1], tab = CFG[2]   // d = a sin tablas (cálculo directo)
// θ: f2lib llama a crearSola(P, {dt, dtSub}) sin θ → se fija aquí para todas
const cs = F3.crearSola; F3.crearSola = (P, o = {}) => cs(P, { ...o, theta: th, tablas: tab })
const combo = { h: 'Ping', ka: 5, P: 0, tau: 1500, s: process.env.S || 'TEH1' }, dens = { gNa: +(process.env.GNA || 37), gKdr: +(process.env.GKDR || 3), A: 3 }
const t0 = process.cpuUsage(), w0 = Date.now(), c3 = L.celula3C(combo, dens, 50, [], 'estacionario')
if (c3.imposible) { console.log('IMPOSIBLE', c3.imposible); process.exit(0) }
const tPas = (Date.now() - w0) / 1000
console.log(JSON.stringify({ cfg: process.env.CFG || 'a', s: combo.s, gNa: dens.gNa, gKdr: dens.gKdr, tablas: tab, dtSub, theta: th, Rsello_GOhm: +(c3.Rsello / 1000).toFixed(3), tau_fuga_ms: +c3.union_nS.toFixed(1), pasivo_s: tPas }))
let w1 = Date.now(), u1 = process.cpuUsage(); const sk = L.sekiUmbral(L.celulaSeki(c3), { dtSub }), tSeki = (Date.now() - w1) / 1000
console.log(JSON.stringify({ seki: { umbral: +sk.umbral.toFixed(3), anchura: +(sk.anchura || NaN).toFixed(3), altura: +(sk.altura || NaN).toFixed(2), I: sk.I, n: sk.n }, seki_s: tSeki }))
const d7 = [], d10 = []; let tsim = 0, w2 = Date.now(), u2 = process.cpuUsage()
for (let s = 1; s <= 10; s++) { const o = L.corre3C(c3, { paso: 50, sig: 4.9, taui: 80, semilla: s, dur: 6000, post: 0, pre: 8000, dtSub }); tsim += 14000
  const sp = o.sp.filter(x => x >= 0 && x < 6); d7.push(sp.length ? sp[0] : NaN); d10.push(sp.length) }
const cpu = process.cpuUsage(u2), ms = (cpu.user + cpu.system) / 1000, sub = tsim / dtSub
const st = a => { const v = a.filter(Number.isFinite), m = v.reduce((x, y) => x + y, 0) / v.length, sd = Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, v.length - 1)); return { m: +m.toFixed(4), sd: +sd.toFixed(4), n: v.length } }
const mem = process.memoryUsage()
console.log(JSON.stringify({ D7: st(d7), D10: st(d10), d7: d7.map(x => +x.toFixed(4)), d10, coste: { us_por_subpaso: +(1000 * ms / sub).toFixed(2), cpu_s_por_3C_de_14s: +(ms / 1000 / 10).toFixed(2), pared_s_10_3C: (Date.now() - w2) / 1000, rss_MB: +(mem.rss / 1e6).toFixed(0), heap_MB: +(mem.heapUsed / 1e6).toFixed(0) } }))
