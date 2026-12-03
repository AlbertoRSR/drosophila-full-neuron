// ingenieria/t1_estatico.js — TANDA 1 (ingeniero, 26/11/2026). ANÁLISIS ESTÁTICO de la entrada de las Full en la COPIA de la red.
// NO simula: construye la red exactamente como entrega/full-v2/integrar.js (construirRed) y cuenta, para cada Full (lLN2F_a/b) y para
// la población de LN, la membrana (R, C, C2, tau, V0, dist, corriente propia, umbral en pA) y las sinapsis que le llegan por clase
// de neurona que envía (receptores ORN, PN, LN excitadoras, LN inhibidoras), con el nº de neuronas y de sinapsis.
// Uso: banco/turno.sh ingenieria/t1_estatico.js     Salida: banco/resultados/t1_estatico_<CORRIDA>.json
'use strict'
const fs = require('fs'), path = require('path')
const EQUIPO = path.join(__dirname, '..')
const { construirRed } = require(path.join(EQUIPO, 'entrega', 'full-v2', 'integrar.js'))
const MOTOR = path.join(EQUIPO, 'motor2', 'flybrain-real.js')
const red = construirRed(MOTOR)
const { sub, cl, tp, n, rowptr, post, w, membrana, o } = red
const tipo = k => String(tp[sub[k]] || '').replace(/"/g, '')
const clase = j => { const c = cl[sub[j]]; return c === 'olfactory' ? 'ORN' : c === 'ALPN' ? 'PN' : c === 'ALLN' ? 'LN' : 'otra' }
// entradas por neurona destino (solo las que interesan: todas las LN)
const esLN = Uint8Array.from(sub, i => (cl[i] === 'ALLN' ? 1 : 0))
const ent = new Map(); for (let k = 0; k < n; k++) if (esLN[k]) ent.set(k, {})
const add = (k, key, s) => { const d = ent.get(k); const q = d[key] || (d[key] = { neuronas: 0, sinapsis: 0 }); q.neuronas++; q.sinapsis += s }
const hzEsp = new Map(red.espSub.idx.map((k, q) => [k, red.espSub.hz[q]]))
const ornHz = new Map()   // destino → suma(sinapsis × Hz espontánea pedida del receptor)
for (let j = 0; j < n; j++) {
  const cj = clase(j)
  for (let e = rowptr[j]; e < rowptr[j + 1]; e++) {
    const k = post[e]; if (!ent.has(k)) continue
    const x = w[e], key = cj === 'LN' ? (x > 0 ? 'LN_exc' : 'LN_inh') : (x > 0 ? cj : cj + '_neg')
    add(k, key, Math.abs(x))
    if (cj === 'ORN' && x > 0) ornHz.set(k, (ornHz.get(k) || 0) + x * (hzEsp.get(j) || 0))
    if (cj === 'LN') { const d = ent.get(k), t = tipo(j), kk = 'de_' + (x > 0 ? '+' : '-') + t; d[kk] = (d[kk] || 0) + Math.abs(x) }
  }
}
const ficha = k => {
  const R = membrana.R[k], d = ent.get(k), sinORN = (d.ORN || {}).sinapsis || 0
  const top = Object.entries(d).filter(([q]) => q.startsWith('de_')).sort((a, b) => b[1] - a[1]).slice(0, 8)
  return { k, idx: sub[k], tipo: tipo(k), R_MOhm: R, C_pF: membrana.C[k], C2_pF: membrana.C2[k], tau_ms: membrana.tau[k], V0_mV: membrana.V0[k], dist_mV: membrana.dist[k],
    umbral_pA: 1000 * membrana.dist[k] / R, propia_pA: o.propia.I[k], enResto: o.propia.enResto[k],
    huella_mV: o.disparo && o.disparo.huella ? o.disparo.huella[k] : null,
    entradas: Object.fromEntries(Object.entries(d).filter(([q]) => !q.startsWith('de_'))), ORN_Hz_medio_ponderado: sinORN ? ornHz.get(k) / sinORN : 0, LN_principales: top,
    adapt: Object.fromEntries(Object.entries(o.adapt || {}).map(([m, v]) => [m, Object.fromEntries(Object.entries(v).filter(([, a]) => a && a.length === n).map(([q, a]) => [q, a[k]]))])) }
}
const full = red.fullTodas.map(ficha)
// población de LN (para saber si las Full son raras): percentiles de sinapsis ORN, umbral_pA y corriente propia
const lnK = []; for (let k = 0; k < n; k++) if (esLN[k]) lnK.push(k)
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))] }
const col = f => lnK.map(f)
const resumen = {}
for (const [nom, f] of Object.entries({ sin_ORN: k => (ent.get(k).ORN || {}).sinapsis || 0, sin_PN: k => (ent.get(k).PN || {}).sinapsis || 0, sin_LN_exc: k => (ent.get(k).LN_exc || {}).sinapsis || 0,
  sin_LN_inh: k => (ent.get(k).LN_inh || {}).sinapsis || 0, umbral_pA: k => 1000 * membrana.dist[k] / membrana.R[k], propia_pA: k => o.propia.I[k], R_MOhm: k => membrana.R[k] })) {
  const a = col(f); resumen[nom] = { p10: pct(a, 0.1), p50: pct(a, 0.5), p90: pct(a, 0.9), max: Math.max(...a), media: a.reduce((x, y) => x + y, 0) / a.length }
}
// rango de las Full en la población (cuántas LN tienen más sinapsis ORN que cada Full)
for (const f of full) { const s = (f.entradas.ORN || {}).sinapsis || 0; f.LN_con_mas_ORN = col(k => (ent.get(k).ORN || {}).sinapsis || 0).filter(x => x > s).length }
const top10ORN = lnK.map(k => [tipo(k), sub[k], (ent.get(k).ORN || {}).sinapsis || 0]).sort((a, b) => b[2] - a[2]).slice(0, 12)
const res = { script: 'ingenieria/t1_estatico.js', corrida: process.env.CORRIDA || null, nLN: lnK.length, full, poblacion_LN: resumen, top12_LN_por_sinapsis_ORN: top10ORN,
  opciones: { presinaptica: { tau: o.presinaptica.tau, ref: o.presinaptica.ref, suelo: o.presinaptica.suelo, lenta: o.presinaptica.lenta }, cansancio: o.cansancio, cansancioLN: o.cansancioLN, cansancioORN: o.cansancioORN, ECl_LN: -71 } }
const nom = `t1_estatico_${process.env.CORRIDA || Date.now()}.json`
fs.writeFileSync(path.join(EQUIPO, 'banco', 'resultados', nom), JSON.stringify(res, null, 1))
console.log('ESCRITO ' + nom)
for (const f of full) console.log(JSON.stringify({ tipo: f.tipo, idx: f.idx, R: f.R_MOhm, tau: f.tau_ms, V0: f.V0_mV, dist: f.dist_mV, umbral_pA: +f.umbral_pA.toFixed(1), propia: f.propia_pA, ent: f.entradas, ORNHz: +f.ORN_Hz_medio_ponderado.toFixed(1), masORN: f.LN_con_mas_ORN }))
console.log('POBLACION_LN ' + JSON.stringify(resumen)); console.log('TOP_ORN ' + JSON.stringify(top10ORN))
