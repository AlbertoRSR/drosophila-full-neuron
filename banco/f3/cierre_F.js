// Criterio de cierre de la ronda 6 (adenda 11 §16.3): F = fracción de semillas del final (mezcla + repetición) con ≥ 1 disparo después de 0,5 s del escalón
// (hasta el final del escalón), con intervalo binomial del 95 % (Wilson). Si el intervalo cruza 0,5 → «indeciso», cuenta como F < 0,5. Uso: node banco/f3/cierre_F.js
const fs = require('fs'), d = __dirname + '/../resultados/'
const wilson = (k, n, z = 1.96) => { const p = k / n, den = 1 + z * z / n, c = (p + z * z / (2 * n)) / den, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / den; return [c - h, c + h] }
for (const gk of [90, 60]) { const fsx = fs.readdirSync(d).filter(f => new RegExp(`^m3_f2c_hODowd_ka3\\.5_P0_t3580_xm3_distal_200_mr6_60_${gk}_ENcal_`).test(f))
  const S = fsx.flatMap(f => JSON.parse(fs.readFileSync(d + f, 'utf8')).semillas || []), k = S.filter(s => (s.tiempos || []).some(t => t > 0.5)).length, n = S.length
  if (!n) { console.log(`60/${gk}: sin semillas`); continue } const [lo, hi] = wilson(k, n), F = k / n
  console.log(`60/${gk}: F = ${k}/${n} = ${F.toFixed(3)} [IC 95 % ${lo.toFixed(3)}–${hi.toFixed(3)}] → ${lo > 0.5 ? 'F ≥ 0,5' : hi < 0.5 ? 'F < 0,5' : 'INDECISO (cuenta como F < 0,5)'} · archivos ${fsx.length}`) }
