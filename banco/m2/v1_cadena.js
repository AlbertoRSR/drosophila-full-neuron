// banco/m2/v1_cadena.js — MISIÓN 2, vía V1 (y V4/V5 sobre los mismos): la 3C en UNA célula, a UN escalón (PASO) y UNA duración (DUR 6|3 s). Banco, 26/11/2026.
// Copia de banco/f2/cadena.js (misma célula: rPasivaPara 'protocolo' a ESE escalón; ruido OU con D6 y E_n con D13 = EN=cal; mismas semillas y medidas), con:
//   (1) DUR=3|6: escalón de DUR s. Con 3 s, las ventanas de medir() DENTRO y DESPUÉS del escalón se multiplican por K = 0,5 (matematicas-puntuacion.md §5):
//       meseta, D4 (30/50/100 ms → 15/25/50), D5, D11, D12, deriva, D15; NO se escalan: la ventana de antes del escalón (D1, D13), la exclusión de ±60 ms
//       alrededor de cada disparo ni los retrasos de la autocorrelación. La deriva sale en mV/s de tiempo real (la puntuación compara con real/K).
//       Se declara duracion_escalon_s. El ruido (D6) y E_n (D13) se calibran SIEMPRE con el protocolo de 6 s (es una propiedad de la célula) ⚪.
//   (2) Sin Seki (MISION §3.5: secundario, no filtra ni elige). Se mantienen D14 (altura en el soma), D17 (reposo propio) y la exigida de 10 s a −62 mV.
//   (3) Nombre de salida con MODNOM que lleva la duración; si el archivo ya existe NO se pisa: se añade _dup<CORRIDA> y se avisa.
// Uso: banco/turno.sh motor3/banco3.js SCRIPT=banco/m2/v1_cadena.js H=ODowd KA=3.5 P=0 TAU=3580 S=Wang GNA= GKDR= A= PASO= DUR=6|3 D6=1.71 EN=cal
//      EXTRA=m3_distal_200 MODNOM=v1_<g>_<k>_dur<DUR> SEMILLAS=3 [SEMILLA0=1]
'use strict'
const ENCAL = process.env.EN === 'cal'; if (ENCAL) delete process.env.EN
const L = require('../f2/f2lib.js'), env = process.env, fs = require('fs'), path = require('path'), crypto = require('crypto')
const combo = { h: env.H, ka: env.KA ? +env.KA : null, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, dens = { gNa: +env.GNA, gKdr: +env.GKDR, A: +env.A }
const PASO = +(env.PASO || 50), D6 = +(env.D6 || 1.71), NS = +(env.SEMILLAS || 3), S0 = +(env.SEMILLA0 || 1), dtSub = +(env.DTSUB || 0.025), DUR = +(env.DUR || 6)
if (![3, 6].includes(DUR)) throw new Error('DUR=3|6'); const K = DUR / 6
const EXTRA = env.EXTRA ? env.EXTRA.split(',') : [], EQ = env.EQ !== '0'
const B = L.B, LL = B.LECT.vector

// medir() de banco_full.js con las ventanas del escalón × K (con K = 1 es la misma función: comprobado con la real, ver v1_comprobar_medir.js)
function medirK(cols, sp, off, K) {
  const FIN = off + 1e-6, EXCL = 0.06
  const { T, lo, hi } = cols, mid = lo.map((x, k) => (x + hi[k]) / 2), d = sp.filter(t => t >= 0 && t < FIN), todos = sp
  const libre = k => !todos.some(s => Math.abs(T[k] - s) <= EXCL + 1e-4)
  const sel = (a, z) => { const r = []; for (let k = 0; k < T.length; k++) if (T[k] >= a && T[k] < z && libre(k)) r.push(k); return r }
  const media = (a, z, y = mid) => { const ix = sel(a, z); return ix.length ? ix.reduce((s, k) => s + y[k], 0) / ix.length : NaN }
  const ruido = (a, z) => { const ix = sel(a, z), ok = new Set(ix), mu = ix.reduce((s, k) => s + mid[k], 0) / ix.length, v = ix.reduce((s, k) => s + (mid[k] - mu) ** 2, 0) / ix.length
    const r = Lg => { let s = 0, n = 0; for (const k of ix) if (ok.has(k + Lg)) { s += (mid[k] - mu) * (mid[k + Lg] - mu); n++ } return s / n / v }
    return { sd: Math.sqrt(v), r: LL.lags.map(r) } }
  const col = t => { let b = 0; for (let k = 1; k < T.length; k++) if (Math.abs(T[k] - t) < Math.abs(T[b] - t)) b = k; return mid[b] }
  const mes = media(0.3 * K, 5.5 * K), rm = ruido(0.3 * K, 5.5 * K), ra = ruido(-1.8, LL.finAntes), e = t => K * LL.esc(t)
  const cam = d.filter(t => t > 0.2 * K && t < 5.2 * K).map(t => media(t + 0.1 * K, t + 0.3 * K) - media(t - 0.15 * K, t - 0.03 * K)).filter(x => !isNaN(x))
  const tard = d.filter(t => t > 2 * K).map(t => media(t - 0.15 * K, t - 0.03 * K)).filter(x => !isNaN(x))
  let vmax = -1e9; for (const k of sel(0.3 * K, 5.5 * K)) vmax = Math.max(vmax, mid[k])
  let vmin = 1e9; for (const k of sel(off + 0.05 * K, off + 0.4 * K)) vmin = Math.min(vmin, mid[k])
  const cuenta = (a, z) => d.filter(t => t >= a && t < z).length
  const ixd = sel(0.3 * K, 5.5 * K), mtd = ixd.reduce((a, k) => a + T[k], 0) / (ixd.length || 1), mvd = ixd.reduce((a, k) => a + mid[k], 0) / (ixd.length || 1)
  const derivaDD = ixd.length > 2 ? ixd.reduce((a, k) => a + (T[k] - mtd) * (mid[k] - mvd), 0) / ixd.reduce((a, k) => a + (T[k] - mtd) ** 2, 0) : NaN
  return { D1_v_antes: media(-1.8, LL.finAntes), D2_disp_antes: sp.filter(t => t < 0).length, D3_meseta: mes, D3_meseta_bordeInf: media(0.3 * K, 5.5 * K, lo),
    D4_v50: col(0.0476 * K), D4_v300: col(0.2952 * K), D5_cambio: cam.length ? cam.reduce((a, b) => a + b, 0) / cam.length : NaN, D5_n: cam.length,
    D6_sd: rm.sd, D6_r19: rm.r[0], D6_r38: rm.r[1], D6_r57: rm.r[2], D6_r95: rm.r[3],
    D7_primer: d.length ? d[0] : NaN, D8_grupo_05_1: cuenta(e(0.5), e(1.0)), D9_tras2: d.filter(t => t > 2 * K).length, D9_ultimo: d.length ? d[d.length - 1] : NaN,
    D10_total: d.length, D11_vmax: vmax, D12_antesTardios: tard.length ? tard.reduce((a, b) => a + b, 0) / tard.length - mes : NaN,
    D13_sd_antes: ra.sd, D13_r19: ra.r[0], D13_r38: ra.r[1], D13_r57: ra.r[2], D13_r95: ra.r[3],
    D15_v_01: col(off + 0.1 * K), D15_min: vmin, D15_media_08_18: media(off + 0.8 * K, off + 1.8 * K), DD_deriva: derivaDD,
    V_antes1: cuenta(0, e(1)), V_1a2: cuenta(e(1), e(2)), tiempos: d } }
module.exports = { medirK }
if (require.main !== module && !env.SCRIPT) return

const out = { fecha: new Date().toISOString(), corrida: env.CORRIDA || null, script: 'banco/m2/v1_cadena.js', sha_script: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex'),
  shas: L.SHAS(), combo, dens, extra: EXTRA, modnom: env.MODNOM || null, equilibrio: EQ, PASO, D6, dtSub, duracion_escalon_s: DUR, K, semillas: [] }
const c3 = L.celula3C(combo, dens, PASO, EXTRA, 'protocolo')
if (c3.imposible) out.imposible = c3.imposible
else {
  out.P_usado = c3.Pusado; out.pasivo = { Rsello: c3.Rsello, union: c3.union_nS, disparosQuitados: c3.disparosQuitados }
  const rz = L.ruidoD6(c3, { paso: PASO, dtSub, equilibrio: EQ, en: null }), sig = rz.sig * D6 / rz.real_sd; out.ruido = { ...rz, sig_objetivo: sig, D6 }
  let EN = env.EN != null && env.EN !== '' ? +env.EN : null
  if (ENCAL) { const ce = L.calibrarEN(c3, rz, { dtSub, equilibrio: EQ }); out.ruido.calibrarEN = ce; EN = ce.EN }
  out.ruido.EN = EN
  for (let s = S0; s < S0 + NS; s++) {
    const o = L.corre3C(c3, { paso: PASO, sig, taui: rz.taui, semilla: s, dtSub, equilibrio: EQ, en: EN, dur: DUR * 1000 }), cols = LL.leer(o), m = medirK(cols, o.sp, o.off, K)
    const mid = cols.lo.map((x, k) => (x + cols.hi[k]) / 2), col = t => { let b = 0; for (let k = 1; k < cols.T.length; k++) if (Math.abs(cols.T[k] - t) < Math.abs(cols.T[b] - t)) b = k; return mid[b] }
    m.D4_v30 = col(0.030 * K); m.D4_v50f3 = col(0.050 * K); m.D4_v100 = col(0.100 * K)
    const alt = []; for (const t of o.sp.filter(x => x >= 0 && x < o.off)) { const k = Math.round(t * 1000) + 1800; let pk = -1e9, b = 1e9; for (let j = k - 3; j <= k + 6; j++) if (o.v[j] !== undefined) pk = Math.max(pk, o.v[j]); for (let j = k - 20; j < k - 3; j++) if (o.v[j] !== undefined) b = Math.min(b, o.v[j]); alt.push(pk - b) }
    const z = L.reposo(c3, { sig, taui: rz.taui, semilla: s, dtSub, en: EN })
    const { tiempos, ...mm } = m
    out.semillas.push({ semilla: s, ...mm, tiempos, D14_altura_soma: alt.length ? alt.reduce((a, b) => a + b, 0) / alt.length : NaN, D17_disp: z.n, D17_v: z.v,
      traza_1ms: s === S0 ? o.v.map(x => +x.toFixed(2)) : undefined })   // la primera semilla guarda la traza (−1,8 s … fin), para mirarla
  }
  { const RL = c3._RL || (c3._RL = L.reposoLibre(c3.P)); out.reposoLibre = { raices: RL.raices.map(r => ({ v: r.v, estable: r.estable })), elegida: RL.elegida ? RL.elegida.v : null } }
  { const S = L.F2.crearSola(c3.P, { dt: 0.05, dtSub }); let n = 0; S.onSpike(() => n++); const I62 = L.Ipara(c3.P, -62); for (let q = 0; q < 10000; q++) { S.setCurrent(0, I62); S.run(1) } out.exigida_10s_m62 = { I_pA: I62, disparos: n } }
}
const et = `${L.comboTexto(combo)}${EXTRA.length ? '_x' + EXTRA.join('+') : ''}${env.MODNOM ? '_m' + env.MODNOM : ''}${ENCAL ? '_ENcal' : ''}_s${combo.s}_g${dens.gNa}_k${dens.gKdr}_a${dens.A}_p${PASO}_d${D6}${S0 > 1 ? '_s' + S0 : ''}`
let f = path.join(__dirname, '..', 'resultados', `f2c_${et}.json`)
if (fs.existsSync(f)) { console.error('AVISO: ya existe ' + f + ' → no se pisa'); f = f.replace(/\.json$/, `_dup${env.CORRIDA || Date.now()}.json`) }
fs.writeFileSync(f, JSON.stringify(out))
console.log(et, out.imposible || `dur ${DUR} s · semillas ${out.semillas.length} · D10 ${out.semillas.map(s => s.D10_total).join('/')} · primer ${out.semillas.map(s => (s.D7_primer || NaN).toFixed(3)).join('/')} · altura ${out.semillas.map(s => (s.D14_altura_soma || NaN).toFixed(1)).join('/')} · quitados ${out.pasivo.disparosQuitados}`)
