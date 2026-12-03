// Diagnóstico (no decide): anchura con ventana +60 ms y efecto de g_Kdr alto (30, 100 nS/pF) en puntos con umbral cerca de −36.
const L = require('./f2lib.js')
const pts = [['ODowd', 5, 0, 1500, 'Wang', 11.314], ['ODowd', 5, 0, 1500, 'TEH1', 90.51], ['ODowd', 5, 0, 1500, 'TEH1', 128]]
for (const [h, ka, P, tau, s, gNa] of pts) for (const gKdr of [1, 10, 30, 100]) {
  const c3 = L.celula3C({ h, ka, P, tau, s }, { gNa, gKdr, A: 3 }); if (c3.imposible) { console.log(s, gNa, gKdr, 'IMPOSIBLE'); continue }
  const Ps = L.celulaSeki(c3), Ih = L.Ipara(Ps, -63.8), S = L.F2.crearSola(Ps, { dt: 0.05 }); let n = 0; S.onSpike(() => n++)
  for (let q = 0; q < 8000; q++) { S.setCurrent(0, Ih); S.run(1) }
  let res = null
  for (let k = 1; k <= 14 && !res; k++) { const n0 = n; S.grabar(0, 1); let sv = 0; for (let q = 0; q < 3000; q++) { S.setCurrent(0, Ih + 8 * k); S.run(1); sv += S.v(0) } const g = S.grabacion(); S.grabar(-1)
    if (n > n0) { const i1 = g.siz.findIndex(x => x > -10), lo = Math.max(0, i1 - 200), hi = Math.min(g.t.length, i1 + 1200)
      const wc = L.anchura({ t: g.t.slice(lo, hi), cuerpo: g.cuerpo.slice(lo, hi) }), wz = L.anchura({ t: g.t.slice(lo, hi), cuerpo: g.siz.slice(lo, hi) })
      res = { umbral: sv / 3000, I: 8 * k, soma: wc, zona: wz, v_soma_10_20_40ms: [200, 400, 800].map(d => +g.cuerpo[Math.min(g.cuerpo.length - 1, i1 + d)].toFixed(1)) } }
    else for (let q = 0; q < 11000; q++) { S.setCurrent(0, Ih); S.run(1) } }
  console.log(s, gNa, gKdr, JSON.stringify(res)) }
