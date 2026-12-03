// CALIBRACIÓN de la escala de H10 (escala_nS, conductancia de pico por sinapsis) con D6 SOLO (regla 20261122-015323 punto 1 y v2 punto 2). Banco, 22/11/2026.
// Sin disparos (umbral +1000), SIG 0 (H10 sustituye al OU), lectura vectorial (la que puntúa). Diana: sd de la meseta 1,71 mV (D6). La autocorrelación se
// imprime (es parte de D6) pero no se ajusta: la escala solo cambia la amplitud. Imprime SOLO D6 y ⟨g⟩ (conductancia media de la red) frente a la
// conductancia total de la célula (1/R de cuerda del motor). Iteración: escala ← escala · 1,71 / sd (la sd es casi proporcional a la escala), 4 semillas.
// Uso: turno.sh banco/calib_h10.js CONFIG=banco/config_corregido.json PASO=50 H10_ECL=-74 H10_PESO=1 H10_TASALN=4.6 H10_ESCALA=0.01 ETIQUETA=…
const fs = require('fs'), B = require('./banco_full.js')
const c0 = B.leerConfig(), LL = B.LECT.vector, NS = process.env.SEMILLAS ? +process.env.SEMILLAS : 4, SHA = B.sha(c0.motor)
const R = LL.real(), RM = B.medir(R.cols, R.sp, R.off, LL), DIANA = RM.D6_sd
const base = { ...c0, umbral: c0.umbral + 1000, sig: 0, d17: 0, post: 0, dur: LL.dur }
function medirSd(esc) { let sd = 0; const r = [0, 0, 0, 0]; for (let s = 1; s <= NS; s++) { const o = B.corre({ ...base, h10: { ...c0.h10, escala_nS: esc } }, s), m = B.medir(LL.leer(o, base), o.sp, o.off, LL); sd += m.D6_sd / NS; [m.D6_r19, m.D6_r38, m.D6_r57, m.D6_r95].forEach((x, k) => r[k] += x / NS) } return { sd, r } }
const rt = B.crear({ ...base, h10: null }, true).b.rTotal(0), Rc = rt && rt.Rcuerda ? rt.Rcuerda : c0.R, gTot = 1000 / Rc
console.log(`CALIBRACIÓN H10 (solo D6) · ${new Date().toISOString()} · motor sha256 ${SHA} · ECl ${c0.h10.ECl} · g_GABA/g_ACh ${c0.h10.peso} · tasa LN ${c0.h10.tasaLN} Hz · escalón ${c0.paso} pA · ${NS} semillas · diana D6 sd ${DIANA.toFixed(3)} (real: autocorr. ${[RM.D6_r19, RM.D6_r38, RM.D6_r57, RM.D6_r95].map(x => x.toFixed(2)).join(' ')})`)
let esc = c0.h10.escala_nS, m = null; const hist = []
for (let k = 0; k < 4; k++) { m = medirSd(esc); hist.push({ esc, sd: m.sd, r: m.r }); console.log(`  escala ${esc.toExponential(3)} nS → D6 sd ${m.sd.toFixed(3)} · autocorr. ${m.r.map(x => x.toFixed(2)).join(' ')}`); if (Math.abs(m.sd - DIANA) < 0.01) break; esc = esc * DIANA / m.sd }
const g = B.gMediaH10({ ...c0.h10, escala_nS: esc }, c0.motor), cae = g.total > gTot
console.log(`ESCALA ${esc.toExponential(4)} nS · D6 sd ${m.sd.toFixed(3)} · ⟨g⟩ red ${g.total.toFixed(3)} nS (${Object.entries(g.por).map(([n, x]) => n + ' ' + x.toFixed(3)).join(', ')}) · conductancia total de la célula ${gTot.toFixed(3)} nS (1/R de cuerda ${Rc.toFixed(1)} MΩ) → ${cae ? 'CAE (⟨g⟩ > conductancia total, regla v2 punto 2)' : 'pasa la condición física'}`)
fs.mkdirSync(__dirname + '/resultados', { recursive: true })
fs.writeFileSync(__dirname + `/resultados/calib_h10_${c0.etiqueta || 'x'}.json`, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, h10: c0.h10, paso: c0.paso, escala_nS: esc, sd: m.sd, r: m.r, hist, gMedia: g, gTotal: gTot, Rcuerda: Rc, cae }, null, 1))
