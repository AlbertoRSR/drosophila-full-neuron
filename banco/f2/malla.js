// Fase 2, calibración paso (i): malla g_Na × g_Kdr (sin ruido) por combinación de la mezcla y serie de s → umbral y anchura de Seki (regla del banco 20261122-133329).
// Uso: turno.sh banco/f2/malla.js H=ODowd KA=4.3 P=wang TAU=3580 [SS=Wang,TEH1,DUM] [A=3]
const L = require('./f2lib.js'), env = process.env, fs = require('fs')
const P = env.P === '0' ? 0 : env.P, combo0 = { h: env.H, ka: env.KA ? +env.KA : null, P, tau: +env.TAU }, A = +(env.A || 3)
let GNA = []; for (let k = 0; k <= 12; k++) GNA.push(+(4 * 2 ** (k / 2)).toFixed(3))
if (env.GNA) GNA = env.GNA.split(',').map(Number)   // fase 3: malla reducida alrededor de la base (módulos que mueven el umbral)
const GK = (env.GK || '0.1,0.3,1,3,10,30').split(',').map(Number)
const EXTRA = env.EXTRA ? env.EXTRA.split(',') : [], SUF = (EXTRA.length ? '_x' + EXTRA.join('+') : '') + (process.env.MODNOM ? '_m' + process.env.MODNOM : '')   // fase 3: MODNOM = nombre del módulo (F2_MOD_JSON)   // variantes de la tabla (L1: shab_hK_vh40)
const FICH = __dirname + `/../resultados/f2_malla_${L.comboTexto(combo0)}${SUF}.json`
// REHACER=1 (corrección del pasivo, 14:4x): se conservan los puntos ya medidos y se rehacen SOLO los IMPOSIBLES y los no corridos (cortados tras 2 imposibles)
const FV = __dirname + `/viejas/f2_malla_${L.comboTexto(combo0)}.json`   // copia en banco/f2/viejas/ (resultados/ no llega al PC)
const viejo = env.REHACER === '1' && fs.existsSync(FV) ? JSON.parse(fs.readFileSync(FV, 'utf8')) : null
const yaHecho = (s, gNa, gKdr) => viejo && viejo.puntos.find(p => p.s === s && p.gNa === gNa && p.gKdr === gKdr && !p.imposible)
const out = { fecha: new Date().toISOString(), shas: L.SHAS(), combo: combo0, extra: EXTRA, A, puntos: [], rehecho: !!viejo, pasivo: 'pasivoBanco v2 (franja válida por bisección)' }
for (const s of (env.SS || 'Wang,TEH1,DUM').split(',')) for (const gKdr of GK) { let imp = 0
  for (const gNa of GNA) { if (imp >= 2) break
    const ya = yaHecho(s, gNa, gKdr); if (ya) { out.puntos.push(ya); imp = 0; continue }
    const combo = { ...combo0, s }, c3 = L.celula3C(combo, { gNa, gKdr, A }, 50, EXTRA)
    if (c3.imposible) { imp++; out.puntos.push({ s, gNa, gKdr, imposible: c3.imposible }); continue } imp = 0
    const sk = L.sekiUmbral(L.celulaSeki(c3)), lp = L.LP.umbral(sk.umbral) + L.LP.anchura(sk.anchura)
    const r = { s, gNa, gKdr, Rsello: c3.Rsello, union: c3.union_nS, via: c3.via, P_usado: c3.Pusado, ...sk, lp_parcial: lp }
    out.puntos.push(r); console.log(JSON.stringify({ s, gNa, gKdr, umbral: sk.umbral, anchura: sk.anchura, altura: sk.altura, lp })) } }
fs.writeFileSync(FICH, JSON.stringify(out, null, 1))
