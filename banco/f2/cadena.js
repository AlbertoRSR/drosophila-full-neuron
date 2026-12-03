// Fase 2, paso 4 (y potencia con el motor dedicado de una s): la 3C completa en UNA célula admisible, a un escalón y una lectura de D6.
//   Célula: rPasivaPara 'protocolo' a ESE escalón (se apuntan los disparos quitados); ruido OU recalibrado con D6 a ese escalón y escalado a la sd objetivo
//   (D6 1,71 = lectura vectorial; 1,87 = la antigua: margen de la mezcla); 30 semillas (SEMILLA0); por semilla: medir() de banco_full (lectura vectorial),
//   altura del disparo en el soma (D14, cota inferior), D17 (reposo propio sin sello: disparos en 2 s y voltaje) y 10 s a −62 mV sin corriente (exigida).
// Uso: turno.sh banco/f2/cadena.js H= KA= P= TAU= S= GNA= GKDR= A= PASO=40|50|60 D6=1.71|1.87 [EXTRA=] [SEMILLAS=30] [SEMILLA0=1] [DTSUB=0.025] [ETIQUETA=]
// Fase 3 (adenda 5c): EN=cal → E_n calibrado con D13 en ESTA célula (f2lib.calibrarEN, con σ y τ de D6); EN=<número> → ese E_n; sin EN → ruido de corriente.
// DUR (técnico, 26/11/2026; misión 2, V4/V5; orden del director): DUR=3|6 → escalón de DUR s, medir() con las ventanas del escalón × K = DUR/6
//   (medirK de banco/m2/v1_cadena.js, la misma del banco), D4 × K, ventanas del PASIVO (V antes y meseta de rPasivaPara) × K, duracion_escalon_s
//   declarado y nombre de salida con _dur<DUR>_<CORRIDA> (único). SIN DUR: todo igual que antes (bit a bit).
const ENCAL = process.env.EN === 'cal'; if (ENCAL) delete process.env.EN
const L = require('./f2lib.js'), env = process.env, fs = require('fs')
const combo = { h: env.H, ka: env.KA ? +env.KA : null, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, dens = { gNa: +env.GNA, gKdr: +env.GKDR, A: +env.A }
const PASO = +(env.PASO || 50), D6 = +(env.D6 || 1.71), NS = +(env.SEMILLAS || 30), S0 = +(env.SEMILLA0 || 1), dtSub = +(env.DTSUB || 0.025)
const DUR = env.DUR ? +env.DUR : null; if (DUR !== null && ![3, 6].includes(DUR)) throw new Error('cadena: DUR=3|6')
const K = DUR ? DUR / 6 : 1   // factor de tiempo de las ventanas (puntuacion_directa.js usa el mismo K)
const medirK = DUR ? (() => { const sv = env.SCRIPT; delete env.SCRIPT   // v1_cadena.js solo exporta medirK si no se le pide correr
  try { return require('../m2/v1_cadena.js').medirK } finally { if (sv !== undefined) env.SCRIPT = sv } })() : null
const PROTO = DUR ? { antes: [-1800 * K, -40 * K], meseta: [300 * K, 5500 * K] } : null   // ventanas del pasivo (por defecto −1800…−40 y 300…5500 ms)
const EXTRA = env.EXTRA ? env.EXTRA.split(',') : [], EQ = env.EQ !== '0'   // adenda 4: equilibrio con el sello por defecto; EQ=0 = 8 s (sensibilidad)
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), combo, dens, extra: EXTRA, modnom: env.MODNOM || null, equilibrio: EQ, PASO, D6, dtSub, semillas: [] }
if (DUR) { out.duracion_escalon_s = DUR; out.K = K; out.pasivo_ventanas_ms = PROTO; out.corrida = env.CORRIDA || null }
const c3 = DUR ? L.celula3C(combo, dens, PASO, EXTRA, 'protocolo', PROTO) : L.celula3C(combo, dens, PASO, EXTRA, 'protocolo')
if (c3.imposible) out.imposible = c3.imposible
else {
  out.P_usado = c3.Pusado; out.pasivo = { Rsello: c3.Rsello, union: c3.union_nS, disparosQuitados: c3.disparosQuitados }
  // σ y τ con D6 en la meseta (ruido de corriente; con E_n el factor es ≈ 1 en VREF); en = null explícito para que no lea EN del entorno (banco3 carga f2lib antes)
  const rz = L.ruidoD6(c3, { paso: PASO, dtSub, equilibrio: EQ, en: null }), sig = rz.sig * D6 / rz.real_sd; out.ruido = { ...rz, sig_objetivo: sig, D6 }
  let EN = env.EN != null && env.EN !== '' ? +env.EN : null
  if (ENCAL) { const ce = L.calibrarEN(c3, rz, { dtSub, equilibrio: EQ }); out.ruido.calibrarEN = ce; EN = ce.EN }   // si es imposible, compite con el borde (adenda 5c)
  out.ruido.EN = EN
  if (process.env.RUIDO3 === 'sinaptico') { try { out.fisico = require(require('path').join(__dirname, '..', '..', 'motor3', 'fisico3.js')).fraccionNegativa(L.F2, c3.P, rz, D6) } catch (e) { out.fisico = { error: e.message } } }   // revisión 61, condición 1
  for (let s = S0; s < S0 + NS; s++) {
    const o = DUR ? L.corre3C(c3, { paso: PASO, sig, taui: rz.taui, semilla: s, dtSub, equilibrio: EQ, en: EN, dur: DUR * 1000 })
      : L.corre3C(c3, { paso: PASO, sig, taui: rz.taui, semilla: s, dtSub, equilibrio: EQ, en: EN })
    const m = DUR ? medirK(L.B.LECT.vector.leer(o), o.sp, o.off, K) : L.medir3C(o)
    const cols = L.B.LECT.vector.leer(o), mid = cols.lo.map((x, k) => (x + cols.hi[k]) / 2), col = t => { let b = 0; for (let k = 1; k < cols.T.length; k++) if (Math.abs(cols.T[k] - t) < Math.abs(cols.T[b] - t)) b = k; return mid[b] }   // D4 (adenda 4 §9.3): mitad del trazo a 30, 50 y 100 ms
    m.D4_v30 = col(0.030 * K); m.D4_v50f3 = col(0.050 * K); m.D4_v100 = col(0.100 * K)
    const alt = []; for (const t of o.sp.filter(x => x >= 0 && x < o.off)) { const k = Math.round(t * 1000) + 1800; let pk = -1e9, b = 1e9; for (let j = k - 3; j <= k + 6; j++) if (o.v[j] !== undefined) pk = Math.max(pk, o.v[j]); for (let j = k - 20; j < k - 3; j++) if (o.v[j] !== undefined) b = Math.min(b, o.v[j]); alt.push(pk - b) }
    const z = L.reposo(c3, { sig, taui: rz.taui, semilla: s, dtSub, en: EN })
    const { tiempos, ...mm } = m
    out.semillas.push({ semilla: s, ...mm, tiempos, D14_altura_soma: alt.length ? alt.reduce((a, b) => a + b, 0) / alt.length : NaN, D17_disp: z.n, D17_v: z.v })
  }
  { const RL = c3._RL || (c3._RL = L.reposoLibre(c3.P)); out.reposoLibre = { raices: RL.raices.map(r => ({ v: r.v, estable: r.estable, cuerpo_zona_ramas: r.V })), elegida: RL.elegida ? RL.elegida.V : null, marca: RL.elegida ? null : 'sin raíz estable: D17 desde reposo()' } }
  // Seki X1 (umbral y anchura) con la MISMA célula (sin sello, EK de Seki), para que la puntuación tenga todo en un archivo
  out.seki = L.sekiUmbral(L.celulaSeki(c3), { dtSub })
  // exigida: 10 s a −62 mV sin corriente sin ningún disparo (sin ruido; célula sin sello)
  { const S = L.F2.crearSola(c3.P, { dt: 0.05, dtSub }); let n = 0; S.onSpike(() => n++); const I62 = L.Ipara(c3.P, -62); for (let q = 0; q < 10000; q++) { S.setCurrent(0, I62); S.run(1) } out.exigida_10s_m62 = { I_pA: I62, disparos: n } }
}
const et = env.ETIQUETA || `${L.comboTexto(combo)}${EXTRA.length ? '_x' + EXTRA.join('+') : ''}${env.MODNOM ? '_m' + env.MODNOM : ''}${EQ ? '' : '_8s'}${ENCAL ? '_ENcal' : ''}_s${combo.s}_g${dens.gNa}_k${dens.gKdr}_a${dens.A}_p${PASO}_d${D6}${S0 > 1 ? '_s' + S0 : ''}${dtSub !== 0.025 ? '_dt' + dtSub : ''}${DUR ? `_dur${DUR}_${env.CORRIDA || Date.now()}` : ''}`
fs.writeFileSync(__dirname + `/../resultados/f2c_${et}.json`, JSON.stringify(out))
console.log(et, out.imposible || `semillas ${out.semillas.length} · D10 medio ${(out.semillas.reduce((a, b) => a + b.D10_total, 0) / out.semillas.length).toFixed(1)} · quitados ${out.pasivo.disparosQuitados}`)
