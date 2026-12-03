// banco/m2/a4_bateria.js — COPIA de al_noche/replicas.js (sha256 en la salida; el original solo se LEE) para correr la batería
// de validación de la red (A4, MISION §1.1; informes/red-validacion-actual.md §4, medidas 7–10) en el PC por la cola.
// Técnico, 26/11/2026, tanda 1 (encargo del ingeniero y del director). Cambios frente al original, y NADA más:
//   1. Rutas: motor = motor2/flybrain-real.js (MOTOR=… lo cambia); clasificación, neuronas y opciones_al.js de motor2/datos_red/;
//      tablas .gz de lab/motor/ (solo lectura). Diagnósticos que leen fuera del espejo del PC (CONECTOMA=todas|ln, AL_SIGNOS,
//      AL_5HT_ACH, AL_TERMO, ESP=medida, AL_MUDAS, AL_GLU_AZAR) apuntan a sus rutas originales y solo funcionan en el servidor.
//   2. GANCHO DE CANDIDATO (apagado por defecto), el mismo que entrega/full-v2/integrar.js: CANDIDATO=<carpeta con full.js +
//      parametros.json> [FULL_TIPOS=ab|b] [SEMILLA=n]. Se aplica en cada crear() tras AL.aplicar(o), solo a las Full, y se
//      comprueba que no toca otras neuronas. Sin CANDIDATO (ni SEMILLA) el cálculo es el del original (prueba de igualdad).
//   3. Salida: banco/resultados/a4_<SUF>_<CORRIDA>.json (nombre único) en vez de al_noche/replicas_<SUF>.json.
// Uso: banco/turno.sh banco/m2/a4_bateria.js FASES=RTAPL SUF=prueba [CANDIDATO=entrega/full-v2/candidatos/fase1]
// Igualdad: FASES=RAP sin candidato → mismo texto que al_noche/ret_1_fijo.log (salvo los segundos de cálculo).
// ---- cabecera del original ----
// al_noche/replicas.js (17/11/2026, Fable). RÉPLICAS FIELES de los experimentos medidos del lóbulo antenal AISLADO (receptores del olfato, PN y LN), para la
// BATERÍA (sustituyen a las pruebas «Olsen A» y «Olsen B» de sentidos/lobulo.js, que no replicaban bien el experimento: lecturas-fable-16nov-al/RESUMEN.md §3.0).
// Es al_dinamica/diag_al.js pasado al MOTOR DE USO (lab/motor/flybrain-real.js) y con las piezas APLICADAS del lóbulo (al_noche/opciones_al.js). SOLO MIDE.
// Versión I, sin parches (sinapsis inhibidora nueva). Fases (FASES=RTAPL):
//   R reposo (por glomérulo) · T reposo en el tiempo y CORRELACIÓN entre PN (Kazama y Wilson 2009) · A freno lateral y su recuperación (Olsen y Wilson 2008 Fig. 3c)
//   P olor privado (Olsen, Bhandawat y Wilson 2010 Fig. 1) · L privado + público (Olsen 2010 Fig. 2–3)
// Variables: CONECTOMA=todas · SINPRE=1 · SINELEC=1 · VCONPRE=1 · SINGABAB=1 · SINLN=1 · CANS=nagel · PGLO=VM7d,DM1 · SINELNPN=1 (quita en memoria la química LN(+)→PN)
//   ESP=medida|modelo (tabla de diagnóstico de ayer / 8 Hz) · SUF=nombre (replicas_<SUF>.json) · y los interruptores de al_noche/opciones_al.js (AL_SIN_…=1) para apagar cada pieza aplicada.
'use strict'
const fs = require('fs'), zlib = require('zlib'), path = require('path'), F0 = '~/jarvis-hud/fly/fusion', ML = '~/jarvis-hud/lab/motor/', SAL = path.join(F0, 'salida') + '/'
const EQ = path.join(__dirname, '..', '..'), DR = path.join(EQ, 'motor2', 'datos_red') + '/', ALN = path.join(F0, 'al_noche')   // copia (técnico)
const H = require(path.join(EQ, 'banco', 'huella.js'))   // misión 3 (0.2): huella de código, datos y entorno
const { createBrainReal, leerMembrana, leerAdapt } = require(process.env.MOTOR || path.join(EQ, 'motor2', 'flybrain-real.js')), ab = f => { const b = zlib.gunzipSync(fs.readFileSync(f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }
const ENV = process.env, FASES = ENV.FASES || 'RTAPL', SUF = ENV.SUF || 'base'
// DIAGNÓSTICO (19/11, réplica de Liu 2015 aprobada por Alberto): SININH=1 → sin NINGUNA inhibición (como picrotoxina + CGP54626: GABA-A, GluCl y GABA-B):
//   pesos negativos a 0, sin freno presináptico y sin GABA_B. AL_TERMO=1 → añade los receptores de temperatura y humedad (TRN_VP*, HRN_VP*) como receptores
//   (clase 1, tabla aparte fly/fusion/termo/entrada-termo.bin.gz) con espontánea por grupo ⚪ (AL_TERMO_HZ='{"VP3a":30,…}'); fase Z = reposo de su circuito.
// SININH (corregido 19/11 19:50): NO apaga el freno presináptico entero (eso quitaba también el aislamiento de los receptores, que entonces se excitaban por
//   sinapsis); lo deja en su techo sin GABA: factor fijo 4,6 = ref/minLN (regla de Nagel 2015; «el techo al quitar la inhibición es 4,6»).
if (ENV.SININH) { ENV.SINGABAB = '1' }
const partir = l => { if (!l.includes('"')) return l.split(','); const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = '' } else c += ch } o.push(c); return o }
const clase = new Map(); { const t = zlib.gunzipSync(fs.readFileSync(DR + 'classification-fafb-v783.csv.gz')).toString().split('\n'), h = t[0].split(','); for (let k = 1; k < t.length; k++) { const c = t[k].split(','); clase.set(c[h.indexOf('root_id')], c[h.indexOf('class')]) } }
const filas = zlib.gunzipSync(fs.readFileSync(DR + 'neuronas_fusion.csv.gz')).toString().trim().split('\n'), h = filas[0].split(','), cl = [], tx = [], tp = []
for (let k = 1; k < filas.length; k++) { const c = partir(filas[k]); cl[+c[h.indexOf('indice')]] = clase.get(c[h.indexOf('root_id_fafb')]) || ''; tx[+c[h.indexOf('indice')]] = c[h.indexOf('transmisor')]; tp[+c[h.indexOf('indice')]] = c[h.indexOf('tipo')] }
const TERMO = new Set(); if (ENV.AL_TERMO) tp.forEach((t, i) => { if (/^"?(TRN|HRN)_VP/.test(t || '')) TERMO.add(i) })
const sub = []; cl.forEach((c, i) => { if (c === 'olfactory' || c === 'ALPN' || c === 'ALLN' || TERMO.has(i)) sub.push(i) }); const pos = new Map(sub.map((i, k) => [i, k])), n = sub.length
const con = ab(ENV.CONECTOMA === 'todas' || ENV.CONECTOMA === 'ln' ? SAL + 'conectoma-fusion-todas.bin.gz' : ML + 'conectoma-fusion.bin.gz'), u = new Uint32Array(con, 0, 3), N = u[1], RP = new Uint32Array(con, 12, N + 1), PO = new Uint32Array(con, 12 + (N + 1) * 4, u[2]), W = new Int16Array(con, 12 + (N + 1) * 4 + u[2] * 4, u[2])
// DIAGNÓSTICO (19/11, pedido por Alberto): CONECTOMA=ln → conexiones que tocan una LN (sale o llega a una ALLN) del conectoma COMPLETO; el resto, del de uso (≥ 5).
const U2 = ENV.CONECTOMA === 'ln' ? (() => { const c = ab(ML + 'conectoma-fusion.bin.gz'), v = new Uint32Array(c, 0, 3); return { RP: new Uint32Array(c, 12, v[1] + 1), PO: new Uint32Array(c, 12 + (v[1] + 1) * 4, v[2]), W: new Int16Array(c, 12 + (v[1] + 1) * 4 + v[2] * 4, v[2]) } })() : null
if (U2) { const tocaLN = (j, i) => cl[j] === 'ALLN' || cl[i] === 'ALLN', R2 = new Uint32Array(N + 1), P2 = [], W2 = []
  for (const j of sub) { R2[j] = P2.length; for (let e = RP[j]; e < RP[j + 1]; e++) if (tocaLN(j, PO[e])) { P2.push(PO[e]); W2.push(W[e]) } for (let e = U2.RP[j]; e < U2.RP[j + 1]; e++) if (!tocaLN(j, U2.PO[e])) { P2.push(U2.PO[e]); W2.push(U2.W[e]) } R2[j + 1] = P2.length }
  var RPx = R2, POx = Uint32Array.from(P2), Wx = Int16Array.from(W2) }
// DIAGNÓSTICOS DE SIGNO (19/11, aprobados por Alberto; apagados por defecto). Cambian el TRANSMISOR de algunas LN y rehacen sus sinapsis de salida con
//   el nº de sinapsis de FAFB (conectoma.bin.gz de Shiu; umbral ≥ 5 como el de uso, sin umbral con CONECTOMA=ln). Regla del modelo: LN excitadora → PN = 0.
//   AL_5HT_ACH=1      las 17 LN «serotonina» → acetilcolina (Eckstein 2024)
//   AL_SIGNOS=fable   propuesta de Fable (mosca-lecturas/LN-SIGNOS-FABLE.md): lLN1_bc, lLN1_a, lLN2T_e, lLN2P_a → GABA; lLN2X05 → GABA; lLN2X11 → ACh;
//                     v2LN30 «serotonina» → glutamato; lLN2X12 «serotonina» → ACh.   AL_SIGNOS=fable_inv: igual pero lLN2X05 → ACh y lLN2X11 → GABA.
const NTX = new Map()
if (ENV.AL_5HT_ACH) for (const j of sub) if (cl[j] === 'ALLN' && tx[j] === 'serotonin') NTX.set(j, 'acetylcholine')
if (ENV.AL_SIGNOS) { const inv = ENV.AL_SIGNOS === 'fable_inv', regla = { lLN1_bc: 'gaba', lLN1_a: 'gaba', lLN2T_e: 'gaba', lLN2P_a: 'gaba', lLN2X05: inv ? 'acetylcholine' : 'gaba', lLN2X11: inv ? 'gaba' : 'acetylcholine' }
  for (const j of sub) if (cl[j] === 'ALLN') { if (regla[tp[j]]) NTX.set(j, regla[tp[j]]); else if (tx[j] === 'serotonin') NTX.set(j, tp[j] === 'v2LN30' ? 'glutamate' : 'acetylcholine') } }
const CH = NTX.size ? (() => { const c = ab(path.join(F0, '..', 'conectoma.bin.gz')), v = new Uint32Array(c, 0, 3), rp = new Uint32Array(c, 12, v[1] + 1), po = new Uint32Array(c, 12 + (v[1] + 1) * 4, v[2]), ww = new Int16Array(c, 12 + (v[1] + 1) * 4 + v[2] * 4, v[2]), m = new Map(), umb = ENV.CONECTOMA === 'ln' ? 1 : 5
  const cuenta = {}; for (const [j, nt] of NTX) { cuenta[tp[j] + '→' + nt] = (cuenta[tp[j] + '→' + nt] || 0) + 1; const s = nt === 'acetylcholine' ? 1 : -1, q = []; for (let e = rp[j]; e < rp[j + 1]; e++) { const i = po[e], x = Math.abs(ww[e]); if (pos.has(i) && x >= umb) q.push(i, (s > 0 && cl[i] === 'ALPN') ? 0 : s * x) } m.set(j, q); tx[j] = nt }
  console.log('DIAGNÓSTICO de signo:', JSON.stringify(cuenta)); return m })() : null
const RP0 = RP, PO0 = PO, W0 = W; let nQuit = 0, sQuit = 0; const rowptr = new Uint32Array(n + 1), post = [], w = []; sub.forEach((j, k) => { if (CH && CH.has(j)) { const q = CH.get(j); for (let r = 0; r < q.length; r += 2) { post.push(pos.get(q[r])); w.push(q[r + 1]) } rowptr[k + 1] = post.length; return } const RP = U2 ? RPx : RP0, PO = U2 ? POx : PO0, W = U2 ? Wx : W0; for (let e = (U2 ? RP[j] : RP[j]); e < RP[j + 1]; e++) if (pos.has(PO[e])) { post.push(pos.get(PO[e])); const quita = ENV.SINELNPN && cl[j] === 'ALLN' && W[e] > 0 && cl[PO[e]] === 'ALPN'; if (quita) { nQuit++; sQuit += W[e] } w.push(quita ? 0 : W[e]) } rowptr[k + 1] = post.length })
const M = leerMembrana(ab(ML + 'membrana2-fusion.bin.gz')), A = leerAdapt(ab(ML + 'adapt-fusion.bin.gz')), sel = a => Float32Array.from(sub, i => a[i])
const ad = {}; for (const [k, v] of Object.entries(A)) { ad[k] = { ...v }; for (const q of ['rho', 'c', 'gamma']) if (v[q] && v[q].length) ad[k][q] = sel(v[q]) }
// AL_TERMO (corregido 19/11 19:45): los receptores termo/higro, como los del olfato, SIN adaptación A–E: la frecuencia pedida ya es la de reposo medida (adaptada).
if (TERMO.size) for (const v of Object.values(ad)) for (const q of ['rho', 'c', 'gamma']) if (v[q] && v[q].length) sub.forEach((i, k) => { if (TERMO.has(i)) v[q][k] = 0 })
if (ENV.SININH) { let q0 = 0; for (let q = 0; q < w.length; q++) if (w[q] < 0) { w[q] = 0; q0++ } console.log('DIAGNÓSTICO SININH: conexiones inhibidoras puestas a 0:', q0) }
// DIAGNÓSTICO (19/11, aprobado por Alberto: «sacar la fuerza receptor→LN por métodos numéricos»): AL_K_ORNLN=k multiplica por k la fuerza de TODAS las
//   sinapsis receptor → LN (olfato y, con AL_TERMO, temperatura/humedad); el resto igual. Con la opción, los pesos pasan a decimales (Float32) para no redondear.
if (ENV.AL_K_ORNLN) { const kf = +ENV.AL_K_ORNLN; let ne = 0; for (let kk = 0; kk < n; kk++) { const j = sub[kk]; if (cl[j] !== 'olfactory' && !TERMO.has(j)) continue; for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) if (cl[sub[post[e]]] === 'ALLN') { w[e] *= kf; ne++ } } console.log('DIAGNÓSTICO AL_K_ORNLN: sinapsis receptor→LN ×', kf, '· conexiones', ne) }
// REGLA DE KAZAMA (20/11, aprobada por Alberto para probarla en Liu): AL_KAZAMA=termo|todas → cada pareja receptor→PN (termo/higro, o todas) se escala
//   para que UN disparo con la sinapsis descansada deje 6,2 mV en la PN 🟢 (Kazama y Wilson 2008 Fig. 4B: 6,19 ± 0,45 mV, igual en DM6, VM2, DL5, DM4).
//   ⚪ extender la regla a temperatura/humedad. Voltaje calculado con la membrana de uso de la PN (dos partes) y la forma de la corriente del motor.
if (ENV.AL_KAZAMA) { const OBJ = 6.2, FL = 0.06 / 0.28, dt0 = 0.02, nt = Math.round(300 / dt0), kern = (ts, tc) => { const f = new Float64Array(nt); let mx = 0; for (let q = 0; q < nt; q++) { const t = q * dt0; f[q] = Math.exp(-t / tc) - Math.exp(-t / ts); if (f[q] > mx) mx = f[q] } return f.map(x => x / mx) }
  const k3 = kern(1, 3), k28 = kern(1, 28), Iu = k3.map((x, q) => (1 - FL) * x + FL * k28[q])
  const picoPorPa = i => { const c = M.C[i], c2 = M.C2 ? M.C2[i] : 0, tau = M.tau ? M.tau[i] : 0, rin = M.R[i]; let v1 = 0, v2 = 0, vm = 0, gc = 0; if (c2 > 0) { const x = 1000 / rin - c / tau; gc = x * (c2 / tau) / (c2 / tau - x) }
    for (let q = 0; q < nt; q++) { if (c2 > 0) { const d1 = (-(c / tau) * v1 + gc * (v2 - v1) + Iu[q]) / c, d2 = (-(c2 / tau) * v2 + gc * (v1 - v2)) / c2; v1 += dt0 * d1; v2 += dt0 * d2 } else v1 += dt0 * (-v1 / (rin * c / 1000) + Iu[q] / c); if (v1 > vm) vm = v1 } return vm }
  const cache = new Map(), g = k => { if (!cache.has(k)) cache.set(k, picoPorPa(sub[k])); return cache.get(k) }, todas = ENV.AL_KAZAMA === 'todas', porTipo = {}
  // 20/11 01:45 (aprobado por Alberto): AL_KAZAMA=termo_principal → solo la pareja PRINCIPAL de cada PN: los receptores del TIPO que más sinapsis le da
  //   (lo que midió Kazama: la PN y los receptores de su glomérulo). Las demás parejas se quedan como están.
  const principal = new Map(); if (/principal/.test(ENV.AL_KAZAMA)) { const suma = new Map(); for (let kk = 0; kk < n; kk++) { const j = sub[kk]; if (!(TERMO.has(j) || cl[j] === 'olfactory')) continue; for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) { const k = post[e]; if (cl[sub[k]] !== 'ALPN' || !(w[e] > 0)) continue; const m = suma.get(k) || new Map(); m.set(tp[j], (m.get(tp[j]) || 0) + w[e]); suma.set(k, m) } }
    for (const [k, m] of suma) principal.set(k, [...m].sort((x, y) => y[1] - x[1])[0][0]) }
  let ne = 0; for (let kk = 0; kk < n; kk++) { const j = sub[kk]; if (!(TERMO.has(j) || (todas && cl[j] === 'olfactory'))) continue
    for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) { const k = post[e]; if (cl[sub[k]] !== 'ALPN' || !(w[e] > 0)) continue; if (principal.size && principal.get(k) !== tp[j]) continue; const u = w[e] * 0.99 * g(k), f = OBJ / u, t = String(tp[sub[k]]).replace(/"/g, '')
      ;(porTipo[t] = porTipo[t] || []).push([u, f]); w[e] *= f; ne++ } }
  console.log(`DIAGNÓSTICO AL_KAZAMA=${ENV.AL_KAZAMA}: parejas receptor→PN escaladas a ${OBJ} mV: ${ne}`)
  for (const [t, L] of Object.entries(porTipo).sort()) { const u = L.map(x => x[0]).sort((a, b) => a - b), f = L.map(x => x[1]).sort((a, b) => a - b), m = a => a[a.length >> 1]; console.log(`    ${t.padEnd(24)} parejas ${String(L.length).padStart(4)} · voltaje de un disparo antes: mediana ${m(u).toFixed(1)} mV (${u[0].toFixed(1)}–${u[u.length - 1].toFixed(1)}) · factor mediana ${m(f).toFixed(2)}`) }
  // comprobación de la fórmula (sin cambiar nada): voltaje de un disparo en las PN de Kazama con los pesos ORIGINALES (medido 5,2–7,3 mV)
  const chk = {}; for (let kk = 0; kk < n; kk++) if (cl[sub[kk]] === 'olfactory') for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) { const t = String(tp[sub[post[e]]]).replace(/"/g, ''); if (/^(DM6|VM2|DL5|DM4)_adPN$/.test(t) && w[e] > 0) (chk[t] = chk[t] || []).push(w[e] * 0.99 * g(post[e])) }
  console.log('    comprobación (pesos originales del olfato; medido 🟢/🟡 Kazama 2008 Fig. 4B 5,2–7,3 mV): ' + Object.entries(chk).map(([t, x]) => { x.sort((a, b) => a - b); return `${t} ${x[x.length >> 1].toFixed(1)} mV` }).join(' · ')) }
const E = ab(ML + 'entrada-fusion.bin.gz'), dv = new DataView(E), ne = dv.getUint32(4, true), nf = dv.getUint32(8, true), Ef = new Float32Array(E.slice(20, 20 + 4 * nf)), Ei = new Int32Array(E.slice(20 + 4 * nf, 20 + 4 * nf + 4 * ne)), EI = new Float32Array(E.slice(20 + 4 * nf + 4 * ne))
const orn = sub.filter(i => cl[i] === 'olfactory' && Ei.includes(i)), fila = new Map([...Ei].map((i, r) => [i, r]))
const entrada = { dt: 0.1, ruido: 1.5, f: [...Ef], idx: orn.map(i => pos.get(i)), I: orn.flatMap(i => [...EI.slice(fila.get(i) * nf, fila.get(i) * nf + nf)]) }
const grupoT = i => { const m = /^"?(?:TRN|HRN)_(VP[0-9][a-z]?)/.exec(tp[i] || ''); return m ? m[1] : null }
const HZT = Object.assign({ VP3a: 30, VP2: 12, VP3b: 30, VP1l: 2, VP1d: 10, VP4: 0, VP5: 0, VP1m: 0 }, ENV.AL_TERMO_HZ ? JSON.parse(ENV.AL_TERMO_HZ) : {})
if (TERMO.size) { const T = ab(path.join(F0, 'termo', 'entrada-termo.bin.gz')), tv = new DataView(T), tn = tv.getUint32(4, true), tf = tv.getUint32(8, true), Tf = new Float32Array(T.slice(20, 20 + 4 * tf)), Ti = new Int32Array(T.slice(20 + 4 * tf, 20 + 4 * tf + 4 * tn)), TI = new Float32Array(T.slice(20 + 4 * tf + 4 * tn))
  if (tf !== nf || Tf.some((x, q) => x !== Ef[q])) throw new Error('AL_TERMO: frecuencias de la tabla distintas')
  Ti.forEach((i, r) => { if (pos.has(i)) { entrada.idx.push(pos.get(i)); entrada.I.push(...TI.slice(r * nf, r * nf + nf)) } })
  console.log('DIAGNÓSTICO AL_TERMO: receptores termo/higro añadidos', TERMO.size, '· en la tabla', Ti.length, '· Hz por grupo ⚪', JSON.stringify(HZT)) }
const glo = k => { const t = tp[sub[k]] || ''; return cl[sub[k]] === 'olfactory' ? t.replace(/^"?ORN_/, '') : t.replace(/^"/, '').split('_')[0] }
// disparo espontáneo de los receptores
const esp = require(ML + 'espontanea-fusion.json'), espSub = { idx: [], hz: [] }; esp.idx.forEach((i, k) => { if (pos.has(i)) { espSub.idx.push(pos.get(i)); espSub.hz.push(esp.hz[k]) } })
const sfrG = {}; if (ENV.ESP === 'modelo') espSub.hz = espSub.idx.map((k, q) => (glo(k) === 'DM4' ? 3.44 : 8)); if (ENV.ESP === 'medida') { const T = require(path.join(F0, 'al_dinamica', 'sfr_por_glomerulo.json')), cand = {}
  for (const [rec, o] of Object.entries(T)) { if (!o.best || !o.glo || o.glo === '?' || o.glo.includes('+')) continue; for (const g of (o.glo === 'DL2d/v' ? ['DL2d', 'DL2v'] : [o.glo])) (cand[g] = cand[g] || []).push({ rec, src: o.best[0], hz: o.best[1] }) }
  for (const [g, a] of Object.entries(cand)) { const wt = a.filter(x => /\.WT$/.test(x.src)); sfrG[g] = (wt.length ? wt : a)[0] }
  delete sfrG.DM4   // DM4: se deja el valor que ya usa el modelo, 3,44 ± 0,16 Hz 🟢 (Kazama y Wilson 2009, n = 11), más directo que la recopilación
  espSub.idx.forEach((k, q) => { const g = glo(k); if (sfrG[g]) espSub.hz[q] = sfrG[g].hz }) }
for (const i of TERMO) { const h = HZT[grupoT(i)] || 0; if (h > 0) { espSub.idx.push(pos.get(i)); espSub.hz.push(h) } }
const hzEsp = new Map(espSub.idx.map((k, q) => [k, espSub.hz[q]]))
const G = (() => { const b = ab(ML + 'electricas-fusion.bin.gz'), d = new DataView(b), m = d.getUint32(4, true), v = (T, k) => new T(b.slice(8 + 4 * m * k, 8 + 4 * m * (k + 1))), gi = v(Uint32Array, 0), gj = v(Uint32Array, 1), ga = v(Float32Array, 2), gb = v(Float32Array, 3), o = { i: [], j: [], gAlta: [], gBaja: [] }
  // DIAGNÓSTICO (19/11, aprobado por Alberto): AL_ELN=1 → quita las uniones eléctricas de eLN que tocan a una lLN1_bc (con los signos de Fable son de GABA; eLN = solo lLN2X03 + lLN2T_b/c)
  let quitadasELN = 0
  if (!ENV.SINELEC) for (let k = 0; k < m; k++) if (pos.has(gi[k]) && pos.has(gj[k])) { if (ENV.AL_ELN && (tp[gi[k]] === 'lLN1_bc' || tp[gj[k]] === 'lLN1_bc')) { quitadasELN++; continue } o.i.push(pos.get(gi[k])); o.j.push(pos.get(gj[k])); o.gAlta.push(ga[k]); o.gBaja.push(gb[k]) } if (ENV.AL_ELN) console.log('DIAGNÓSTICO AL_ELN: uniones eléctricas quitadas (tocan lLN1_bc)', quitadasELN, '· quedan', o.i.length); return o })()
const P = ab(ML + 'propia-fusion.bin.gz'), PN_ = new DataView(P).getUint32(4, true), PI = new Float32Array(P.slice(8, 8 + 4 * PN_)), PR = new Uint8Array(P, 8 + 4 * PN_, PN_)
const propia = { I: sel(PI), enResto: Uint8Array.from(sub, i => PR[i]) }
// DIAGNÓSTICO (19/11, aprobado por Alberto): AL_MUDAS=semilla → corriente CONSTANTE y AL AZAR (0,8–1,6 × la que lleva al umbral, dist/R) a las LN y PN que salen
//   MUDAS en reposo (replicas_ret_fijo.json) y reciben ≥ 10 % de su entrada de FUERA del lóbulo (termo/higrorreceptores, ALIN…, no simulados). No es realista:
//   solo mide si despertar esas neuronas cambia el resto. AL_MUDAS_FRAC cambia el 10 %.
if (ENV.AL_MUDAS) { const J = JSON.parse(fs.readFileSync(path.join(ALN, 'replicas_ret_fijo.json'))).reposo, lnK0 = [], pnK0 = []; sub.forEach((i, k) => { if (cl[i] === 'ALLN') lnK0.push(k); else if (cl[i] === 'ALPN') pnK0.push(k) })
  if (J.ln.length !== lnK0.length || J.pn.length !== pnK0.length) throw new Error('AL_MUDAS: orden distinto')
  const fuera = new Float64Array(n), dentro = new Float64Array(n); for (let j = 0; j < N; j++) { const d = pos.has(j); for (let e = RP0[j]; e < RP0[j + 1]; e++) if (pos.has(PO0[e])) (d ? dentro : fuera)[pos.get(PO0[e])] += Math.abs(W0[e]) }
  let x = (+ENV.AL_MUDAS >>> 0) || 1; const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296 }; for (let q = 0; q < 20; q++) rnd()
  const fr = +(ENV.AL_MUDAS_FRAC || 0.1), elegidas = []; [[lnK0, J.ln], [pnK0, J.pn]].forEach(([K, L]) => K.forEach((k, q) => { const f = fuera[k] / Math.max(1, fuera[k] + dentro[k]); if (L[q].hz === 0 && f >= fr) elegidas.push(k) }))
  for (const k of elegidas) { const i = sub[k]; propia.I[k] += (0.8 + 0.8 * rnd()) * 1000 * M.dist[i] / M.R[i] }
  console.log('DIAGNÓSTICO AL_MUDAS: neuronas estimuladas', elegidas.length, '(LN', elegidas.filter(k => cl[sub[k]] === 'ALLN').length, '· PN', elegidas.filter(k => cl[sub[k]] === 'ALPN').length, ')') }
// DIAGNÓSTICO (20/11, propuesto por Alberto): AL_GLU_AZAR=semilla → corriente CONSTANTE al azar (0,8–1,6 × la que lleva al umbral, dist/R) a las LN de
//   GLUTAMATO que salen mudas en reposo (replicas_ret_igual.json). Solo para ver si esas LN PODRÍAN frenar a las Full; no es realista ni se queda.
if (ENV.AL_GLU_AZAR) { const J = JSON.parse(fs.readFileSync(path.join(ALN, 'replicas_ret_igual.json'))).reposo.ln, lnK0 = []; sub.forEach((i, k) => { if (cl[i] === 'ALLN') lnK0.push(k) })
  if (J.length !== lnK0.length) throw new Error('AL_GLU_AZAR: orden distinto')
  let x = (+ENV.AL_GLU_AZAR >>> 0) || 1; const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296 }; for (let q = 0; q < 20; q++) rnd()
  let ng = 0; lnK0.forEach((k, q) => { if (J[q].hz === 0 && tx[sub[k]] === 'glutamate') { const i = sub[k]; propia.I[k] += (0.8 + 0.8 * rnd()) * 1000 * M.dist[i] / M.R[i]; ng++ } })
  console.log('DIAGNÓSTICO AL_GLU_AZAR: LN de glutamato mudas estimuladas', ng) }
const inhibicion = { ECl: Float32Array.from(sub, i => (cl[i] === 'ALPN' ? -65 : cl[i] === 'ALLN' ? -71 : -70)), gabaB: { pre: Uint8Array.from(sub, i => (tx[i] === 'gaba' ? 1 : 0)), post: Uint8Array.from(sub, i => (cl[i] === 'ALPN' && !ENV.SINGABAB ? 1 : 0)) } }
// piezas APLICADAS del lóbulo antenal (17/11): una sola lista para lobulo.js, la batería y estas réplicas
const AL = require(DR + 'opciones_al.js')({ sub, cl, tx, tp, pos, N, glo, completo: ENV.CONECTOMA === 'todas' }, ENV)
// FULL NUEVA (20/11, aprobada por Alberto; PRUEBAS-19-NOV.md pruebas 11–18): AL_FULL=1 → las 8 Full (lLN2F_a, lLN2F_b) con su membrana propia:
//   R 630 MΩ (Barth-Maron 2023 Fig. 3C corregida por la fuga 🟡/⚪) · reposo −63 · umbral −40 (distancia 23 🟡/⚪) · cable al máximo (τ = R × capacidad total, del
//   retraso de 200–300 ms 🟡) · corriente propia 0 (reposo medido −60/−62 🟡) · adaptación solo C (c = 4) y D; sin A, B, E · reinicio 6 mV bajo el umbral (opción
//   disparo.reinicio del motor). Soma aparte: el de siempre (huella 1,5 mV). ⚪ lLN2F_a sin datos propios: los mismos valores que lLN2F_b.
const FULLK = ENV.AL_FULL ? Array.from(sub).map((i, k) => (/^lLN2F_[ab]$/.test(tp[i]) ? k : -1)).filter(k => k >= 0) : []
if (FULLK.length) { for (const k of FULLK) { const i = sub[k], ct = M.C[i] + (M.C2 ? M.C2[i] : 0); M.R[i] = 630; M.V0[i] = -63; M.dist[i] = 23; if (M.tau) M.tau[i] = 630 * ct / 1000 * 0.995; propia.I[k] = 0
    for (const [m, q] of [['A', 'rho'], ['B', 'rho'], ['E', 'rho']]) if (ad[m] && ad[m][q] && ad[m][q].length) ad[m][q][k] = 0
    if (ad.C && ad.C.c && ad.C.c.length) ad.C.c[k] = 4 }
  console.log('DIAGNÓSTICO AL_FULL: Full con membrana propia', FULLK.length, '(R 630 · umbral −40 · τ al máximo · propia 0 · solo C 4 y D · reinicio 6 mV)') }
// ---- GANCHO DE CANDIDATO (técnico, 26/11/2026; mismo contrato que entrega/full-v2/integrar.js). Apagado por defecto. ----
const I = require(path.join(EQ, 'entrega', 'full-v2', 'integrar.js'))
const SHA_ORIG = (() => { try { return require('crypto').createHash('sha256').update(fs.readFileSync(path.join(ALN, 'replicas.js'))).digest('hex') } catch (e) { return 'no legible aquí' } })()
const CAND = ENV.CANDIDATO ? I.cargarCandidato(ENV.CANDIDATO) : null, FULL_TIPOS = ENV.FULL_TIPOS || 'ab'
if (!['ab', 'b'].includes(FULL_TIPOS)) throw new Error('FULL_TIPOS=ab|b')
let CAMBIOS_RED = null
/** Copia de las tablas de adaptación (el candidato no debe arrastrar cambios de un crear() al siguiente). */
function copiarAdapt(a) {
  const c = {}
  for (const [k, v] of Object.entries(a)) { c[k] = {}; for (const [q, x] of Object.entries(v)) c[k][q] = ArrayBuffer.isView(x) ? x.slice() : x }
  return c
}
/** Mete el candidato en las Full de esta red (o, mem) y comprueba que no toca otras neuronas. */
function enchufarCandidato(o, mem) {
  if (ENV.SEMILLA) o.seed = +ENV.SEMILLA
  if (ENV.CANS_LN_SUELO && o.cansancioLN) o.cansancioLN = { ...o.cansancioLN, suelo: +ENV.CANS_LN_SUELO }   // P2-62 (apagado sin la variable)
  if (ENV.CANS_LN_TAU && o.cansancioLN) o.cansancioLN = { ...o.cansancioLN, tau: +ENV.CANS_LN_TAU }   // P2-68 (por defecto 1566 ms)
  if (ENV.CANS_LN_F && o.cansancioLN) o.cansancioLN = { ...o.cansancioLN, f: +ENV.CANS_LN_F }   // P2-68 (por defecto 0,75)
  if (!CAND) return
  o.adapt = copiarAdapt(o.adapt)
  const todas = sub.map((i, k) => (/^"?lLN2F_[ab]"?$/.test(tp[i]) ? k : -1)).filter(k => k >= 0)
  const fullK = FULL_TIPOS === 'b' ? todas.filter(k => /lLN2F_b/.test(tp[sub[k]])) : todas
  const red = { n, fullK, k7178: pos.get(7178), membrana: mem, o, equipo: EQ, info: {} }
  const foto = I.fotoNoFull(red), antes = I.fotoOpciones(o)
  CAND.mod.configurar(red, CAND.par)
  CAMBIOS_RED = { opciones: I.comprobarSoloFull(red, foto, antes, fullK), info: red.info, fullK }
}
// SIN_CORTE_FULL=1 (P2-74): parejas de 1–4 sinapsis hacia las lLN2F_b (como integrar.js; apagado sin la variable)
if (ENV.SIN_CORTE_FULL === '1') console.log('SIN_CORTE_FULL: añadidas por destino y clase', JSON.stringify(I.anadirSinCorte(sub, pos, cl, rowptr, post, w)))
// K_LNEXC_FULL (P2-62, §C; ingeniero): multiplica por x los pesos de las LN EXCITADORAS (peso > 0) hacia las lLN2F_b. Apagado sin la variable.
if (ENV.K_LNEXC_FULL) { const kx = +ENV.K_LNEXC_FULL; let ne = 0
  for (let kk = 0; kk < n; kk++) { if (cl[sub[kk]] !== 'ALLN') continue
    for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) if (w[e] > 0 && /^"?lLN2F_b"?$/.test(tp[sub[post[e]]])) { w[e] *= kx; ne++ } }
  console.log('K_LNEXC_FULL: pesos LN excitadora → lLN2F_b ×', kx, '· conexiones', ne) }
const crear = () => { const o = { dt: 0.1, clases: Uint8Array.from(sub, i => (cl[i] === 'olfactory' || TERMO.has(i) ? 1 : cl[i] === 'ALPN' ? 2 : cl[i] === 'ALLN' ? 4 : 0)), electricas: G, adapt: ad, propia,
    presinaptica: ENV.SINPRE ? null : { tau: 25, ref: 4.6, suelo: 0.07, minLN: 1, excluir: Uint8Array.from(sub, i => (!ENV.VCONPRE && tp[i] === 'ORN_V' ? 1 : 0)) },
    parcheLNPN: 1, entrada, espontanea: espSub, cansancio: ENV.CANS || 'dos_poblaciones', cansancioLN: ENV.SINLN ? null : { f: 0.75, tau: 1566 }, inhibicion }
  AL.aplicar(o); if (FULLK.length) { if (!o.disparo) throw new Error('AL_FULL necesita la opción disparo'); const re = new Float32Array(n); for (const k of FULLK) re[k] = 6; o.disparo.reinicio = re }
  if (ENV.SININH && o.presinaptica) { o.presinaptica.ref = 4.6e9; o.presinaptica.minLN = 1e9 }
  const mem = { R: sel(M.R), C: sel(M.C), C2: sel(M.C2), tau: sel(M.tau), V0: sel(M.V0), dist: sel(M.dist) }
  enchufarCandidato(o, mem)   // GANCHO (copia, técnico): no hace nada sin CANDIDATO ni SEMILLA
  return createBrainReal(mem, { rowptr, post: Uint32Array.from(post), w: (ENV.AL_K_ORNLN || ENV.AL_KAZAMA || ENV.K_LNEXC_FULL) ? Float32Array.from(w) : Int16Array.from(w) }, o) }
const K = [...Array(n).keys()], pnK = K.filter(k => cl[sub[k]] === 'ALPN'), ornK = K.filter(k => cl[sub[k]] === 'olfactory'), lnK = K.filter(k => cl[sub[k]] === 'ALLN')
const esUni = k => /^"?[DV][ACLMP]?[0-9]?[a-z]*_/.test(tp[sub[k]]) && !/\+/.test(tp[sub[k]]) && !/^"?VP/.test(tp[sub[k]]) && !/_vPN/.test(tp[sub[k]])
const media = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN), med = a => { const x = [...a].sort((p, q) => p - q); return x.length ? x[x.length >> 1] : NaN }, F = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d) : '—')
const t0 = Date.now(); let b = crear(); const out = { opciones: { CONECTOMA: ENV.CONECTOMA || 'uso', ESP: ENV.ESP || 'tabla de uso', SINPRE: !!ENV.SINPRE, SINELEC: !!ENV.SINELEC, VCONPRE: !!ENV.VCONPRE, SINGABAB: !!ENV.SINGABAB, CANS: ENV.CANS || 'dos_poblaciones', SINELNPN: !!ENV.SINELNPN, aplicadas: AL.notas } }
if (ENV.SINELNPN) console.log(`SINELNPN: quitadas ${nQuit} conexiones QUÍMICAS excitadoras LN → PN (${sQuit} sinapsis); las uniones eléctricas siguen`)
console.log(`RÉPLICAS · lóbulo antenal aislado, versión I (sin parches) · ${JSON.stringify(out.opciones)} · ${n} neuronas, ${post.length} conexiones, ${G.i.length} uniones · tabla de entrada: ${Ef[0]}…${Ef[nf - 1]} Hz`)
if (ENV.ESP === 'medida') console.log('  espontánea medida por glomérulo (Hz): ' + Object.entries(sfrG).map(([g, o]) => `${g} ${o.hz} [${o.src}]`).join(' · '))
// sinapsis que recibe cada PN (estático)
const sinORN = new Float64Array(n), nORN = new Float64Array(n), sinLN = new Float64Array(n); for (let kk = 0; kk < n; kk++) for (let e = rowptr[kk]; e < rowptr[kk + 1]; e++) { const k = post[e], c = cl[sub[kk]]; if (c === 'olfactory') { sinORN[k] += w[e]; nORN[k]++ } else if (c === 'ALLN' && w[e] < 0) sinLN[k] -= w[e] }
function reposo(seg) {   // 500 ms de arranque + seg s midiendo cada 1 ms
  b.run(500); b.resetCounts(); const sV = new Float64Array(n), sI = new Float64Array(n), sP = new Float64Array(n), sL = new Float64Array(n), sX = new Float64Array(n), ms = seg * 1000
  for (let q = 0; q < ms; q++) { b.run(1); for (const k of pnK) { sV[k] += b.v(k); sI[k] += b.corriente(k) } if (q % 5 === 0) for (const k of ornK) { sP[k] += b.factorPresinaptico(k); sL[k] += b.tasaLNpre(k); sX[k] += b.fuerzaSinapsis(k) } }
  const hz = Float64Array.from(b.spikes, x => x / seg), m5 = ms / 5; return { hz, V: sV.map(x => x / ms), I: sI.map(x => x / ms), fp: sP.map(x => x / m5), ln: sL.map(x => x / m5), fx: sX.map(x => x / m5) } }
// DIAGNÓSTICO (19/11, aprobado por Alberto: «medir sin quitar nada»): AL_AMPERIMETRO=1 → tras el reposo normal, 1,5 s más de reposo en los que solo se ANOTA
//   cuánta corriente mete cada «grifo» en las LN Full (lLN2F_a/b) y en otras LN de referencia. El modelo no cambia. Usar con FASES=R.
//   Química excitadora por fuente: carga de cada disparo que llega = peso × pA por sinapsis × cansancio de ese disparo × área de la forma (τ 3 ms − τ 1 ms = 2 ms).
//   ⚪ para receptor→LN se usa el cansancio del disparo hacia PN (el de LN no llega al «oyente»); se comprueba sumando y comparando con la corriente total medida.
function amperimetro(seg) {
  // 20/11 (aprobado por Alberto, diagnóstico de Liu): AL_AMP_TIPOS=t1;t2… mide esos tipos (LN o PN). En PN, la carga del receptor lleva su parte lenta (21 %, τ 28 ms).
  const TIPOS = ENV.AL_AMP_TIPOS ? ENV.AL_AMP_TIPOS.split(';') : ['lLN2F_a', 'lLN2F_b', 'lLN2T_d', 'il3LN6', 'lLN1_bc'], FU = ['receptores', 'termo', 'PN', 'LNexc', 'otras']
  const mir = new Map(); [...lnK, ...pnK].forEach(k => { const t = String(tp[sub[k]]).replace(/"/g, ''); if (TIPOS.includes(t)) mir.set(k, t) })
  const esRec = j => cl[sub[j]] === 'olfactory' || TERMO.has(sub[j]), nRec = new Map([...mir.keys()].map(k => [k, { sin: 0, llegan: 0, sumFr: 0 }])); for (let j = 0; j < n; j++) if (esRec(j)) for (let e = rowptr[j]; e < rowptr[j + 1]; e++) if (w[e] > 0 && nRec.has(post[e])) nRec.get(post[e]).sin += w[e]
  const tpS = Math.log(28) * 28 / 27, nS = 1 / (Math.exp(-tpS / 28) - Math.exp(-tpS / 1)), FL = 0.06 / 0.28
  const fuente = j => { const i = sub[j], c = cl[i]; return TERMO.has(i) ? 'termo' : c === 'olfactory' ? 'receptores' : c === 'ALPN' ? 'PN' : c === 'ALLN' ? 'LNexc' : 'otras' }
  const carga = new Map([...mir.keys()].map(k => [k, Object.fromEntries(FU.map(f => [f, 0]))]))
  const tpk = Math.log(3) * 3 / 2, nF = 1 / (Math.exp(-tpk / 3) - Math.exp(-tpk / 1)), PA = b.PA_SINAPSIS, AREA = 3 - 1
  let activo = true
  b.onSpike((j, cuando, fr, fl) => { if (!activo) return; const rec = esRec(j); for (let e = rowptr[j]; e < rowptr[j + 1]; e++) { const i = post[e]; if (w[e] > 0 && carga.has(i)) { const a = w[e] * PA, pn = cl[sub[i]] === 'ALPN'; carga.get(i)[fuente(j)] += rec && pn ? a * ((1 - FL) * nF * fr * AREA + FL * nS * fl * (28 - 1)) : a * nF * fr * AREA; if (rec) { const o = nRec.get(i); o.llegan += w[e]; o.sumFr += w[e] * fr } } } })
  const vec = new Map([...mir.keys()].map(k => [k, []])); for (let q = 0; q < G.i.length; q++) { const a = G.i[q], c = G.j[q]; if (vec.has(a)) vec.get(a).push([c, G.gAlta[q], G.gBaja[q]]); if (vec.has(c)) vec.get(c).push([a, G.gBaja[q], G.gAlta[q]]) }
  const s = new Map([...mir.keys()].map(k => [k, { tot: 0, inh: 0, gap: 0, v: 0 }])), sp0 = Float64Array.from(b.spikes), ms = seg * 1000
  for (let q = 0; q < ms; q++) { b.run(1); for (const [k, o] of s) { o.tot += b.corriente(k); o.inh += b.corrienteInh(k); const vk = b.v(k); o.v += vk; let g = 0; for (const [c, hi, lo] of vec.get(k)) { const d = b.v(c) - vk; g += (d < 0 ? hi : lo) * d } o.gap += g } }
  activo = false
  const res = {}; for (const [k, t] of mir) { const o = s.get(k), i = sub[k], r = { hz: (b.spikes[k] - sp0[k]) / seg, umbral_pA: 1000 * M.dist[i] / M.R[i], V: o.v / ms, propia: propia.I[k], gap: o.gap / ms, inh: o.inh / ms, exc_medida: (o.tot - o.inh) / ms }; FU.forEach(f => { r[f] = carga.get(k)[f] / ms }); r.exc_suma = FU.reduce((x, f) => x + r[f], 0); const o2 = nRec.get(k); r.sin_rec = o2.sin; r.hz_rec_por_sinapsis = o2.llegan / Math.max(1, o2.sin) / seg; r.cansancio_rec = o2.llegan ? o2.sumFr / o2.llegan : NaN; (res[t] = res[t] || []).push(r) }
  const cols = ['hz', 'umbral_pA', 'propia', 'receptores', 'termo', 'PN', 'LNexc', 'otras', 'exc_suma', 'exc_medida', 'gap', 'inh', 'sin_rec', 'hz_rec_por_sinapsis', 'cansancio_rec']
  console.log(`\nAMPERÍMETRO (reposo, ${seg} s, media por neurona; pA; + empuja, − frena) · columnas: ${cols.join(' · ')} · umbral_pA = corriente constante que lleva a la neurona aislada a su umbral (dist/R)`)
  for (const [t, L] of Object.entries(res)) { const m = c => L.reduce((x, r) => x + r[c], 0) / L.length
    console.log(`  ${t.padEnd(8)} (${L.length}) ` + cols.map(c => `${c} ${F(m(c))}`).join(' · '))
    if (t.startsWith('lLN2F')) L.forEach((r, q) => console.log(`      neurona ${q + 1}: ` + cols.map(c => `${c} ${F(r[c])}`).join(' · '))) }
  out.amperimetro = res }
let R = reposo(1.5)
if (ENV.AL_AMPERIMETRO) amperimetro(1.5)
// AL_AMP_OLOR=1 (20/11): además, amperímetro con la Full EXCITADA: todos los glomérulos a su espontánea + 62 Hz (como la fase A) y se mide el primer 0,5 s del olor
if (ENV.AL_AMPERIMETRO && ENV.AL_AMP_OLOR) { const conE = new Set(entrada.idx), gr = {}; ornK.filter(k => conE.has(k)).forEach(k => (gr[glo(k)] = gr[glo(k)] || []).push(k)); for (const [g, ks] of Object.entries(gr)) b.setInput('o_' + g, ks, 0)
  for (const [g, ks] of Object.entries(gr)) b.setRate('o_' + g, (hzEsp.get(ks[0]) || 8) + 62); console.log('\n(con olor: todos los glomérulos a su espontánea + 62 Hz; primer 0,5 s)'); amperimetro(0.5)
  for (const g of Object.keys(gr)) b.setRate('o_' + g, 0); b.run(2000) }
if (FASES.includes('R')) {
  console.log(`\nR) REPOSO (1,5 s medidos) · ${((Date.now() - t0) / 1000).toFixed(0)} s de cálculo`)
  for (const [nom, ks, mdo] of [['receptores', ornK, '≈ 8 (por tipo: 1–61)'], ['PN todas', pnK, '—'], ['PN uniglomerulares con receptores', pnK.filter(k => esUni(k) && sinORN[k] > 0), '«typically 1–5» (Kazama y Wilson 2009)'], ['LN', lnK, '4,6 ± 2,8 (Nagel 2015)']]) { const x = ks.map(k => R.hz[k])
    console.log(`  ${nom.padEnd(34)} n=${String(ks.length).padStart(4)} · media ${F(media(x), 2).padStart(6)} · mediana ${F(med(x), 2).padStart(6)} · mudas ${x.filter(v => v === 0).length} · 1–5 Hz ${x.filter(v => v >= 1 && v <= 5).length} · >10 Hz ${x.filter(v => v > 10).length} · >50 Hz ${x.filter(v => v > 50).length} | medido ${mdo}`) }
  const uniC = pnK.filter(k => esUni(k) && sinORN[k] > 0)
  console.log(`  PN uniglomerulares con receptores: casi mudas (≤ 0,67 Hz) ${uniC.filter(k => R.hz[k] <= 0.67).length} de ${uniC.length} · por encima de 19 Hz ${uniC.filter(k => R.hz[k] > 19).length} (máx. ${F(Math.max(...uniC.map(k => R.hz[k])))} Hz) | medido 🟡 Gouwens y Wilson 2009 Fig. 7B (n = 27): media ≈ 3,4 Hz, la mitad casi mudas, máximo ≈ 19`)
  console.log(`  PN uniglomerulares con receptores: V−V0 media ${F(media(uniC.map(k => R.V[k] - M.V0[sub[k]])), 2)} · mediana ${F(med(uniC.map(k => R.V[k] - M.V0[sub[k]])), 2)} mV · corriente media ${F(media(uniC.map(k => R.I[k])), 1)} pA · factor presináptico: mediana ${F(med(ornK.map(k => R.fp[k])), 2)} · tasa de LN vista por los terminales: mediana ${F(med(ornK.filter(k => R.ln[k] >= 0).map(k => R.ln[k])))} Hz`)
  const porTx = {}; lnK.forEach(k => (porTx[tx[sub[k]]] = porTx[tx[sub[k]]] || []).push(R.hz[k])); console.log('  LN por transmisor: ' + Object.entries(porTx).sort((a, c) => c[1].length - a[1].length).map(([t, x]) => `${t} n=${x.length} media ${F(media(x))} mediana ${F(med(x))}`).join(' · '))
  const porTp = {}; lnK.forEach(k => (porTp[tp[sub[k]]] = porTp[tp[sub[k]]] || []).push(R.hz[k])); console.log('  LN por tipo (≥ 4 neuronas o > 15 Hz): ' + Object.entries(porTp).filter(([t, x]) => x.length >= 4 || media(x) > 15).sort((a, c) => media(c[1]) - media(a[1])).map(([t, x]) => `${t}(${x.length}) ${F(media(x))}`).join(' · '))
  console.log('  POR GLOMÉRULO: glomérulo · receptores n · Hz pedido · Hz real · factor presináptico · LN vistas Hz · fuerza (cansancio) | PN uni n · Hz (cada una) · V−V0 mV · I pA · R MΩ · sinapsis ORN · sinapsis LN')
  const gl = {}; ornK.forEach(k => { const g = glo(k); (gl[g] = gl[g] || { o: [], p: [] }).o.push(k) }); pnK.filter(esUni).forEach(k => { const g = glo(k); if (gl[g]) gl[g].p.push(k) }); out.glomerulos = {}
  for (const [g, { o, p }] of Object.entries(gl).sort((a, c) => media(c[1].p.map(k => R.hz[k])) - media(a[1].p.map(k => R.hz[k])))) { const m = f => media(p.map(f)), r = { nORN: o.length, hzPedido: media(o.map(k => hzEsp.get(k) || 0)), hzORN: media(o.map(k => R.hz[k])), factor: media(o.map(k => R.fp[k])), lnVistas: media(o.filter(k => R.ln[k] >= 0).map(k => R.ln[k])), fuerza: media(o.map(k => R.fx[k])), nPN: p.length, hzPN: p.map(k => +R.hz[k].toFixed(2)), dV: m(k => R.V[k] - M.V0[sub[k]]), I: m(k => R.I[k]), Rm: m(k => M.R[sub[k]]), sinORN: m(k => sinORN[k]), sinLN: m(k => sinLN[k]) }; out.glomerulos[g] = r
    console.log(`    ${g.padEnd(6)} ${String(r.nORN).padStart(3)} · ${F(r.hzPedido).padStart(5)} · ${F(r.hzORN).padStart(5)} · ${F(r.factor, 2)} · ${F(r.lnVistas).padStart(5)} · ${F(r.fuerza, 2)} | ${r.nPN} · ${F(media(r.hzPN)).padStart(5)} (${r.hzPN.map(x => F(x, 0)).join(' ')}) · ${F(r.dV).padStart(5)} · ${F(r.I).padStart(5)} · ${F(r.Rm, 0).padStart(5)} · ${F(r.sinORN, 0).padStart(5)} · ${F(r.sinLN, 0).padStart(5)}`) }
  out.reposo = { pn: pnK.map(k => ({ tipo: tp[sub[k]], uni: esUni(k), hz: R.hz[k], dV: R.V[k] - M.V0[sub[k]], I: R.I[k], R: M.R[sub[k]], sinORN: sinORN[k], nORN: nORN[k], sinLN: sinLN[k] })), ln: lnK.map(k => ({ tipo: tp[sub[k]], tx: tx[sub[k]], hz: R.hz[k] })) } }
if (FASES.includes('T')) {   // curso temporal del reposo: 3 s en tramos de 50 ms → ¿es estacionario o hay oleadas colectivas?
  const lnAch = lnK.filter(k => tx[sub[k]] === 'acetylcholine'), lnG = lnK.filter(k => tx[sub[k]] === 'gaba'), pnU = pnK.filter(k => esUni(k) && sinORN[k] > 0), serie = { ach: [], gaba: [], pn: [], orn: [] }, porPN = pnU.map(() => [])
  for (let q = 0; q < 60; q++) { const s0 = Int32Array.from(b.spikes); b.run(50); const hz = ks => ks.reduce((x, k) => x + b.spikes[k] - s0[k], 0) / ks.length / 0.05; serie.ach.push(hz(lnAch)); serie.gaba.push(hz(lnG)); serie.pn.push(hz(pnU)); serie.orn.push(hz(ornK)); pnU.forEach((k, j) => porPN[j].push(b.spikes[k] - s0[k])) }
  const cv = a => { const m = media(a); return Math.sqrt(media(a.map(x => (x - m) ** 2))) / (m || 1) }, corr = (x, y) => { const mx = media(x), my = media(y); let a = 0, c = 0, d = 0; for (let i = 0; i < x.length; i++) { a += (x[i] - mx) * (y[i] - my); c += (x[i] - mx) ** 2; d += (y[i] - my) ** 2 } return c > 0 && d > 0 ? a / Math.sqrt(c * d) : NaN }
  const act = pnU.map((k, j) => j).filter(j => porPN[j].reduce((x, y) => x + y, 0) >= 6), cs = [], ch = []; for (let a = 0; a < act.length; a++) for (let c = a + 1; c < act.length; c++) { const r = corr(porPN[act[a]], porPN[act[c]]); if (Number.isFinite(r)) (glo(pnU[act[a]]) === glo(pnU[act[c]]) ? ch : cs).push(r) }
  console.log(`\nT) REPOSO EN EL TIEMPO (3 s en tramos de 50 ms). Medido 🟢 (Kazama y Wilson 2009): la actividad espontánea solo está correlacionada entre PN del MISMO glomérulo; entre glomérulos distintos es independiente.`)
  for (const [nom, a] of [['LN acetilcolina', serie.ach], ['LN GABA', serie.gaba], ['PN uni con receptores', serie.pn], ['receptores', serie.orn]]) console.log(`   ${nom.padEnd(22)} media ${F(media(a))} Hz · mín ${F(Math.min(...a))} · máx ${F(Math.max(...a))} · variación (desv/media) ${F(cv(a), 2)} · serie: ${a.map(x => F(x, 0)).join(' ')}`)
  console.log(`   correlación entre PN (≥ 2 Hz, recuentos de 50 ms): mismo glomérulo ${F(media(ch), 2)} (${ch.length} parejas) · glomérulos DISTINTOS ${F(media(cs), 2)} (${cs.length} parejas) · LN acetilcolina frente a PN: ${F(corr(serie.ach, serie.pn), 2)}`); out.T = serie }
// grupos de entrada: uno por glomérulo
const conEnt = new Set(entrada.idx), grupos = {}; ornK.filter(k => conEnt.has(k)).forEach(k => (grupos[glo(k)] = grupos[glo(k)] || []).push(k)); for (const [g, ks] of Object.entries(grupos)) b.setInput('g_' + g, ks, 0)
const espG = g => hzEsp.get(grupos[g][0]) || 8, pedir = (gs, d) => gs.forEach(g => b.setRate('g_' + g, d > 0 ? espG(g) + d : 0))
const lnTipos = ['lLN2F_b', 'lLN2F_a', 'lLN2T_d', 'il3LN6', 'lLN1_bc', 'lLN2X12', 'lLN2P_a', 'lLN2P_b', 'lLN2P_c', 'v2LN3A1_b'], lnDe = Object.fromEntries(lnTipos.map(t => [t, lnK.filter(k => tp[sub[k]] === t)])), lnGaba = lnK.filter(k => tx[sub[k]] === 'gaba'), lnOtras = lnK.filter(k => tx[sub[k]] !== 'gaba')
function tramo(ms, kO, kP) {   // avanza ms midiendo: receptores kO (Hz, factor, LN vistas, fuerza) y PN kP (Hz, V, I), y las LN
  const s0 = Int32Array.from(b.spikes); let f = 0, l = 0, x = 0, v = 0, i = 0, nq = 0; for (let q = 0; q < ms; q++) { b.run(1); for (const k of kP) { v += b.v(k); i += b.corriente(k) } if (q % 5 === 0) { for (const k of kO) { f += b.factorPresinaptico(k); l += b.tasaLNpre(k); x += b.fuerzaSinapsis(k) } nq++ } }
  const hz = ks => media(ks.map(k => (b.spikes[k] - s0[k]) / (ms / 1000))); return { orn: hz(kO), pn: hz(kP), f: f / nq / kO.length, l: l / nq / kO.length, x: x / nq / kO.length, v: v / ms / kP.length, i: i / ms / kP.length, gaba: hz(lnGaba), otras: hz(lnOtras), ln: Object.fromEntries(lnTipos.map(t => [t, hz(lnDe[t])])) } }
const lnTxt = r => `LN GABA ${F(r.gaba)} · resto ${F(r.otras)} Hz [` + lnTipos.map(t => `${t} ${F(r.ln[t], 0)}`).join(' · ') + ']'
if (FASES.includes('A')) { const gV = Object.keys(grupos).filter(g => /^VM7/.test(g)), gO = Object.keys(grupos).filter(g => !/^VM7/.test(g)), kV = gV.flatMap(g => grupos[g]), kP = pnK.filter(k => /^VM7[dv]_adPN/.test(tp[sub[k]]))
  console.log(`\nA) OLSEN Y WILSON 2008 (freno lateral): receptores VM7 ${kV.length} (en su espontánea) · PN VM7 ${kP.length} · resto de receptores a su espontánea + 62 Hz (≈ 70 Hz, como la batería) durante 1 s · ${((Date.now() - t0) / 1000).toFixed(0)} s`)
  b.run(500); const r0 = tramo(500, kV, kP); console.log(`   reposo: factor ${F(r0.f, 2)} · LN vistas por VM7 ${F(r0.l)} Hz · fuerza ${F(r0.x, 2)} · PN ${F(r0.v)} mV, ${F(r0.pn)} Hz, ${F(r0.i)} pA · ${lnTxt(r0)}`)
  pedir(gO, 62); const dur = [250, 250, 250, 250].map(ms => tramo(ms, kV, kP)); pedir(gO, 0); const des = [250, 250, 250, 250, 500, 500].map(ms => tramo(ms, kV, kP))
  const fila = (r, t) => console.log(`   ${t}: liberación ${F(100 * r.f / r0.f, 0)} % del reposo (factor ${F(r.f, 2)}; LN vistas ${F(r.l)} Hz) · liberación×fuerza ${F(100 * r.f * r.x / (r0.f * r0.x), 0)} % · PN ${r.v - r0.v >= 0 ? '+' : ''}${F(r.v - r0.v)} mV, ${F(r.pn)} Hz, ${F(r.i)} pA · ${lnTxt(r)}`)
  dur.forEach((r, q) => fila(r, `olor ${q * 250}–${q * 250 + 250} ms`)); let tt = 0; des.forEach((r, q) => { const d = q < 4 ? 250 : 500; fila(r, `después ${tt}–${tt + d} ms`); tt += d })
  console.log('   medido 🟡 (Olsen y Wilson 2008 Fig. 3c, EPSC evocado por estímulo eléctrico, % del inicial): olor 27 · 32 · 33 · 37 %; después ≈ 47 % (0,3 s) · 67 % (0,6 s) · 72–77 % (0,9–1,3 s). PN VM7 (Fig. 2b–c): −6…−8 mV')
  out.A = { r0, dur, des }; b.run(1500) }
const ley = (o, Rmax, sig, s = 0) => Rmax * Math.pow(Math.max(o, 0), 1.5) / (Math.pow(Math.max(o, 0), 1.5) + Math.pow(sig, 1.5) + Math.pow(s, 1.5))
const LEY = { VM7d: [163, 12.4, 10.63], DL5: [167, 11.8, 4.19], DM4: [170, 16.3, null], DM1: [144, 44.8, null] }
function ensayo(g, d, dPub) { const kO = grupos[g], kP = pnK.filter(k => esUni(k) && glo(k) === g), otros = Object.keys(grupos).filter(x => x !== g && !(g === 'VM7d' && x === 'VM7v'))
  const r0 = tramo(500, kO, kP); pedir([g], d); if (dPub) pedir(otros, dPub); const r1 = tramo(500, kO, kP); pedir([g], 0); if (dPub) pedir(otros, 0); b.run(1000); return { g, d, dPub, r0, r1 } }
if (FASES.includes('P')) { out.P = []
  console.log(`\nP) OLSEN, BHANDAWAT Y WILSON 2010, Fig. 1: olor PRIVADO (solo los receptores de un glomérulo suben; el resto en su espontánea). Respuesta = Hz en los 500 ms del estímulo − Hz en los 500 ms anteriores (como en el artículo). Medido 🟢: PN = Rmax·ORN^1,5/(ORN^1,5 + σ^1,5) · ${((Date.now() - t0) / 1000).toFixed(0)} s`)
  for (const [g, ds] of [['VM7d', [5, 10, 20, 40, 80, 160]], ['DL5', [10, 40, 160]], ['DM4', [10, 40, 160]], ['DM1', [10, 40, 160]]]) { if (!grupos[g] || (ENV.PGLO && !ENV.PGLO.split(',').includes(g))) continue; const [Rm, sg] = LEY[g]; console.log(`  ${g} (medido: Rmax ${Rm}, σ ${sg}) · espontánea pedida ${F(espG(g))} Hz`)
    for (const d of ds) { const e = ensayo(g, d, 0); out.P.push(e); const dO = e.r1.orn - e.r0.orn, dP = e.r1.pn - e.r0.pn
      console.log(`    receptor +${String(d).padStart(3)} pedido (real +${F(dO).padStart(5)}; base ${F(e.r0.orn)}) → PN +${F(dP).padStart(6)} Hz (base ${F(e.r0.pn)}, total ${F(e.r1.pn)}) | ley medida con el real: ${F(ley(dO, Rm, sg)).padStart(6)} | factor ${F(e.r0.f, 2)}→${F(e.r1.f, 2)} · fuerza ${F(e.r0.x, 2)}→${F(e.r1.x, 2)} · I PN ${F(e.r0.i)}→${F(e.r1.i)} pA · V ${F(e.r0.v)}→${F(e.r1.v)} mV · LN GABA ${F(e.r0.gaba)}→${F(e.r1.gaba)}`) } } }
if (FASES.includes('L')) { out.L = []
  console.log(`\nL) OLSEN 2010, Fig. 2–3: olor privado + olor PÚBLICO (todos los demás receptores suben ΔP). Medido 🟢: PN = Rmax·ORN^1,5/(ORN^1,5 + σ^1,5 + s^1,5), s = m·(suma de respuestas de 24 tipos de receptor)/190; aquí suma = 24·ΔP ⚪ · ${((Date.now() - t0) / 1000).toFixed(0)} s`)
  for (const [g, d, pubs] of [['VM7d', 20, [10, 30, 70]], ['VM7d', 40, [10, 30, 70]], ['DL5', 20, [30, 70]]]) { if (!grupos[g]) continue; const [Rm, sg, m] = LEY[g]
    for (const dp of pubs) { const e = ensayo(g, d, dp); out.L.push(e); const dO = e.r1.orn - e.r0.orn, dP = e.r1.pn - e.r0.pn, s = m * 24 * dp / 190
      console.log(`    ${g} privado +${d} (real +${F(dO)}) con público +${String(dp).padStart(2)} (s = ${F(s)}) → PN ${dP >= 0 ? '+' : ''}${F(dP).padStart(6)} Hz (base ${F(e.r0.pn)}) | ley medida: ${F(ley(dO, Rm, sg, s)).padStart(6)} (sin público ${F(ley(dO, Rm, sg))}) | factor ${F(e.r0.f, 2)}→${F(e.r1.f, 2)} · LN vistas ${F(e.r0.l)}→${F(e.r1.l)} Hz · I PN ${F(e.r0.i)}→${F(e.r1.i)} pA · V ${F(e.r0.v)}→${F(e.r1.v)} mV · ${lnTxt(e.r1)}`) } } }
if (FASES.includes('C')) {   // 17/11, Opus: réplica de Nagel y Wilson 2016 Fig. 6D–F (luz sobre ≈ la mitad de las LN GABA; corriente inhibidora en las demás)
  b = crear(); const gab = lnK.filter(k => tx[sub[k]] === 'gaba'), chr = gab.filter((k, q) => q % 2 === 0), otr = gab.filter((k, q) => q % 2 === 1)   // ⚪ mitad alterna (NP3056: ≈ 50 de ≈ 100)
  const perfil = tt => { const P = [[0, 0], [10, 20], [22, 67.5], [49, 50], [104, 38], [158, 39], [213, 33], [268, 32], [322, 33], [400, 25.5]]; if (tt < 0 || tt >= 2000) return 0; if (tt >= 400) return 25.5; for (let q = 1; q < P.length; q++) if (tt <= P[q][0]) { const [a, ya] = P[q - 1], [c, yc] = P[q]; return ya + (yc - ya) * (tt - a) / (c - a) } }   // Fig. 6E 🟡; > 400 ms ⚪
  let sem = 987654321; const azar = () => { sem = (sem * 1103515245 + 12345) % 2147483648; return sem / 2147483648 }
  const VH = -60, gT = k => { const c = b.conductanciaInh(k); return c.cloro_nS + c.lnln_nS }, ECl = k => (b.inhibicion ? b.inhibicion.ECl_mV(k) : -70)
  b.run(500); const serie = [], ent = []; let nDisp = 0
  for (let tt = -500; tt < 2600; tt++) { const r = perfil(tt) / 1000; if (r > 0) for (const k of chr) if (azar() < r) { b.disparar(k); nDisp++ } b.run(1)
    let I = 0, X = 0; for (const k of otr) { I += gT(k) * (VH - ECl(k)); X += b.corriente(k) - b.corrienteInh(k) } serie.push([tt, I / otr.length, (I - X) / otr.length]) }   // X: corriente excitadora (entrante, pA)
  const m = (a, c, col = 1) => { const x = serie.filter(z => z[0] >= a && z[0] < c).map(z => z[col]); return x.reduce((p, q) => p + q, 0) / x.length }, base = m(-500, 0), baseT = m(-500, 0, 2)
  const ventanas = [[0, 33], [33, 66], [66, 100], [100, 150], [150, 200], [200, 300], [300, 400], [400, 1000], [1000, 2000], [2000, 2050], [2050, 2100], [2100, 2200], [2200, 2500]]
  console.log(`\nC) NAGEL Y WILSON 2016 Fig. 6D–F: ${chr.length} LN GABA «con luz» (disparo impuesto con el perfil de la Fig. 6E 🟡) · corriente inhibidora media en las otras ${otr.length} LN GABA a ${VH} mV (pA, sobre la base ${F(base, 2)})`)
  console.log('   solo inhibidora: ' + ventanas.map(([a, c]) => `${a}–${c} ms ${F(m(a, c) - base, 2)}`).join(' · '))
  console.log(`   NETA saliente (inhibidora − excitadora, como el registro; base ${F(baseT, 2)}): ` + ventanas.map(([a, c]) => `${a}–${c} ms ${F(m(a, c, 2) - baseT, 2)}`).join(' · '))
  console.log('   medido 🟡: meseta ≈ 5,5 pA (Fig. 6D) · subida (Fig. 6F, fracción de la meseta) 33 ms 0,16 · 49 0,32 · 66 0,52 · 104 0,70 · 158 0,84 · 213 0,92 · 251 1,0 · 400 1,0 · caída al 20 % ≈ 125 ms')
  out.C = { base, serie: serie.filter((z, q) => q % 10 === 0) } }
if (FASES.includes('Z')) {   // 19/11, Opus: réplica de Liu, Mazor y Wilson 2015 (reposo a temperatura constante, ~25 °C) — circuito de temperatura
  const porT = (pred) => { const o = {}; K.forEach(k => { if (pred(k)) (o[tp[sub[k]]] = o[tp[sub[k]]] || []).push(R.hz[k]) }); return o }, linea = (t, x, m) => console.log(`    ${String(t).replace(/"/g, '').padEnd(18)} (${x.length}) ${F(media(x)).padStart(6)} Hz  [${x.map(v => F(v, 0)).join(' ')}]${m ? '  | medido ' + m : ''}`)
  console.log(`\nZ) CIRCUITO DE TEMPERATURA Y HUMEDAD en reposo (Liu 2015)${ENV.SININH ? ' · SIN INHIBICIÓN (como picrotoxina + CGP54626)' : ''}`)
  console.log('  receptores (pedido ⚪ → real):'); const rg = {}; K.forEach(k => { if (TERMO.has(sub[k])) (rg[grupoT(sub[k])] = rg[grupoT(sub[k])] || []).push(R.hz[k]) }); for (const [g, x] of Object.entries(rg).sort()) linea(g + ' pedido ' + (HZT[g] || 0), x)
  // MED corregido 19/11 23:50 (aprobado por Alberto): emparejamiento de Marin 2020 Tabla 1 y nuevas lecturas (mosca-lecturas/termo_datos2/INFORME.md)
  const MED = { 'VP5+_l2PN,VP5+VP2_l2PN': 'PN de calor de Liu (R95C02 = VP5+VP2 l2PN, Marin 2020 T1 🟢) ≈ 0 Hz; sin inhibición 3–5 🟡 Liu Fig. 2b–c', VP2_adPN: 'sin registro publicado (antes mal emparejada con la de calor)', VP2_l2PN: 'sin registro publicado (antes mal emparejada con la de calor)', 'VP3+_l2PN': 'PN de frío rápida (R95C02, Marin T1) ≈ 3 Hz; sin inhibición ≈ 5 🟡 Liu ED Fig. 5a', 'VP3+_vPN': 'PN de frío lenta = TPN-II de Alpert (R60H12) ≈ 12 Hz; sin inhibición 12–15 🟡 Liu ED Fig. 5b; ≈ 11 a 25 °C Alpert Fig. 1E', 'VP4+VL1_l2PN': 'PN calor-frío ≈ 10–12 Hz; sin inhibición 15–20 🟡 Liu Fig. 3b–c', 'VP1l+VP3_ilPN': 'sin registro publicado (antes mal emparejada con TPN-II de Alpert)' }
  console.log('  PN termo/higro (las que reciben de estos receptores):'); for (const [t, x] of Object.entries(porT(k => cl[sub[k]] === 'ALPN' && /VP[1-5]/.test(tp[sub[k]] || ''))).sort()) linea(t, x, MED[t.replace(/"/g, '')])
  console.log('  LN candidatas a «cool-LN» (reciben de receptores de frío; diag_termo.log):'); const CL = ['l2LN20', 'l2LN21', 'l2LN22', 'CB3326', 'CB3417']; for (const [t, x] of Object.entries(porT(k => CL.includes((tp[sub[k]] || '').replace(/"/g, ''))))) linea(t, x, 'cool-LN 10–30 Hz 🟡 Liu Fig. 4b/e')
  out.Z = { hz: K.filter(k => TERMO.has(sub[k]) || /VP[1-5]/.test(tp[sub[k]] || '')).map(k => ({ tipo: tp[sub[k]], hz: R.hz[k] })) } }
out.copia = { script: 'banco/m2/a4_bateria.js', original: 'al_noche/replicas.js', sha_original: SHA_ORIG, candidato: CAND ? CAND.info : null, full_tipos: FULL_TIPOS, semilla: ENV.SEMILLA || null, cambios_red: CAMBIOS_RED }
const NOM = `a4_${SUF}${H.anotar(out, { enNombre: ['SUF'] })}_${ENV.CORRIDA || new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '')}.json`
fs.writeFileSync(path.join(EQ, 'banco', 'resultados', NOM), JSON.stringify(out)); console.log('ESCRITO ' + NOM)
console.log('MANIFIESTO ' + JSON.stringify({ fases: FASES, semillas: [ENV.SEMILLA ? +ENV.SEMILLA : 'por defecto del motor (12345)'], candidato: CAND ? CAND.info : null, full_tipos: FULL_TIPOS })); console.log(`\nfin · ${((Date.now() - t0) / 1000).toFixed(0)} s de cálculo`)
