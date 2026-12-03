// ingenieria/m3_f1_tabla.js — F1 paso 2 (ingeniero, 28/11/2026). Solo LEE resultados del banco (corrida ≥ DESDE, TIPO=elegir) y juzga con el código de
// la Fase 0: A (A1, A2-r, A2-m, A2-g por célula) con bloqueA_m3 de banco/f3/puntuacion_red.js; subida de la 3C (B-ΔV, 100 pA) como fracción del salto
// (D4 − D1)/(D3 − D1) frente a banco/m3/tolerancias.json F1.subida_3C_fraccion, con la regla z (σ_modelo = DE/√n entre semillas).
// Candidatos: f1s_margen (A), f1s_libre (B), v6t_R200_na60_k150 (v2). Uso: node ingenieria/m3_f1_tabla.js [DESDE] → ingenieria/m3_f1_tabla.json
'use strict'
const fs = require('fs'), path = require('path'), EQ = path.join(__dirname, '..'), RES = path.join(EQ, 'banco', 'resultados')
const PR = require(path.join(EQ, 'banco', 'f3', 'puntuacion_red.js')), J = require(path.join(EQ, 'banco', 'm3', 'juicio.js'))
const TOL = JSON.parse(fs.readFileSync(path.join(EQ, 'banco', 'm3', 'tolerancias.json'), 'utf8')).F1
const DESDE = process.argv[2] || '20261128-2000', CANDS = ['f1s_margen', 'f1s_libre', 'v6t_R200_na60_k150']
const corr = f => (f.match(/(\d{8}-\d{6}-[0-9a-f]{6})\.json$/) || [])[1] || ''
const arch = fs.readdirSync(RES).filter(f => f.endsWith('.json') && corr(f) >= DESDE)
const out = { desde: DESDE, red: {}, subida: {} }
for (const c of CANDS) {
  const L = arch.filter(f => f.startsWith(`integrar_${c}_`) && f.includes('_elegir')).map(f => { const j = JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8')); return { semilla: j.semilla, j, f } })
  if (L.length) { const A = PR.bloqueA_m3(PR.prepararA_m3(L.map(x => ({ semilla: x.semilla, j: x.j }))))
    const porCel = L.map(x => ({ semilla: x.semilla, full: x.j.full.filter(u => u.con_candidato).map(u => ({ idx: u.idx, reposo_Hz: u.reposo_Hz, pico_Hz: u.olor_pico_Hz })) }))
    out.red[c] = { archivos: L.map(x => x.f), A, por_celula: porCel } }
  const B = arch.filter(f => f.startsWith(`f2c_v6_${c}_p100_dur3`) && f.includes('elegir'))
  const sem = B.flatMap(f => JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8')).semillas)
  if (sem.length) {
    const fr = k => sem.map(s => (s[k] - s.D1_v_antes) / (s.D3_meseta - s.D1_v_antes))
    const z = {}; for (const [k, real] of [['D4_v30', TOL.subida_3C_fraccion.D4_v30], ['D4_v50f3', TOL.subida_3C_fraccion.D4_v50f3], ['D4_v100', TOL.subida_3C_fraccion.D4_v100]])
      z[k] = J.zValor(fr(k), real, TOL.subida_3C_fraccion.sigma_dato)
    out.subida[c] = { archivos: B, disparos: sem.map(s => s.D10_total), D1: sem.map(s => +s.D1_v_antes.toFixed(2)), D3: sem.map(s => +s.D3_meseta.toFixed(2)), fracciones: { D4_v30: fr('D4_v30').map(x => +x.toFixed(3)), D4_v50f3: fr('D4_v50f3').map(x => +x.toFixed(3)), D4_v100: fr('D4_v100').map(x => +x.toFixed(3)) }, z } }
}
fs.writeFileSync(path.join(__dirname, 'm3_f1_tabla.json'), JSON.stringify(out, null, 1))
const corto = a => a ? `${a.estado ?? ''} z=${a.z != null ? (+a.z).toFixed(2) : '—'}` : '—'
for (const c of CANDS) {
  const r = out.red[c]; if (r) console.log(c, 'RED', JSON.stringify({ A1: r.A.A1 ? corto(r.A.A1) : null, A2r: r.A.A2r ? corto(r.A.A2r) : null, A2m: r.A.A2m ? corto(r.A.A2m) + ' valor ' + (+r.A.A2m.valor).toFixed(1) : null, A2g: r.A.A2g ? corto(r.A.A2g) : null }), JSON.stringify(r.por_celula))
  const s = out.subida[c]; if (s) console.log(c, 'SUBIDA', JSON.stringify({ disparos: s.disparos, fr: s.fracciones, z: Object.fromEntries(Object.entries(s.z).map(([k, v]) => [k, corto(v)])) }))
}
