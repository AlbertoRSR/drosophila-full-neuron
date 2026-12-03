// banco/m2/v1_salman.js — protocolo de Salman 2026 sobre una célula del banco (para C, banco/f3/puntuacion_salman.py). Banco, 26/11/2026 (PLAN-2 §P2-10, P2-15).
// Célula: la MISMA que la 3C del candidato (celula3C 'protocolo' a PASO pA; EK de la pipeta de la 3C) pero SIN la fuga del sello de la 3C ⚪ (Salman es otro registro).
// Ruido: el de la 3C del candidato (σ, τ y E_n leídos del archivo FUENTE de v1_cadena.js) ⚪. Protocolo (P2-10): barridos de 1 s; mantenimiento −60 pA siempre;
// escalón ΔI de 65,6 a 565,6 ms, ΔI = −100 … +350 pA de 50 en 50; antes de cada barrido, 2 s con el mantenimiento (desde la raíz estable de reposo libre).
// Se guarda v en el electrodo (soma) cada 0,05 ms; puntuacion_salman.py filtra a 1 kHz y toma 5 kHz.
// HOLD = mantenimiento (−60 oficial; 0 sensibilidad, P2-21).
// Uso: banco/turno.sh motor3/banco3.js SCRIPT=banco/m2/v1_salman.js H= KA= P= TAU= S= GNA= GKDR= A= PASO= EXTRA= FUENTE=banco/resultados/m3_f2c_…json SEMILLAS=3 MODNOM=
'use strict'
const L = require('../f2/f2lib.js'), env = process.env, fs = require('fs'), path = require('path'), crypto = require('crypto')
const combo = { h: env.H, ka: env.KA ? +env.KA : null, P: env.P === '0' ? 0 : env.P, tau: +env.TAU, s: env.S }, dens = { gNa: +env.GNA, gKdr: +env.GKDR, A: +env.A }
const HOLD = +(env.HOLD ?? -60), PASO = +(env.PASO || 50), NS = +(env.SEMILLAS || 3), EXTRA = env.EXTRA ? env.EXTRA.split(',') : [], dtSub = 0.025, DT = 0.05
const F = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', env.FUENTE))), sig = F.ruido.sig_objetivo, taui = F.ruido.taui, EN = F.ruido.EN
const c3 = L.celula3C(combo, dens, PASO, EXTRA, 'protocolo'); if (c3.imposible) throw new Error('pasivo imposible: ' + c3.imposible)
const RL = L.reposoLibre(c3.P), out = { modelo: `v1_${env.MODNOM}_p${PASO}_h${HOLD}`, dt_ms: DT, pasivo_calibrado_con_salman: false, corrida: env.CORRIDA || null, script: 'banco/m2/v1_salman.js',
  sha_script: crypto.createHash('sha256').update(fs.readFileSync(__filename)).digest('hex'), shas: L.SHAS(), fuente: env.FUENTE, ruido: { sig, taui, EN }, combo, dens, extra: EXTRA, PASO, sin_sello_3C: true, barridos: [] }
for (let s = 1; s <= NS; s++) for (let dI = -100; dI <= 350; dI += 50) {
  const S = L.F2.crearSola(c3.P, { dt: DT, dtSub }); if (RL.elegida) { S.neurona.ponerEquilibrio(Float64Array.from(RL.elegida.V)); S.neurona.dep.set(S.neurona.depEq(Float64Array.from(RL.elegida.V))) }
  const u = L.azar(s * 7919 + dI + 1000), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / taui), bb = Math.sqrt(1 - a * a); let eta = sig * gau()
  const paso1ms = I => { eta = a * eta + sig * bb * gau(); S.setCurrent(0, I + L.ruidoI(eta, S.v(0), EN)) }
  for (let q = 0; q < 2000; q++) { paso1ms(HOLD); S.run(1) }
  const v = []; let tms = 0
  for (let k = 0; k < 1000 / DT; k++) { const t = k * DT; if (Math.floor(t) !== tms || k === 0) { tms = Math.floor(t); paso1ms(HOLD + (t >= 65.6 && t < 565.6 ? dI : 0)) } else S.setCurrent(0, HOLD + (t >= 65.6 && t < 565.6 ? dI : 0) + L.ruidoI(eta, S.v(0), EN)); S.run(DT); v.push(+S.v(0).toFixed(3)) }
  out.barridos.push({ semilla: s, dI_pA: dI, I_mantenimiento_pA: HOLD, t_ini_ms: 65.6, t_fin_ms: 565.6, v }) }
const f = path.join(__dirname, '..', 'resultados', `salman_${out.modelo}_${env.CORRIDA || Date.now()}.json`); fs.writeFileSync(f, JSON.stringify(out)); console.log('ESCRITO ' + path.basename(f), out.barridos.length, 'barridos')
