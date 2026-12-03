// motor2/pruebas/p3_fijacion.js (técnico, 22/11/2026). Prueba P3 del plano (informes/ingenieria-fase2.md §4) como PRUEBA DE IMPLEMENTACIÓN (director, revisión 33):
//   FIJACIÓN DE VOLTAJE SIMULADA, compuerta a compuerta y grupo a grupo, en un compartimento IDEAL con un solo canal (fijación perfecta): ¿reproduce cada módulo de
//   full2.js la curva que se le da? No fija ni juzga ningún valor biológico. Curvas: las de la tabla (motor2/parametros-full2.json) que ya tienen número, más
//   módulos sintéticos para lo que la tabla aún no usa (curva 'conductancia' con pot > 1, forma 'campana', desplazamiento, temperatura, suelo).
//   Protocolos (los de las fuentes, en su forma): equilibrio = escalón largo desde el mantenimiento (activación) o prepulso largo (inactivación) y lectura de
//   g/gmax; τ = ajuste de UNA exponencial a la compuerta tras el escalón; recuperación de h = dos pulsos (inactivar a 0 mV, recuperar a −70 un Δt variable);
//   lenta de Para = prepulsos de 0–25 s a −10 mV (entrada) y recuperación a −120 tras 60 s a −10 con ajuste de DOS exponenciales (Wang 2013).
//   Ajustes con el mismo método que los artículos (Boltzmann por mínimos cuadrados; una o dos exponenciales).
//   CRITERIO (escrito antes, plano §4): V½ ± 0,5 mV, k ± 0,3 mV, τ ± 3 %, fracciones ± 0,02 frente a la curva de entrada.
'use strict'
const { F2, tabla, cabecera } = require('./comun.js')
cabecera('P3 · fijación de voltaje simulada (implementación)'); let fallos = 0, nPr = 0
const marca = (ok, txt) => { nPr++; if (!ok) fallos++; console.log(`  ${ok ? '✓' : '✗'} ${txt}`) }
// ---- compartimento ideal con UN canal (g 1 nS) y fijación perfecta; h = paso
function celda(canal, h, extra = {}) { const P = { compartimentos: [{ nombre: 'c', C_pF: 1 }], uniones: [], fuga: { tau_ms: 1e12, E_mV: 0 }, sitios: { electrodo: 'c', sinapsis: 'c', uniones: 'c', disparo: 'c' },
    EK_mV: -90, ENa_mV: 45, ECa_mV: 120, canales: { x: canal }, densidades_nS: { c: { x: 1 } }, ...extra }
  const n = new F2.Neurona(F2.compilarModelo(P), { dt: h, dtSub: h }); return n }
const abierto = n => n.corrientes()['c.x'].abierto
function fijar(n, V, ms) { n.fijo[0] = V; n.V[0] = V; const m = Math.round(ms / n.h), tr = new Float64Array(m); for (let q = 0; q < m; q++) { n.paso({}); tr[q] = abierto(n) } return tr }
function equilibrar(n, V) { n.fijo[0] = V; n.V[0] = V; n.ponerEquilibrio([V]) }
// ---- ajustes
function nelder(f, x0, paso, it = 4000) { const n = x0.length; let S = [x0.slice()]; for (let i = 0; i < n; i++) { const x = x0.slice(); x[i] += paso[i]; S.push(x) } let F = S.map(f)
  for (let k = 0; k < it; k++) { const o = F.map((v, i) => i).sort((a, b) => F[a] - F[b]); S = o.map(i => S[i]); F = o.map(i => F[i])
    const c = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c[j] += S[i][j] / n
    const pt = a => c.map((v, j) => v + a * (S[n][j] - v)), xr = pt(-1), fr = f(xr)
    if (fr < F[0]) { const xe = pt(-2), fe = f(xe); if (fe < fr) { S[n] = xe; F[n] = fe } else { S[n] = xr; F[n] = fr } }
    else if (fr < F[n - 1]) { S[n] = xr; F[n] = fr }
    else { const xc = pt(0.5), fc = f(xc); if (fc < F[n]) { S[n] = xc; F[n] = fc } else { for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, j) => S[0][j] + 0.5 * (v - S[0][j])); F[i] = f(S[i]) } } }
    if (Math.abs(F[n] - F[0]) < 1e-16) break }
  return S[0] }
const ajBoltz = (V, y, sube) => { const [vh, k] = nelder(([vh, k]) => V.reduce((s, v, i) => s + (y[i] - F2.boltz(v, vh, k)) ** 2, 0), [V[y.findIndex(q => sube ? q > 0.5 : q < 0.5)] ?? -30, sube ? 5 : -5], [3, sube ? 1 : -1]); return { vh, k } }
function ajExp(t, y) { const y0 = y[y.length - 1]; const [tau] = nelder(([tau, A, yf]) => t.reduce((s, ti, i) => s + (y[i] - (yf + A * Math.exp(-ti / tau))) ** 2, 0), [t[t.length - 1] / 8, y[0] - y0, y0], [t[t.length - 1] / 20, 0.1, 0.01], 20000); return tau }   // tres parámetros (τ, amplitud, final), como en los artículos
function ajDosExp(t, y, inf) { const r = nelder(([l1, l2, a]) => { const t1 = Math.exp(l1), t2 = Math.exp(l2), f = 1 / (1 + Math.exp(-a)); return t.reduce((s, ti, i) => s + (y[i] - (inf - (inf - y[0]) * (f * Math.exp(-ti / t1) + (1 - f) * Math.exp(-ti / t2)))) ** 2, 0) }, [Math.log(t[t.length - 1] / 50), Math.log(t[t.length - 1] / 4), 1], [1, 1, 1], 20000)
  let t1 = Math.exp(r[0]), t2 = Math.exp(r[1]), f = 1 / (1 + Math.exp(-r[2])); if (t1 > t2) { [t1, t2] = [t2, t1]; f = 1 - f } return { t1, t2, f } }
const pct = (a, b) => Math.abs(a / b - 1)
// ---- una compuerta suelta: equilibrio y τ
function probarCompuerta(nomC, g, { curvaTxt } = {}) {
  const sube = g.inf.k > 0, pot = g.pot ?? 1, canal = { E: 0, compuertas: [{ ...g, nombre: 'q' }] }, ch = F2.compilarCanal('x', canal, { EK_mV: -90, ENa_mV: 45 }), gate = ch.gates[0]
  const Vs = []; for (let v = -110; v <= 40; v += 2.5) Vs.push(v)
  const taus = Vs.map(v => gate.tau(v)), tmax = Math.max(...taus), h = tmax > 200 ? 1 : 0.0025 * Math.max(1, Math.round(Math.min(...taus) / 0.05))
  const Vh = sube ? -120 : 30, y = []
  for (const v of Vs) { const n = celda(canal, h); equilibrar(n, Vh); const tr = fijar(n, v, Math.min(12 * gate.tau(v), 300000)); y.push(tr[tr.length - 1]) }
  const cond = g.inf.curva === 'conductancia' || pot === 1, yy = cond ? y : y.map(q => Math.pow(q, 1 / pot)), aj = ajBoltz(Vs, yy, sube)
  marca(Math.abs(aj.vh - g.inf.vh) <= 0.5 && Math.abs(aj.k - g.inf.k) <= 0.3, `${nomC} equilibrio (${cond ? 'g/gmax' : `(g/gmax)^(1/${pot})`}): V½ ${aj.vh.toFixed(3)} (entrada ${g.inf.vh}) · k ${aj.k.toFixed(3)} (entrada ${g.inf.k})`)
  let peor = 0, dondeV = null
  for (const v of [-90, -70, -50, -40, -30, -20, -10, 0, 20]) { const n = celda(canal, h); equilibrar(n, Vh === -120 ? (sube ? -120 : 30) : Vh); const T = 6 * gate.tau(v), tr = fijar(n, v, T)
    const t = [], x = []; for (let q = 0; q < tr.length; q++) { t.push((q + 1) * h); x.push(Math.pow(tr[q], 1 / pot)) }
    if (Math.abs(x[0] - x[x.length - 1]) < 1e-4) continue
    const tf = ajExp(t, x), e = pct(tf, gate.tau(v)); if (e > peor) { peor = e; dondeV = v } }
  marca(peor <= 0.03, `${nomC} τ (una exponencial a la compuerta tras el escalón, 9 voltajes): error máx. ${(peor * 100).toFixed(3)} %${dondeV != null ? ` (en ${dondeV} mV)` : ''}`) }
const P = tabla()
console.log('(1) Compuertas de la tabla, una a una (cada una en un canal propio con esa sola compuerta)')
for (const [cn, sp] of Object.entries(P.canales)) { if (cn.startsWith('_') || !sp.compuertas) continue
  for (const g of sp.compuertas) { const ok = g.inf && typeof g.inf.vh === 'number' && typeof g.inf.k === 'number' && g.inf.tipo !== 'calcio' && g.tau && (g.tau.forma !== 'const' || typeof g.tau.tau === 'number')
    if (!ok) { console.log(`  · ${cn}.${g.nombre}: sin números (MARCADOR o tipo calcio): se prueba en (4)`); continue }
    probarCompuerta(`${cn}.${g.nombre}`, g) } }
console.log('(2) Recuperación de la inactivación rápida (dos pulsos: 50 ms a 0 mV, recuperación a −70 un Δt, lectura)')
{ const g = P.canales.para.compuertas.find(c => c.nombre === 'h'), canal = { E: 0, compuertas: [{ ...g, nombre: 'q' }] }, gate = F2.compilarCanal('x', canal, {}).gates[0], tr = gate.tau(-70), t = [], y = []
  for (let k = 1; k <= 40; k++) { const dtr = tr * 5 * k / 40, n = celda(canal, 0.01); equilibrar(n, -120); fijar(n, 0, 50); const r = fijar(n, -70, dtr); t.push(dtr); y.push(r[r.length - 1]) }
  const inf = gate.inf(-70), [tf] = nelder(([tau]) => t.reduce((s, ti, i) => s + (y[i] - (inf - (inf - gate.inf(0)) * Math.exp(-ti / tau))) ** 2, 0), [tr / 2], [tr / 4])
  marca(pct(tf, tr) <= 0.03, `para.h recuperación a −70: τ ajustada ${tf.toFixed(3)} ms frente a τh(−70) de la tabla ${tr.toFixed(3)} ms`) }
{ // v1d (PLAN §13.13 b): τh por empalme y la variante Ping (recuperación 3,9 ms) con el MISMO protocolo de dos pulsos
  const gun = v => 0.36 + Math.exp(-(v + 20.65) / 10.47), h = F2.compilarCanal('x', { E: 0, compuertas: [{ ...P.canales.para.compuertas.find(c => c.nombre === 'h'), nombre: 'q' }] }, {}).gates[0]
  const mid = Math.exp(Math.log(4.6) + 0.5 * (Math.log(gun(-30)) - Math.log(4.6)))
  marca(Math.abs(h.tau(-30) - gun(-30)) < 1e-9 && Math.abs(h.tau(0) - gun(0)) < 1e-9 && Math.abs(h.tau(-70) - 4.6) < 1e-9 && Math.abs(h.tau(-100) - 4.6) < 1e-9 && Math.abs(h.tau(-50) - mid) < 1e-9, `para.h τ empalme: Gunay en −30 (${h.tau(-30).toFixed(3)}) y 0 mV; 4,6 a −70 y −100; −50 mV = ${h.tau(-50).toFixed(3)} (ln interpolado)`)
  const Q = F2.variantePara(P, { h: 'Ping' }), gp = Q.canales.para.compuertas.find(c => c.nombre === 'h'), canal = { E: 0, compuertas: [{ ...gp, nombre: 'q' }] }, gate = F2.compilarCanal('x', canal, {}).gates[0], t = [], y = []
  for (let k = 1; k <= 40; k++) { const dtr = 3.9 * 5 * k / 40, n = celda(canal, 0.01); equilibrar(n, -120); fijar(n, 0, 50); const r = fijar(n, -70, dtr); t.push(dtr); y.push(r[r.length - 1]) }
  const inf = gate.inf(-70), [tf] = nelder(([tau]) => t.reduce((s, ti, i) => s + (y[i] - (inf - (inf - gate.inf(0)) * Math.exp(-ti / tau))) ** 2, 0), [2], [1])
  marca(pct(tf, 3.9) <= 0.03, `para.h (Ping) recuperación a −70: τ ajustada ${tf.toFixed(3)} ms frente a 3,9 medida`)
  for (const ka of [3.5, 5]) { const g = F2.variantePara(P, { ka }).canales.para.compuertas.find(c => c.nombre === 'm'); probarCompuerta(`para.m (k_a ${ka}, g∞ = m∞³)`, g) } }
console.log('(3) Inactivación lenta de Para (grupo suma s1 + s2 con pesos 0,81/0,19), protocolos de Wang 2013')
{ const pa = P.canales.para, s1 = pa.compuertas.find(c => c.nombre === 's1'), s2 = pa.compuertas.find(c => c.nombre === 's2')
  const canal = { E: 0, compuertas: [s1, s2], grupos: [{ forma: 'suma', pesos: [0.81, 0.19], compuertas: ['s1', 's2'] }] }, gs = F2.compilarCanal('x', canal, {}).gates
  // entrada a −10 desde −120: 0–25 s
  { const t = [], y = []; for (let k = 0; k <= 50; k++) { const T = 500 * k, n = celda(canal, 1); equilibrar(n, -120); const r = T ? fijar(n, -10, T) : [abierto(n)]; t.push(T); y.push(r[r.length - 1]) }
    const inf = 0.81 * gs[0].inf(-10) + 0.19 * gs[1].inf(-10), a = ajDosExp(t, y, inf), e1 = gs[0].tau(-10), e2 = gs[1].tau(-10)
    marca(pct(a.t1, e1) <= 0.03 && pct(a.t2, e2) <= 0.03 && Math.abs(a.f - 0.81) <= 0.02, `entrada a −10: τ ${a.t1.toFixed(1)} y ${a.t2.toFixed(1)} ms (tabla ${e1.toFixed(1)} y ${e2.toFixed(1)}), fracción rápida ${a.f.toFixed(4)} (0,81)`) }
  // recuperación a −120 tras 60 s a −10: 0–30 s
  { const t = [], y = []; for (let k = 0; k <= 60; k++) { const T = 500 * k, n = celda(canal, 1); equilibrar(n, -10); const r = T ? fijar(n, -120, T) : [abierto(n)]; t.push(T); y.push(r[r.length - 1]) }
    const inf = 0.81 * gs[0].inf(-120) + 0.19 * gs[1].inf(-120), a = ajDosExp(t, y, inf), r1 = gs[0].tau(-120), r2 = gs[1].tau(-120)
    marca(pct(a.t1, r1) <= 0.03 && pct(a.t2, r2) <= 0.03 && Math.abs(a.f - 0.81) <= 0.02, `recuperación a −120: τ ${a.t1.toFixed(1)} y ${a.t2.toFixed(1)} ms (tabla ${r1} y ${r2}), fracción rápida ${a.f.toFixed(4)} (0,81)`) } }
console.log('(4) Módulos sintéticos (lo que la tabla aún no usa con números)')
probarCompuerta('sintética: curva «conductancia» con pot 3 (−20/5)', { pot: 3, inf: { vh: -20, k: 5, curva: 'conductancia' }, tau: { forma: 'campana', min: 0.2, max: 4, vh: -40, k: 15 } })
probarCompuerta('sintética: inactivación con forma «exp» (−50/−7)', { pot: 1, inf: { vh: -50, k: -7 }, tau: { forma: 'exp', a: 1, b: 20, c: -30, d: 12 } })
{ const base = { pot: 1, inf: { vh: -30, k: 6 }, tau: { forma: 'sigmoide', a: 1, b: 5, c: -40, d: 6 } }, d = F2.compilarCanal('x', { E: 0, desplazamiento_mV: 5, compuertas: [{ ...base, nombre: 'q' }] }, {}).gates[0], o = F2.compilarCanal('x', { E: 0, compuertas: [{ ...base, nombre: 'q' }] }, {}).gates[0]
  marca(Math.abs(d.inf(-25) - o.inf(-30)) < 1e-12 && Math.abs(d.tau(-35) - o.tau(-40)) < 1e-12, 'desplazamiento_mV +5: corre a la vez x∞ y τ(V) 5 mV (TEH1 se aplica como desplazamiento SOLO de s∞, PLAN §13.9: se hace en la tabla, no con este campo)')
  const T = { temperatura: { ref_C: 22, umbral_C: 2, Q10_puertas: 3, Q10_conductancias: 1.5 } }, c32 = F2.compilarCanal('x', { E: 0, temperatura_C: 32, compuertas: [{ ...base, nombre: 'q' }] }, T), c23 = F2.compilarCanal('x', { E: 0, temperatura_C: 23.5, compuertas: [{ ...base, nombre: 'q' }] }, T)
  marca(Math.abs(c32.gates[0].tau(-40) / o.tau(-40) - 3) < 1e-12 && Math.abs(c32.gT - 1 / 1.5) < 1e-12 && c23.gT === 1 && c23.gates[0].tau(-40) === o.tau(-40), 'temperatura (PLAN §13.6): fuente a 32 °C → τ × 3 y g × 1/1,5; fuente a 23,5 °C (≤ 2 °C) → sin corrección') }
{ // suelo P en el grupo anidado de Para: g/gmax con m fija (pot 1, siempre abierta a +40) tras 60 s a 0 mV = P + (1 − P)·h∞·(0,81 s1∞ + 0,19 s2∞)
  const pa = P.canales.para, h = pa.compuertas.find(c => c.nombre === 'h'), s1 = pa.compuertas.find(c => c.nombre === 's1'), s2 = pa.compuertas.find(c => c.nombre === 's2')
  for (const Pf of [0, 0.10, 0.205]) { const canal = { E: 0, compuertas: [h, s1, s2], grupos: [{ forma: 'producto', suelo: Pf, compuertas: ['h', { grupo: { forma: 'suma', pesos: [0.81, 0.19], compuertas: ['s1', 's2'] } }] }] }, gs = F2.compilarCanal('x', canal, {}).gates
    const n = celda(canal, 1); equilibrar(n, -120); const r = fijar(n, -20, 60000), esp = Pf + (1 - Pf) * gs[0].inf(-20) * (0.81 * gs[1].inf(-20) + 0.19 * gs[2].inf(-20)) * 1
    marca(Math.abs(r[r.length - 1] - esp) < 1e-4, `suelo P ${Pf}: disponibilidad tras 60 s a −20 mV ${r[r.length - 1].toFixed(5)} frente a ${esp.toFixed(5)} esperado`) } }
{ // pieza A (fase 1): +1 por cruce de disparo, τ 150, g = c/(10 + c). Cruces forzados con la fijación: 10 pulsos de 1 ms a 0 mV cada 10 ms
  const kca = P.canales.kca_A, canal = { ...kca }, n = celda(canal, 0.025, { depositos: { calcioA: P.depositos.calcioA } }); equilibrar(n, -60); n.armado = true
  let c = 0; const tau = P.depositos.calcioA.tau_ms; for (let k = 0; k < 10; k++) { fijar(n, 0, 1); fijar(n, -60, 9); c = (c + 1) * Math.exp(-10 / tau) }
  const g = abierto(n), esp = c / (10 + c); marca(Math.abs(g - esp) < 1e-3 && n.nCruces === 10, `pieza A: 10 cruces → c ${n.dep[0].toFixed(4)} (esperado ${c.toFixed(4)}), g/gmax ${g.toFixed(5)} (esperado ${esp.toFixed(5)})`) }
console.log('(5) v2 (PLAN §13.19–13.20): inactivación lenta de Shab (grupo hK con suelo 0,05) con los protocolos de Carrillo 2013 / Arias-Olguín 2013, y Shaker de la zona atado a g_Na')
{ const sh = P.canales.shab, hk = sh.compuertas.find(c => c.nombre === 'hK'), canal = { E: 0, compuertas: [hk], grupos: sh.grupos }, gate = F2.compilarCanal('x', canal, {}).gates[0], suelo = sh.grupos[0].suelo
  // entrada: 12 s a 0 mV desde −80 (mantenimiento de Carrillo); una exponencial con final libre
  { const n = celda(canal, 1); equilibrar(n, -80); const tr = fijar(n, 0, 12000), t = Array.from(tr, (_, q) => q + 1), tf = ajExp(t, Array.from(tr)), fin = tr[tr.length - 1], esp = suelo + (1 - suelo) * gate.inf(0)
    marca(pct(tf, gate.tau(0)) <= 0.03 && Math.abs(fin - esp) < 0.005, `Shab hK: 12 s a 0 mV → τ ${tf.toFixed(1)} ms (tabla ${gate.tau(0)}), nivel final ${fin.toFixed(4)} (suelo 0,05 + ventana: ${esp.toFixed(4)}; Carrillo 0,05 ± 0,01)`) }
  // recuperación tras 12 s a +20 mV, a −80, −100 y −120 (dos pulsos: lectura de la disponibilidad tras Δt)
  for (const [Vr, tm] of [[-80, 76], [-100, 40], [-120, 16]]) { const t = [], y = []
    for (let k = 1; k <= 40; k++) { const d = tm * 5 * k / 40, n = celda(canal, 0.05); equilibrar(n, -80); fijar(n, 20, 12000); const r = fijar(n, Vr, d); t.push(d); y.push(r[r.length - 1]) }
    const tf = ajExp(t, y); marca(pct(tf, tm) <= 0.03, `Shab hK: recuperación a ${Vr} mV tras 12 s a +20: τ ${tf.toFixed(2)} ms (medida ${tm})`) }
  // equilibrio con prepulsos de 20 s (Carrillo Fig. 2B): Boltzmann de (disponibilidad − suelo)/(1 − suelo)
  { const Vs = [], y = []; for (let v = -100; v <= 0; v += 5) { const n = celda(canal, 1); equilibrar(n, -80); const r = fijar(n, v, 20000); Vs.push(v); y.push((r[r.length - 1] - suelo) / (1 - suelo)) }
    const aj = ajBoltz(Vs, y, false); marca(Math.abs(aj.vh + 56.3) <= 0.5 && Math.abs(aj.k + 5.5) <= 0.3, `Shab hK: prepulsos de 20 s → V½ ${aj.vh.toFixed(2)} (−56,3) · k ${aj.k.toFixed(2)} (−5,5)`) }
  // variante de sensibilidad V½ −40
  { const Q = F2.aplicarVariantes(P, ['shab_hK_vh40']), g40 = F2.compilarCanal('x', { E: 0, compuertas: [Q.canales.shab.compuertas.find(c => c.nombre === 'hK')] }, {}).gates[0]; marca(Math.abs(g40.inf(-40) - 0.5) < 1e-12, 'variante shab_hK_vh40: hK∞(−40) = 0,5') } }
{ const Q = JSON.parse(JSON.stringify(P)); Q.uniones = [{ R_MOhm: 51 }, { nS: 1.5 }]; Object.assign(Q.densidades_nSporPF.siz, { para: 50, shab: 5, kca_A: 0 }); Object.assign(Q.densidades_nSporPF.cuerpo, { shab: 1, kca_A: 0 })
  const M = F2.compilarModelo(Q), gk = M.inst.find(I => M.nom[I.k] === 'siz' && I.nombre === 'shaker').g, gn = M.inst.find(I => M.nom[I.k] === 'siz' && I.nombre === 'para').g, gc = M.inst.find(I => M.nom[I.k] === 'cuerpo' && I.nombre === 'shaker').g
  marca(Math.abs(gk - 1.11 * gn) < 1e-9 && Math.abs(gc - 0.041 * 13.5) < 1e-9, `V2-K: Shaker de la zona ${gk.toFixed(3)} nS = 1,11 × g_Na ${gn.toFixed(3)}; cuerpo ${gc.toFixed(4)} nS = 0,041 × 13,5`)
  { const Q2 = JSON.parse(JSON.stringify(P)); Q2.uniones = [{ R_MOhm: 51 }, { nS: 1.5 }]; Object.assign(Q2.densidades_nSporPF.siz, { para: 50, shab: 5, kca_A: 0 }); Object.assign(Q2.densidades_nSporPF.cuerpo, { kca_A: 0 })
    const gS = Q => { const M = F2.compilarModelo(Q), I = M.inst.find(I => M.nom[I.k] === 'cuerpo' && I.nombre === 'shab'); return I ? I.g : 0 }
    const g0 = gS(Q2), gz = gS(F2.aplicarVariantes(Q2, ['shab_cuerpo_comoZona'])), gn = gS(F2.aplicarVariantes(Q2, ['shab_cuerpo_0']))
    marca(Math.abs(g0 - 0.07 * 13.5) < 1e-9 && Math.abs(gz - 5 * 13.5) < 1e-9 && gn === 0, `v2b: Shab del cuerpo ${g0.toFixed(4)} nS (= 0,07 × 13,5); variante «= zona» ${gz.toFixed(2)} (= 5 nS/pF de la zona × 13,5); variante 0 → ${gn}`) }
  let msg = ''; try { F2.compilarModelo({ ...P, uniones: [{ R_MOhm: 51 }, { nS: 1.5 }] }) } catch (e) { msg = e.message }
  marca(/MARCADOR/.test(msg), `la tabla con marcadores (null) se niega a montar: «${msg}»`) }
console.log('(6) ronda 4 (adenda 9b): serie dmnav15 (Olson 2008): g∞ = m∞³ −11,4/7,3 y h∞ −34,9/5,5; τ, s y P sin tocar')
{ const Q = F2.variantePara(P, { h: 'dmnav15', P: 0, s: 'Wang', tauLenta_ms: 3580 }), Q0 = F2.variantePara(P, { h: 'ODowd', P: 0, s: 'Wang', tauLenta_ms: 3580 }), gq = n => Q.canales.para.compuertas.find(c => c.nombre === n), g0 = n => Q0.canales.para.compuertas.find(c => c.nombre === n)   // referencia: la MISMA vía con O'Dowd (mismas τ, s y P)
  probarCompuerta('dmnav15 m (g∞ = m∞³)', gq('m')); probarCompuerta('dmnav15 h', gq('h'))
  marca(JSON.stringify(gq('m').tau) === JSON.stringify(g0('m').tau) && JSON.stringify(gq('h').tau) === JSON.stringify(g0('h').tau) && JSON.stringify(gq('s1')) === JSON.stringify(g0('s1')) && JSON.stringify(gq('s2')) === JSON.stringify(g0('s2')) && Q.canales.para.grupos[0].suelo === 0, 'dmnav15: τm, τh (empalme, 4,6 ms), s1/s2 (Wang, 3580) y P 0 iguales a los de O\'Dowd por la misma vía')
  const viejo = require('./full2_864035c0.js'), iguales = ['ODowd', 'Ping'].every(h => [3.5, 4.3, 5].every(ka => JSON.stringify(F2.variantePara(P, { h, ka, P: 0, s: 'TEH1', tauLenta_ms: 1500 }).canales) === JSON.stringify(viejo.variantePara(P, { h, ka, P: 0, s: 'TEH1', tauLenta_ms: 1500 }).canales)))
  marca(iguales, 'variante apagada: variantePara con ODowd y Ping (k_a 3,5/4,3/5) da la MISMA tabla que antes (864035c0)')
  const F3 = require('../../motor3/full3.js'), T3 = F3.cargarTabla(); let ok3 = true, msg = ''
  for (const z of [[], ['m3_distal_200']]) { try { const Q3 = F3.variantePara(F3.aplicarVariantes(T3, z), { h: 'dmnav15', P: 0, s: 'Wang', tauLenta_ms: 3580 }); const m = Q3.canales.para.compuertas.find(c => c.nombre === 'm').inf; ok3 = ok3 && m.vh === -11.4 && m.k === 7.3 } catch (e) { ok3 = false; msg = e.message } }
  marca(ok3, `full3: dmnav15 se combina con la zona actual y con m3_distal_200 ${msg}`) }
console.log(fallos ? `P3_FALLA (${fallos} de ${nPr})` : `P3_OK (${nPr} comprobaciones)`)
