// ingenieria/diag_fase2_t2.js — diagnóstico fase 2 en el TIEMPO (simula la neurona: por turno.sh en el PC). Ingeniero, 22/11/2026.
// NO calibra ni propone valores: quita/pone UNA pieza cada vez para separar hipótesis sobre el bloqueo tras el primer disparo.
// Uso: turno.sh ingenieria/diag_fase2_t2.js PUNTO=A|B|D
// Por variante: célula de la 3C (sello y unión despejados con la MISMA cuenta del banco), protocolo X1 de Seki (sin ruido) hasta el primer pulso con disparo;
// del primer disparo: pico de zona y cuerpo, anchura en el cuerpo y la zona (f2lib.anchura), voltajes a +5/+10/+20/+40 ms, mínimo de la zona tras el pico,
// disparos en el pulso, y corrientes de la zona (pA) a +10 y +30 ms.
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), F2 = L.F2
const PT = { A: { combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'Wang' }, gNa: 11.314, gKdr: 1 },
  B: { combo: { h: 'ODowd', ka: 5, P: 0, tau: 1500, s: 'TEH1' }, gNa: 90.51, gKdr: 1 },
  D: { combo: { h: 'ODowd', ka: 4.3, P: 'wang', tau: 3580, s: 'Wang' }, gNa: 8, gKdr: 1 } }[process.env.PUNTO || 'A']
const orig = F2.cargarTabla.bind(F2); let EXTRA = null
F2.cargarTabla = (r, v) => { const P = orig(r, v); if (EXTRA) P.variantes = { ...P.variantes, diag: { parche: EXTRA } }; return P }
const f = (x, d = 1) => (Number.isFinite(x) ? +x.toFixed(d) : null)
const KF = { densidades_nSporPF: { siz: { shaker: 1.11 * PT.gNa } } }
const VAR = [
  ['0 base', null, {}],
  ['6 h Ping + Kdr 10 (3C despejada)', null, { h: 'Ping' }, 10],
  ['7 h Ping + Kdr 10 + Kf de Gunay', KF, { h: 'Ping' }, 10],
  ['8 Kdr 10 + Kf de Gunay (h O\'Dowd)', KF, {}, 10],
  ['9 h Ping + Kdr 10 + Kf, MISMO sello/unión forzados si la 3C sale imposible', 'P7', { h: 'Ping' }, 10]]
let base = null
for (const [nom, ex, cmb, gk] of VAR) { const GK = gk ?? PT.gKdr
  const t0 = Date.now(); let c3
  if (ex === 'P7') { EXTRA = KF; c3 = L.celula3C({ ...PT.combo, ...cmb }, { gNa: PT.gNa, gKdr: 5, A: 3 }, 50, ['diag']); EXTRA = null; if (!c3.imposible) { c3.P.densidades_nSporPF.siz.shab = 10; c3.aviso2 = 'sello/unión de Kdr 5' } }
  else if (ex === 'SINRAMAS' || ex === 'KDR10') { if (!base || base.imposible) { console.log(nom, 'sin base'); continue }
    c3 = { ...base, P: JSON.parse(JSON.stringify(base.P)) }
    if (ex === 'SINRAMAS') c3.P.uniones[1] = { nS: 0.001 }; else c3.P.densidades_nSporPF.siz.shab = 10 * PT.gKdr }
  else { EXTRA = ex; c3 = L.celula3C({ ...PT.combo, ...cmb }, { gNa: PT.gNa, gKdr: GK, A: 3 }, 50, ex ? ['diag'] : []); EXTRA = null }
  if (nom.startsWith('0')) base = c3
  if (c3.imposible) { console.log(JSON.stringify({ var: nom, imposible: c3.imposible.slice(0, 160) })); continue }
  const Ps = L.celulaSeki(c3), Ih = L.Ipara(Ps, -63.8), S = F2.crearSola(Ps, { dt: 0.05 }); let n = 0; S.onSpike(() => n++)
  for (let q = 0; q < 8000; q++) { S.setCurrent(0, Ih); S.run(1) }
  let res = null
  for (let k = 1; k <= 14 && !res; k++) { const n0 = n, buf = { t: [], cuerpo: [], siz: [], ramas: [] }, cur = {}; let t1 = null, sv = 0
    for (let q = 0; q < 60000; q++) { S.setCurrent(0, Ih + 8 * k); S.run(0.05); sv += S.v(0)
      buf.t.push(S.t); buf.cuerpo.push(S.v(0)); buf.siz.push(S.vZona()); buf.ramas.push(S.v2())
      if (t1 === null && n > n0) t1 = S.t
      if (t1 !== null) for (const d of [10, 30]) if (!cur[d] && S.t >= t1 + d) { const c = S.corrientes(); cur[d] = Object.fromEntries(Object.entries(c).filter(([kk]) => kk.startsWith('siz.')).map(([kk, x]) => [kk.slice(4), f(x.I_pA, 1)])); cur[d].V = [f(S.v(0)), f(S.vZona()), f(S.v2())] } }
    const nP = n - n0
    if (t1 !== null) { const i1 = buf.t.findIndex(x => x >= t1), lo = Math.max(0, i1 - 200), hi = Math.min(buf.t.length, i1 + 1200)
      const wc = L.anchura({ t: buf.t.slice(lo, hi), cuerpo: buf.cuerpo.slice(lo, hi) }), wz = L.anchura({ t: buf.t.slice(lo, hi), cuerpo: buf.siz.slice(lo, hi) })
      let ip = i1; for (let i = i1; i < i1 + 100; i++) if (buf.siz[i] > buf.siz[ip]) ip = i; let mn = Infinity; for (let i = ip; i < Math.min(buf.t.length, ip + 400); i++) mn = Math.min(mn, buf.siz[i])
      const at = d => { const i = Math.min(buf.t.length - 1, i1 + Math.round(d / 0.05)); return [f(buf.cuerpo[i]), f(buf.siz[i])] }
      res = { I_pulso: 8 * k, umbral_soma_medio: f(sv / 60000, 2), disparos_en_pulso: nP, zona: { pico: f(buf.siz[ip]), altura: f(wz.altura), anchura: f(wz.anchura, 2), min_20ms_tras_pico: f(mn) }, cuerpo: { altura: f(wc.altura), anchura: f(wc.anchura, 2), comienzo: f(wc.comienzo) },
        V_cuerpo_zona: { '+5': at(5), '+10': at(10), '+20': at(20), '+40': at(40), '+100': at(100) }, corrientes_zona_pA: cur } }
    else for (let q = 0; q < 11000; q++) { S.setCurrent(0, Ih); S.run(1) } }
  console.log(JSON.stringify({ var: nom, sello_GOhm: f(c3.Rsello / 1000, 3), union_nS: f(c3.union_nS, 3), Ih: f(Ih, 2), res, seg: (Date.now() - t0) / 1000 })) }
