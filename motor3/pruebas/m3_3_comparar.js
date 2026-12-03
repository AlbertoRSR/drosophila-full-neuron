// motor3/pruebas/m3_3_comparar.js — compara los dos registros de m3_3_distal.js (0,025 y 0,0125 ms) con el criterio P2 a. Ligero → REMOTO=0.
'use strict'
// los .json escritos en el PC no vuelven (solo vuelve banco/): se leen de la ÚLTIMA línea JSON de los registros motor3/m3_3_distal_<dt>.log
const fs = require('fs'), path = require('path'), lee = dt => JSON.parse(fs.readFileSync(path.join(__dirname, '..', `m3_3_distal_${dt}.log`), 'utf8').split('\n').filter(l => l.startsWith('{"dtSub"')).pop()), A = lee('0.025'), B = lee('0.0125')
const est = (X, k) => { const v = X.semillas.map(s => s[k]).filter(Number.isFinite); const m = v.reduce((a, b) => a + b, 0) / v.length; return { m, sd: Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, v.length - 1)), n: v.length } }
let ok = true
console.log(`pasivo: sello ${A.sello.toFixed(1)} / ${B.sello.toFixed(1)} MΩ · τ_fuga ${A.tau_fuga.toFixed(2)} / ${B.tau_fuga.toFixed(2)} ms (mismo cálculo a 0,025 en los dos) · CPU por 3C ${A.cpu_s_por_3C.toFixed(1)} / ${B.cpu_s_por_3C.toFixed(1)} s`)
for (const k of ['D7', 'D10', 'D11', 'D15', 'D15min', 'D2', 'isi']) { const a = est(A, k), b = est(B, k), sd = Math.max(a.sd, b.sd), d = Math.abs(a.m - b.m)
  const pasa = a.n === 0 && b.n === 0 ? true : (a.n === b.n && (sd === 0 ? d < 1e-9 : d < sd / 4)); if (!pasa) ok = false
  console.log(`${k.padEnd(7)} 0,025: ${a.m.toFixed(4)} ± ${a.sd.toFixed(4)} (n ${a.n}) · 0,0125: ${b.m.toFixed(4)} ± ${b.sd.toFixed(4)} (n ${b.n}) · |dif| ${d.toFixed(4)} frente a sd/4 ${(sd / 4).toFixed(4)} ${pasa ? '✓' : '✗'}`) }
// instantes emparejados (misma semilla = mismo ruido)
let dmx = 0, npar = 0, desp = 0; A.semillas.forEach((s, i) => { const t = B.semillas[i]; if (s.sp.length !== t.sp.length) { desp++; return } s.sp.forEach((x, j) => { dmx = Math.max(dmx, Math.abs(x - t.sp[j]) * 1000); npar++ }) })
const okT = dmx < 0.05 && desp === 0; if (!okT) ok = false
console.log(`instantes emparejados: ${npar} disparos, desplazamiento máximo ${dmx.toFixed(4)} ms (criterio < 0,05) · semillas con distinto número de disparos: ${desp} ${okT ? '✓' : '✗'}`)
console.log(ok ? 'M3_3_OK' : 'M3_3_FALLA')
