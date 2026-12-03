// equipo/motor/ronda7/h13_previa_v2.js (técnico, 22/11/2026). PRUEBA PREVIA H13 v2 (regla banco/examen/reglas/*-director-H13-v2.md, revisión 30), igual a igual con la real:
//   lectura del banco (elipse de la pluma → mitad del trazo), ventana 0,3–5,5 s del escalón, sin ±60 ms alrededor de cada disparo; pendiente lineal en mV/s.
//   (a) H13 SIN disparos (umbral inalcanzable), por combinación central (g 0,45 × s Wang/DUM × entrada 3,58/2,33 s).
//   (b) lo que aportan los disparos = referencia SIN NaP con disparos − la misma sin disparos (mismo montaje y misma semilla de ruido), umbral base −42 (centro de Seki).
//   Cae solo si (a) + (b) < −0,35 mV/s en TODAS las centrales. Real: −0,05 ± 0,15 mV/s. Ruido OU del banco (el de la config), SEMILLAS semillas (por defecto 10).
'use strict'
const B = require('~/jarvis-hud/fly/fusion/ln/equipo/banco/banco_full.js')
const MOTOR = '~/jarvis-hud/fly/fusion/ln/equipo/motor/ronda7/flybrain-real.js', NS = +(process.env.SEMILLAS || 10), UMB = +(process.env.UMB_REF || -42)
const curvas = { Wang: { vHalf: -44.5, k: 5.6 }, DUM: { vHalf: -70, k: 10.5 } }
function montar({ g, cn, te, umbral }) {
  const cfg = B.leerConfig({ CONFIG: '~/jarvis-hud/fly/fusion/ln/equipo/banco/config_corregido.json', CVAR: 'absoluta', UMBRAL: String(umbral), PASO: '50', FP: '0.205' })
  cfg.motor = MOTOR; cfg.huella = -1; cfg.adapt = { C: { ...curvas[cn], tauEntrada: [te] } }
  cfg.opciones = { segmento: { C: [2.44], g: [19.6], tau: 'neurona', enSerie: true, referencia: 'cercana' }, ...(g > 0 ? { NaP: { g_nS: g, Vhalf: -48.8, k: 3.7, ENa: 47 } } : {}) }
  return cfg }
function deriva(o) {   // lectura igual que la real: elipse → mitad; 0,3–5,5 s; fuera ±60 ms de cada disparo
  const e = B.elipse(o), t = [], v = []
  for (let k = 0; k < e.T.length; k++) { const x = e.T[k]; if (x < 0.3 || x > 5.5) continue; if (o.sp.some(s => Math.abs(s - x) <= 0.06)) continue; t.push(x); v.push((e.lo[k] + e.hi[k]) / 2) }
  const n = t.length, mt = t.reduce((a, x) => a + x, 0) / n, mv = v.reduce((a, x) => a + x, 0) / n
  return { pend: t.reduce((a, x, k) => a + (x - mt) * (v[k] - mv), 0) / t.reduce((a, x) => a + (x - mt) ** 2, 0), mv, disp: o.sp.filter(s => s >= 0 && s < 6).length } }
const media = f => { const r = []; for (let s = 1; s <= NS; s++) r.push(f(s)); return { m: r.reduce((a, x) => a + x.pend, 0) / NS, sd: Math.sqrt(r.reduce((a, x) => a + x.pend ** 2, 0) / NS - (r.reduce((a, x) => a + x.pend, 0) / NS) ** 2), mv: r.reduce((a, x) => a + x.mv, 0) / NS, disp: r.reduce((a, x) => a + x.disp, 0) / NS } }
console.log(`PRUEBA PREVIA H13 v2 · motor ronda7 · ${NS} semillas · umbral de la referencia ${UMB}`)
const out = []
for (const cn of ['Wang', 'DUM']) for (const te of [3580, 2330]) {
  let a; try { const c = montar({ g: 0.45, cn, te, umbral: 1000 }); a = media(s => deriva(B.corre(c, s))) } catch (e) { console.log(`${cn} ${te / 1000} s: NO SE PUEDE MONTAR → ${e.message}`); continue }
  const cr = montar({ g: 0, cn, te, umbral: UMB }), cs = montar({ g: 0, cn, te, umbral: 1000 })
  const con = media(s => deriva(B.corre(cr, s))), sin = media(s => deriva(B.corre(cs, s))), bb = con.m - sin.m
  const tot = a.m + bb; out.push(tot)
  console.log(`g 0,45 · s ${cn} · entrada ${te / 1000} s: (a) H13 sin disparos ${a.m.toFixed(3)} ± ${a.sd.toFixed(3)} mV/s (meseta ${a.mv.toFixed(2)}) · (b) disparos ${bb.toFixed(3)} (ref. con disparos ${con.m.toFixed(3)}, ${con.disp.toFixed(1)} disparos; sin ${sin.m.toFixed(3)}) · (a)+(b) = ${tot.toFixed(3)} mV/s`) }
console.log(`Centrales con (a)+(b) ≥ −0,35 mV/s: ${out.filter(x => x >= -0.35).length} de ${out.length} → ${out.length && out.every(x => x < -0.35) ? 'H13 CAE (regla v2)' : 'H13 NO CAE en la previa: cadena completa'} · real −0,05 ± 0,15`)
