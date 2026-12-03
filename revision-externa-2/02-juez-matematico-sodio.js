// Juez matemático (revisión externa 2): sodio disponible del finalista (Para O'Dowd h × s∞ de TEH1) en los voltajes del modelo
// y en los del registro real de la 3C. Cuenta de equilibrio, sin simular. Curvas de motor2/parametros-full2.json + variantePara (s = TEH1 −60,2/5).
'use strict'
const b = (V, vh, k) => 1 / (1 + Math.exp((V - vh) / k))
const h = V => b(V, -40, 6), sT = V => b(V, -60.2, 5), sW = V => b(V, -44.5, 5.6)
const f = x => x < 0.01 ? x.toExponential(1) : x.toFixed(3)
console.log('V (mV) | h∞ (O\'Dowd) | s∞ TEH1 | h·s TEH1 | s∞ Wang | h·s Wang')
for (const V of [-65, -61.8, -45.3, -43, -23.6]) console.log(`${V} | ${f(h(V))} | ${f(sT(V))} | ${f(h(V) * sT(V))} | ${f(sW(V))} | ${f(h(V) * sW(V))}`)
console.log('\nSodio lento disponible ANTES del escalón (s∞ TEH1):')
console.log(`  modelo (desde −65): g_Na 60 × ${f(sT(-65))} = ${(60 * sT(-65)).toFixed(1)} nS/pF «efectivos»`)
console.log(`  registro real (desde −45,3): g_Na 60 × ${f(sT(-45.3))} = ${(60 * sT(-45.3)).toFixed(1)} nS/pF`)
console.log(`  referencias del propio banco desde −65: g_Na 45 → ${(45 * sT(-65)).toFixed(1)} (6/6 en 3C, 11 Hz en red); g_Na 30 → ${(30 * sT(-65)).toFixed(1)}; g_Na 15 → ${(15 * sT(-65)).toFixed(1)} (V6 «no dispara», P2-54)`)
console.log(`  g_Na necesario desde −45,3 para tener el sodio lento de g_Na 60 desde −65: ${(60 * sT(-65) / sT(-45.3)).toFixed(0)} nS/pF (×${(sT(-65) / sT(-45.3)).toFixed(1)})`)
console.log('\nEntrada del componente lento (τ 3,58 s) tras T s a −45,3 desde −65 (fracción del camino):')
for (const T of [1, 2, 4, 8, 12]) console.log(`  T = ${T} s: ${(1 - Math.exp(-T / 3.58)).toFixed(2)} → s2 = ${f(sT(-45.3) + (sT(-65) - sT(-45.3)) * Math.exp(-T / 3.58))}`)
