// informes/3b/familia-B-cuentas/f2/p4_biestable.js — ¿coexisten un estado callado (punto fijo despolarizado) y el disparo tónico? (P4 rehecho)
// Sin datos. Corriente I en el soma: (a) desde el reposo, escalón → disparos en los últimos 2 s de 6 s; (b) rampa de 0 a I en 10 s con el
// disparo desactivado (Vcut muy alto) para llegar al punto fijo sin disparar; después se activa el disparo y se mantienen 6 s: disparos en los
// últimos 2 s. Si (b) queda callado y (a) dispara → biestabilidad (estado callado despolarizado + ciclo de disparo). Modelador B, 04/12/2026.
'use strict'
const path = require('path'), fs = require('fs'), os = require('os')
const EQ = path.join(__dirname, '..', '..', '..', '..'), C = require(path.join(EQ, 'banco/m3b/contrato.js'))
function celula(dir) { const m = C.cargarModelo(dir); const par = JSON.parse(JSON.stringify(m.par))
  const opc = C.opcionesBanco({ dt: 0.1, dtSub: null, contexto: 'aislada', celulas: [{ indice_cerebro: 7178, tipo: 'lLN2F_b' }], V0ref: [-63] })
  return m.mod.crearPoblacion([0], par, opc).neus[0] }
function prueba(dir, I) {
  let c = celula(dir), a = 0
  for (let k = 0; k < 60000; k++) { const s = c.paso({ Iel: I }); if (k >= 40000) a += s }
  c = celula(dir); const Vc = c.p.Vcut_mV; c.p.Vcut_mV = 1e9; let vmax = -1e9
  for (let k = 0; k < 100000; k++) { c.paso({ Iel: I * k / 100000 }); vmax = Math.max(vmax, c.v()) }
  for (let k = 0; k < 20000; k++) { c.paso({ Iel: I }); vmax = Math.max(vmax, c.v()) }
  const Vfijo = c.v(), sfijo = c.s, hfijo = c.h; c.p.Vcut_mV = Vc; let b = 0
  for (let k = 0; k < 60000; k++) { const s = c.paso({ Iel: I }); if (k >= 40000) b += s }
  return { I_pA: I, desde_reposo_Hz: a / 2, desde_punto_fijo_Hz: b / 2, V_soma_punto_fijo: +Vfijo.toFixed(2), h: +hfijo.toFixed(4), s: +sfijo.toFixed(4), vmax_sin_disparo: +vmax.toFixed(1) }
}
const out = { guion: 'informes/3b/familia-B-cuentas/f2/p4_biestable.js', maquina: os.hostname(), fecha: new Date().toISOString(), corridas_x_semilla_cola: 0, modelos: {} }
for (const dir of process.argv.slice(2)) { out.modelos[dir] = [25, 30, 32, 35, 40, 60, 120].map(I => prueba(dir, I)); for (const r of out.modelos[dir]) console.log(dir, JSON.stringify(r)) }
fs.writeFileSync(path.join(__dirname, 'salida', 'p4_biestable.json'), JSON.stringify(out, null, 1))
