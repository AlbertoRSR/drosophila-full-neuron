// equipo/ingenieria/coste_full2.js (ingeniero, 22/11/2026). SOLO MIDE NUMÉRICA Y COSTE del esquema propuesto para el motor dedicado de la Full (fase 2,
// informes/ingenieria-fase2.md). NO es el motor ni una propuesta de valores: los canales llevan números GENÉRICOS ⚪ (tipo HH, sacados a ojo de O'Dowd 1988
// para el sodio y de manual para el potasio) solo para tener una neurona que dispare y medir (1) cuánto paso de tiempo hace falta y (2) cuánto cuesta.
// Neurona: 3 compartimentos en serie  SOMA (13,5 pF) —19,6 nS— ZONA (2,44 pF, sodio) —1,64 nS— ÁRBOL (581,2 pF); fuga C/66 ms en los tres.
// Integrador: compuertas con Euler exponencial (Rush-Larsen), voltajes con θ-método implícito (θ = 1 Euler implícito, θ = 0,5 Crank-Nicolson) resolviendo
// el sistema tridiagonal 3×3 con las conductancias congeladas en el subpaso (como NEURON). Subpasos de la Full dentro del paso de red de 0,1 ms.
// Uso: banco/turno.sh ingenieria/coste_full2.js   (REMOTO=0 para medir en el servidor)
'use strict'
const os = require('os')
const EK = -97.9, ENA = 47, EL = -63, TAU = 66
const CS = 13.5, CZ = 2.44, CT = 581.2, GSZ = 19.6, GZT = 1.64
const P = Object.assign({ gNa: 150, gKz: 60, gKs: 2, gA: 0.55, gB: 0.125, gSK: 3, tauCa: 150, Kd: 1, vSpk: -10, hV: -40, sOn: 1 }, process.env.PAR ? JSON.parse(process.env.PAR) : {})
const bol = (v, h, k) => 1 / (1 + Math.exp((v - h) / k))
function crea(n) { // estado de n neuronas en arrays planos (como lo haría el motor)
  const f = () => new Float64Array(n)
  const s = { n, VS: f().fill(EL), VZ: f().fill(EL), VT: f().fill(EL), m: f(), h: f().fill(1), sl: f().fill(1), nz: f(), ns: f(), a: f(), b: f().fill(1), wf: f(), ws: f(), ca: f(), arriba: new Uint8Array(n), spk: Array.from({ length: n }, () => []) }
  return s
}
function subpaso(s, dt, th, t, Iel) {
  const eCa = Math.exp(-dt / P.tauCa)
  for (let i = 0; i < s.n; i++) {
    const vs = s.VS[i], vz = s.VZ[i], vt = s.VT[i]
    // 1) compuertas: Rush-Larsen con el voltaje al principio del subpaso
    const mi = 1 / (1 + Math.exp(-(vz + 25) / 4)), tm = 0.05 + 0.25 / Math.cosh((vz + 25) / 10); s.m[i] = mi + (s.m[i] - mi) * Math.exp(-dt / tm)
    const hi = bol(vz, P.hV, 6), thh = 0.4 + 4.2 / Math.cosh((vz + 50) / 12); s.h[i] = hi + (s.h[i] - hi) * Math.exp(-dt / thh)
    const si = bol(vz, -44.5, 5.6); s.sl[i] = si + (s.sl[i] - si) * Math.exp(-dt / 3580)
    const nzi = 1 / (1 + Math.exp(-(vz + 20) / 8)), tnz = 1 + 5 / Math.cosh((vz + 30) / 15); s.nz[i] = nzi + (s.nz[i] - nzi) * Math.exp(-dt / tnz)
    const nsi = 1 / (1 + Math.exp(-(vs + 20) / 8)), tns = 1 + 5 / Math.cosh((vs + 30) / 15); s.ns[i] = nsi + (s.ns[i] - nsi) * Math.exp(-dt / tns)
    const ai = 1 / (1 + Math.exp(-(vs + 30) / 10)); s.a[i] = ai + (s.a[i] - ai) * Math.exp(-dt / 1)
    const bi = bol(vs, -60, 6); s.b[i] = bi + (s.b[i] - bi) * Math.exp(-dt / 20)
    const wi = 1 / (1 + Math.exp(-(vs + 15) / 17)); s.wf[i] = wi + (s.wf[i] - wi) * Math.exp(-dt / 79); s.ws[i] = wi + (s.ws[i] - wi) * Math.exp(-dt / 1700)
    s.ca[i] *= eCa
    // 2) conductancias (nS) y fuentes (pA) por compartimento
    const m3 = s.m[i] * s.m[i] * s.m[i], n4z = s.nz[i] ** 4, n4s = s.ns[i] ** 4
    const gNa = P.gNa * m3 * s.h[i] * (P.sOn ? s.sl[i] : 1), gKz = P.gKz * n4z
    const gKs = P.gKs * n4s + P.gA * s.a[i] ** 3 * s.b[i] + P.gB * 0.5 * (s.wf[i] + s.ws[i]) + P.gSK * s.ca[i] / (s.ca[i] + P.Kd)
    const gLS = CS / TAU, gLZ = CZ / TAU, gLT = CT / TAU
    const GS = gLS + gKs, JS = gLS * EL + gKs * EK + Iel, GZ = gLZ + gNa + gKz, JZ = gLZ * EL + gNa * ENA + gKz * EK, GT = gLT, JT = gLT * EL
    // 3) θ-método:  C/dt·(V' − V) = θ·F(V') + (1 − θ)·F(V),   F(V) = −G·V + J + acoplamientos   → sistema tridiagonal
    const q = 1 - th
    const rS = CS / dt * vs + q * (-GS * vs + GSZ * (vz - vs)) + JS
    const rZ = CZ / dt * vz + q * (-GZ * vz + GSZ * (vs - vz) + GZT * (vt - vz)) + JZ
    const rT = CT / dt * vt + q * (-GT * vt + GZT * (vz - vt)) + JT
    const dS = CS / dt + th * (GS + GSZ), dZ = CZ / dt + th * (GZ + GSZ + GZT), dT = CT / dt + th * (GT + GZT), oSZ = -th * GSZ, oZT = -th * GZT
    // Thomas 3×3 (S, Z, T)
    const c1 = oSZ / dS, r1 = rS / dS
    const d2 = dZ - oSZ * c1, c2 = oZT / d2, r2 = (rZ - oSZ * r1) / d2
    const d3 = dT - oZT * c2, r3 = (rT - oZT * r2) / d3
    const nT = r3, nZ = r2 - c2 * nT, nS = r1 - c1 * nZ
    // 4) disparo: cruce hacia arriba en la ZONA, con histéresis; instante interpolado
    if (!s.arriba[i] && nZ >= P.vSpk) { s.arriba[i] = 1; s.spk[i].push(t + dt * (P.vSpk - vz) / (nZ - vz)); s.ca[i] += 1 }
    else if (s.arriba[i] && nZ < P.vSpk - 10) s.arriba[i] = 0
    s.VS[i] = nS; s.VZ[i] = nZ; s.VT[i] = nT
  }
}
function corre(n, dtSub, th, ms, I, conPico) {
  const s = crea(n), DTRED = 0.1, k = Math.round(DTRED / dtSub), h = DTRED / k, pasos = Math.round(ms / DTRED)
  let t = 0, vmax = -1e9
  for (let p = 0; p < pasos; p++) { for (let j = 0; j < k; j++) { subpaso(s, h, th, t, t >= 100 ? I : 0); t += h; if (conPico && s.VS[0] > vmax) vmax = s.VS[0] } }
  return { s, vmax }
}
const lin = []; const log = x => { console.log(x); lin.push(x) }
log(`PAR ${JSON.stringify(P)}`)
log(`coste_full2 · ${new Date().toISOString()} · ${os.hostname()} · ${os.cpus()[0].model} · node ${process.version}`)
log('Canales GENÉRICOS ⚪ (solo para medir numérica y coste). Escalón de IP pA (IP=25 por defecto) en el soma desde t = 100 ms, 1,1 s simulados.')
// 1) CONVERGENCIA: instantes de disparo frente a una referencia de 0,0025 ms con Crank-Nicolson
const IP = +(process.env.IP || 25)
const ref = corre(1, 0.0025, 0.5, 1100, IP, true), T0 = ref.s.spk[0]
log(`referencia dt 0,0025 CN: ${T0.length} disparos; primeros: ${T0.slice(0, 5).map(x => x.toFixed(3)).join(' · ')} ms; máx. soma ${ref.vmax.toFixed(2)} mV`)
for (const th of [1, 0.5]) for (const dt of [0.1, 0.05, 0.025, 0.02, 0.01, 0.005]) {
  const r = corre(1, dt, th, 1100, IP, true), T = r.s.spk[0], nn = Math.min(T.length, T0.length)
  let em = 0; for (let k = 0; k < nn; k++) em = Math.max(em, Math.abs(T[k] - T0[k]))
  log(`  ${th === 1 ? 'Euler implícito ' : 'Crank-Nicolson  '} dt ${String(dt).padEnd(6)}: ${String(T.length).padStart(3)} disparos (ref ${T0.length}) · error máx. de instante ${em.toFixed(3)} ms · máx. soma ${r.vmax.toFixed(2)} mV`)
}
// 2) COSTE: 8 Full (lLN2F_a/b de la red) y 1, 6 s simulados, con dt 0,025 y 0,02 (4 y 5 subpasos por paso de red)
if (!process.env.SOLOCONV) for (const [n, dt] of [[8, 0.025], [8, 0.02], [8, 0.01], [1, 0.025]]) {
  corre(n, dt, 1, 50, IP, false) // calentar
  const ms = 6000; let w = 1e18, wr = 0; for (let rep = 0; rep < 3; rep++) { const c0 = process.cpuUsage(), t0 = process.hrtime.bigint(); corre(n, dt, 1, ms, IP, false); const c = process.cpuUsage(c0); wr = Number(process.hrtime.bigint() - t0) / 1e6; w = Math.min(w, (c.user + c.system) / 1000) }   // TIEMPO DE CPU (no de reloj: el servidor va con Nice 19), mejor de 3
  const sub = n * ms / dt
  log(`  coste: ${n} neurona(s), dt ${dt} ms, ${ms / 1000} s simulados → ${w.toFixed(0)} ms de CPU (reloj ${wr.toFixed(0)}) · ${(w * 1e6 / sub).toFixed(0)} ns por neurona y subpaso · ${(w / (ms / 1000)).toFixed(0)} ms por s simulado`)
}
log(`memoria: ${(process.memoryUsage().rss / 1048576).toFixed(0)} MB (proceso entero)`)
require('fs').writeFileSync(__dirname + '/coste_full2' + (process.env.SOLOCONV ? '_conv' + IP : '') + '.log', lin.join('\n') + '\n')
