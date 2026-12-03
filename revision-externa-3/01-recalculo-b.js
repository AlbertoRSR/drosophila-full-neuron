// revision-externa-3/01-recalculo-b.js — Auditoría externa 3 (Fable). SOLO LEE. Comprobaciones complementarias:
//  (1) red actual frente a red con la Full v3 (poblaciones); (2) cómo depende la ráfaga de g_Na en la rejilla de F2 (semillas de búsqueda);
//  (3) B-fiel informativo (50 pA, 6 s): tasa antes y durante el escalón; (4) Fase 1 (v2): disparos.
// Uso: node revision-externa-3/01-recalculo-b.js
'use strict'
const fs = require('fs'), path = require('path')
const RES = path.join(__dirname, '..', 'banco', 'resultados'), todos = fs.readdirSync(RES)
const lee = f => JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'))
const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN, f1 = x => Number.isFinite(x) ? x.toFixed(1) : String(x), f2 = x => Number.isFinite(x) ? x.toFixed(2) : String(x)
const hann = (ts, t) => { let v = 0; for (const s of ts) { const d = s - t; if (d > -75 && d < 75) v += 0.5 * (1 + Math.cos(Math.PI * d / 75)) } return v / 75 * 1000 }
function red(pref) {
  const fl = todos.filter(f => f.startsWith(pref)); const filas = []
  for (const f of fl) { const j = lee(f), t0 = j.t_olor_ms, b = j.full.filter(x => String(x.tipo).replace(/"/g, '') === 'lLN2F_b')
    const cel = b.map(x => { const rel = x.ts.map(t => t - t0), o = rel.filter(t => t >= 0 && t <= 1000); let p = 0; for (let t = 0; t <= 1000; t += 2) p = Math.max(p, hann(rel, t)); return { idx: x.idx, n: o.length, ult: o.length ? o[o.length - 1] : NaN, pico: p, rep: x.reposo_Hz } })
    filas.push({ f, s: j.semilla, tipo: (f.match(/_(elegir|comprobar|montaje)_/) || [])[1] || '', P: j.poblaciones, cel }) }
  return filas }
console.log('═══ (1) Red actual frente a red con la Full v3: poblaciones (reposo / olor, Hz)')
for (const pref of ['integrar_red-actual_o1000', 'integrar_f2r_0_g45_o1000', 'integrar_f2k_g45_k16_o1000']) { const F = red(pref)
  console.log(`  ${pref}: ${F.length} archivos, semillas ${[...new Set(F.map(x => x.s))].sort((a, b) => a - b).join(',').slice(0, 80)}`)
  console.log(`     PN reposo ${f2(media(F.map(x => x.P.PN.reposo_Hz)))} olor ${f2(media(F.map(x => x.P.PN.olor_Hz)))} · LN no Full reposo ${f2(media(F.map(x => x.P.LN_no_Full.reposo_Hz)))} olor ${f2(media(F.map(x => x.P.LN_no_Full.olor_Hz)))} · ORN olor ${f2(media(F.map(x => x.P.ORN.olor_Hz)))} · Full_b: reposo ${f1(media(F.flatMap(x => x.cel.map(c => c.rep))))} Hz, disparos en 1 s de olor ${f1(media(F.flatMap(x => x.cel.map(c => c.n))))}, pico ${f1(media(F.flatMap(x => x.cel.map(c => c.pico))))}`) }
console.log('\n═══ (2) Rejilla de F2 en la red (semillas de búsqueda): disparos por Full en 1 s de olor y fin de la ráfaga')
for (const c of ['f2r_m5_g30', 'f2r_m5_g120', 'f2r_0_g30', 'f2r_0_g45', 'f2r_0_g60', 'f2r_0_g120', 'f2r_p5_g30', 'f2r_p5_g60', 'f2r_p5_g120', 'f2k_g45_k16', 'f2k_g45_k32', 'f2k_g60_k32', 'f2k_g60_k48', 'f1s_margen']) {
  const F = red(`integrar_${c}_o1000`).filter(x => x.tipo !== 'comprobar'); if (!F.length) { console.log(`  ${c}: sin archivos de búsqueda`); continue }
  const idxs = F[0].cel.map(x => x.idx)
  console.log(`  ${c} (${F.length} corridas, semillas ${F.map(x => x.s).join(',')}): ` + idxs.map(i => { const v = F.map(x => x.cel.find(q => q.idx === i)); return `${i}: n ${v.map(q => q.n).join('/')} pico ${v.map(q => f1(q.pico)).join('/')} fin ${v.map(q => f1(q.ult)).join('/')}` }).join(' · ')) }
console.log('\n═══ (3) B-fiel informativo y de búsqueda: tasa antes (20 s de espera) y durante el escalón')
for (const f of todos.filter(f => /^f2c_bfiel_(f2r_0_g45|f2k_g45_k16)_.*_(i50_dur3|dur6)_comprobar_/.test(f))) { const j = lee(f)
  console.log(`  ${f.slice(10, 62)}… ${j.manera} ${j.corriente_escalon_pA} pA ${j.duracion_escalon_s} s: ` + j.semillas.map(s => `s${s.semilla}: espera ${f2(s.disparos_espera.length / 20)} Hz, escalón ${f2(s.tiempos.filter(t => t >= 0 && t <= j.duracion_escalon_s).length / j.duracion_escalon_s)} Hz, altura ${f1(s.D14_altura_soma)}, meseta ${f1(s.D3_meseta)}`).join(' | ') + ` · sin ruido: espera ${j.sin_ruido.disparos_espera.length}, escalón ${j.sin_ruido.disparos_escalon.length}`) }
console.log('\n═══ (4) Fase 1 (v2, TEH1): disparos en el escalón de B-fiel')
const F1 = todos.filter(f => /^f2c_bfiel_/.test(f) && /20261128-1[89]/.test(f)); let tot = 0, n = 0, cond = 0
for (const f of F1) { const j = lee(f); if (!/v6t|v9a|finalista|K70/i.test(f + j.modelo)) continue; cond++; for (const s of j.semillas) { n++; tot += s.tiempos.filter(t => t >= 0).length } }
console.log(`  archivos B-fiel del 28/11 18–19 h de finalista/V9-A: ${cond} condiciones, ${n} semillas, ${tot} disparos en total en el escalón`)
