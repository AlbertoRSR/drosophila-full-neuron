// Fase 2, calibración paso (iii): A (R6) con la curva inicial de Seki Fig. 2 D4 (regla v6d), para (combinación, s, g_Kdr).
// Población: 6 células con umbral en los cuantiles (i − 0,5)/6 de N(−36,0; 7,9); g_Na de cada una por interpolación logarítmica en la tabla g_Na → umbral de la malla
//   (primer tramo que cruza, como aBase de la fase 1; fuera de la tabla → borde y se cuenta). Series −50, −42,5 … −12,5 (sin corregir), pulsos de 3 s cada 11 s.
// Uso: turno.sh banco/f2/curva.js H= KA= P= TAU= S= GKDR= [AS=1,2,3,4,5,6,8]
const L = require('./f2lib.js'), env = process.env, fs = require('fs')
// Fase 3 (técnico, 23/11/2026; regla v3 §3): M1 = A lenta. GL = g_l (nS en total, repartido uniforme por capacidad en cuerpo + zona como la A rápida), TAUL = τ_l (s),
//   KL = K_l (disparos; 1 por defecto). Se añaden al módulo F2_MOD_JSON (parche) y quedan en SHAS().mod. Sin GL (o GL = 0): nada cambia (= motor2 v2b bit a bit).
if (env.GL != null && +env.GL > 0) { const C_A = 13.5 + 2.44, gl = +env.GL / C_A, taul = +(env.TAUL || 2) * 1000, kl = +(env.KL || 1)
  if (!(taul > 0) || !(kl > 0)) throw new Error('curva.js: TAUL (s) y KL deben ser > 0')
  const mod = env.F2_MOD_JSON ? JSON.parse(env.F2_MOD_JSON) : { variantes: [], parche: {} }, P = mod.parche || (mod.parche = {})
  const pon = (o, ks, v) => { let q = o; for (let i = 0; i < ks.length - 1; i++) q = q[ks[i]] || (q[ks[i]] = {}); q[ks[ks.length - 1]] = v }
  pon(P, ['densidades_nSporPF', 'cuerpo', 'kca_Al'], gl); pon(P, ['densidades_nSporPF', 'siz', 'kca_Al'], gl); pon(P, ['depositos', 'calcioAl', 'tau_ms'], taul)
  if (kl !== 1) pon(P, ['canales', 'kca_Al', 'compuertas'], [{ nombre: 'q', pot: 1, inf: { tipo: 'calcio', sinVoltaje: true, Kd_uM: kl, n: 1, deposito: 'calcioAl' }, tau: { forma: 'instantanea' } }])
  env.F2_MOD_JSON = JSON.stringify(mod); if (!env.MODNOM) env.MODNOM = `M1_gl${env.GL}_tl${env.TAUL || 2}${kl !== 1 ? '_K' + kl : ''}` }
const combo = { h: env.H, ka: env.KA ? +env.KA : null, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, gKdr = +env.GKDR
const EXTRA = env.EXTRA ? env.EXTRA.split(',') : [], SUF = (EXTRA.length ? '_x' + EXTRA.join('+') : '') + (process.env.MODNOM ? '_m' + process.env.MODNOM : '')   // fase 3: MODNOM = nombre del módulo (F2_MOD_JSON)
const MF = __dirname + `/mallas/f2_malla_${L.comboTexto(combo)}${SUF}.json`, MB = __dirname + `/mallas/f2_malla_${L.comboTexto(combo)}${EXTRA.length ? '_x' + EXTRA.join('+') : ''}.json`
const MM = env.MALLA_M ? __dirname + `/mallas/f2_malla_${L.comboTexto(combo)}_m${env.MALLA_M}.json` : null   // fase 3: malla base rehecha (error del estacionario, §14.18)
const M = JSON.parse(fs.readFileSync(MM || (fs.existsSync(MF) ? MF : MB), 'utf8'))   // fase 3: si el módulo no mueve el umbral, la malla de la base
const T = M.puntos.filter(p => p.s === combo.s && p.gKdr === gKdr && !p.imposible && Number.isFinite(p.umbral)).sort((a, b) => a.gNa - b.gNa)
function aG(th) { for (let k = 0; k + 1 < T.length; k++) { const a = T[k], z = T[k + 1]; if ((a.umbral - th) * (z.umbral - th) <= 0) { const w = (th - a.umbral) / ((z.umbral - a.umbral) || 1); return { gNa: Math.exp(Math.log(a.gNa) * (1 - w) + Math.log(z.gNa) * w), fuera: false } } }
  return { gNa: th > T[0].umbral ? T[0].gNa : T[T.length - 1].gNa, fuera: true } }
const Vs = [-50, -42.5, -35, -27.5, -20, -12.5], ths = L.cuantilesSeki(7.9), cel = ths.map(th => ({ th, ...aG(th) }))
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), combo, extra: EXTRA, gKdr, celulas: cel, porA: [] }
for (const A of (env.AS || '1,2,3,4,5,6,8').split(',').map(Number)) { const celdas = [], Pu = []
  for (const c of cel) { const c3 = L.celula3C(combo, { gNa: c.gNa, gKdr, A }, 50, EXTRA, 'protocolo'); if (c3.imposible) { celdas.push(null); continue } Pu.push({ P: c3.Pusado, quitados: c3.disparosQuitados }); celdas.push(L.serieSeki(L.celulaSeki(c3), Vs)) }
  const ok = celdas.filter(Boolean), r = ok.length ? L.chi2D4(ok) : { chi2: Infinity }
  out.porA.push({ A, chi2: r.chi2, curva: r.curva, tardia: r.tardia, imposibles: celdas.length - ok.length, P_usado: Pu[0] })
  console.log(JSON.stringify({ A, chi2: r.chi2, curva: r.curva && r.curva.map(x => +x.toFixed(1)), tardia: r.tardia && r.tardia.map(x => (Number.isFinite(x) ? +x.toFixed(2) : x)), imposibles: celdas.length - ok.length })) }
fs.writeFileSync(__dirname + `/../resultados/f2_curva_${L.comboTexto(combo)}${SUF}_s${combo.s}_k${gKdr}.json`, JSON.stringify(out, null, 1))
