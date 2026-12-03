// Fase 3, FINAL: la REFERENCIA DE LA FASE 1 (motor 1, V1 con A 2, umbral −43) con el MISMO formato de salida que banco/f2/cadena.js, para puntuacion.js.
// Banco, 23/11/2026. Regla v3 + adendas 3, 4, 5b, 5c. Ruido de conductancia (adenda 5c): EN=cal → E_n con D13 por bisección EN ESTE MOTOR (banco_full con EN;
//   mismos tres tramos y orden que f2lib.calibrarEN: [−300, −46,3], [−44,3, VREF − 2], [VREF + 2, 300]; 4 semillas 1001…; tolerancia 0,02 mV; dispara antes del escalón = ∞).
// σ y τ: los de D6 de la fase 1 a cada escalón (4,43 / 5,54 / 6,69 pA, 40 ms; lectura vectorial = D6 1,71), escalados × D6/1,71 para la lectura 1,87.
// Seki: umbral efectivo de la tabla de la población (base −43, A 2) y curvas de la población v6d ya corrida (pob_decide_V1_a2; motor 2a173a72, = 1dbde731 con NaP apagada);
//   la anchura no existe en el motor 1 (no dibuja el disparo): NaN → suelo (adenda 3 §8.1). D14 (altura en el soma): NaN → suelo.
// Uso: turno.sh banco/f3/cadena_f1.js CONFIG=…/config_corregido.json CVAR=absoluta FVI=-41.4 FKI=4.8 UMBRAL=-43 ANS=2 TAUI=40 PASO=40|50|60 D6=1.71|1.87 EN=cal [SEMILLAS=30] [SEMILLA0=1]
'use strict'
const path = require('path'), fs = require('fs'), E = path.join(__dirname, '..', '..')
const ENCAL = process.env.EN === 'cal', EN0 = process.env.EN; delete process.env.EN
const D6 = +(process.env.D6 || 1.71), PASO = +(process.env.PASO || 50), NS = +(process.env.SEMILLAS || 30), S0 = +(process.env.SEMILLA0 || 1)
const SIG = { 40: 4.43, 50: 5.54, 60: 6.69 }[PASO] * D6 / 1.71
const BF = () => { delete require.cache[require.resolve(path.join(E, 'banco', 'banco_full.js'))]; return require(path.join(E, 'banco', 'banco_full.js')) }   // EN se lee al cargar
const conEN = en => { if (en === null) delete process.env.EN; else process.env.EN = String(en); const B = BF(); delete process.env.EN; return B }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), RM = L.real3C()
const cfgDe = B => { const c = B.leerConfig(); c.sig = SIG; c.taui = +(process.env.TAUI || 40); c.lectura = 'vector'; return c }
function d13(en) { const B = conEN(en), c = { ...cfgDe(B), dur: 600, post: 0 }; let s = 0
  for (let k = 1; k <= 4; k++) { const o = B.corre(c, 1000 + k); if (o.sp.some(t => t >= -1.8 && t < 0)) return Infinity; const m = B.medir(B.LECT.vector.leer(o), o.sp, o.off, B.LECT.vector); if (!(Math.abs(m.D1_v_antes + 45.3) <= 1.5)) return Infinity; s += m.D13_sd_antes / 4 }
  return Number.isNaN(s) ? Infinity : s }
function calibrarEN() { const obj = RM.D13_sd_antes, VREF = -23.55, tol = 0.02, nmax = 14
  const tramo = (lo, hi) => { let flo = d13(lo) - obj, fhi = d13(hi) - obj, it = 2; const ev = [[lo, flo + obj], [hi, fhi + obj]]
    if (flo * fhi > 0) return { ok: false, ev }
    while (it < nmax) { const m = (lo + hi) / 2, fm = d13(m) - obj; it++; ev.push([m, fm + obj]); if (Math.abs(fm) < tol) return { ok: true, en: m, d13: fm + obj, ev }; if (fm * flo > 0) { lo = m; flo = fm } else { hi = m; fhi = fm } }
    const m = (lo + hi) / 2; return { ok: true, en: m, d13: d13(m), ev } }
  const r = tramo(-300, -46.3); if (r.ok) return { EN: r.en, D13: r.d13, real: obj, evaluaciones: r.ev, tramo: 'bajo V antes' }
  const r1 = tramo(-44.3, VREF - 2); if (r1.ok) return { EN: r1.en, D13: r1.d13, real: obj, evaluaciones: r.ev.concat(r1.ev), tramo: 'entre V antes y VREF' }
  const r2 = tramo(VREF + 2, 300); if (r2.ok) return { EN: r2.en, D13: r2.d13, real: obj, evaluaciones: r.ev.concat(r1.ev, r2.ev), tramo: 'excitador' }
  const todas = r.ev.concat(r1.ev, r2.ev).sort((x, y) => Math.abs(x[1] - obj) - Math.abs(y[1] - obj)); return { imposible: 'ninguna E_n da D13', EN: todas[0][0], D13: todas[0][1], real: obj, evaluaciones: todas } }
const out = { fecha: new Date().toISOString(), motor: 'fase 1 (V1, A 2)', PASO, D6, ruido: { sig_objetivo: SIG, taui: +(process.env.TAUI || 40) }, semillas: [] }
let EN = EN0 != null && EN0 !== '' && !ENCAL ? +EN0 : null
if (ENCAL) { const ce = calibrarEN(); out.ruido.calibrarEN = ce; EN = ce.EN } out.ruido.EN = EN
const B = conEN(EN), cfg = cfgDe(B); out.shas = { motor: B.sha(cfg.motor), banco_full: L.sha(path.join(E, 'banco', 'banco_full.js')) }; out.cfg = cfg
for (let s = S0; s < S0 + NS; s++) { const o = B.corre(cfg, s), cols = B.LECT.vector.leer(o), m = B.medir(cols, o.sp, o.off, B.LECT.vector)
  const mid = cols.lo.map((x, k) => (x + cols.hi[k]) / 2), col = t => { let b = 0; for (let k = 1; k < cols.T.length; k++) if (Math.abs(cols.T[k] - t) < Math.abs(cols.T[b] - t)) b = k; return mid[b] }
  m.D4_v30 = col(0.030); m.D4_v50f3 = col(0.050); m.D4_v100 = col(0.100)
  const z = B.reposo(cfg, s), { tiempos, ...mm } = m
  out.semillas.push({ semilla: s, ...mm, tiempos, D14_altura_soma: NaN, D17_disp: z.n, D17_v: z.v }) }
const T = JSON.parse(fs.readFileSync(path.join(E, 'banco', 'resultados', 'pob_tabla_V1_a2.json'), 'utf8')).filas.find(f => f.base === -43)
out.seki = { umbral: T.efectivo, anchura: NaN, fuente: 'pob_tabla_V1_a2 (base −43, A 2)' }
out.exigida_10s_m62 = null
const et = `f1_V1_a2_u43_p${PASO}_d${D6}${ENCAL ? '_ENcal' : ''}${S0 > 1 ? '_s' + S0 : ''}`
fs.writeFileSync(path.join(E, 'banco', 'resultados', `f2c_${et}.json`), JSON.stringify(out))
console.log(et, `EN ${EN} · semillas ${out.semillas.length} · D10 medio ${(out.semillas.reduce((a, b) => a + b.D10_total, 0) / out.semillas.length).toFixed(1)}`)
