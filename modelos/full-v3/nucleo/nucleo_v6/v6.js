// nucleo_v6/v6.js — CÓDIGO COMÚN de los candidatos V6 (misión 3, 0.3: antes en entrega/full-v2/candidatos/v6/). Construye la célula V6 (motor 3) desde parametros.json (técnico, 26/11/2026; informes/biologia-v6.md;
// PLAN-2 P2-29). La usan el candidato de red (full.js) y el banco aislado (banco/m2/v6_banco.js). Pasos:
//   1. tabla de motor2 + bloque motor3 (full3.cargarTabla) con las variantes v6_cimientos (árbol Cm 1, pasivo 'v6') y, si se pide, v6_ruido;
//   2. EK del contexto (red −90 de la tabla; 3C −97,9 de Barth-Maron: variante EK_3C);
//   3. densidades de la zona (g_Na, g_Kdr) y frenos apagados (kca_A, kca_Al, Kv-D, KCNQ a 0);
//   4. Para: variantePara (h O'Dowd, ka, P, s de Wang, entrada lenta);
//   5. pasivo: full3.rPasivaV6 (τ_fuga para la R objetivo; E_fuga para el reposo objetivo).
'use strict'
const path = require('path')
const EQ = path.join(__dirname, '..')
const F3 = require(path.join(EQ, 'motor3', 'full3.js'))
const TABLA = path.join(EQ, 'motor2', 'parametros-full2.json')

/** Tabla V6 sin el pasivo despejado. contexto: 'red' | '3c' | 'salman'; ruido: true añade v6_ruido con su escala. */
function tablaV6(v, { contexto = 'red', ruido = false, escalaRuido = 1 } = {}) {
  const vs = ['v6_cimientos', ...(ruido ? ['v6_ruido'] : []), ...(contexto === '3c' ? ['EK_3C'] : [])]
  let T = F3.cargarTabla(TABLA, vs)
  const d = T.densidades_nSporPF
  d.siz.para = v.gNa_nSpF; d.siz.shab = v.gKdr_nSpF; d.siz.kca_A = v.kca_A_nSpF; d.siz.kca_Al = v.kca_Al_nSpF; d.siz.kvD = v.kvD_nSpF
  d.cuerpo.kca_A = v.kca_A_nSpF; d.cuerpo.kca_Al = v.kca_Al_nSpF; d.cuerpo.kvD = v.kvD_nSpF; d.cuerpo.kcnq = v.kcnq_nSpF
  // F2-(iv) (misión 3, M3-10; firma del biólogo 2d7331d): KCNQ también en la zona de disparo (clase siz); apagado si kcnq_zona_nSpF es null o falta
  if (v.kcnq_zona_nSpF != null) { if (!(v.kcnq_zona_nSpF >= 0)) throw new Error('v6: kcnq_zona_nSpF ≥ 0'); d.siz.kcnq = v.kcnq_zona_nSpF }
  d.cuerpo.shaker = v.shaker_cuerpo_nSpF; d.cuerpo.shal = v.shal_cuerpo_nSpF
  Object.assign(T.motor3, { R_objetivo_MOhm: v.R_objetivo_MOhm, reposo_objetivo_mV: v.reposo_objetivo_mV, Cm_uFcm2: v.Cm_uFcm2, Ri_Ohm_cm: v.Ri_Ohm_cm })
  if (v.derivacion_soma_nS != null) T.motor3.derivacion_soma_nS = v.derivacion_soma_nS
  // F1 (misión 3, 2B): Rm por clases; apagado sin rm_cerca_kOhmcm2. La misma membrana en red, 3c y salman, sin derivación en el soma
  if (v.rm_cerca_kOhmcm2 != null) {
    if (v.derivacion_soma_nS != null || v.R_con_ttx) throw new Error('v6: rm_cerca_kOhmcm2 no se combina con derivacion_soma_nS ni R_con_ttx')
    T.motor3.rm_por_clases = { cerca_kOhmcm2: v.rm_cerca_kOhmcm2, resto_kOhmcm2: v.rm_resto_kOhmcm2, cerca_hasta_um: v.rm_cerca_hasta_um ?? 66 }
  }
  if (v.R_con_ttx) T.motor3.R_con_ttx = true   // P2-48: la R objetivo con el sodio apagado
  if (v.zona) T.motor3.zona = v.zona   // 'repartida' (central) | 'tronco' (20–66 µm); con zona_tronco_desde_um: 40–66 µm (P2-40)
  if (v.zona_tronco_desde_um != null) T.motor3.zona_tronco_desde_um = v.zona_tronco_desde_um
  if (Array.isArray(v.zona_banda_um)) T.motor3.zona_banda_um = v.zona_banda_um   // P2-49: banda de la zona [desde, hasta] µm
  if (ruido) T.motor3.ruido_sinaptico.escala = escalaRuido
  T = F3.variantePara(T, { h: v.para_h, ka: v.para_ka, P: v.para_P, s: v.para_s, tauLenta_ms: v.para_tauLenta_ms })
  sodioPersistente(T, v)
  desplazarPara(T, v)
  tauRecuperacionH(T, v)
  usoSodio(T, v)
  skCalcio(T, v)
  variantesS1(T, v)
  return T
}

/** F3 (misión 3, M3-11; A3-n): quitar y poner de s1, la parte rápida (81 %) de la inactivación lenta de Para. Apagado por defecto.
 *  para_sin_s1 (true): pesos del grupo s1/s2 = [0, 1] (solo s2) · para_s1_tau_escala (null = 1): multiplica la τ de s1 en todo el rango. */
function variantesS1(T, v) {
  const sin = !!v.para_sin_s1, fe = v.para_s1_tau_escala ?? null
  if (!sin && fe === null) return   // apagado: la tabla queda como estaba (bit a bit)
  if (sin) {
    let g = null; const busca = o => { if (!o || typeof o !== 'object') return; if (o.grupo && Array.isArray(o.grupo.compuertas) && o.grupo.compuertas.join() === 's1,s2') g = o.grupo; Object.values(o).forEach(busca) }
    busca(T.canales.para.grupos); if (!g) throw new Error('v6: para_sin_s1: no encuentro el grupo s1/s2 de Para'); g.pesos = [0, 1]
  }
  if (fe !== null) { if (!(fe > 0)) throw new Error('v6: para_s1_tau_escala > 0'); escalarTau(T.canales.para.compuertas.find(c => c.nombre === 's1').tau, fe) }
  T._variantes = [...(T._variantes || []), `para_s1:${JSON.stringify({ sin_s1: sin, tau_escala: fe })}`]
}

/** V3 (PLAN-2 P2-44; matemático): mueve las curvas de EQUILIBRIO de Para (las τ no) después de variantePara. Apagado por defecto:
 *  para_dh_mV / para_ds_mV (0) suman al V½ de h∞ y de s∞ (s1 y s2); para_kh_mV / para_ks_mV (null) fijan la pendiente (k > 0; se guarda negativa). */
function desplazarPara(T, v) {
  const dh = v.para_dh_mV || 0, ds = v.para_ds_mV || 0, kh = v.para_kh_mV ?? null, ks = v.para_ks_mV ?? null
  if (dh === 0 && ds === 0 && kh === null && ks === null) return   // apagado: la tabla queda como estaba (bit a bit)
  if ((kh !== null && !(kh > 0)) || (ks !== null && !(ks > 0))) throw new Error('v6: para_kh_mV y para_ks_mV > 0')
  const gs = T.canales.para.compuertas, g = n => gs.find(c => c.nombre === n)
  const mover = (c, d, k) => { if (!c) throw new Error('v6: Para sin la compuerta pedida'); c.inf.vh += d; if (k !== null) c.inf.k = -k }
  mover(g('h'), dh, kh); for (const n of ['s1', 's2']) if (g(n)) mover(g(n), ds, ks)
  T._variantes = [...(T._variantes || []), `para_desp:${JSON.stringify({ dh, kh, ds, ks })}`]
}

/** Cociente persistente/pico del Para de la tabla T con suelo P, con el protocolo de Wang 2013 (como motor2/pruebas/nap_ventana.js):
 *  fijación perfecta en un compartimento, mantenimiento −120 mV, escalones de −80 a +65 cada 5 mV de 16 ms; el de pico máximo; nivel a 16 ms / pico. */
function cocienteWang(T, P) {
  const F2 = require(path.join(EQ, 'motor2', 'full2.js')), DT = 0.005, Q = JSON.parse(JSON.stringify(T.canales.para))
  Q.grupos[0].suelo = P
  const celda = () => new F2.Neurona(F2.compilarModelo({ compartimentos: [{ nombre: 'c', C_pF: 1 }], uniones: [], fuga: { tau_ms: 1e12, E_mV: 0 },
    sitios: { electrodo: 'c', sinapsis: 'c', uniones: 'c', disparo: 'c' }, EK_mV: -90, ENa_mV: T.ENa_mV, canales: { para: Q }, densidades_nS: { c: { para: 1 } },
    _P_usado: { valor: P } }), { dt: DT, dtSub: DT })
  const escalon = V => { const n = celda(); n.fijo[0] = -120; n.ponerEquilibrio([-120]); n.fijo[0] = V; n.V[0] = V; const I = n.M.inst[0], E = I.ch.E
    let pico = 0, fin = 0; for (let q = 0; q < Math.round(16 / DT); q++) { n.paso({}); const c = I.ch.abierto(n.x, I.off) * (V - E); if (Math.abs(c) > Math.abs(pico)) pico = c; fin = c } return { pico, fin } }
  let mejor = null; for (let V = -80; V <= 65; V += 5) { const r = escalon(V); if (!mejor || Math.abs(r.pico) > Math.abs(mejor.pico)) mejor = { V, ...r } }
  return { coc: mejor.fin / mejor.pico, Vmax: mejor.V }
}
/** V8 (PLAN-2 P2-61; matemático): sodio persistente continuo. para_P_frac (null = no se usa; manda para_P) = fracción MEDIDA persistente/pico con
 *  el protocolo de Wang 2013 (0 – 0,205); el suelo del modelo se halla EXACTO por bisección con ese protocolo (no interpolando P_modelo). */
function sodioPersistente(T, v) {
  const f = v.para_P_frac ?? null; if (f === null) return   // apagado: la tabla queda como estaba (bit a bit)
  if (!(f >= 0 && f <= 0.205)) throw new Error('v6: para_P_frac entre 0 y 0,205')
  if (v.para_P && v.para_P !== 0) throw new Error('v6: para_P_frac necesita para_P = 0')
  const c0 = cocienteWang(T, 0)
  if (f < c0.coc) throw new Error(`v6: para_P_frac ${f} por debajo de la ventana del modelo (${c0.coc.toFixed(4)} con suelo 0)`)
  let lo = 0, hi = 0.5; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (cocienteWang(T, m).coc > f) hi = m; else lo = m }
  const P = (lo + hi) / 2, c = cocienteWang(T, P)
  T.canales.para.grupos[0].suelo = P; T._P_usado = { etiqueta: 'frac_wang', valor: P, frac_medida: f, cociente_obtenido: c.coc, Vmax: c.Vmax, ventana: c0.coc }
  T._variantes = [...(T._variantes || []), `para_P_frac:${f}→suelo ${P.toFixed(5)}`]
}

/** V9-A (P2-70): inactivación de Para que se ACUMULA por disparo. Compuerta «u» = K^n/(c^n + K^n) que multiplica toda la corriente de Para;
 *  c = depósito «sodioUso» (+1 por disparo, vuelve a 0 con para_uso_tau_ms). Cada disparo quita ≈ 1/K (n = 1). Apagado si para_uso_K es null. */
function usoSodio(T, v) {
  const K = v.para_uso_K ?? null; if (K === null) return   // apagado: la tabla queda como estaba (bit a bit)
  const n = v.para_uso_n ?? 1, tau = v.para_uso_tau_ms ?? 230   // 230 ms: recuperación lenta de Para (Wang 2013 🟢, 81 %)
  if (!(K > 0 && n > 0 && tau > 0)) throw new Error('v6: para_uso_K, para_uso_n y para_uso_tau_ms > 0')
  T.depositos = { ...(T.depositos || {}), sodioUso: { activo: true, tipo: 'disparo', salto: 1, tau_ms: tau, reposo_uM: 0, _: 'V9-A: disparos recientes (P2-70)' } }
  T.canales.para.compuertas.push({ nombre: 'u', pot: 1, inf: { tipo: 'calcio', sinVoltaje: true, inverso: true, Kd_uM: K, n, deposito: 'sodioUso' },
    tau: { forma: 'instantanea' }, _: 'V9-A: disponibilidad de Para tras los disparos recientes' })
  T._variantes = [...(T._variantes || []), `para_uso:${JSON.stringify({ K, n, tau_ms: tau })}`]
}
/** V9-B (P2-70): SK = la pieza kca_A (g·c^n/(c^n + K^n), depósito calcioA +1 por disparo) con números de SK. Apagado si todos los sk_* son null.
 *  sk_nSpF_zona / sk_nSpF_soma (nS/pF), sk_tau_ms (τ del calcio, 300–500), sk_K (en disparos), sk_n (Hill, ≥ 4). */
function skCalcio(T, v) {
  const z = v.sk_nSpF_zona ?? null, so = v.sk_nSpF_soma ?? null, tau = v.sk_tau_ms ?? null, K = v.sk_K ?? null, n = v.sk_n ?? null
  if (z === null && so === null && tau === null && K === null && n === null) return   // apagado
  const d = T.densidades_nSporPF, g = T.canales.kca_A.compuertas[0].inf
  if (z !== null) d.siz.kca_A = z
  if (so !== null) d.cuerpo.kca_A = so
  if (tau !== null) T.depositos.calcioA.tau_ms = tau
  if (K !== null) g.Kd_uM = K
  if (n !== null) g.n = n
  T._variantes = [...(T._variantes || []), `sk:${JSON.stringify({ zona: z, soma: so, tau_ms: tau, K, n })}`]
}

/** Escala una τ de compuerta (forma exp | sigmoide | campana | const | tabla | empalme) por f en todo el rango. */
function escalarTau(t, f) {
  if (t.forma === 'exp' || t.forma === 'sigmoide') { if (t.a != null) t.a *= f; t.b *= f }
  else if (t.forma === 'campana') { t.min *= f; t.max *= f }
  else if (t.forma === 'const') t.tau *= f
  else if (t.forma === 'tabla') t.tau = t.tau.map(x => x * f)
  else if (t.forma === 'empalme') { escalarTau(t.alto, f); t.taub *= f }
  else throw new Error(`v6: no sé escalar la τ de forma ${t.forma}`)
}
/** V8 (PLAN-2 P2-55; matemático): τ de la inactivación RÁPIDA de Para, tras variantePara. Apagado por defecto.
 *  para_tauh_rec_ms (null): fija taub del empalme (recuperación a −70 mV; O'Dowd 4,6 🟢). para_tauh_escala (null = 1): multiplica
 *  la τ de h en todo el rango (se aplica DESPUÉS de fijar taub). */
function tauRecuperacionH(T, v) {
  const tr = v.para_tauh_rec_ms ?? null, fe = v.para_tauh_escala ?? null
  if (tr === null && fe === null) return   // apagado: la tabla queda como estaba (bit a bit)
  const h = T.canales.para.compuertas.find(c => c.nombre === 'h')
  if (tr !== null) { if (!(tr > 0) || h.tau.forma !== 'empalme') throw new Error('v6: para_tauh_rec_ms > 0 y τ de h en forma empalme'); h.tau.taub = tr }
  if (fe !== null) { if (!(fe > 0)) throw new Error('v6: para_tauh_escala > 0'); escalarTau(h.tau, fe) }
  T._variantes = [...(T._variantes || []), `para_tauh:${JSON.stringify({ rec_ms: tr, escala: fe })}`]
}

/** Célula V6 lista (pasivo despejado): { P, pasivo }. */
function celulaV6(v, opc = {}) {
  const r = F3.rPasivaV6(tablaV6(v, opc))
  const { P, ...pasivo } = r
  return { P, pasivo }
}

module.exports = { tablaV6, celulaV6, desplazarPara, tauRecuperacionH, sodioPersistente, cocienteWang, usoSodio, skCalcio, F3 }
