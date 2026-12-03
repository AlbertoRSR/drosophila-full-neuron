// CAL de D6 con la lectura del banco común (revisor, revisión 03 §2.2; PLAN §10.7: con la escala nueva y la pluma elíptica se recalibran memoria y amplitud).
// Sin disparos (umbral +1000), ruido OU de 10 pA con memoria τI, leído igual que la real (por defecto la lectura VECTORIAL: rejilla de 1 ms, pluma elíptica
// ±28,7 ms × ±0,36 mV, mitad del trazo, meseta 0,3–5,5 s; LECTURA=png → columnas de 19,05 ms, al lado, solo informa). Diana: sd y autocorrelación a
// 19 · 38 · 57 · 95 ms de la real con el mismo código. La amplitud que da la sd real sale de la proporcionalidad (sin disparos el modelo es casi lineal
// en la corriente de ruido). Los disparos NO se miran. SEMILLAS por τI (4). D13 (sd antes) solo como información.
// Uso: turno.sh banco/calibrar_ruido.js CONFIG=banco/config_corregido.json [PASO=40|50|60] [CVAR=…] [TAUS=…] [LECTURA=vector|png|ambas]
const B = require('./banco_full.js'), c0 = B.leerConfig(), NS = process.env.SEMILLAS ? +process.env.SEMILLAS : 4, SHA = B.sha(c0.motor)
const TAUS = (process.env.TAUS || '20,40,60,80,100,120,150,200').split(',').map(Number), fs = require('fs'), out = []
console.log(`CALIBRACIÓN DEL RUIDO (D6) · ${new Date().toISOString()} · motor sha256 ${SHA}${SHA.startsWith('f830af8f') ? ' (= OK REVISOR MONTAJE)' : ' ⚠ NO es el sha del OK MONTAJE vigente (f830af8f…)'} · ${NS} semillas por τI · escalón ${c0.paso} pA, R ${c0.R.toFixed(1)} · C ${c0.cvar} · B ${c0.bns}`)
for (const L of B.lecturasDe(c0)) {
  const LL = B.LECT[L], cfg0 = { ...c0, post: 0, d17: 0, umbral: 1000, dur: c0.dur || LL.dur }, R = LL.real(), RM = B.medir(R.cols, R.sp, R.off, LL), dia = [RM.D6_r19, RM.D6_r38, RM.D6_r57, RM.D6_r95]
  console.log(`\nLECTURA ${L}${LL.puntua ? ' (PUNTÚA)' : ' (solo informa)'} · real: sd ${RM.D6_sd.toFixed(3)} · r ${dia.map(x => x.toFixed(3)).join(' ')}`)   // solo su diana (D6), revisión 14
  console.log('Columnas: τI (ms) · sd en la meseta por cada 10 pA · autocorrelación 19/38/57/95 ms · distancia a la real · ruido que da la sd real (pA)')
  for (const taui of TAUS) {
    let sd = 0, sda = 0; const rr = [0, 0, 0, 0]
    for (let s = 1; s <= NS; s++) { const o = B.corre({ ...cfg0, sig: 10, taui }, s), m = B.medir(LL.leer(o, cfg0), o.sp, o.off, LL); sd += m.D6_sd / NS; sda += m.D13_sd_antes / NS; [m.D6_r19, m.D6_r38, m.D6_r57, m.D6_r95].forEach((x, k) => rr[k] += x / NS) }
    const dist = Math.sqrt(dia.reduce((s, x, k) => s + (x - rr[k]) ** 2, 0)), sig = 10 * RM.D6_sd / sd
    out.push({ lectura: L, taui, sd10: sd, r: rr, dist, sig })
    console.log(`τI ${String(taui).padStart(3)} | sd ${sd.toFixed(3)} | r ${rr.map(x => x.toFixed(2)).join(' ')} | distancia ${dist.toFixed(3)} | ruido ${sig.toFixed(2)} pA`)
  }
  const best = out.filter(x => x.lectura === L).sort((a, b) => a.dist - b.dist)[0]
  console.log(`Mínima distancia (${L}): τI ${best.taui} ms → ruido ${best.sig.toFixed(2)} pA (rejilla de τI)`)
}
fs.mkdirSync(__dirname + '/resultados', { recursive: true })
fs.writeFileSync(__dirname + `/resultados/ruido_${c0.etiqueta || ('p' + c0.paso + '_' + c0.cvar)}.json`, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, cfg: c0, out }, null, 1))
