// banco/m3/bfiel.js — PRUEBA DECISIVA B-fiel (misión 3, Fase 1, 1.1; técnico, 28/11/2026). La llama banco/m2/v6_banco.js con PROTO=bfiel.
// Diseño: informes/m3-plan-fase1.md §2 y §7; cifras: informes/m3-estado-estacionario.md §3 (ingeniero, 0.7); bloqueos de informes/m3-revision-fase0.md §5.1.
// Protocolo (tiempos en ms desde el arranque de la célula en su reposo −65 mV):
//   reposo REPOSO_S (1 s) → RAMPA_S (5 s) subiendo de 0 a la manera elegida → ESPERA_S (20 s) quieta → escalón de I_PA pA, DUR s → 1 s después.
//   MANERA=sello:     I = f·g·(0 − V_soma) pA, recalculada en CADA paso dt (conductancia en el soma con inversión a 0 mV; f = 0…1 en la rampa);
//   MANERA=corriente: I = f·I_mant pA.  El escalón se SUMA a lo anterior.
//   g e I_mant: los del ingeniero para que el estado estacionario quede a −45,3 mV (TEH1: 2,184 nS / +98,9 pA; Wang: 0,937 / +42,4, que NO llegan:
//   se quedan en −52,4 / −55,0, y se corre desde donde se queden; plan §1 d). SELLO_NS / MANT_PA los cambian.
// Ruido sináptico: el de la 3C de la misión 2 (OU de conductancia, τ y θ de parametros.json), con la escala calibrada como en v6_banco.js PROTO=3c
//   (sodio bloqueado ⚪, I_ΔV desde −65, sd de la meseta = ruido_sd_objetivo_mV) SIEMPRE con la ventana de 3 s: el mismo ruido para 3 y 6 s. ⚪.
// Lo que guarda, además de las D… de medirK (las que leen puntuacion_directa.js --m3 fiel y ramaFase1):
//   · sin_ruido: la misma corrida sin ruido (bloqueo 2: la rampa no puede dar disparos) y el voltaje del soma y de la zona al final de la espera;
//   · ttx: sin ruido y con el sodio bloqueado ⚪, para la R efectiva sin disparos;
//   · por semilla: disparos de la rampa y de la espera (tiempos), V del soma y de la zona (máximo, vZona, y media sin ponderar de sus compartimentos)
//     al final de la espera; D2_disp_antes en la ventana visible de la 3C (1,0 s a escala de 3 s; la de 1,8 s en D2_disp_antes_1p8s);
//     DE del ruido antes del escalón (D13_sd_antes) y en la meseta (D6_sd), R efectiva = (D3 − D1)/I, R8 = D3_meseta, alturas del disparo
//     con la traza a 1 ms (D14_altura_soma_1ms, como la misión 2) y a dt = 0,05 ms (D14_altura_soma_fino), y agrupación de los tardíos.
//   · ALTURA: pico en [t − 3, t + 6] ms menos la BASE PREVIA = el mínimo en [t − 20, t − 3] ms (como v6_banco.js). D14_altura_soma = la fina.
'use strict'
const path = require('path'), fs = require('fs')
const EQ = path.join(__dirname, '..', '..'), env = process.env
// Mantenimiento a −45,3 mV (informes/m3-estado-estacionario.md §3; estado estacionario de la célula entera, ingeniero 0.7)
const MANT = { TEH1: { sello_nS: 2.184, corriente_pA: 98.9, objetivo_mV: -45.3 }, Wang: { sello_nS: 0.937, corriente_pA: 42.4, objetivo_mV: -45.3,
  nota: 'no llega a −45,3 (pendiente I–V negativa): se queda en −52,4 (sello) / −55,0 (corriente); se corre desde ahí (plan §1 d)' } }
const DT = 0.05, CORRIENTES = [50, 100, 125], DV_3C = 21.7   // 50/100/125 pA: protocolo de la Patchy del panel (S20; plan §1 b)

/** Una corrida B-fiel. Devuelve trazas a 1 ms desde 1,8 s antes del escalón, la traza fina del escalón y todos los disparos por fase. */
function correBfiel(F3, P, { manera, g, Im, Ip, dur, sig, semilla, ruido, fases, dtSub }) {
  const S = F3.crearSola(P, { dt: DT, dtSub }), nx = sig > 0 ? ruido(semilla, sig) : null, ts = []
  S.onSpike((i, t) => ts.push(t))
  const { reposo, rampa, espera, post } = fases, t0 = reposo + rampa + espera, tot = t0 + dur + post
  const v = [], vz = [], fino = [], nsub = Math.round(1 / DT), vEsp = [], vzEsp = [], vzmEsp = [], kZ = S.modelo.kZona
  const vZonaMedia = () => { let a = 0; for (let q = 0; q < kZ.length; q++) a += S.neurona.V[kZ[q]]; return a / kZ.length }
  for (let q = 0; q < tot; q++) {
    if (nx) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi) }
    const f = q < reposo ? 0 : q < reposo + rampa ? (q - reposo) / rampa : 1, paso = q >= t0 && q < t0 + dur ? Ip : 0
    for (let k = 0; k < nsub; k++) {
      const Imant = manera === 'sello' ? f * g * (0 - S.v()) : f * Im   // nS·mV = pA
      S.setCurrent(0, Imant + paso); S.run(DT)
      if (q >= t0 - 25 && q < t0 + dur + 10) fino.push(S.v())
    }
    if (q >= t0 - 1800) { v.push(S.v()); vz.push(S.vZona()) }
    if (q >= t0 - 1000 && q < t0) { vEsp.push(S.v()); vzEsp.push(S.vZona()); vzmEsp.push(vZonaMedia()) }
  }
  const fase = t => (t < reposo ? 'reposo' : t < reposo + rampa ? 'rampa' : t < t0 ? 'espera' : t < t0 + dur ? 'escalon' : 'despues')
  const porFase = { reposo: [], rampa: [], espera: [], escalon: [], despues: [] }
  for (const t of ts) porFase[fase(t)].push(+((t - t0) / 1000).toFixed(5))
  const media = a => a.reduce((x, y) => x + y, 0) / a.length
  return { v, vz, fino, finoDesde: t0 - 25, t0, porFase, sp: ts.map(t => (t - t0) / 1000).filter(t => t >= -1.8), off: dur / 1000,
    tv: v.map((x, k) => k + 1 - 1800), v_fin_espera: media(vEsp), vzona_fin_espera: media(vzEsp), vzona_media_fin_espera: media(vzmEsp) }
}

/** Alturas de los disparos del escalón: a 1 ms (como la misión 2) y fina (dt). Base previa = mínimo en [t−20, t−3] ms. */
function alturas(o) {
  const g = [], f = [], sp = o.porFase.escalon
  for (const ts of sp) {
    const k = Math.round(ts * 1000) + 1800; let pk = -1e9, b = 1e9
    for (let j = k - 3; j <= k + 6; j++) if (o.v[j] !== undefined) pk = Math.max(pk, o.v[j])
    for (let j = k - 20; j < k - 3; j++) if (o.v[j] !== undefined) b = Math.min(b, o.v[j])
    g.push(pk - b)
    const tm = o.t0 + ts * 1000, ix = x => Math.round((x - o.finoDesde) / DT) - 1
    let pf = -1e9, bf = 1e9
    for (let j = ix(tm - 3); j <= ix(tm + 6); j++) if (o.fino[j] !== undefined) pf = Math.max(pf, o.fino[j])
    for (let j = ix(tm - 20); j < ix(tm - 3); j++) if (o.fino[j] !== undefined) bf = Math.min(bf, o.fino[j])
    f.push(pf - bf)
  }
  const med = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN)
  return { altura_1ms: med(g), altura_fino: med(f), alturas_1ms: g.map(x => +x.toFixed(3)), alturas_fino: f.map(x => +x.toFixed(3)) }
}

/** Disparos de la segunda mitad: ¿sueltos o en grupos de 2–4 a < 20 ms (la forma de la v2)? */
function agrupacion(tiempos, off) {
  const d = tiempos.filter(t => t >= off / 2), grupos = []
  let g = []; for (const t of d) { if (g.length && t - g[g.length - 1] >= 0.02) { grupos.push(g); g = [] } g.push(t) }
  if (g.length) grupos.push(g)
  return { segunda_mitad: d.length, grupos: grupos.length, tam_grupos: grupos.map(x => x.length), sueltos: grupos.filter(x => x.length === 1).length }
}

function protocoloBfiel({ V6, F3, v, NOMBRE, NS, S0, CORRIDA, TIPO, H, ruido, deltaV, sha }) {
  const MANERA = env.MANERA, IP = +env.I_PA, DUR = +(env.DUR || 3)
  if (!['sello', 'corriente'].includes(MANERA)) throw new Error('bfiel: MANERA=sello|corriente')
  if (!CORRIENTES.includes(IP)) throw new Error('bfiel: I_PA=' + CORRIENTES.join('|'))
  if (![3, 6].includes(DUR)) throw new Error('bfiel: DUR=3|6')
  if (!TIPO) throw new Error('bfiel: falta TIPO=elegir|comprobar|montaje (va en el nombre)')
  const M = MANT[v.para_s]; if (!M) throw new Error('bfiel: sin mantenimiento para la s∞ ' + v.para_s)
  const g = env.SELLO_NS ? +env.SELLO_NS : M.sello_nS, Im = env.MANT_PA ? +env.MANT_PA : M.corriente_pA
  const fases = { reposo: 1000 * +(env.REPOSO_S || 1), rampa: 1000 * +(env.RAMPA_S || 5), espera: 1000 * +(env.ESPERA_S || 20), post: 1000 }
  if (fases.rampa < 5000 || fases.espera < 20000) throw new Error('bfiel: RAMPA_S ≥ 5 y ESPERA_S ≥ 20 (plan §2)')
  const K = DUR / 6, dur = DUR * 1000, dtSub = v.dtSub_ms || 0.025
  const sv = env.SCRIPT; delete env.SCRIPT; let medirK
  try { medirK = require(path.join(EQ, 'banco', 'm2', 'v1_cadena.js')).medirK } finally { if (sv !== undefined) env.SCRIPT = sv }
  const LL = require(path.join(EQ, 'banco', 'f2', 'f2lib.js')).B.LECT.vector
  const c = V6.celulaV6(v, { contexto: '3c', ruido: true, escalaRuido: 1 }), P = c.P
  const Pttx = (() => { const Q = JSON.parse(JSON.stringify(P)); Q._variantes = P._variantes; Q._P_usado = P._P_usado
    Q.densidades_nSporPF.siz.para = 1e-9; if (Q.densidades_nSporPF.cuerpo && Q.densidades_nSporPF.cuerpo.para) Q.densidades_nSporPF.cuerpo.para = 1e-9
    return Q })()
  // ---- escala del ruido: como v6_banco.js PROTO=3c con DUR=3 (I_ΔV sin ruido y sd de la meseta = objetivo; sodio bloqueado ⚪)
  const K3 = 0.5, dur3 = 3000
  const corre3 = (Q, I, sig, sem) => { const S = F3.crearSola(Q, { dt: DT, dtSub }), nx = sig > 0 ? ruido(sem, sig) : null, ts = [], vv = []
    S.onSpike((i, t) => ts.push(t)); const pre = 3000
    for (let q = 0; q < pre + dur3; q++) { if (nx) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi) }
      S.setCurrent(0, q >= pre ? I : 0); S.run(1); if (q >= pre - 1800) vv.push(S.v()) }
    return { v: vv, tv: vv.map((x, k) => k + 1 - 1800), sp: ts.map(t => (t - pre) / 1000).filter(t => t >= -1.8), off: dur3 / 1000 } }
  let I0 = DV_3C / (v.R_objetivo_MOhm || c.pasivo.R_medida_MOhm) * 1000 /* F1: sin R objetivo, la medida */, d0 = deltaV(corre3(Pttx, I0, 0, 1), K3), I1 = I0 * 1.15, d1 = deltaV(corre3(Pttx, I1, 0, 1), K3)
  for (let it = 0; it < 6 && Math.abs(d1 - DV_3C) > 0.05; it++) {
    const I2 = I1 + (DV_3C - d1) * (I1 - I0) / (d1 - d0); I0 = I1; d0 = d1; I1 = I2; d1 = deltaV(corre3(Pttx, I1, 0, 1), K3) }
  const sdM = sig => { const o = corre3(Pttx, I1, sig, 999); return medirK(LL.leer(o), o.sp, o.off, K3).D6_sd }
  let sig = 1, sd = sdM(sig); sig *= v.ruido_sd_objetivo_mV / sd; sd = sdM(sig); sig *= v.ruido_sd_objetivo_mV / sd
  // RUIDO_BFIEL=ttx45 (M3-08; banco/m3/ruido_bfiel.json; apagado sin la variable): la escala se calibra para que la DE del soma a −45,3 mV CON EL
  //   SODIO BLOQUEADO sea la del archivo (≈ 1,4 mV), en lugar de la de la meseta desde −65. Sustituye a la anterior; las dos quedan escritas.
  let cal45 = null
  if (env.RUIDO_BFIEL) {
    if (env.RUIDO_BFIEL !== 'ttx45') throw new Error('bfiel: RUIDO_BFIEL=ttx45')
    const RB = JSON.parse(fs.readFileSync(path.join(EQ, 'banco', 'm3', 'ruido_bfiel.json'), 'utf8'))
    const fijo = (I, sg, sem) => { const S = F3.crearSola(Pttx, { dt: DT, dtSub }), nx = sg > 0 ? ruido(sem, sg) : null, vv = []
      for (let q = 0; q < 5000; q++) { if (nx) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi) } S.setCurrent(0, I); S.run(1); if (q >= 3000) vv.push(S.v()) }
      const mu = vv.reduce((x, y) => x + y, 0) / vv.length; return { mu, sd: Math.sqrt(vv.reduce((x, y) => x + (y - mu) ** 2, 0) / vv.length) } }
    // corriente que deja el soma a −45,3 con TTX y sin ruido (secante desde la de mantenimiento)
    let a0 = Im, f0 = fijo(a0, 0, 0).mu - RB.voltaje_mV, a1 = Im * 0.9, f1 = fijo(a1, 0, 0).mu - RB.voltaje_mV
    for (let it = 0; it < 8 && Math.abs(f1) > 0.02; it++) { const a2 = a1 - f1 * (a1 - a0) / (f1 - f0); a0 = a1; f0 = f1; a1 = a2; f1 = fijo(a1, 0, 0).mu - RB.voltaje_mV }
    let s45 = 1, d45 = fijo(a1, s45, 999).sd; s45 *= RB.objetivo_sd_mV / d45; d45 = fijo(a1, s45, 999).sd; s45 *= RB.objetivo_sd_mV / d45
    const comp = fijo(a1, s45, 999), comp2 = fijo(a1, s45, 998)
    cal45 = { archivo: 'banco/m3/ruido_bfiel.json', objetivo_sd_mV: RB.objetivo_sd_mV, margen_sd_mV: RB.margen_sd_mV, I_ttx_a_m45_pA: a1, V_ttx_sin_ruido_mV: f1 + RB.voltaje_mV,
      sig_nS: s45, sd_comprobacion_mV: comp.sd, sd_otra_semilla_mV: comp2.sd, V_media_con_ruido_mV: comp.mu,
      en_margen: comp.sd >= RB.margen_sd_mV[0] && comp.sd <= RB.margen_sd_mV[1] && comp2.sd >= RB.margen_sd_mV[0] && comp2.sd <= RB.margen_sd_mV[1],
      sig_nS_de_la_calibracion_desde_m65: sig, origen: RB.origen }
    sig = s45
  }
  // ---- corridas
  const base = { manera: MANERA, g, Im, Ip: IP, dur, ruido, fases, dtSub }
  const resumen = o => ({ disparos_rampa: o.porFase.rampa, disparos_espera: o.porFase.espera, disparos_reposo: o.porFase.reposo,
    v_soma_fin_espera: +o.v_fin_espera.toFixed(3), v_zona_fin_espera: +o.vzona_fin_espera.toFixed(3),
    v_zona_media_fin_espera: +o.vzona_media_fin_espera.toFixed(3) })
  const sinRuido = correBfiel(F3, P, { ...base, sig: 0, semilla: 0 }), mSR = medirK(LL.leer(sinRuido), sinRuido.sp, sinRuido.off, K)
  const ttx = correBfiel(F3, Pttx, { ...base, sig: 0, semilla: 0 }), mT = medirK(LL.leer(ttx), ttx.sp, ttx.off, K)
  const out = { fecha: new Date().toISOString(), corrida: CORRIDA, script: 'banco/m2/v6_banco.js PROTO=bfiel (banco/m3/bfiel.js)',
    sha_script: sha(__filename), modelo: 'V6 ' + NOMBRE, version_prueba: 'fiel', tipo_semillas: TIPO, parametros: v, pasivo: c.pasivo,
    manera: MANERA, sello_nS: MANERA === 'sello' ? g : null, sello_inversion_mV: MANERA === 'sello' ? 0 : null, mantenimiento_pA: MANERA === 'corriente' ? Im : null,
    mantenimiento_origen: (MANERA === 'sello' ? env.SELLO_NS : env.MANT_PA) ? 'dado en el entorno (' + (MANERA === 'sello' ? 'SELLO_NS' : 'MANT_PA') + ')'
      : 'informes/m3-estado-estacionario.md §3 (ingeniero 0.7)' + (M.nota ? '; ' + M.nota : ''), objetivo_mV: M.objetivo_mV,
    corriente_escalon_pA: IP, PASO: IP, duracion_escalon_s: DUR, K, fases_ms: fases, dt_ms: DT,
    ruido_ttx45: cal45,   // null: ruido calibrado como siempre (desde −65); si no, la calibración de M3-08 manda
    ruido: { sig_nS: sig, sd_ultima_pasada_mV: sd, theta: v.ruido_theta_grados, tau_ms: v.ruido_tau_ms, I_dV_calibracion_pA: I1,
      calibracion: 'como v6_banco PROTO=3c con DUR=3: I_ΔV y sd de la meseta con el sodio bloqueado (⚪); el ruido es ⚪' },
    altura_definicion: 'pico en [t−3, t+6] ms menos la base previa (mínimo en [t−20, t−3] ms); D14_altura_soma = la de dt 0,05 ms',
    sin_ruido: { ...resumen(sinRuido), disparos_escalon: sinRuido.porFase.escalon, D3_meseta: mSR.D3_meseta, D1_v_antes: mSR.D1_v_antes,
      traza_soma_1ms: sinRuido.v.map(x => +x.toFixed(2)), traza_zona_1ms: sinRuido.vz.map(x => +x.toFixed(2)) },
    llega_al_objetivo: Math.abs(sinRuido.v_fin_espera - M.objetivo_mV) <= 0.5,   // sin ruido, soma al final de la espera a −45,3 ± 0,5 mV
    ttx: { ...resumen(ttx), D1_v_antes: mT.D1_v_antes, D3_meseta: mT.D3_meseta, R_efectiva_MOhm: (mT.D3_meseta - mT.D1_v_antes) / IP * 1000 },
    semillas: [] }
  for (let s = S0; s < S0 + NS; s++) {
    const o = correBfiel(F3, P, { ...base, sig, semilla: s }), m = medirK(LL.leer(o), o.sp, o.off, K), a = alturas(o), { tiempos, ...mm } = m
    // R1 en la ventana VISIBLE de la 3C (plan §7, bloqueo 2): 1,0 s antes del escalón a escala de 3 s (2,0 s con 6 s); la de 1,8 s, aparte
    const vent = DUR / 3, D2v = o.sp.filter(t => t < 0 && t >= -vent).length
    out.semillas.push({ semilla: s, ...mm, D2_disp_antes: D2v, D2_ventana_s: vent, D2_disp_antes_1p8s: mm.D2_disp_antes, tiempos, ...resumen(o), D14_altura_soma: a.altura_fino, D14_altura_soma_1ms: a.altura_1ms,
      D14_altura_soma_fino: a.altura_fino, alturas_1ms: a.alturas_1ms, alturas_fino: a.alturas_fino,
      R_efectiva_MOhm: (m.D3_meseta - m.D1_v_antes) / IP * 1000, R8_meseta_mV: m.D3_meseta, agrupacion: agrupacion(tiempos, o.off),
      traza_1ms: s === S0 ? o.v.map(x => +x.toFixed(2)) : undefined, traza_zona_1ms: s === S0 ? o.vz.map(x => +x.toFixed(2)) : undefined })
  }
  const opc = H.anotar(out, { enNombre: ['CANDIDATO', 'PROTO', 'MANERA', 'I_PA', 'DUR', 'TIPO'] })
  const nom = `f2c_bfiel_${NOMBRE}_${MANERA}_i${IP}_dur${DUR}_${TIPO}${opc}_${CORRIDA}.json`
  fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: out.semillas.map(x => x.semilla), corriente_pA: IP, duracion_escalon_s: DUR, manera: MANERA,
    candidato: NOMBRE, tipo: TIPO }))
  const f1 = x => (Number.isFinite(x) ? x.toFixed(1) : 'NaN')
  if (cal45) console.log(`RUIDO ttx45: I(TTX, −45,3) ${cal45.I_ttx_a_m45_pA.toFixed(1)} pA · σ ${cal45.sig_nS.toFixed(3)} nS (desde −65 eran ${cal45.sig_nS_de_la_calibracion_desde_m65.toFixed(3)}) · DE ${cal45.sd_comprobacion_mV.toFixed(2)} / ${cal45.sd_otra_semilla_mV.toFixed(2)} mV · en margen ${cal45.en_margen}`)
  console.log(`ESCRITO ${nom} · sin ruido: rampa ${sinRuido.porFase.rampa.length} espera ${sinRuido.porFase.espera.length} escalón ${sinRuido.porFase.escalon.length}` +
    ` · V fin espera ${f1(sinRuido.v_fin_espera)} (zona ${f1(sinRuido.vzona_fin_espera)}) · ruido ${sig.toFixed(3)} nS · R ttx ${f1(out.ttx.R_efectiva_MOhm)}` +
    ' · por semilla [rampa/espera/escalón/2.ª mitad · altura fina/1 ms]: ' + out.semillas.map(x => `${x.disparos_rampa.length}/${x.disparos_espera.length}/` +
    `${x.D10_total}/${x.agrupacion.segunda_mitad} · ${f1(x.D14_altura_soma_fino)}/${f1(x.D14_altura_soma_1ms)}`).join(' ; '))
}

module.exports = { protocoloBfiel, correBfiel, alturas, agrupacion, MANT }
