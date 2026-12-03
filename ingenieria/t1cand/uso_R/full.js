// ingenieria/t1cand/uso_R — PRUEBA DE LA TANDA 1 (ingeniero, 26/11/2026), NO es una entrega: la Full ACTUAL de la red (LN genérica de la tabla de uso)
// con SOLO la resistencia de entrada cambiada a R_FULL MΩ (Salman 2026: Rin 30–130 MΩ 🟢, lecturas/registros-full.md §1). Se conserva τ (66 ms) y el umbral
// como distancia (11 mV): se escalan C y C2 por R_tabla / R_FULL (todas las conductancias de la membrana a la vez). Corriente propia y adaptación, las de la tabla.
'use strict'
module.exports = {
  nombre: 'uso_R', tipo: 'umbral',
  configurar(red, par) {
    const R = +(process.env.R_FULL || par.valores.R_MOhm); red.info.R_FULL = R
    // tanda 1b (26/11): TAU_FULL=ms cambia τ (C y C2 × τ_nueva/τ_tabla, misma R); DIST_FULL=mV cambia el umbral (distancia al reposo). Apagadas por defecto.
    const TAU = process.env.TAU_FULL ? +process.env.TAU_FULL : null, DIST = process.env.DIST_FULL ? +process.env.DIST_FULL : null; red.info.TAU_FULL = TAU; red.info.DIST_FULL = DIST
    for (const k of red.fullK) { const f = red.membrana.R[k] / R; red.membrana.R[k] = R; red.membrana.C[k] *= f; red.membrana.C2[k] *= f
      if (TAU) { const g = TAU / red.membrana.tau[k]; red.membrana.tau[k] = TAU; red.membrana.C[k] *= g; red.membrana.C2[k] *= g }
      if (DIST) red.membrana.dist[k] = DIST }
    // SIN_ADAPT=1 (tanda 1b): sin los mecanismos de adaptación A–F de la tabla en las Full (integrador puro con umbral fijo, refractario y huella)
    if (process.env.SIN_ADAPT) { red.info.SIN_ADAPT = true; const n = red.n
      for (const v of Object.values(red.o.adapt || {})) for (const q of ['rho', 'nS', 'c', 'gamma', 'nSporPF', 'ka', 'Imax']) if (v && v[q] && v[q].length === n) for (const k of red.fullK) v[q][k] = 0 }
  },
}
