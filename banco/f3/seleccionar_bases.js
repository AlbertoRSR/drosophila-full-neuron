// Fase 3, etapa 0 (sin simular): ordena los candidatos P 0 de la malla v2 por LL de Seki (umbral DE 7,9; anchura DE 0,40), uno por combinación,
//   para comprobar después la convergencia del pasivo 'protocolo' (arreglo del técnico) y quedarse con B1 y B2 (combinaciones distintas). Uso: node banco/f3/seleccionar_bases.js [N=10]
const fs = require('fs'), path = require('path'), d = path.join(__dirname, '..', 'resultados') + '/', N = +(process.argv[2] || 10)
const cand = []
for (const f of fs.readdirSync(d).filter(f => /^f2_malla_h.*_P0_t\d+\.json$/.test(f))) { const M = JSON.parse(fs.readFileSync(d + f, 'utf8')); if (!M.shas.full2.startsWith('ad3299a7')) continue
  for (const p of M.puntos) { if (p.imposible || !Number.isFinite(p.umbral) || !Number.isFinite(p.anchura)) continue
    const ll = -0.5 * ((p.umbral + 36) / 7.9) ** 2 - 0.5 * ((p.anchura - 2.12) / 0.40) ** 2; cand.push({ combo: M.combo, s: p.s, gNa: p.gNa, gKdr: p.gKdr, umbral: p.umbral, anchura: p.anchura, ll }) } }
cand.sort((a, b) => b.ll - a.ll); const vistos = new Set(), lista = []
for (const c of cand) { const k = `${c.combo.h}_${c.combo.ka}_${c.combo.tau}_${c.s}`; if (vistos.has(k)) continue; vistos.add(k); lista.push(c); if (lista.length >= N) break }
for (const c of lista) console.log(`${c.combo.h} ${c.combo.ka} 0 ${c.combo.tau} ${c.s} ${c.gNa} ${c.gKdr}   # LL ${c.ll.toFixed(3)} · umbral ${c.umbral.toFixed(1)} · anchura ${c.anchura.toFixed(2)}`)
fs.writeFileSync(path.join(__dirname, 'bases_candidatas.txt'), lista.map(c => `${c.combo.h} ${c.combo.ka} 0 ${c.combo.tau} ${c.s} ${c.gNa} ${c.gKdr}`).join('\n') + '\n')
