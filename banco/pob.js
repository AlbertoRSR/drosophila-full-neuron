// RÉPLICA DE POBLACIÓN de Seki Fig. 2 D4 — regla v6d DEFINITIVA (20261122-*-v6d-DEFINITIVA.md); detalles del banco -022512 (puntos 1–2: tabla y conversión). Banco, 22/11/2026.
// Para UNA variante y UNA A (ANS):
//   1) tabla «umbral base → umbral efectivo de Seki» (ΔI 8 pA, sin ruido, bases −60…−20 de 1 en 1);
//   2) células: umbrales efectivos en cuantiles fijos (i − 0,5)/6 de N(−36,0; DE) → base (interpolación en la tabla; fuera → borde y se cuenta);
//      PARTE=decide: DE 7,9 con escalones de 7,5 mV. PARTE=info: DE 7,9 con 5 y 10 mV; DE 5 y 12 con 7,5 mV; y una rejilla de umbrales base −60…−20 cada 1 mV
//      con 7,5 mV para las 50 réplicas aleatorias (célula más cercana de la rejilla ⚪).
//   Serie de cada célula: potenciales de base (sin disparos) −50, −50 + s, … hasta el primero ≥ −15 mV sin corregir; corriente interpolada en la rejilla exacta
//   de 2,5 mV (resultados/pob_corrientes.json); pulsos de 3 s cada 11 s, célula asentada 8 s; inicial = [t₁, t₁+0,2); tardía = [2,0; 2,2).
// Guarda resultados/pob_<parte>_<etiqueta>_a<A>.json. Sin ruido.
const fs = require('fs'), B = require('./banco_full.js'), cfg = B.leerConfig(), SHA = B.sha(cfg.motor), env = process.env, PARTE = env.PARTE || 'decide'
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R, CORR = cfg.corrSeki ?? 13, IH = 1000 * (-50 - CORR - cfg.V0) / RP
const celda = u => ({ ...cfg, umbral: u, sig: 0, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP })
// H13 (22/11 06:55): si existe resultados/pob_corrientes_<ETIQUETA>.json (pob_curvas.js MODO=corrientes con la MISMA variante: la NaP cambia la I(V) sin disparos y la R pasiva), se usa esa rejilla
const CIF = __dirname + `/resultados/pob_corrientes_${cfg.etiqueta || 'x'}.json`, CI = JSON.parse(fs.readFileSync(fs.existsSync(CIF) ? CIF : __dirname + '/resultados/pob_corrientes.json', 'utf8')).out
if (fs.existsSync(CIF)) console.log('  corrientes: ' + CIF.split('/').pop())
const Ide = V => { for (let k = 0; k + 1 < CI.length; k++) if (V >= CI[k].V - 1e-9 && V <= CI[k + 1].V + 1e-9) { const w = (V - CI[k].V) / (CI[k + 1].V - CI[k].V); return CI[k].I * (1 - w) + CI[k + 1].I * w } throw new Error('potencial fuera de la rejilla de corrientes: ' + V) }
const ppf = p => { const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924], b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857], c = [-7.78489400243029e-3, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878], e = [7.78469570904146e-3, 0.32246712907004, 2.445134137143, 3.75440866190742]
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((e[0] * q + e[1]) * q + e[2]) * q + e[3]) * q + 1) }
  if (p > 1 - 0.02425) return -ppf(1 - p); const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1) }
const cuantiles = DE => [1, 2, 3, 4, 5, 6].map(i => -36 + DE * ppf((i - 0.5) / 6))
function serie(u, s) { const { b } = B.crear(celda(u), false), ts = []; b.onSpike((n, x) => ts.push(x)); const set = I => b.setCurrent(0, IH + I)
  const Vs = []; for (let V = -50; ; V += s) { Vs.push(+V.toFixed(4)); if (V >= -15 - 1e-9) break }
  for (let q = 0; q < 8000; q++) { set(0); b.run(1) } const out = []
  for (const V of Vs) { const I = Ide(V), t0 = b.t; for (let q = 0; q < 3000; q++) { set(I); b.run(1) } const sp = ts.filter(x => x >= t0 && x < t0 + 3000).map(x => (x - t0) / 1000), t1 = sp[0]
    out.push({ V, I, fi: t1 === undefined ? 0 : sp.filter(t => t >= t1 && t < t1 + 0.2).length / 0.2, ft: sp.filter(t => t >= 2.0 && t < 2.2).length / 0.2 }); for (let q = 0; q < 11000; q++) { set(0); b.run(1) } }
  return out }
function tabla() { const filas = []; for (let u = -60; u <= -20; u++) { const { b } = B.crear(celda(u), false); let ef = NaN, I = 0; for (let q = 0; q < 8000; q++) { b.setCurrent(0, IH); b.run(1) }
    for (let k = 1; k <= 14; k++) { I = 8 * k; const s0 = b.spikes[0]; let sv = 0; for (let q = 0; q < 3000; q++) { b.setCurrent(0, IH + I); b.run(1); sv += b.v(0) } const n = b.spikes[0] - s0
      for (let q = 0; q < 11000; q++) { b.setCurrent(0, IH); b.run(1) } if (n > 0) { ef = sv / 3000; break } } filas.push({ base: u, efectivo: ef, I }) } return filas }
function aBase(T, th) { const f = T.filter(x => !isNaN(x.efectivo)); for (let k = 0; k + 1 < f.length; k++) { const a = f[k], z = f[k + 1]; if ((a.efectivo - th) * (z.efectivo - th) <= 0) return { u: a.base + (th - a.efectivo) / ((z.efectivo - a.efectivo) || 1) * (z.base - a.base), fuera: false } }
  return { u: th < f[0].efectivo ? f[0].base : f[f.length - 1].base, fuera: true } }
const A = cfg.ans, et = cfg.etiqueta || 'x', sal = __dirname + `/resultados/pob_${PARTE}_${et}_a${A}.json`
console.log(`POBLACIÓN SEKI v6d (${PARTE}) · ${new Date().toISOString()} · motor sha256 ${SHA} · F Vi ${cfg.fvi ?? 'motor'} ki ${cfg.fki ?? 'motor'} ka ${cfg.fka} · C ${JSON.stringify(cfg.adapt.C || {})} · A ${A} nS · sin ruido`)
const tf = __dirname + `/resultados/pob_tabla_${et}_a${A}.json`
const T = fs.existsSync(tf) ? JSON.parse(fs.readFileSync(tf, 'utf8')).filas : (() => { const t = tabla(); fs.writeFileSync(tf, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, A, filas: t }, null, 1)); return t })()
const out = { fecha: new Date().toISOString(), sha256: SHA, cfg, A, poblaciones: {} }
const pobl = (DE, s) => { const ths = cuantiles(DE), cel = ths.map(th => { const r = aBase(T, th); return { th, ...r, serie: serie(r.u, s) } }); return { DE, s, celdas: cel, fuera: cel.filter(c => c.fuera).length } }
if (PARTE === 'decide') { out.poblaciones['7.9_7.5'] = pobl(7.9, 7.5); const p = out.poblaciones['7.9_7.5']; console.log(`  bases ${p.celdas.map(c => c.u.toFixed(2)).join(' · ')} (fuera de la tabla: ${p.fuera})`) }
else { for (const [DE, s] of [[7.9, 5], [7.9, 10], [5, 7.5], [12, 7.5]]) out.poblaciones[DE + '_' + s] = pobl(DE, s)
  out.rejilla = []; for (let u = -60; u <= -20; u++) out.rejilla.push({ u, serie: serie(u, 7.5) }) }
fs.writeFileSync(sal, JSON.stringify(out, null, 1)); console.log(`  guardado ${sal.split('/').pop()}`)
