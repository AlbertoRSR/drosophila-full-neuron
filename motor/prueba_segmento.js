// equipo/motor/prueba_segmento.js (21/11/2026, técnico del Equipo Full, ronda 2). ¿Está BIEN IMPLEMENTADA la pieza nueva? (no mide dianas: eso es del banco)
// Comprueba en la copia del motor: (1) estado estacionario del sistema de tres compartimentos frente a la solución exacta (corriente en cada sitio), y la R de
// entrada que da b.segmento; (2) con unión enorme el segmento sigue a la parte cercana; (3) disparo, refractario, bajón y «dibujar» en el registro; (4) paso de
// tiempo (0,05 frente a 0,01 ms); (5) A, B y E en nS dan lo mismo que su rho equivalente; (6) errores si faltan parámetros; (7) opción rTotal; (8) C con curva absoluta. Valores de PRUEBA (no son propuesta).
// Ronda 7: (23) H13 NaP. Ronda 6: (22) H12 sodio persistente P y D en pA. Ronda 5: (21) H10 entradaRed. Ronda 4: (20) umbral efectivo. Ronda 3b: (19) segmento en serie; (17) §10.23 medida por protocolo; (18) «estacionario» = d4cad0f5. Ronda 3: (16) sello con la I(V) real (PLAN §10.10); (12) rTotal cuenta la fuga del segmento; (13) corrientes en 'cercana'/'resto' sin segmento; (14) rTotal.mantener 'tau' por defecto; (15) lo de antes sigue igual.
// Uso: equipo/banco/turno.sh equipo/motor/prueba_segmento.js
'use strict'
const { createBrainReal } = require('./flybrain-real.js')
let mal = 0; const ok = (c, txt) => { console.log((c ? '  ✓ ' : '  ✗ ') + txt); if (!c) mal++ }
// Full del banco: R 630, C 13,5, C2 581,21, τ 66, reposo −63
const C = 13.5, C2 = 581.2100219726562, TAU = 66, R = 630, V0 = -63
const mem = (dist = 1000) => ({ R: [R], C: [C], C2: [C2], tau: [TAU], V0: [V0], dist: [dist] })
const g1 = C / TAU, g2 = C2 / TAU, x = 1000 / R - g1, gc = x * g2 / (g2 - x)
function estacionario(Cs, gs, ts, I1, I2, I3) {   // resuelve G·u = I (3 × 3) por Cramer
  const gl = Cs / ts, G = [[g1 + gc + gs, -gc, -gs], [-gc, g2 + gc, 0], [-gs, 0, gl + gs]], b = [I1, I2, I3]
  const det = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
  const d = det(G); return [0, 1, 2].map(k => det(G.map((f, r) => f.map((v, c) => (c === k ? b[r] : v)))) / d) }

console.log('(1) Estado estacionario con 30 pA en cada sitio (segmento de prueba: 1 pF, 2 nS, τ la de la neurona; sin adaptación; umbral inalcanzable)')
for (const donde of ['electrodo', 'cercana', 'resto', 'segmento']) {
  const b = createBrainReal(mem(), null, { dt: 0.05, segmento: { C: [1], g: [2], tau: 'neurona' } })
  b.setCurrentEn(0, donde, 30); b.run(4000)
  const I = donde === 'resto' ? [0, 30, 0] : donde === 'segmento' ? [0, 0, 30] : [30, 0, 0], u = estacionario(1, 2, TAU, ...I)
  const err = Math.max(Math.abs(b.vZona(0) - V0 - u[0]), Math.abs(b.v2(0) - V0 - u[1]), Math.abs(b.vSeg(0) - V0 - u[2]))
  ok(err < 1e-3, `${donde.padEnd(9)}: cercana ${(b.vZona(0) - V0).toFixed(3)} · resto ${(b.v2(0) - V0).toFixed(3)} · segmento ${(b.vSeg(0) - V0).toFixed(3)} mV sobre el reposo; exacto ${u.map(v => v.toFixed(3)).join(' · ')} (error ${err.toExponential(1)})`)
  if (donde === 'electrodo') { const Rm = b.segmento(0).R_entrada_MOhm; ok(Math.abs(Rm - u[0] / 30 * 1000) < 0.01, `R de entrada con segmento: b.segmento ${Rm.toFixed(2)} MΩ · medida ${(u[0] / 30 * 1000).toFixed(2)} MΩ (sin segmento 630)`) } }

console.log('(2) Unión enorme (1000 nS, 0,1 pF): el segmento debe ir pegado a la parte cercana')
{ const b = createBrainReal(mem(), null, { dt: 0.05, segmento: { C: [0.1], g: [1000], tau: 'neurona' } }); let d = 0
  for (let q = 0; q < 2000; q++) { b.setCurrent(0, 40 * Math.sin(q / 50)); b.run(1); d = Math.max(d, Math.abs(b.vSeg(0) - b.vZona(0))) }
  ok(d < 0.01, `diferencia máxima segmento − cercana en 2 s de corriente variable: ${d.toFixed(5)} mV`) }

console.log('(3) Disparo en el segmento: refractario, bajón (referencia cercana), dibujar (+20 mV durante 1 ms), umbral por F y C en el registro')
{ const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, segmento: { C: [1], g: [2], tau: 'neurona', referencia: 'cercana', dibujar: true },
  disparo: { tRef: new Float32Array([0]), huella: new Float32Array([-1]), bajon: new Float32Array([4.6]) } })
  const ts = []; b.onSpike((n, t) => ts.push(t)); b.grabar(0, 1); b.setCurrent(0, 80); b.run(300)
  const g = b.grabacion(), k0 = g.t.findIndex(t => Math.abs(t - ts[0]) < 1e-6)
  ok(ts.length > 0 && k0 >= 0, `dispara: ${ts.length} disparos en 300 ms con 80 pA; primero a ${ts[0] && ts[0].toFixed(2)} ms`)
  if (k0 >= 0) { const en = ms => g.segmento[k0 + Math.round(ms / 0.05)], ref = g.cercana[k0 - 1] - Math.fround(4.6)   // el bajón va en Float32
    ok(en(0) === 20 && en(0.9) === 20, `el segmento está a +20 mV durante el primer ms (${en(0)} · ${en(0.9)})`)
    ok(Math.abs(en(1.5) - ref) < 1e-6, `luego fijo en «cercana antes del disparo − 4,6» hasta el final del refractario: ${en(1.5).toFixed(3)} frente a ${ref.toFixed(3)} mV`)
    ok(g.cercana[k0 + 10] > g.cercana[k0 - 1], `la parte cercana NO se reinicia y sube por el disparo dibujado: ${g.cercana[k0 - 1].toFixed(3)} → ${g.cercana[k0 + 10].toFixed(3)} mV`)
    const kf = g.subeF.reduce((m, v, k) => (v > g.subeF[m] ? k : m), 0); ok(g.subeF[kf] > 0 && g.subeC[g.subeC.length - 1] > 0, `el registro trae subida por F (máx ${g.subeF[kf].toFixed(2)} mV) y por C (al final ${g.subeC[g.subeC.length - 1].toFixed(2)} mV); umbral final ${g.umbral[g.umbral.length - 1].toFixed(2)} mV`) } }

console.log('(4) Paso de tiempo: 0,05 frente a 0,01 ms (sin disparos, corriente variable 2 s)')
{ const tr = dt => { const b = createBrainReal(mem(), null, { dt, adapt: { B: { rho: [0.15] }, E: { rho: [0.66] } }, segmento: { C: [1], g: [2], tau: 'neurona' } }), o = []
    for (let q = 0; q < 2000; q++) { b.setCurrent(0, 40 * Math.sin(q / 50)); b.setCurrentEn(0, 'segmento', 3 * Math.cos(q / 7)); b.run(1); o.push(b.vSeg(0), b.vZona(0)) } return o }
  const a = tr(0.05), c = tr(0.01); let d = 0; a.forEach((v, k) => { d = Math.max(d, Math.abs(v - c[k])) }); ok(d < 0.05, `diferencia máxima ${d.toFixed(4)} mV`) }

console.log('(5) A, B y E en nS absolutos = su rho equivalente (rho × 1000 / R)')
{ const tr = ad => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: ad }), ts = [], o = []; b.onSpike((n, t) => ts.push(t)); for (let q = 0; q < 1500; q++) { b.setCurrent(0, 60); b.run(1); o.push(b.v(0)) } return { ts, o } }
  const rA = 2.5, rB = 0.15, rE = 0.6642, nS = r => r * 1000 / R
  const a = tr({ A: { rho: [rA] }, B: { rho: [rB] }, E: { rho: [rE] } }), c = tr({ A: { nS: [nS(rA)] }, B: { nS: [nS(rB)] }, E: { nS: [nS(rE)] } }); let d = 0; a.o.forEach((v, k) => { d = Math.max(d, Math.abs(v - c.o[k])) })
  ok(a.ts.length === c.ts.length && d < 1e-3, `disparos ${a.ts.length} / ${c.ts.length}; diferencia máxima de voltaje ${d.toExponential(1)} mV (solo redondeo de Float32)`)
  const e = tr({ E: { nSporPF: 0.041 } }), et = tr({ E: { nS: [0.041 * C] } }); let d2 = 0; e.o.forEach((v, k) => { d2 = Math.max(d2, Math.abs(v - et.o[k])) })
  ok(d2 < 1e-3, `E.nSporPF 0,041 (× C cercana) = E.nS 0,041 × 13,5 = ${(0.041 * C).toFixed(3)} nS: diferencia ${d2.toExponential(1)} mV`)
  { let m = ''; try { createBrainReal(mem(23), null, { adapt: { E: { nSporPF: 0.041, capacidad: 'total' } } }) } catch (e) { m = e.message } ok(!!m, 'E.capacidad (retirada) da error → ' + m) } }

console.log('(7) [medida «estacionario»] rTotal (forma nueva, PLAN §10.11): sello y R pasiva resueltos JUNTOS con la célula no lineal; V antes −45,3 y ΔV 21,75 mV a 40/50/60 pA (R efectiva 543,75/435/362,5 MΩ). La fuga del banco = b.rTotal(0).Rsello')
const { rPasivaPara } = require('./flybrain-real.js')
const pares7 = [['E 0,5535 (B fuera)', { E: { nS: [0.5535] } }], ['B 0,125 + E 0,5535', { B: { nS: [0.125] }, E: { nS: [0.5535] } }], ['E 0,5535 + C absoluta', { E: { nS: [0.5535] }, C: { c: [1], curva: 'absoluta', ka: 5.5, tauEntrada: 3580 } }], ['B 0,125 + E 0,5535 con EK −97,9 (Nernst de la Fig. 3C, PLAN §10.14)', { EK: -97.9, B: { nS: [0.125] }, E: { nS: [0.5535] } }]]
for (const [nom, ad] of pares7) for (const mantener of ['tau', 'union']) for (const IP of [40, 50, 60]) {
  if (mantener === 'union' && IP !== 50) continue
  const b = createBrainReal(mem(), null, { dt: 0.05, adapt: ad, rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: IP, mantener, medida: 'estacionario' } }), info = b.rTotal(0), FUGA = info.Rsello
  const paso = I => { for (let q = 0; q < (ad.B ? 12000 : 2500); q++) { b.setCurrent(0, I + 1000 * (0 - b.v(0)) / FUGA); b.run(1) } return b.v(0) }
  const vb = paso(0), vp = paso(IP), Rm = (vp - vb) / IP * 1000, obj = 21.75 / IP * 1000
  const rEK = ad.EK ? rPasivaPara({ dV: 21.75, Vantes: -45.3, V0, Ipaso: IP, EK: -90, gB: 0.125, gE: 0.5535 }) : null   // el mismo par con EK −90: el EK debe cambiar el sello y la R pasiva
  ok(Math.abs(vb + 45.3) < 0.01 && Math.abs(Rm - obj) < 0.05 && (!rEK || Math.abs(rEK.R - info.R) > 0.1), (rEK ? `[con EK −90 sería R pasiva ${rEK.R.toFixed(1)} · sello ${rEK.Rsello.toFixed(1)}] ` : '') + `${nom} · ${mantener} · ${IP} pA: sello ${FUGA.toFixed(1)} · R pasiva ${info.R.toFixed(1)} · R cuerda sin sello ${info.Rcuerda.toFixed(1)} MΩ · τ ${b.membrana(0).tau_ms.toFixed(2)} ms · unión ${b.membrana(0).union_nS.toFixed(3)} nS → antes ${vb.toFixed(3)} · meseta ${vp.toFixed(3)} mV · R efectiva ${Rm.toFixed(3)} MΩ (objetivo ${obj.toFixed(3)})`) }
{ const m = (() => { try { createBrainReal(mem(), null, { adapt: { E: { rho: [0.66] } }, rTotal: { R: 630, mantener: 'tau' } }); return '' } catch (e) { return e.message } })(); ok(!!m, 'rTotal con E en rho → ' + m) }
{ const r = rPasivaPara({ Rtotal: 630, V0: -63 }); ok(r.R === 630, 'sin conductancias, R pasiva = R total: ' + r.R) }

console.log('(8) C con curva absoluta (V½ −44,5, k 5,6, ka 5,5): subida del umbral en estado estacionario = −ka·ln(s∞(V)/s∞(V0))')
{ const b = createBrainReal(mem(), null, { dt: 0.05, adapt: { C: { c: [1], curva: 'absoluta', ka: 5.5, tauEntrada: 3580 } } }); b.setCurrent(0, 25); b.run(40000)
  const v = b.vZona(0), s = u => 1 / (1 + Math.exp((u + 44.5) / 5.6)), esp = -5.5 * Math.log(Math.min(1 / s(V0), s(v) / s(V0))), got = b.adaptacion(0).subeUmbral_mV
  ok(Math.abs(got - esp) < 1e-3, `a ${v.toFixed(2)} mV: motor ${got.toFixed(4)} mV · fórmula ${esp.toFixed(4)} mV`) }

console.log('(6) Errores si falta un dato (ningún parámetro del segmento tiene valor por defecto)')
const lanza = f => { try { f(); return false } catch (e) { return e.message } }
let m = lanza(() => createBrainReal(mem(), null, { segmento: { C: [1], g: [2] } })); ok(!!m, 'sin tau → ' + m)
m = lanza(() => createBrainReal(mem(), null, { segmento: { C: [1], g: [2], tau: 'neurona' }, disparo: { bajon: new Float32Array([4.6]) } })); ok(!!m, 'con bajón y sin referencia → ' + m)
m = lanza(() => createBrainReal({ R: [R], C: [C], V0: [V0], dist: [23] }, null, { segmento: { C: [1], g: [2], tau: 'neurona' } })); ok(!!m, 'neurona de una parte → ' + m)
m = lanza(() => { const b = createBrainReal(mem(), null, {}); b.setCurrentEn(0, 'segmento', 1) }); ok(!!m, 'corriente en el segmento sin la opción → ' + m)
console.log('(9) Encendido = texto: A.nS 3,97 frente a rho 2,5 a R 630 (2,5 × 1000/630 = 3,968 nS; no es bit a bit porque 3,97 ≠ 3,968)')
{ const tr = ad => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: ad }), ts = [], o = []; b.onSpike((n, t) => ts.push(t)); for (let q = 0; q < 3000; q++) { b.setCurrent(0, 60); b.run(1); o.push(b.v(0)) } return { ts, o } }
  const a = tr({ A: { rho: [2.5] } }), c = tr({ A: { nS: [3.97] } }), e = tr({ A: { nS: [2.5 * 1000 / R] } }); let d = 0; a.ts.forEach((t, k) => { d = Math.max(d, Math.abs(t - c.ts[k])) })
  // con disparos, un desplazamiento de un paso en un disparo da una diferencia de voltaje grande en ese instante: se comparan los INSTANTES de disparo
  ok(a.ts.length === c.ts.length && d < 1, `nS 3,97: disparos ${a.ts.length} / ${c.ts.length}; desplazamiento máximo de un disparo ${d.toFixed(2)} ms (por 3,97 frente a 3,968)`)
  ok(a.ts.length === e.ts.length && a.ts.every((t, k) => t === e.ts[k]), `nS 3,968 (= 2,5 × 1000/630): disparos ${e.ts.length}, instantes idénticos a rho 2,5`) }

console.log('(10) Encendido = texto: C absoluta con el V½ y la k de la relativa (c 1,35, umbral −40 → V½ −41,75, k 5) = C relativa, bit a bit')
{ const tr = Cop => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { C: Cop, F: { ka: [5.5], p: 0.1 } } }), ts = [], o = []; b.onSpike((n, t) => ts.push(t)); for (let q = 0; q < 4000; q++) { b.setCurrent(0, 70); b.run(1); o.push(b.v(0), b.adaptacion(0).subeUmbral_mV) } return { ts, o } }
  const vh = -63 + 23 - 5 * (Math.fround(1.35) - 1)
  const a = tr({ c: [1.35], tauEntrada: 3580 }), c = tr({ c: [1.35], tauEntrada: 3580, curva: 'absoluta', vHalf: vh, k: 5 }); const igual = a.o.every((v, k) => Object.is(v, c.o[k])) && a.ts.length === c.ts.length
  ok(igual, `V½ ${vh.toFixed(4)}: ${a.ts.length} / ${c.ts.length} disparos; voltajes y subida del umbral ${igual ? 'idénticos' : 'DISTINTOS'}`) }

console.log('(11) dibujar: durante el disparo dibujado F y C no se relajan (antes se inactivaban dos veces); con dibujar false, lo mismo que antes del arreglo')
{ const cfg = dib => [mem(23), null, { dt: 0.05, adapt: { C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, segmento: { C: [1], g: [2], tau: 'neurona', referencia: 'cercana', dibujar: dib },
    disparo: { tRef: new Float32Array([0]), huella: new Float32Array([-1]), bajon: new Float32Array([4.6]) } }]
  const b = createBrainReal(...cfg(true)), ts = []; b.onSpike((n, t) => ts.push(t)); b.grabar(0, 1); b.setCurrent(0, 80); b.run(100)
  const g = b.grabacion(), k0 = g.t.findIndex(t => Math.abs(t - ts[0]) < 1e-6), fijo = [0, 5, 10, 19].every(d => g.subeF[k0 + d] === g.subeF[k0] && g.subeC[k0 + d] === g.subeC[k0])
  ok(fijo && g.subeF[k0 + 21] !== g.subeF[k0], `subida por F durante el ms dibujado: ${[0, 5, 10, 19].map(d => g.subeF[k0 + d].toFixed(3)).join(' · ')} mV (fija); después ${g.subeF[k0 + 21].toFixed(3)} (se recupera)`)
  const viejo = require('./flybrain-real.js.bak-20261121-2318'), tr = mod => { const bb = mod.createBrainReal(...cfg(false)), o = []; bb.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 2000; q++) { bb.setCurrent(0, 60 + 30 * Math.sin(q / 40)); bb.run(1); o.push(bb.vSeg(0), bb.v(0), bb.adaptacion(0).subeF_mV) } return o }
  const n1 = tr(require('./flybrain-real.js')), n0 = tr(viejo), igual = n1.length === n0.length && n1.every((v, k) => Object.is(v, n0[k]))
  ok(igual, `dibujar false: 2 s con disparos, copia arreglada frente a la de antes del arreglo (bak-20261121-2318): ${igual ? 'idénticas' : 'DISTINTAS'}`) }

console.log('(12) rTotal + segmento: la R medida en el electrodo (parte cercana, sin soma aparte) con el segmento puesto debe ser R total ∥ sello (ronda 3; E 0,5535 nS y B fuera, caso principal del config corregido)')
const antes = require('./flybrain-real.js.antes-ronda3')
const casos12 = []; for (const mantener of ['tau', 'union']) for (const rp of [[605, 50], [756, 40], [504, 60]]) casos12.push([1, 2, 'neurona', mantener, ...rp])
for (const rp of [[605, 50], [756, 40], [504, 60]]) casos12.push([2.44, 19.6, 'neurona', 'tau', ...rp])   // H1 central (informes/h1-geometria.md)
for (const [Cs, gs, ts] of [[2.44, 31.3, 'neurona'], [2.44, 12.2, 'neurona'], [1.76, 19.6, 'neurona'], [2.44, 19.6, 66]]) casos12.push([Cs, gs, ts, 'tau', 605, 50])
casos12.push([2.44, 19.6, 'neurona', 'union', 605, 50])
for (const [Cs, gs, ts, mantener, RT, IP] of casos12) {
  const cfg = { dt: 0.05, adapt: { E: { nS: [0.5535] } }, segmento: { C: [Cs], g: [gs], tau: ts }, rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: IP, mantener, medida: 'estacionario' } }, obj = 21.75 / IP * 1000   // forma nueva (§10.11); RT solo da nombre al caso
  const mide = mod => { const b = mod.createBrainReal(mem(), null, cfg), FUGA = b.rTotal(0).Rsello; const paso = I => { for (let q = 0; q < 2500; q++) { b.setCurrent(0, I + 1000 * (0 - b.v(0)) / FUGA); b.run(1) } return b.v(0) }; const vb = paso(0), vp = paso(IP); return { b, Rm: (vp - vb) / IP * 1000, vb, vp } }
  const n = mide({ createBrainReal }), info = n.b.rTotal(0), Rseg = n.b.segmento(0).R_entrada_MOhm, enV = Math.abs(n.vb + 45.3) < 0.01
  const msg = `seg ${Cs} pF · ${gs} nS · τ ${ts} · ${mantener} · ${RT}/${IP}: g_segmento ${info.gSegmento_nS.toFixed(4)} nS · R pasiva ${info.R.toFixed(2)} · R dos partes ${info.Rdos.toFixed(2)} · b.segmento R ${Rseg.toFixed(2)} MΩ → medida ${n.Rm.toFixed(2)} (objetivo ${obj.toFixed(2)})`
  ok(enV && Math.abs(n.Rm - obj) < 0.05 && Math.abs(Rseg - info.R) < 0.01, msg + ` · antes ${n.vb.toFixed(3)} mV · R pasiva sin contar el segmento daría ${(1000 / (1000 / info.R + info.gSegmento_nS)).toFixed(2)} en el electrodo`) }

console.log('(13) Corrientes en «cercana» y «resto» SIN la opción segmento (ronda 3; para el diagnóstico del ruido)')
const gss = (I1, I2) => { const G = [[g1 + gc, -gc], [-gc, g2 + gc]], d = G[0][0] * G[1][1] - G[0][1] * G[1][0]; return [(I1 * G[1][1] - G[0][1] * I2) / d, (G[0][0] * I2 - G[1][0] * I1) / d] }
for (const donde of ['cercana', 'resto']) {   // sin adaptación: rama exacta de dos partes (avanzaDos)
  const b = createBrainReal(mem(), null, { dt: 0.05 }); b.setCurrentEn(0, donde, 30); b.run(4000)
  const u = donde === 'cercana' ? gss(30, 0) : gss(0, 30), err = Math.max(Math.abs(b.vZona(0) - V0 - u[0]), Math.abs(b.v2(0) - V0 - u[1]))
  ok(err < 1e-3, `sin adaptación, 30 pA en ${donde.padEnd(7)}: cercana ${(b.vZona(0) - V0).toFixed(3)} · resto ${(b.v2(0) - V0).toFixed(3)} mV; exacto ${u.map(v => v.toFixed(3)).join(' · ')} (error ${err.toExponential(1)})`) }
{ // con adaptación (E en nS, pasoAd, con pasoDormida): en estado estacionario el RESTO cumple g2·u2 = gc·(u1 − u2) + I_resto (no depende de B ni E)
  for (const donde of ['cercana', 'resto']) { const b = createBrainReal(mem(), null, { dt: 0.05, adapt: { E: { nS: [0.5535] } } }); b.setCurrentEn(0, donde, 30); b.run(3000)
    const u1 = b.vZona(0) - V0, u2 = b.v2(0) - V0, res = g2 * u2 - gc * (u1 - u2) - (donde === 'resto' ? 30 : 0)
    ok(Math.abs(res) < 1e-3 && u1 > 1, `con E, 30 pA en ${donde.padEnd(7)}: cercana ${u1.toFixed(3)} · resto ${u2.toFixed(3)} mV; balance del resto ${res.toExponential(1)} pA (no se duerme)`) } }
{ // «cercana» = electrodo (setCurrent) en la zona y en el soma aparte, con adaptación y disparos
  const tr = (modo, huella) => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { A: { nS: [3.97] }, B: { nS: [0.125] }, E: { nS: [0.5535] }, C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([huella]), bajon: new Float32Array([4.6]) } }), o = []
    b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 2000; q++) { const I = 60 + 30 * Math.sin(q / 40); if (modo === 'e') b.setCurrent(0, I); else b.setCurrentEn(0, 'cercana', I); b.run(1); o.push(b.v(0), b.vZona(0)) } return o }
  for (const hu of [-1, 1.5]) { const a = tr('e', hu), c = tr('c', hu); let d = a.length === c.length ? 0 : Infinity; a.forEach((v, k) => { d = Math.max(d, Math.abs(v - c[k])) })
    ok(d < 1e-6, `«cercana» = electrodo con A, B, C, E, F, bajón${hu >= 0 ? ' y soma aparte (huella 1,5)' : ''}: ${a.filter(v => v === -1).length} / ${c.filter(v => v === -1).length} disparos, diferencia máxima ${d.toExponential(1)} mV`) } }
{ // «resto» con soma aparte: llega también a la copia del soma (sin disparos, el soma y la zona van juntos)
  const b = createBrainReal(mem(), null, { dt: 0.05, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]) } }); b.setCurrentEn(0, 'resto', 30); b.run(4000)
  ok(Math.abs(b.v(0) - b.vZona(0)) < 1e-3 && b.v(0) - V0 > 1, `«resto» con soma aparte: soma ${(b.v(0) - V0).toFixed(3)} · zona ${(b.vZona(0) - V0).toFixed(3)} mV sobre el reposo`) }
{ // paso de tiempo con corriente variable en el resto, con adaptación
  const tr = dt => { const b = createBrainReal(mem(), null, { dt, adapt: { B: { nS: [0.125] }, E: { nS: [0.5535] } } }), o = []; for (let q = 0; q < 2000; q++) { b.setCurrentEn(0, 'resto', 40 * Math.sin(q / 50)); b.setCurrentEn(0, 'cercana', 5 * Math.cos(q / 7)); b.run(1); o.push(b.vZona(0), b.v2(0)) } return o }
  const a = tr(0.05), c = tr(0.01); let d = 0; a.forEach((v, k) => { d = Math.max(d, Math.abs(v - c[k])) }); ok(d < 0.05, `paso de tiempo 0,05 frente a 0,01 ms con ruido en resto y cercana: diferencia máxima ${d.toFixed(4)} mV`) }
m = lanza(() => { const b = createBrainReal({ R: [R], C: [C], V0: [V0], dist: [23] }, null, {}); b.setCurrentEn(0, 'resto', 1) }); ok(!!m, '«resto» en neurona de una parte → ' + m)
m = lanza(() => { const b = createBrainReal(mem(), null, {}); b.setCurrentEn(0, 'axon', 1) }); ok(!!m, 'sitio desconocido → ' + m)

console.log('(14) rTotal.mantener por defecto = «tau» (PLAN §10.1): sin decirlo, lo mismo bit a bit que con «tau»')
{ const tr = rt => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { A: { nS: [3.97] }, E: { nS: [0.5535] } }, rTotal: rt }), o = []; b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 2000; q++) { b.setCurrent(0, 60); b.run(1); o.push(b.v(0)) } return { o, tau: b.membrana(0).tau_ms, m: b.rTotal(0).mantener } }
  const a = tr({ R: 605, Ipaso: 50, Vsello: -45 }), c = tr({ R: 605, Ipaso: 50, Vsello: -45, mantener: 'tau' }), igual = a.o.length === c.o.length && a.o.every((v, k) => Object.is(v, c.o[k]))
  ok(igual && a.m === 'tau' && a.tau === 66, `sin «mantener»: usa ${a.m}, τ ${a.tau} ms; ${igual ? 'idéntico' : 'DISTINTO'} a «tau»`) }

console.log('(15) Lo de antes no cambia: copia de la ronda 3 frente a la de antes (antes-ronda3 = sha 469af26b), bit a bit')
{ const tr = (mod, cfg, f) => { const b = mod.createBrainReal(mem(23), null, cfg), o = []; b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 2000; q++) { f(b, q); b.run(1); o.push(b.v(0), b.vSeg(0), b.v2(0)) } return o }
  const casos = [
    ['rTotal 605/50 «tau» sin segmento, célula lineal (A y F no conducen sin disparos: el sello no cambia)', { dt: 0.05, adapt: { A: { nS: [3.97] }, F: { ka: [5.5], p: 0.1 } }, rTotal: { R: 605, Ipaso: 50, Vsello: -45, mantener: 'tau' } }, (b, q) => b.setCurrent(0, 60 + 20 * Math.sin(q / 30))],
    ['rTotal 756/40 «union» sin segmento, célula lineal', { dt: 0.05, adapt: { A: { nS: [3.97] } }, rTotal: { R: 756, Ipaso: 40, Vsello: -45, mantener: 'union' } }, (b, q) => b.setCurrent(0, 50)],
    ['sin opciones nuevas (A, B, E, C, F, sin rTotal ni segmento)', { dt: 0.05, adapt: { A: { nS: [3.97] }, B: { nS: [0.125] }, E: { nS: [0.5535] }, C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } } }, (b, q) => b.setCurrent(0, 60 + 20 * Math.sin(q / 30))],
    ['segmento con corrientes en cercana, resto y segmento', { dt: 0.05, adapt: { C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, segmento: { C: [1], g: [2], tau: 'neurona', referencia: 'cercana', dibujar: true }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([-1]), bajon: new Float32Array([4.6]) } },
      (b, q) => { b.setCurrent(0, 60); b.setCurrentEn(0, 'cercana', 10 * Math.sin(q / 9)); b.setCurrentEn(0, 'resto', 20 * Math.cos(q / 13)); b.setCurrentEn(0, 'segmento', 2 * Math.sin(q / 5)) }],
    ['soma aparte y bajón sin opciones nuevas', { dt: 0.05, adapt: { A: { nS: [3.97] }, E: { nS: [0.5535] } }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]), bajon: new Float32Array([4.6]) } }, (b, q) => { b.setCurrent(0, 60); b.setCurrentEn(0, 'soma', 5 * Math.sin(q / 11)) }]]
  for (const [nom, cfg, f] of casos) { const a = tr({ createBrainReal }, cfg, f), c = tr(antes, cfg, f), igual = a.length === c.length && a.every((v, k) => Object.is(v, c[k])); ok(igual, `${nom}: ${a.filter(v => v === -1).length} disparos; ${igual ? 'idéntico' : 'DISTINTO'}`) } }

console.log('(16) Forma vieja rTotal { R, Vsello } (compatibilidad): célula en Vsello ± 0,01 mV con el sello no lineal y R efectiva = R ∥ sello lineal (605/50 desde −45,0 → 432,14)')
for (const ad of [{ E: { nS: [0.5535] } }, { B: { nS: [0.125] }, E: { nS: [0.5535] } }]) {
  const RsL = 45 * 605 / (-45 - V0), obj = 605 * RsL / (605 + RsL), b = createBrainReal(mem(), null, { dt: 0.05, adapt: ad, rTotal: { R: 605, Ipaso: 50, Vsello: -45, medida: 'estacionario' } }), F = b.rTotal(0).Rsello
  const paso = I => { for (let q = 0; q < (ad.B ? 12000 : 2500); q++) { b.setCurrent(0, I + 1000 * (0 - b.v(0)) / F); b.run(1) } return b.v(0) }; const vb = paso(0), vp = paso(50), Rm = (vp - vb) / 50 * 1000
  const bv = antes.createBrainReal(mem(), null, { dt: 0.05, adapt: ad, rTotal: { R: 605, Ipaso: 50, Vsello: -45, mantener: 'tau' } }); let vv = 0; for (let q = 0; q < (ad.B ? 12000 : 2500); q++) { bv.setCurrent(0, 1000 * (0 - bv.v(0)) / RsL); bv.run(1); vv = bv.v(0) }
  ok(Math.abs(vb + 45) < 0.01 && Math.abs(Rm - obj) < 0.05, `${ad.B ? 'B 0,125 + E' : 'E (B fuera)'}: sello ${F.toFixed(1)} MΩ (lineal ${RsL.toFixed(1)}) → antes ${vb.toFixed(3)} mV · R efectiva ${Rm.toFixed(3)} (objetivo ${obj.toFixed(3)}) · con la copia 469af26b y su sello lineal la célula quedaba en ${vv.toFixed(3)} mV`) }
m = lanza(() => createBrainReal(mem(), null, { adapt: { E: { nS: [0.5535] } }, rTotal: { Vantes: -45.3, Ipaso: 50 } })); ok(!!m, 'rTotal sin dV ni R → ' + m)
console.log('(17) §10.23: rTotal con la MISMA medida que la diana (protocolo del banco: 8 s con el sello desde el reposo, sello puesto cada 1 ms, V antes = media de −1,8 a −0,04 s, meseta = media de 0,3 a 5,5 s); EK −97,9')
const protocolo = (b, F, IP) => { let sa = 0, na = 0, sm = 0, nm = 0; for (let q = 0; q < 13500; q++) { b.setCurrent(0, (q >= 8000 ? IP : 0) + 1000 * (0 - b.v(0)) / F); b.run(1); const t = q + 1 - 8000, v = b.v(0); if (t >= -1800 && t < -40) { sa += v; na++ } if (t >= 300 && t <= 5500) { sm += v; nm++ } } return [sa / na, sm / nm - sa / na] }
for (const [nom, ad] of [['caso principal: E 0,5535, B fuera', { EK: -97.9, E: { nS: [0.5535] } }], ['B 0,125 + E 0,5535', { EK: -97.9, B: { nS: [0.125] }, E: { nS: [0.5535] } }]]) for (const IP of [40, 50, 60]) {
  const mk = medida => createBrainReal(mem(), null, { dt: 0.05, adapt: ad, rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: IP, medida } })
  const bp = mk('protocolo'), be = mk('estacionario'), ip = bp.rTotal(0), ie = be.rTotal(0), [vb, dv] = protocolo(bp, ip.Rsello, IP), [vbe, dve] = protocolo(be, ie.Rsello, IP)
  const okp = Math.abs(vb + 45.3) < 0.01 && Math.abs(dv - 21.75) < 0.01, okc = ad.B || Math.abs(dve - dv) < 0.01
  ok(okp && okc, `${nom} · ${IP} pA: protocolo → sello ${ip.Rsello.toFixed(2)} · R pasiva ${ip.R.toFixed(2)} (${ip.protocoloRT.iteraciones} it.) → V antes ${vb.toFixed(4)} · ΔV ${dv.toFixed(4)} mV | estacionario → sello ${ie.Rsello.toFixed(2)} · R pasiva ${ie.R.toFixed(2)} → V antes ${vbe.toFixed(4)} · ΔV ${dve.toFixed(4)} mV`) }

console.log('(18) medida «estacionario» = la copia d4cad0f5 bit a bit (B + E, EK −97,9, disparos)')
{ const viejo = require('./flybrain-real.js.d4cad0f5'), cfg = { dt: 0.05, adapt: { EK: -97.9, A: { nS: [3.97] }, B: { nS: [0.125] }, E: { nS: [0.5535] }, F: { ka: [5.5], p: 0.1 } } }
  const tr = (mod, rt) => { const b = mod.createBrainReal(mem(23), null, { ...cfg, rTotal: rt }), o = []; b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 3000; q++) { b.setCurrent(0, 40 + 1000 * (0 - b.v(0)) / b.rTotal(0).Rsello + (q > 1000 ? 50 : 0)); b.run(1); o.push(b.v(0)) } return o }
  const a = tr({ createBrainReal }, { Vantes: -45.3, dV: 21.75, Ipaso: 50, medida: 'estacionario' }), c = tr(viejo, { Vantes: -45.3, dV: 21.75, Ipaso: 50 }), igual = a.length === c.length && a.every((v, k) => Object.is(v, c[k]))
  ok(igual, `${a.filter(v => v === -1).length} disparos; ${igual ? 'idéntico' : 'DISTINTO'}`) }
m = lanza(() => createBrainReal(mem(), null, { adapt: { E: { nS: [0.5535] } }, rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: 50, medida: 'otra' } })); ok(!!m, 'medida desconocida → ' + m)

console.log('(19) segmento.enSerie: cercana — segmento — resto (anatomía, §10.9)')
function estSerie(Cs, gs, ts, gcx, I1, I2, I3) { const gl = Cs / ts, G = [[g1 + gs, 0, -gs], [0, g2 + gcx, -gcx], [-gs, -gcx, gl + gs + gcx]], b = [I1, I2, I3]
  const det = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
  const d = det(G); return [0, 1, 2].map(k => det(G.map((f, r) => f.map((v, c) => (c === k ? b[r] : v)))) / d) }
for (const donde of ['electrodo', 'cercana', 'resto', 'segmento']) {
  const b = createBrainReal(mem(), null, { dt: 0.05, segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true } }); b.setCurrentEn(0, donde, 30); b.run(4000)
  const I = donde === 'resto' ? [0, 30, 0] : donde === 'segmento' ? [0, 0, 30] : [30, 0, 0], u = estSerie(2.44, 19.6, TAU, gc, ...I)
  const err = Math.max(Math.abs(b.vZona(0) - V0 - u[0]), Math.abs(b.v2(0) - V0 - u[1]), Math.abs(b.vSeg(0) - V0 - u[2]))
  ok(err < 1e-3, `en serie, 30 pA en ${donde.padEnd(9)}: cercana ${(b.vZona(0) - V0).toFixed(3)} · resto ${(b.v2(0) - V0).toFixed(3)} · segmento ${(b.vSeg(0) - V0).toFixed(3)}; exacto ${u.map(v => v.toFixed(3)).join(' · ')} (error ${err.toExponential(1)})`)
  if (donde === 'electrodo') { const Rm = b.segmento(0).R_entrada_MOhm; ok(Math.abs(Rm - u[0] / 30 * 1000) < 0.01, `R de entrada en serie: b.segmento ${Rm.toFixed(2)} · medida ${(u[0] / 30 * 1000).toFixed(2)} MΩ`) } }
{ const tr = dt => { const b = createBrainReal(mem(), null, { dt, adapt: { E: { nS: [0.5535] } }, segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true } }), o = []
    for (let q = 0; q < 2000; q++) { b.setCurrent(0, 40 * Math.sin(q / 50)); b.setCurrentEn(0, 'resto', 20 * Math.cos(q / 13)); b.run(1); o.push(b.vSeg(0), b.vZona(0), b.v2(0)) } return o }
  const a = tr(0.05), c = tr(0.01); let d = 0; a.forEach((v, k) => { d = Math.max(d, Math.abs(v - c[k])) }); ok(d < 0.05, `en serie, paso de tiempo 0,05 frente a 0,01 ms: diferencia máxima ${d.toFixed(4)} mV`) }
{ const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { EK: -97.9, C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, segmento: { C: [2.44], g: [19.6], tau: 'neurona', referencia: 'cercana', enSerie: true },
    disparo: { tRef: new Float32Array([0]), huella: new Float32Array([-1]), bajon: new Float32Array([4.6]) } }), ts = []; b.onSpike((n, t) => ts.push(t)); b.grabar(0, 1); b.setCurrent(0, 80); b.run(300)
  const g = b.grabacion(), k0 = g.t.findIndex(t => Math.abs(t - ts[0]) < 1e-6), ref = k0 > 0 ? g.cercana[k0 - 1] - Math.fround(4.6) : NaN
  ok(ts.length > 0 && Math.abs(g.segmento[k0 + 20] - ref) < 1e-6, `en serie dispara (${ts.length} en 300 ms) y el segmento queda en «cercana − 4,6» en el refractario (${g.segmento[k0 + 20].toFixed(3)} frente a ${ref.toFixed(3)})`) }
for (const IP of [40, 50, 60]) { const ad = { EK: -97.9, E: { nS: [0.5535] } }
  const b = createBrainReal(mem(), null, { dt: 0.05, adapt: ad, segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true }, rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: IP } }), r = b.rTotal(0), [vb, dv] = protocolo(b, r.Rsello, IP)
  ok(Math.abs(vb + 45.3) < 0.01 && Math.abs(dv - 21.75) < 0.01 && Math.abs(b.segmento(0).R_entrada_MOhm - r.R) < 0.01, `rTotal en serie (H1 central, ${IP} pA, protocolo): unión resto–segmento ${r.unionSerie_nS.toFixed(3)} nS · R pasiva ${r.R.toFixed(2)} = b.segmento ${b.segmento(0).R_entrada_MOhm.toFixed(2)} MΩ → V antes ${vb.toFixed(4)} · ΔV ${dv.toFixed(4)} mV`) }
m = lanza(() => createBrainReal(mem(), null, { segmento: { C: [1], g: [2], tau: 'neurona', enSerie: true }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]) } })); ok(!!m, 'en serie con soma aparte → ' + m)

console.log('(20) Umbral efectivo instantáneo (ronda 4, §11.4): b.umbralEfectivo(i) = base + F + C, igual que el registro, y leerlo no cambia nada')
{ const cfg = { dt: 0.05, adapt: { EK: -97.9, A: { nS: [3.97] }, E: { nS: [0.5535] }, C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]), bajon: new Float32Array([4.6]) } }
  const tr = (mod, leer) => { const b = mod.createBrainReal(mem(23), null, cfg), o = [], u = []; b.onSpike((n, t) => o.push(-1, t)); b.grabar(0, 1)
    for (let q = 0; q < 3000; q++) { b.setCurrent(0, 60 + 20 * Math.sin(q / 30)); b.run(1); o.push(b.v(0)); if (leer) u.push(b.umbralEfectivo(0)) } return { o, u, g: b.grabacion(), b } }
  const a = tr({ createBrainReal }, true), c = tr(require('./flybrain-real.js.b3836a72'), false), igual = a.o.length === c.o.length && a.o.every((v, k) => Object.is(v, c.o[k]))
  ok(igual, `leer el umbral en cada ms no cambia nada frente a b3836a72: ${a.o.filter(v => v === -1).length} disparos; ${igual ? 'idéntico' : 'DISTINTO'}`)
  let d = 0; a.u.forEach((x, k) => { d = Math.max(d, Math.abs(x.total_mV - a.g.umbral[(k + 1) * 20 - 1]),   // registro paso a paso: tras el ms k está en el paso 20(k + 1)
    Math.abs(x.total_mV - (x.base_mV + x.subeF_mV + x.subeC_mV))) })
  const ult = a.u[a.u.length - 1], ad = a.b.adaptacion(0)
  ok(d < 1e-9 && ult.subeF_mV === ad.subeF_mV && ult.subeC_mV === ad.subeUmbral_mV && ult.base_mV === -40, `igual al registro (b.grabar) en los 3000 ms (diferencia ${d.toExponential(1)}); al final: base ${ult.base_mV} · F +${ult.subeF_mV.toFixed(3)} · C +${ult.subeC_mV.toFixed(3)} · total ${ult.total_mV.toFixed(3)} mV`) }
{ const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { F: { ka: [5.5], p: 0.1 } }, segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true } }); b.setCurrent(0, 30); b.run(50)
  ok(b.umbralEfectivo(0).zona_mV === b.vSeg(0), `con segmento, zona_mV es el voltaje del segmento (${b.umbralEfectivo(0).zona_mV.toFixed(3)} mV)`) }

console.log('(21) H10, entradaRed: entrada espontánea de la red por el árbol como conductancias (tabla de FlyWire de descargas/h10/entradas_7178.csv)')
const filasRed = require('fs').readFileSync('~/jarvis-hud/fly/fusion/ln/equipo/descargas/h10/entradas_7178.csv', 'utf8').trim().split('\n').slice(1).map(l => l.split(','))
const nDe = g => filasRed.filter(f => f[1] === g).map(f => +f[2])
const gruposRed = (ECl, rel) => [{ nombre: 'ORN', n: nDe('ORN'), tasa_Hz: 8, E_mV: 0, tauCaida_ms: 2.38 }, { nombre: 'PN', n: nDe('PN'), tasa_Hz: 3, E_mV: 0, tauCaida_ms: 2.38 },
  { nombre: 'LN_ACh', n: nDe('LN_ACh'), tasa_Hz: 4.6, E_mV: 0, tauCaida_ms: 2.38 }, { nombre: 'LN_inh', n: nDe('LN_inh'), tasa_Hz: 4.6, E_mV: ECl, tauCaida_ms: 3.7, peso: rel }]
{ // (a) apagada = f02575ee bit a bit (con y sin segmento, con soma aparte)
  const viejo = require('./flybrain-real.js.f02575ee')
  for (const [nom, cfg] of [['A–F, soma aparte, bajón', { dt: 0.05, adapt: { EK: -97.9, A: { nS: [3.97] }, E: { nS: [0.5535] }, C: { c: [1.35], tauEntrada: 3580 }, F: { ka: [5.5], p: 0.1 } }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]), bajon: new Float32Array([4.6]) } }],
    ['segmento en serie', { dt: 0.05, adapt: { F: { ka: [5.5], p: 0.1 } }, segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true, referencia: 'cercana' }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([-1]), bajon: new Float32Array([4.6]) } }]]) {
    const tr = mod => { const b = mod.createBrainReal(mem(23), null, cfg), o = []; b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 2000; q++) { b.setCurrent(0, 60 + 20 * Math.sin(q / 30)); b.run(1); o.push(b.v(0), b.v2(0)) } return o }
    const a = tr({ createBrainReal }), c = tr(viejo), igual = a.length === c.length && a.every((v, k) => Object.is(v, c[k])); ok(igual, `apagada, ${nom}: ${a.filter(v => v === -1).length} disparos; ${igual ? 'idéntico' : 'DISTINTO'} a f02575ee`) } }
const sinDisp = (red, extra = {}) => createBrainReal(mem(), null, { dt: 0.05, adapt: { A: { nS: [3.97] } }, entradaRed: { neuronas: [0], semilla: 7, ...red }, ...extra })
{ // (b) tasas: sucesos contados = N·tasa·T (± 4 sd de Poisson); (c) conductancia media; (d) varianza de Campbell (grupo LN_inh solo)
  const T = 20000, b = sinDisp({ escala_nS: 0.01, media: 'añadida', grupos: gruposRed(-74, 2) }); let sg = 0, n = 0
  for (let q = 0; q < T; q++) { b.run(1); sg += b.entradaRed(0).gFluct_nS; n++ }
  const e = b.entradaRed(0)
  for (const g of e.grupos) { const esp = gruposRed(-74, 2).find(x => x.nombre === g.nombre), m = esp.n.length * esp.tasa_Hz * T / 1000
    ok(Math.abs(g.sucesos - m) < 4 * Math.sqrt(m), `${g.nombre.padEnd(6)}: ${esp.n.length} neuronas a ${esp.tasa_Hz} Hz durante ${T / 1000} s → ${g.sucesos} sucesos (esperados ${m.toFixed(0)} ± ${Math.sqrt(m).toFixed(0)})`) }
  const med = e.grupos.reduce((a, g) => a + g.media_nS, 0), medC = e.grupos.reduce((a, g) => a + g.mediaContinua_nS, 0)
  ok(Math.abs(sg / n - med) / med < 0.03 && Math.abs(med - medC) / medC < 0.01, `conductancia total media (escala 0,01 nS, GABA × 2): medida ${(sg / n).toFixed(4)} nS · teoría (muestreo del motor) ${med.toFixed(4)} · teoría continua λ·Σa·(τd − τr)·norma ${medC.toFixed(4)} nS`) }
{ const g = [{ nombre: 'LN_inh', n: nDe('LN_inh'), tasa_Hz: 4.6, E_mV: -74, tauCaida_ms: 3.7, peso: 2 }], b = sinDisp({ escala_nS: 0.01, media: 'dentro', grupos: g }), xs = []
  for (let q = 0; q < 200000; q++) { b.run(0.05); xs.push(b.entradaRed(0).gFluct_nS) }
  const m = xs.reduce((a, x) => a + x, 0) / xs.length, v = xs.reduce((a, x) => a + (x - m) ** 2, 0) / xs.length, td = 3.7, tr = 1, nr = b.entradaRed(0) && (() => { const tp = Math.log(td / tr) * td * tr / (td - tr); return 1 / (Math.exp(-tp / td) - Math.exp(-tp / tr)) })()
  const sa2 = g[0].n.reduce((a, n) => a + (0.01 * 2 * n) ** 2, 0), vt = 4.6 / 1000 * sa2 * nr * nr * (td / 2 + tr / 2 - 2 * td * tr / (td + tr))
  ok(Math.abs(m) < 0.05 * Math.sqrt(vt) + 1e-12 && Math.abs(v - vt) / vt < 0.1, `LN_inh, media «dentro»: media de la fluctuación ${m.toExponential(1)} nS (≈ 0) · varianza ${v.toExponential(3)} frente a Campbell ${vt.toExponential(3)} nS² (10 s)`) }
{ // (e) entra en el RESTO: con «añadida» y escala pequeña, la media de los voltajes = estado estacionario con la conductancia media en el resto (lineal)
  const grp = gruposRed(-74, 2), b = sinDisp({ escala_nS: 0.002, media: 'añadida', grupos: grp }); let s1 = 0, s2 = 0, n = 0; b.run(2000)
  for (let q = 0; q < 20000; q++) { b.run(1); s1 += b.vZona(0) - V0; s2 += b.v2(0) - V0; n++ }
  const e = b.entradaRed(0), gm = e.grupos.reduce((a, g) => a + g.media_nS, 0), Ib = e.grupos.reduce((a, g, k) => a + g.media_nS * (grp[k].E_mV - V0), 0)
  const G = [[g1 + gc, -gc], [-gc, g2 + gc + gm]], d = G[0][0] * G[1][1] - G[0][1] * G[1][0], u1 = (-G[0][1] * Ib) / d, u2 = (G[0][0] * Ib) / d
  ok(Math.abs(s1 / n - u1) < 0.03 * Math.abs(u1) + 0.02 && Math.abs(s2 / n - u2) < 0.03 * Math.abs(u2) + 0.02, `entra en el resto: media cercana ${(s1 / n).toFixed(3)} · resto ${(s2 / n).toFixed(3)} mV; estacionario con ⟨g⟩ ${gm.toFixed(4)} nS en el resto: ${u1.toFixed(3)} · ${u2.toFixed(3)} mV`) }
{ // (f) misma semilla → idéntico; otra semilla → distinto; (g) «dentro»: la media del voltaje no se mueve (≈ 0)
  const tr = sem => { const b = sinDisp({ escala_nS: 0.01, media: 'dentro', grupos: gruposRed(-121, 1), semilla: sem }), o = []; for (let q = 0; q < 3000; q++) { b.run(1); o.push(b.vZona(0)) } return o }
  const a = tr(7), c = tr(7), d = tr(8)
  ok(a.every((v, k) => Object.is(v, c[k])) && !a.every((v, k) => v === d[k]), 'semilla 7 dos veces: idéntico; semilla 8: distinto')
  // media del voltaje con «dentro», 30 s: debe ser ≈ 0 dentro de su error estadístico (medias por bloques de 1 s) + 0,1 mV (efecto de 2.º orden: correlación de g con V)
  const b = sinDisp({ escala_nS: 0.01, media: 'dentro', grupos: gruposRed(-121, 1), semilla: 9 }); b.run(500); const bl = []
  for (let k = 0; k < 30; k++) { let sm = 0; for (let q = 0; q < 1000; q++) { b.run(1); sm += b.vZona(0) - V0 } bl.push(sm / 1000) }
  const mb = bl.reduce((x, y) => x + y, 0) / bl.length, se = Math.sqrt(bl.reduce((x, y) => x + (y - mb) ** 2, 0) / (bl.length - 1) / bl.length)
  ok(Math.abs(mb) < 3 * se + 0.1, `media del voltaje con «dentro» en 30 s: ${mb.toFixed(3)} ± ${se.toFixed(3)} mV sobre el reposo (≈ 0)`) }
{ // (h) con soma aparte la copia del soma recibe lo mismo (sin disparos, van juntos); (i) en serie con segmento funciona
  const b = sinDisp({ escala_nS: 0.01, media: 'añadida', grupos: gruposRed(-74, 2) }, { disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]) } }); let d = 0
  for (let q = 0; q < 3000; q++) { b.run(1); if (q > 500) d = Math.max(d, Math.abs(b.v(0) - b.vZona(0))) }
  ok(d < 0.05, `soma aparte: diferencia máxima soma − zona ${d.toFixed(4)} mV`)
  const bs = sinDisp({ escala_nS: 0.01, media: 'dentro', grupos: gruposRed(-74, 2) }, { segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true } }); let mx = 0
  for (let q = 0; q < 3000; q++) { bs.run(1); mx = Math.max(mx, Math.abs(bs.vSeg(0) - V0)) }
  ok(mx > 0.1 && mx < 30, `en serie con segmento: el segmento se mueve con la red (máx ${mx.toFixed(2)} mV)`) }
m = lanza(() => sinDisp({ escala_nS: 0.01, grupos: gruposRed(-74, 2) })); ok(!!m, 'sin «media» → ' + m)
m = lanza(() => createBrainReal({ R: [R], C: [C], V0: [V0], dist: [23] }, null, { adapt: { A: { nS: [3.97] } }, entradaRed: { neuronas: [0], semilla: 1, escala_nS: 0.01, media: 'dentro', grupos: gruposRed(-74, 2) } })); ok(!!m, 'neurona de una parte → ' + m)

console.log('(22) H12 (ronda 6): sodio persistente P (A = P + (1 − P)·h·s, PLAN §12.37), C.suelo retirado, y pieza D en corriente (pA)')
{ const viejo = require('./flybrain-real.js.2a173a72')
  const cfg = { dt: 0.05, adapt: { EK: -97.9, A: { nS: [3.97] }, E: { nS: [0.5535] }, C: { c: [1.35], tauEntrada: 3580 }, D: { gamma: [0.07] }, F: { ka: [5.5], p: 0.1 } }, disparo: { tRef: new Float32Array([0]), huella: new Float32Array([1.5]), bajon: new Float32Array([4.6]) } }
  const tr = mod => { const b = mod.createBrainReal(mem(23), null, cfg), o = []; b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 4000; q++) { b.setCurrent(0, 60 + 20 * Math.sin(q / 30)); b.run(1); o.push(b.v(0), b.adaptacion(0).subeUmbral_mV, b.adaptacion(0).bomba_mV) } return o }
  const a = tr(viejo), c = tr({ createBrainReal }), ig = a.length === c.length && a.every((v, k) => Object.is(v, c[k]))
  ok(ig, `sin sodioPersistente: idéntico bit a bit a 2a173a72 (${a.filter(v => v === -1).length} disparos, con C, D y F)`) }
{ // F con suelo pF 0,10 (lo de siempre) frente a sodioPersistente 0,10 con F sin suelo y sin C: matemáticamente lo mismo (solo redondeo)
  const tr = ad => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: ad }), ts = [], o = []; b.onSpike((n, t) => ts.push(t)); for (let q = 0; q < 4000; q++) { b.setCurrent(0, 60 + 20 * Math.sin(q / 30)); b.run(1); o.push(b.v(0), b.umbralEfectivo(0).total_mV) } return { ts, o } }
  const a = tr({ A: { nS: [3.97] }, F: { ka: [5.5], p: 0.1 } }), c = tr({ A: { nS: [3.97] }, F: { ka: [5.5], p: 0 }, sodioPersistente: 0.1 }); let d = 0, dt_ = 0
  a.o.forEach((v, k) => { d = Math.max(d, Math.abs(v - c.o[k])) }); a.ts.forEach((t, k) => { dt_ = Math.max(dt_, Math.abs(t - c.ts[k])) })
  ok(a.ts.length === c.ts.length && dt_ === 0 && d < 1e-6, `F pF 0,10 frente a P 0,10 con F sin suelo: ${a.ts.length} / ${c.ts.length} disparos en los mismos instantes; diferencia máxima de voltaje y umbral ${d.toExponential(1)} (redondeo)`) }
const h0 = v => 1 / (1 + Math.exp((v + 41.4) / 4.8))
for (const [nom, Cop] of [['Wang (−44,5/5,6)', { c: [1], curva: 'absoluta', ka: 5.5, tauEntrada: 3580 }], ['DUM (−70/10,5)', { c: [1], curva: 'absoluta', vHalf: -70, k: 10.5, ka: 5.5, tauEntrada: 860 }]])
  for (const P of [0.015, 0.10, 0.205, 0.25]) {   // equilibrio a voltaje fijo (sin disparos): total = −ka·ln((P + (1 − P)·h·s)/(P + (1 − P)·h(V0)·s(V0)))
    const b = createBrainReal(mem(), null, { dt: 0.05, adapt: { C: Cop, F: { ka: [5.5], p: 0 }, sodioPersistente: P } }); b.setCurrent(0, 25); b.run(40000)
    const v = b.vZona(0), vh = Cop.vHalf ?? -44.5, k = Cop.k ?? 5.6, sinf = u => 1 / (1 + Math.exp((u - vh) / k)), hs = Math.min(h0(v), h0(V0)) * Math.min(sinf(v), sinf(V0))
    const esp = -5.5 * Math.log((P + (1 - P) * hs) / (P + (1 - P) * h0(V0) * sinf(V0))), u = b.umbralEfectivo(0), got = u.subeF_mV + u.subeC_mV
    ok(Math.abs(got - esp) < 1e-3, `C ${nom}, P ${P}: a ${v.toFixed(2)} mV subida total ${got.toFixed(4)} (F ${u.subeF_mV.toFixed(3)} + C ${u.subeC_mV.toFixed(3)}) · fórmula ${esp.toFixed(4)} mV`) }
{ // las τ de h y s no cambian: el producto h·s recuperado de la subida con P 0,205 es el mismo que con P 0 en cada ms (sin disparos: entrada 6 s y recuperación 6 s)
  const tr = P => { const b = createBrainReal(mem(), null, { dt: 0.05, adapt: { C: { c: [1], curva: 'absoluta', ka: 5.5, tauEntrada: 3580 }, F: { ka: [5.5], p: 0 }, sodioPersistente: P } }), o = []
    for (let q = 0; q < 12000; q++) { b.setCurrent(0, q < 6000 ? 30 : 0); b.run(1); const u = b.umbralEfectivo(0); o.push(u.subeF_mV + u.subeC_mV) } return o }
  const sr = 1 / (1 + Math.exp((V0 + 44.5) / 5.6)), Ar = P => P + (1 - P) * h0(V0) * sr, a = tr(0), c = tr(0.205); let d = 0
  a.forEach((x, k) => { const hs0 = Math.exp(-x / 5.5) * Ar(0), hsP = (Math.exp(-c[k] / 5.5) * Ar(0.205) - 0.205) / (1 - 0.205); d = Math.max(d, Math.abs(hs0 - hsP)) })
  ok(d < 1e-6, `h·s con P 0,205 = h·s con P 0 en cada ms de 12 s (diferencia máxima ${d.toExponential(1)}): entrada y recuperación intactas`) }
m = lanza(() => createBrainReal(mem(), null, { adapt: { C: { c: [1], suelo: 0.2 } } })); ok(!!m, 'C.suelo (retirado) → ' + m)
m = lanza(() => createBrainReal(mem(), null, { adapt: { F: { ka: [5.5], p: 0.1 }, sodioPersistente: 0.2 } })); ok(!!m, 'P con F.p 0,1 → ' + m)
{ // D en pA: con pA = gamma·1000/R da lo mismo que gamma (salvo redondeo de Float32); y la corriente de bomba en pA cumple Imax_pA·n/(n + Imax_pA/pA) sea cual sea R
  const tr = D => { const b = createBrainReal(mem(23), null, { dt: 0.05, adapt: { D } }), ts = [], o = []; b.onSpike((n, t) => ts.push(t)); for (let q = 0; q < 3000; q++) { b.setCurrent(0, 60); b.run(1); o.push(b.adaptacion(0).bomba_mV) } return { ts, o, b } }
  const a = tr({ gamma: [0.07], Imax: 15 }), c = tr({ pA: [0.07 * 1000 / R], Imax_pA: 15 * 1000 / R }); let d = 0; a.o.forEach((x, k) => { d = Math.max(d, Math.abs(x - c.o[k])) })
  ok(a.ts.length === c.ts.length && d < 1e-4, `D pA ${(0.07 * 1000 / R).toFixed(4)} pA/disparo (= 0,07 mV con R ${R}): ${a.ts.length} / ${c.ts.length} disparos; diferencia de bomba ${d.toExponential(1)} mV`)
  for (const Rx of [300, 630, 1200]) { const b = createBrainReal({ R: [Rx], C: [C], C2: [C2], tau: [TAU], V0: [V0], dist: [23] }, null, { dt: 0.05, adapt: { D: { pA: [0.2], Imax_pA: 20 } } }); b.setCurrent(0, 80 * 630 / Rx); b.run(2000)
    const ad = b.adaptacion(0), I = ad.bomba_mV * 1000 / Rx, esp = 20 * ad.sodio / (ad.sodio + 20 / 0.2)
    ok(Math.abs(I - esp) < 1e-6 * esp + 1e-9, `R ${Rx} MΩ: bomba ${I.toFixed(4)} pA = Imax_pA·n/(n + Imax_pA/pA) ${esp.toFixed(4)} pA (n ${ad.sodio.toFixed(2)})`) } }

console.log('(23) H13 (ronda 7): corriente persistente de sodio NaP en el segmento en serie, con la s de C; dentro de rTotal')
const segS = { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true, referencia: 'cercana' }, sinSoma = { tRef: new Float32Array([0]), huella: new Float32Array([-1]), bajon: new Float32Array([4.6]) }
const NAP = g => ({ g_nS: g, Vhalf: -48.8, k: 3.7, ENa: 47 }), Cw = { c: [1], curva: 'absoluta', ka: 5.5, tauEntrada: 3580 }, Cd = { c: [1], curva: 'absoluta', vHalf: -70, k: 10.5, ka: 5.5, tauEntrada: 2330 }
{ // apagada = f830af8f bit a bit (segmento en serie, C, F, rTotal por protocolo con B)
  const viejo = require('./flybrain-real.js.f830af8f'), cfg = { dt: 0.05, adapt: { EK: -97.9, B: { nS: [0.125] }, E: { nS: [0.5535] }, C: Cw, F: { ka: [5.5], p: 0.205 } }, segmento: segS, disparo: sinSoma, rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: 50 } }
  const tr = mod => { const b = mod.createBrainReal(mem(23), null, cfg), o = [b.rTotal(0).R, b.rTotal(0).Rsello]; b.onSpike((n, t) => o.push(-1, t)); for (let q = 0; q < 3000; q++) { b.setCurrent(0, 60 + 1000 * (0 - b.v(0)) / b.rTotal(0).Rsello); b.run(1); o.push(b.v(0), b.vSeg(0)) } return o }
  const a = tr({ createBrainReal }), c = tr(viejo), ig = a.length === c.length && a.every((v, k) => Object.is(v, c[k])); ok(ig, `apagada: idéntica a f830af8f bit a bit (R pasiva ${a[0].toFixed(2)}, ${a.filter(v => v === -1).length} disparos)`) }
for (const [cn, Cop, sv] of [['Wang', Cw, [-44.5, 5.6]], ['DUM', Cd, [-70, 10.5]]]) for (const Iinj of [5, 25]) {   // fórmula de la corriente en equilibrio a voltaje fijo (sin disparos)
  const b = createBrainReal(mem(), null, { dt: 0.05, adapt: { C: Cop, F: { ka: [5.5], p: 0.205 } }, segmento: segS, disparo: sinSoma, NaP: NAP(0.45) }); b.setCurrent(0, Iinj); b.run(40000)
  const v = b.vSeg(0), m = 1 / (1 + Math.exp((-48.8 - v) / 3.7)), si = u => Math.min(1, 1 / (1 + Math.exp((u - sv[0]) / sv[1]))), sR = si(V0), sE = Math.min(si(v), sR) * 1
  const I0 = 0.45 * (1 / (1 + Math.exp((-48.8 - V0) / 3.7))) * sR * (V0 - 47), Iesp = -(0.45 * m * sE * (v - 47) - I0), np = b.NaP(0)
  ok(Math.abs(np.s - sE) < 1e-4 && Math.abs(np.I_pA - Iesp) < 1e-3, `${cn}, ${Iinj} pA: segmento ${v.toFixed(2)} mV · m ${np.m.toFixed(4)} · s ${np.s.toFixed(4)} (s∞ ${sE.toFixed(4)}) · I_NaP ${np.I_pA.toFixed(3)} pA (entrada, sobre el reposo) = fórmula ${Iesp.toFixed(3)}`) }
for (const [cn, Cop] of [['Wang 3,58 s', Cw], ['DUM 2,33 s', Cd]]) {   // rTotal con la NaP dentro: protocolo → V antes −45,3 y ΔV 21,75
  const b = createBrainReal(mem(), null, { dt: 0.05, adapt: { EK: -97.9, E: { nS: [0.5535] }, C: Cop, F: { ka: [5.5], p: 0.205 } }, segmento: segS, disparo: sinSoma, NaP: NAP(0.45), rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: 50 } }), r = b.rTotal(0)
  const [vb, dv] = protocolo(b, r.Rsello, 50)
  ok(Math.abs(vb + 45.3) < 0.01 && Math.abs(dv - 21.75) < 0.01, `rTotal con NaP 0,45 nS, s ${cn}: R pasiva ${r.R.toFixed(1)} · sello ${r.Rsello.toFixed(1)} MΩ (${r.protocoloRT.iteraciones} it.) → V antes ${vb.toFixed(4)} · ΔV ${dv.toFixed(4)} mV`) }
m = lanza(() => createBrainReal(mem(), null, { dt: 0.05, adapt: { EK: -97.9, E: { nS: [0.5535] }, C: Cw, F: { ka: [5.5], p: 0.205 } }, segmento: segS, disparo: sinSoma, NaP: NAP(5), rTotal: { Vantes: -45.3, dV: 21.75, Ipaso: 50, medida: 'estacionario' } }))
ok(!!m, 'NaP 5 nS: estado sostenido en −45,3 inestable o sin sello posible → ' + m)
{ const tr = dt => { const b = createBrainReal(mem(), null, { dt, adapt: { C: Cw, F: { ka: [5.5], p: 0.205 } }, segmento: segS, disparo: sinSoma, NaP: NAP(0.45) }), o = []; for (let q = 0; q < 3000; q++) { b.setCurrent(0, 20 + 15 * Math.sin(q / 200)); b.run(1); o.push(b.vSeg(0)) } return o }
  const a = tr(0.05), c = tr(0.01); let d = 0; a.forEach((v, k) => { d = Math.max(d, Math.abs(v - c[k])) }); ok(d < 0.01, `NaP, paso de tiempo 0,05 frente a 0,01 ms (sin disparos; m∞ a mitad de paso): diferencia máxima ${d.toFixed(4)} mV`) }
m = lanza(() => createBrainReal(mem(), null, { adapt: { C: { c: [1.35] }, F: { ka: [5.5], p: 0.205 } }, segmento: segS, disparo: sinSoma, NaP: NAP(0.45) })); ok(!!m, 'NaP con C «uso» → ' + m)
m = lanza(() => createBrainReal(mem(), null, { adapt: { C: Cw, F: { ka: [5.5], p: 0.205 } }, NaP: NAP(0.45) })); ok(!!m, 'NaP sin segmento → ' + m)
m = lanza(() => createBrainReal(mem(), null, { adapt: { C: Cw, F: { ka: [5.5], p: 0 }, sodioPersistente: 0.2 }, segmento: segS, disparo: sinSoma, NaP: NAP(0.45) })); ok(!!m, 'NaP con sodioPersistente → ' + m)

console.log(mal ? `PRUEBA_SEGMENTO_FALLA (${mal})` : 'PRUEBA_SEGMENTO_OK')
