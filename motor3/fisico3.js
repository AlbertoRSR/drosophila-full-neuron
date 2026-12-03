// motor3/fisico3.js — revisión 61: ¿qué fracción de la membrana de las ramas (en capacidad) y del tiempo queda con conductancia total NEGATIVA con el ruido
// sináptico calibrado? Cálculo EXACTO sin simular: g_e y g_i son OU gaussianos estacionarios de media 0 (independientes), así que en cada compartimento la
// conductancia del ruido es N(0, s_k²) con s_k² = (w_e,k·σ_e)² + (w_i,k·σ_i)², y la fracción de tiempo con G_k + ruido < 0 es Φ(−G_k/s_k). G_k = fuga del
// compartimento (conservador: sin los canales). Ingeniero, 23/11/2026. Uso (con c3 y rz de cadena/ruido3): require('./fisico3.js').fraccionNegativa(F3, c3.P, rz, D6)
'use strict'
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2))
function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y }
function fraccionNegativa(F3, P, rz, D6 = 1.87) { const M = F3.compilarModelo(P), R = M.RS; if (!R) throw new Error('fisico3: la tabla no lleva ruido sináptico')
  const esc = D6 / rz.real_sd, se = rz.sigma_e_nS * esc, si = rz.sigma_i_nS * esc; let C = 0, Cneg = 0, peor = 0, t = 0
  for (let k = 0; k < M.nc; k++) { if (M.clases[k] !== 'ramas') continue; const s = Math.hypot(R.wE[k] * se, R.wI[k] * si); C += M.C[k]; if (s === 0) continue
    const p = Phi(-M.gL[k] / s); t += M.C[k] * p; if (p > 0.0013) Cneg += M.C[k]; peor = Math.max(peor, p) }   // 0,0013 = Φ(−3): «con conductancia negativa más de lo que daría 3σ»
  return { D6, sigma_e_nS: se, sigma_i_nS: si, fraccion_tiempo_media_ponderada: t / C, fraccion_membrana_con_p_mayor_3sigma: Cneg / C, peor_compartimento_fraccion_tiempo: peor,
    texto: `ruido no físico localmente en ${(100 * t / C).toFixed(1)} % (membrana de las ramas × tiempo; ${(100 * Cneg / C).toFixed(1)} % de la membrana pasa de 3σ)` } }
module.exports = { fraccionNegativa }
