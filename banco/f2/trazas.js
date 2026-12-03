// Trazas para el diagnóstico (encargo del director; NO decide nada). Protocolo X1 de Seki (sin ruido): pulso del umbral; se guarda de −20 a +50 ms del primer
// cruce de la zona, cada 0,05 ms: voltajes de cuerpo, zona y ramas, y corrientes / conductancias / compuertas de cada canal (cuerpo y zona) y fugas.
const L = require('./f2lib.js'), fs = require('fs')
const PTS = [
  { nom: 'A_ODowd_Wang_g11_k1', combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'Wang' }, gNa: 11.314, gKdr: 1 },
  { nom: 'B_ODowd_TEH1_g90_k1', combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'TEH1' }, gNa: 90.51, gKdr: 1 },
  { nom: 'C_ODowd_TEH1_g128_k3', combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'TEH1' }, gNa: 128, gKdr: 3 },
  { nom: 'D_central_ODowd_ka4.3_wang_t3580_Wang_g8_k1', combo: { h: 'ODowd', ka: 4.3, P: 'wang', tau: 3580, s: 'Wang' }, gNa: 8, gKdr: 1 }]
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), nota: 'A = 3 nS; Seki: partida −63,8 corregido, ΔI 8 pA, pulsos 3 s / 11 s; t en ms desde el primer cruce de la zona (−10 mV)', puntos: [] }
for (const p of PTS) { const c3 = L.celula3C(p.combo, { gNa: p.gNa, gKdr: p.gKdr, A: 3 }); if (c3.imposible) { out.puntos.push({ ...p, imposible: c3.imposible }); continue }
  const Ps = L.celulaSeki(c3), Ih = L.Ipara(Ps, -63.8), S = L.F2.crearSola(Ps, { dt: 0.05 }); let n = 0; S.onSpike(() => n++)
  for (let q = 0; q < 8000; q++) { S.setCurrent(0, Ih); S.run(1) }
  let tr = null
  for (let k = 1; k <= 14 && !tr; k++) { const n0 = n, buf = []; let t1 = null
    for (let q = 0; q < 3000 * 20 && !(t1 !== null && S.t > t1 + 50); q++) { S.setCurrent(0, Ih + 8 * k); S.run(0.05)
      const c = S.corrientes(), fila = { t: S.t, V: { cuerpo: S.v(0), zona: S.vZona(), ramas: S.v2() }, canales: {} }
      for (const [kk, x] of Object.entries(c)) if (!kk.startsWith('_') && !kk.startsWith('ramas.')) fila.canales[kk] = x
      buf.push(fila); if (buf.length > 400 && t1 === null) buf.shift(); if (t1 === null && n > n0) t1 = S.t }
    if (t1 !== null) tr = { I_pulso: 8 * k, Ih, t1, filas: buf.map(f => ({ ...f, t: +(f.t - t1).toFixed(3) })) }
    else { for (let q = 0; q < 11000; q++) { S.setCurrent(0, Ih); S.run(1) } } }
  out.puntos.push({ ...p, P_usado: c3.Pusado, Rsello: c3.Rsello, union_nS: c3.union_nS, via: c3.via, traza: tr }); console.log(p.nom, tr ? `${tr.filas.length} muestras, pulso ${tr.I_pulso} pA` : 'sin disparo') }
fs.writeFileSync(__dirname + '/../resultados/f2_trazas_diagnostico.json', JSON.stringify(out))
