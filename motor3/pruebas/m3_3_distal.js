// motor3/pruebas/m3_3_distal.js — M3-3 ESTADÍSTICA (revisiones 45 y 57; P2 a, PLAN §13.12) con el PRIMER candidato de la ronda 4 que dispara. Ingeniero, 23/11/2026.
// Candidato: zona distal 200 µm, O'Dowd × Wang, k_a 3,5, τ 3580, P 0, g_Na 60, g_Kdr 30, A 1 (banco/resultados/m3_f2c_…_r4_d200_60_30_ENcal_…json).
// Mismo protocolo que cadena.js (pasivo 'protocolo', equilibrio con el sello, escalón 50 pA, 6 s + 2 s) y el MISMO ruido del banco FIJO (σ 11,5496 pA,
// τ 20 ms, E_n −93,869 mV), para que la única diferencia sea el paso. El ruido se sortea cada ms (no depende del subpaso): con la misma semilla las dos
// corridas reciben el MISMO ruido → comparación emparejada. Uso: DTSUB=0.025 | 0.0125 [SEMILLAS=10]
// Criterio (escrito antes, P2 a): cada estadística (D7, D10, D11, D15, intervalos) cambia entre los dos pasos menos de 1/4 de su dispersión entre semillas; y el
//   instante de los disparos (nítidos, a 50 pA) se aparta < 0,05 ms. Este script solo MIDE; la comparación la hace m3_3_comparar.js con los dos registros.
'use strict'
const path = require('path'), fs = require('fs'), E = path.join(__dirname, '..', '..')
process.argv; const env = process.env
const F3 = require('../full3.js'); require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 }
delete env.EN; const L = require(path.join(E, 'banco', 'f2', 'f2lib.js'))
const dtSub = +(env.DTSUB || 0.025), NS = +(env.SEMILLAS || 10), SIG = 11.549639999708731, TAUI = 20, EN = -93.86874999999999
const combo = { h: 'ODowd', ka: 3.5, P: 0, tau: 3580, s: 'Wang' }, dens = { gNa: 60, gKdr: 30, A: 1 }
const t0 = Date.now(), c3 = L.celula3C(combo, dens, 50, ['m3_distal_200'], 'protocolo')
if (c3.imposible) { console.log('IMPOSIBLE', c3.imposible); process.exit(0) }
const out = { dtSub, sello: c3.Rsello, tau_fuga: c3.union_nS, pasivo_s: (Date.now() - t0) / 1000, shas: L.SHAS(), semillas: [] }
const u0 = process.cpuUsage()
for (let s = 1; s <= NS; s++) { const o = L.corre3C(c3, { paso: 50, sig: SIG, taui: TAUI, semilla: s, dtSub, equilibrio: true, en: EN }), m = L.medir3C(o)
  out.semillas.push({ s, D7: m.D7_primer, D10: m.D10_total, D11: m.D11_vmax, D15: m.D15_media_08_18, D15min: m.D15_min, D2: m.D2_disp_antes, isi: m.D16_isi_mediana, sp: o.sp.filter(x => x >= 0 && x < o.off) }) }
const cpu = process.cpuUsage(u0); out.cpu_s_por_3C = (cpu.user + cpu.system) / 1e6 / NS
fs.writeFileSync(path.join(__dirname, `m3_3_distal_${dtSub}.json`), JSON.stringify(out))
console.log(JSON.stringify(out))
