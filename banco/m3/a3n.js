// banco/m3/a3n.js — A3-n, PRUEBA DE NEURONA PARA A3 (misión 3, F3, M3-11; ingeniero, informes/m3-f3-a3n.md §4; técnico, 28/11/2026).
// La llama banco/m2/v6_banco.js con PROTO=a3n. Célula aislada en contexto de RED (EK −90): REPOSO 1 s y luego una corriente sostenida I_A3N pA
// (186,6 por defecto: deja el soma a −50,5 en estado estacionario, cuenta del ingeniero) en el soma durante 2,5 s.
// Ruido sináptico de conductancia (OU, τ y θ de parametros.json, como B-fiel), con su escala calibrada CON EL SODIO BLOQUEADO (⚪) y la corriente
// puesta, para que la DE del soma sea SIGMA_A3N mV (0,82 o 1,4; ⚪): dos pasadas lineales (semilla 999) y una comprobación con otra semilla.
// Guarda por semilla: disparos entre 0,3 y 2 s tras empezar la corriente y sus intervalos; h, s1, s2 y h·s de la zona (media ponderada por la
// conductancia de sodio de cada compartimento) y apertura media del KCNQ (zona y cuerpo) cada 100 ms; V del soma y de la zona (máximo) a 1 ms. Y la corrida sin ruido (soma al final).
'use strict'
const path = require('path'), fs = require('fs')
const EQ = path.join(__dirname, '..', '..'), env = process.env
const DT = 0.05, REPOSO = 1000, DUR = 2500, VENT = [300, 2000]   // ms; ventana de disparos desde el inicio de la corriente

/** Disponibilidad del sodio en la zona: h, s1, s2 y h·s (s = suma de s1 y s2 con los pesos de la tabla), ponderadas por g_Na. */
function disponibilidad(S, pesos) {
  const M = S.modelo, n = S.neurona, zona = new Set(M.kZona); let g = 0, h = 0, s1 = 0, s2 = 0
  for (const I of M.inst) {
    if (I.nombre !== 'para' || !zona.has(I.k)) continue
    const ix = nm => I.off + I.ch.gates.findIndex(q => q.nombre === nm)
    g += I.g; h += I.g * n.x[ix('h')]; s1 += I.g * n.x[ix('s1')]; s2 += I.g * n.x[ix('s2')]
  }
  h /= g; s1 /= g; s2 /= g
  // KCNQ (biólogo, F3): apertura media (ponderada por g) en la zona y en el cuerpo; null si no hay KCNQ en esa clase
  const kq = { zona: [0, 0], cuerpo: [0, 0] }
  for (const I of M.inst) {
    if (I.nombre !== 'kcnq') continue
    const donde = zona.has(I.k) ? 'zona' : M.clases[I.k] === 'cuerpo' ? 'cuerpo' : null; if (!donde) continue
    kq[donde][0] += I.g * I.ch.abierto(n.x, I.off); kq[donde][1] += I.g
  }
  const ap = q => (q[1] > 0 ? q[0] / q[1] : null)
  return { h, s1, s2, hs: h * (pesos[0] * s1 + pesos[1] * s2), kcnq_abierto_zona: ap(kq.zona), kcnq_abierto_cuerpo: ap(kq.cuerpo) }
}

/** Pesos del grupo s1/s2 en la tabla (0,81/0,19; o 0/1 con para_sin_s1). */
function pesosS(P) {
  let g = null; const busca = o => { if (!o || typeof o !== 'object') return; if (o.grupo && Array.isArray(o.grupo.compuertas) && o.grupo.compuertas.join() === 's1,s2') g = o.grupo; Object.values(o).forEach(busca) }
  busca(P.canales.para.grupos); return g ? g.pesos : [NaN, NaN]
}

function corre(F3, P, { I, sig, semilla, ruido, dtSub, pesos, medir = true }) {
  const S = F3.crearSola(P, { dt: DT, dtSub }), nx = sig > 0 ? ruido(semilla, sig) : null, ts = [], v = [], vz = [], disp = []
  S.onSpike((i, t) => ts.push(t))
  for (let q = 0; q < REPOSO + DUR; q++) {
    if (nx) { const [ge, gi] = nx(); S.setRuidoSinaptico(0, ge, gi) }
    S.setCurrent(0, q >= REPOSO ? I : 0); S.run(1)
    v.push(S.v()); vz.push(S.vZona())
    if (medir && q >= REPOSO && (q - REPOSO + 1) % 100 === 0) disp.push({ t_ms: q - REPOSO + 1, ...disponibilidad(S, pesos) })
  }
  return { ts: ts.map(t => t - REPOSO), v, vz, disp }
}

function protocoloA3n({ V6, F3, v, NOMBRE, NS, S0, CORRIDA, TIPO, H, ruido, sha }) {
  if (!TIPO) throw new Error('a3n: falta TIPO=elegir|comprobar|montaje')
  if (!env.SIGMA_A3N) throw new Error('a3n: falta SIGMA_A3N=<mV> (0,82 o 1,4)')
  const SIG = +env.SIGMA_A3N, dtSub = v.dtSub_ms || 0.025
  const c = V6.celulaV6(v, { contexto: 'red', ruido: true, escalaRuido: 1 }), P = c.P, pesos = pesosS(P)
  // I_A3N=auto (F4): la corriente que deja el soma a A3N_V_MV (−50,5) al final, sin ruido y con sodio (secante; sin disparos o error)
  let I = env.I_A3N === 'auto' ? null : +(env.I_A3N || 186.6), busqueda = null
  if (I === null) {   // bisección en [I_A3N_MIN, I_A3N_MAX] (100–220 pA); disparar sin ruido cuenta como «se pasa»
    const Vobj = +(env.A3N_V_MV || -50.5), f = x => { const o = corre(F3, P, { I: x, sig: 0, semilla: 0, ruido, dtSub, pesos, medir: false })
      return { d: o.ts.length ? Infinity : o.v.slice(-200).reduce((a, b) => a + b, 0) / 200 - Vobj, n: o.ts.length } }
    let lo = +(env.I_A3N_MIN || 100), hi = +(env.I_A3N_MAX || 220), mejor = null; busqueda = []
    for (let it = 0; it < 14; it++) { const m = (lo + hi) / 2, r = f(m); busqueda.push([+m.toFixed(3), r.n ? 'dispara ' + r.n : +r.d.toFixed(4)])
      if (Number.isFinite(r.d) && (!mejor || Math.abs(r.d) < Math.abs(mejor.d))) mejor = { I: m, d: r.d }
      if (r.d > 0) hi = m; else lo = m; if (Math.abs(r.d) < 0.02) break }
    I = mejor ? mejor.I : lo; const fin = f(I)   // el mejor punto probado (sin disparos)
    if (!(Math.abs(fin.d) <= 0.05)) throw new Error(`a3n: no hay estado quieto a ${Vobj} mV: con ${I.toFixed(2)} pA el soma queda a ${(fin.d + Vobj).toFixed(2)} y más corriente dispara (${JSON.stringify(busqueda)})`)
    console.log(`I_A3N auto: ${I.toFixed(2)} pA deja el soma a ${(fin.d + Vobj).toFixed(3)} mV (sin ruido)`)
  }
  const Pttx = (() => { const Q = JSON.parse(JSON.stringify(P)); Q._variantes = P._variantes; Q._P_usado = P._P_usado
    for (const cl of Object.keys(Q.densidades_nSporPF)) if (Q.densidades_nSporPF[cl] && typeof Q.densidades_nSporPF[cl].para === 'number') Q.densidades_nSporPF[cl].para = 1e-9
    return Q })()
  // ---- escala del ruido con TTX y la corriente puesta: DE del soma en los últimos 1,5 s (tras 1 s de asentarse)
  const sdTTX = (sg, sem) => { const o = corre(F3, Pttx, { I, sig: sg, semilla: sem, ruido, dtSub, pesos, medir: false }), w = o.v.slice(REPOSO + 1000)
    const mu = w.reduce((a, b) => a + b, 0) / w.length; return { mu, sd: Math.sqrt(w.reduce((a, b) => a + (b - mu) ** 2, 0) / w.length) } }
  let sig = 1, sd = sdTTX(sig, 999).sd; sig *= SIG / sd; sd = sdTTX(sig, 999).sd; sig *= SIG / sd
  const comp = sdTTX(sig, 999), comp2 = sdTTX(sig, 998), sinRuidoTTX = sdTTX(0, 0)
  // ---- corridas
  const sr = corre(F3, P, { I, sig: 0, semilla: 0, ruido, dtSub, pesos }), fin = a => a.slice(-200).reduce((x, y) => x + y, 0) / 200
  const out = { fecha: new Date().toISOString(), corrida: CORRIDA, script: 'banco/m2/v6_banco.js PROTO=a3n (banco/m3/a3n.js)', sha_script: sha(__filename),
    modelo: 'V6 ' + NOMBRE, tipo_semillas: TIPO, parametros: v, pasivo: c.pasivo, contexto: 'red (EK −90)', I_A3N_pA: I, reposo_ms: REPOSO, duracion_ms: DUR,
    ventana_disparos_ms: VENT, pesos_s1_s2: pesos, busqueda_I_A3N: busqueda,
    ruido: { objetivo_sd_mV: SIG, sig_nS: sig, sd_comprobacion_mV: comp.sd, sd_otra_semilla_mV: comp2.sd, V_ttx_con_ruido_mV: comp.mu,
      V_ttx_sin_ruido_mV: sinRuidoTTX.mu, theta: v.ruido_theta_grados, tau_ms: v.ruido_tau_ms,
      calibracion: 'sodio bloqueado (⚪), corriente I_A3N puesta, DE del soma en los últimos 1,5 s; el ruido es ⚪' },
    sin_ruido: { disparos_ms: sr.ts, v_soma_final_mV: fin(sr.v), v_zona_final_mV: fin(sr.vz), disponibilidad_cada_100ms: sr.disp },
    semillas: [] }
  for (let s = S0; s < S0 + NS; s++) {
    const o = corre(F3, P, { I, sig, semilla: s, ruido, dtSub, pesos }), d = o.ts.filter(t => t >= VENT[0] && t < VENT[1])
    out.semillas.push({ semilla: s, disparos_ms: o.ts.map(t => +t.toFixed(3)), disparos_ventana_ms: d.map(t => +t.toFixed(3)),
      n_ventana: d.length, tasa_ventana_Hz: d.length / ((VENT[1] - VENT[0]) / 1000), intervalos_ms: d.slice(1).map((t, k) => +(t - d[k]).toFixed(3)),
      disponibilidad_cada_100ms: o.disp, v_soma_1ms: o.v.map(x => +x.toFixed(2)), v_zona_1ms: o.vz.map(x => +x.toFixed(2)) })
  }
  const opc = H.anotar(out, { enNombre: ['CANDIDATO', 'PROTO', 'SIGMA_A3N', 'TIPO'] })
  const nom = `a3n_v6_${NOMBRE}_sig${SIG}_${TIPO}${opc}_${CORRIDA}.json`
  fs.writeFileSync(path.join(EQ, 'banco', 'resultados', nom), JSON.stringify(out))
  console.log('MANIFIESTO ' + JSON.stringify({ semillas: out.semillas.map(x => x.semilla), corriente_pA: I, sigma_mV: SIG, candidato: NOMBRE, tipo: TIPO }))
  const f1 = x => (Number.isFinite(x) ? x.toFixed(2) : 'NaN')
  console.log(`ESCRITO ${nom} · sin ruido: soma ${f1(out.sin_ruido.v_soma_final_mV)} (zona ${f1(out.sin_ruido.v_zona_final_mV)}), ${sr.ts.length} disparos · ` +
    `ruido ${sig.toFixed(3)} nS, DE TTX ${f1(comp.sd)}/${f1(comp2.sd)} mV · disparos en 0,3–2 s por semilla: ${out.semillas.map(x => x.n_ventana).join('/')} · ` +
    `h·s zona al final (sin ruido) ${f1(sr.disp[sr.disp.length - 1].hs)}`)
}

module.exports = { protocoloA3n, disponibilidad }
