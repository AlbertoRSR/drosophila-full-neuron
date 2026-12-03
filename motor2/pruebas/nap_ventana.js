// motor2/pruebas/nap_ventana.js (técnico, 22/11/2026; v1d con PLAN §13.13 d). P DEL MODELO por el protocolo simulado de cada medida, con el Para de la tabla en un
//   compartimento ideal (fijación perfecta), I = g·m³·[P + (1 − P)·h·s]·(V − ENa):
//   · Wang 2013 (10 %): mantenimiento −120 mV, escalones de −80 a +65 cada 5 mV; el de corriente de PICO máxima; «persistente» = nivel al final de 16 ms / pico.
//   · Lin 2009 (20,5 %): mantenimiento −90 mV, escalones de 50 ms de −60 a +20 cada 10 mV; el de corriente máxima; nivel al final de 50 ms / pico.
//   Se busca el P que da ese cociente (bisección). El voltaje de corriente máxima se elige en la rejilla del protocolo con P = 0 y se comprueba con el P hallado.
//   Combinaciones: h∞ {O'Dowd −40/6,0 + recuperación 4,6; Ping −48,3/6,1 + 3,9} × k_a {3,5; 4,3; 5}; sensibilidad: m de Gunay (con O'Dowd).
//   Las dos son fracciones a tiempo corto (no estado estacionario): declarado (PLAN §13.13).
'use strict'
const { F2, tabla, cabecera } = require('./comun.js')
cabecera('NaP · P del modelo por el protocolo de cada medida (v1d)')
const P0 = tabla(), DT = 0.005
const celda = Q => { const C = { compartimentos: [{ nombre: 'c', C_pF: 1 }], uniones: [], fuga: { tau_ms: 1e12, E_mV: 0 }, sitios: { electrodo: 'c', sinapsis: 'c', uniones: 'c', disparo: 'c' }, EK_mV: -90, ENa_mV: Q.ENa_mV, canales: { para: Q.canales.para }, densidades_nS: { c: { para: 1 } } }
  return new F2.Neurona(F2.compilarModelo(C), { dt: DT, dtSub: DT }) }
function escalon(Q, Vh, V, T) { const n = celda(Q); n.fijo[0] = Vh; n.ponerEquilibrio([Vh]); n.fijo[0] = V; n.V[0] = V; const I = n.M.inst[0], E = I.ch.E
  let pico = 0, fin = 0; for (let q = 0, m = Math.round(T / DT); q < m; q++) { n.paso({}); const c = I.ch.abierto(n.x, I.off) * (V - E); if (Math.abs(c) > Math.abs(pico)) pico = c; fin = c } return { pico, fin } }
const PROT = { Wang: { Vh: -120, Vs: Array.from({ length: 30 }, (_, k) => -80 + 5 * k), T: 16, medida: 0.10 }, Lin: { Vh: -90, Vs: Array.from({ length: 9 }, (_, k) => -60 + 10 * k), T: 50, medida: 0.205 } }
const combos = []; for (const [hn, h] of [["O'Dowd", [-40, 6.0, 4.6]], ['Ping', [-48.3, 6.1, 3.9]]]) for (const ka of [3.5, 4.3, 5]) combos.push({ nom: `${hn} · k_a ${ka}`, clave: `${hn === 'Ping' ? 'Ping' : 'ODowd'}_ka${ka}`, Q: P => F2.variantePara(P0, { h, ka, P, permitirPNumerico: true }) })
const Pg = F2.aplicarVariantes(P0, ['m_Gunay']); combos.push({ nom: "O'Dowd · m de Gunay (sensibilidad)", clave: 'ODowd_mGunay', Q: P => F2.variantePara(Pg, { h: [-40, 6.0, 4.6], P, permitirPNumerico: true }) })
const salida = {}
for (const c of combos) { const fila = {}
  for (const [pn, pr] of Object.entries(PROT)) { const Vmax = pr.Vs.reduce((b, V) => { const r = escalon(c.Q(0), pr.Vh, V, pr.T); return Math.abs(r.pico) > Math.abs(b.p) ? { V, p: r.pico } : b }, { V: null, p: 0 }).V
    const coc = P => { const r = escalon(c.Q(P), pr.Vh, Vmax, pr.T); return r.fin / r.pico }, ven = coc(0)
    let lo = 0, hi = pr.medida; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (coc(m) > pr.medida) hi = m; else lo = m } const Pm = (lo + hi) / 2
    const Vmax2 = pr.Vs.reduce((b, V) => { const r = escalon(c.Q(Pm), pr.Vh, V, pr.T); return Math.abs(r.pico) > Math.abs(b.p) ? { V, p: r.pico } : b }, { V: null, p: 0 }).V
    fila[pn] = { Vmax, ventana: ven, P_medida: pr.medida, P_modelo: Pm, Vmax_conP: Vmax2 }
    console.log(`${c.nom} · ${pn} (desde ${pr.Vh}, ${pr.T} ms): V de corriente máxima ${Vmax} mV${Vmax2 !== Vmax ? ` (con el P hallado: ${Vmax2})` : ''} · cociente con P = 0 (ventana) ${ven.toFixed(5)} · P medida ${pr.medida} → P DEL MODELO ${Pm.toFixed(4)}`) }
  salida[c.clave] = fila }
console.log('JSON ' + JSON.stringify(salida))
