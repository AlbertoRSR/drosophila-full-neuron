// equipo/motor2/full2.js — NEURONA DEDICADA DE LA FULL (fase 2, PLAN §13; plano: informes/ingenieria-fase2.md). Técnico del Equipo Full, 22/11/2026.
// Sin dependencias. Se usa (a) dentro de motor2/flybrain-real.js (opción `full2`, el gancho) y (b) suelta en los bancos (crearSola). Las dos dan lo mismo (P0/I2).
//
// ---------------------------------------------------------------- LA NEURONA
//   Cadena de compartimentos en serie (por defecto, la tabla: CUERPO — SIZ — RAMAS), cada uno con su capacidad C_k (pF), su fuga (C_k/τ_fuga, hacia E_fuga)
//   y sus canales; unidos por conductancias g_k (nS) entre k y k+1.   C_k·dV_k/dt = −Σ_canales g·abierto·(V_k − E) − gL_k(V_k − EL) + g_{k−1}(V_{k−1} − V_k)
//   + g_k(V_{k+1} − V_k) + entradas_k.  V en mV, t en ms, g en nS, C en pF, I en pA.
//   Entradas (sitio de cada una en la tabla, `sitios`): electrodo (Iext + Iprop del motor) → cuerpo; sinapsis (corrientes excitadoras A1/A3/A80 con su forma
//   exacta del motor y el factor de fuerza de empuje (E_nic − V)/(E_nic − V0) que el motor ya aplica en pasoSoma; corriente inhibidora A25; conductancias
//   inhibidoras GCd/GCr, GLd/GLr, GBd/GBr con su E) → ramas; uniones eléctricas (Igap, constante en el paso) → ramas. Corrientes por sitio: setCurrentEn.
//   Las entradas sinápticas se evalúan en el PUNTO MEDIO de cada subpaso con la forma exacta (a·e^(−τ/τa), τ = tiempo desde el principio del paso del motor).
//
// ---------------------------------------------------------------- INTEGRADOR (plano §2.3)
//   Subpaso dtSub (0,025 ms por defecto; dt del motor / dtSub tiene que ser entero). En cada subpaso:
//   1) compuertas por RUSH-LARSEN con el voltaje (y el calcio) de su compartimento al principio del subpaso: x ← x∞ + (x − x∞)·e^(−h/τx);
//   2) voltajes por el método θ (θ 0,5 = CRANK-NICOLSON; θ 1 = Euler implícito) con las conductancias congeladas en el subpaso: sistema tridiagonal (Thomas);
//   3) depósitos (calcio, sodio), si están encendidos: exponencial exacta con la corriente del voltaje nuevo;
//   4) disparo: cruce hacia ARRIBA del voltaje del sitio `disparo` (SIZ) por `umbral_mV` (−10 ⚪), rearmado al bajar de umbral − histeresis (10 ⚪).
//      El instante interpolado se guarda (diagnóstico); al motor se le da el número de cruces del paso y él emite en su rejilla (emitir(i, tn)).
//
// ---------------------------------------------------------------- CANALES = MÓDULOS PARAMETRIZADOS POR TABLA (motor2/parametros-full2.json)
//   canal = { activo, E ('EK' | 'ENa' | 'ECa' | número), desplazamiento_mV (corre TODAS las curvas del canal a la vez: p. ej. TEH1), compuertas: [...], grupos: [...] }
//   compuerta = { nombre, pot, inf, tau }:
//     inf = { vh, k, curva: 'puerta' | 'conductancia' }  Boltzmann 1/(1 + e^((vh − V)/k)); k > 0 activación, k < 0 inactivación. curva 'conductancia' = la Boltzmann
//           publicada es la de g/gmax (= x∞^pot): la compuerta usa su raíz pot-ésima, así la fijación simulada devuelve EXACTAMENTE la curva publicada.
//           inf = { tipo: 'calcio', vh, k, Kd_uM, n, deposito }  (BK: Boltzmann en V × Hill en el calcio del depósito).
//     tau = { forma: 'const', tau } | { forma: 'tabla', V: [...], tau: [...] } (interpolación lineal de ln τ, constante fuera) |
//           { forma: 'sigmoide', a, b, c, d } (a + b/(1 + e^((V − c)/d)); forma de Gunay 2015) | { forma: 'exp', a, b, c, d } (a + b·e^(−(V − c)/d); a 0 si no se da) |
//           { forma: 'campana', min, max, vh, k } (min + (max − min)/cosh((V − vh)/k)) | { forma: 'empalme', alto: {…}, Va, Vb, taub } (`alto` para V ≥ Va,
//           taub en Vb y por debajo, ln τ interpolado entre medias). Todas en ms.
//   grupo = { compuertas: [nombres o { grupo }], pesos, suelo, forma: 'suma' | 'producto' }: factor = suelo + (1 − suelo)·(Σ peso·y  |  Π y), y = x^pot o el subgrupo.
//     Sirve para: dos inactivaciones lentas del sodio en paralelo (s1, s2; Wang 2013 81/19 %) con suelo P; activación rápida + lenta (KCNQ); fracción que no
//     se inactiva (Shal/Shaker). Las compuertas que no están en ningún grupo multiplican como x^pot. abierto = Π(sueltas) × Π(grupos).
//   densidades_nSporPF[compartimento][canal] (nS/pF × C del compartimento) o densidades_nS (absoluta; gana sobre la de por pF si están las dos).
//   canal.fraccionDe = { canal, fraccion } (opcional; NaP): g = fraccion × g del otro canal en ese compartimento; con restar: true, el otro queda × (1 − fraccion).
//   Depósitos (reserva, apagados): depositos[nombre] = { activo, de: canal, tau_ms, factor (µM por pA·ms de corriente de ENTRADA), reposo_uM }.
//   Depósito tipo 'disparo' (pieza A de la fase 1, PLAN §13.9): { tipo: 'disparo', salto, tau_ms, reposo_uM } salta en cada cruce; con inf { tipo: 'calcio', sinVoltaje: true,
//   Kd_uM, n } y tau { forma: 'instantanea' } da g_A = g·c^n/(c^n + K^n), la misma forma que la A del motor de la fase 1 (c += 1 por disparo, K 10, τ 150 ms).
//   Bomba (reserva, apagada): canal { tipo: 'bomba', deposito, Imax_pAporPF, Kd, n }: corriente de SALIDA Imax·C·(f(c) − f(reposo)), f = c^n/(c^n + Kd^n).
//   Temperatura (PLAN §13.6): canal.temperatura_C; si difiere > 2 °C de temperatura.ref_C, las τ se dividen por Q10_puertas^((ref − T)/10)... (ver qT abajo).
//   Variantes (p. ej. series cerradas de s, desplazamiento TEH1, márgenes F): tabla.variantes[nombre] = parche que se mezcla con aplicarVariantes(P, [...]).
//
// ---------------------------------------------------------------- PASIVO (rPasivaPara, plano §5.1; PLAN §13.4)
//   El sello (Rs) y la unión SIZ–ramas (mantener 'tau': τ_fuga queda) se despejan DESPUÉS de fijar las densidades, con la I(V) estacionaria NO lineal de la
//   neurona entera (compuertas en equilibrio) — 'estacionario' — o simulando el protocolo del banco (como medirProtocoloRT del motor) — 'protocolo'.
'use strict'
// misión 3 (0.2; revisión externa 2, 05 §3.4): la versión es la HUELLA del propio archivo (antes, un texto fijo)
const VERSION_FULL2 = 'full2.js sha256:' + require('crypto').createHash('sha256').update(require('fs').readFileSync(__filename)).digest('hex').slice(0, 16)

const boltz = (V, vh, k) => 1 / (1 + Math.exp((vh - V) / k))
const ipow = (x, p) => (p === 1 ? x : p === 2 ? x * x : p === 3 ? x * x * x : p === 4 ? (x * x) * (x * x) : Math.pow(x, p))
const esNum = x => typeof x === 'number' && Number.isFinite(x)
const copiaProfunda = o => JSON.parse(JSON.stringify(o))

function mezclar(a, b) {   // mezcla profunda de b sobre a (listas: se sustituyen enteras)
  if (b === null || typeof b !== 'object' || Array.isArray(b)) return copiaProfunda(b)
  const o = a && typeof a === 'object' && !Array.isArray(a) ? copiaProfunda(a) : {}
  for (const k of Object.keys(b)) o[k] = k in o ? mezclar(o[k], b[k]) : copiaProfunda(b[k])
  return o }
function aplicarVariantes(P, nombres = []) {
  let q = copiaProfunda(P)
  for (const n of nombres) { const v = P.variantes && P.variantes[n]; if (!v) throw new Error(`full2: variante desconocida ${n}`); q = mezclar(q, v.parche || v) }
  q._variantes = (P._variantes || []).concat(nombres); return q }

// ---------------------------------------------------------------- curvas
function compilarInf(spec, pot, donde, dV) {
  if (!spec) throw new Error(`full2: ${donde}: falta inf`)
  if (spec.tipo === 'calcio') { for (const c of (spec.sinVoltaje ? ['Kd_uM', 'n'] : ['vh', 'k', 'Kd_uM', 'n'])) if (!esNum(spec[c])) throw new Error(`full2: ${donde}: inf (calcio) sin ${c} (MARCADOR sin rellenar)`)
    const Kn = Math.pow(spec.Kd_uM, spec.n), n = spec.n
    // V9 (técnico, 27/11/2026; P2-70): inverso: true → K^n/(c^n + K^n) (disponibilidad que BAJA con el depósito: inactivación de Para por disparo)
    if (spec.sinVoltaje && spec.inverso) return { ca: true, f: (V, c) => { const cn = c > 0 ? Math.pow(c, n) : 0; return Kn / (cn + Kn) } }
    if (spec.sinVoltaje) return { ca: true, f: (V, c) => { const cn = c > 0 ? Math.pow(c, n) : 0; return cn / (cn + Kn) } }   // pieza A de la fase 1: Ca/(K + Ca) (hill n)
    const vh = spec.vh + dV, k = spec.k
    return { ca: true, f: (V, c) => { const cn = c > 0 ? Math.pow(c, n) : 0; return boltz(V, vh, k) * cn / (cn + Kn) } } }
  if (!esNum(spec.vh) || !esNum(spec.k) || spec.k === 0) throw new Error(`full2: ${donde}: inf necesita vh y k (≠ 0) (MARCADOR sin rellenar)`)
  const vh = spec.vh + dV, k = spec.k, curva = spec.curva || 'puerta'
  if (!['puerta', 'conductancia'].includes(curva)) throw new Error(`full2: ${donde}: inf.curva debe ser puerta o conductancia`)
  if (curva === 'conductancia' && pot !== 1) { const e = 1 / pot; return { ca: false, f: V => Math.pow(boltz(V, vh, k), e) } }
  return { ca: false, f: V => boltz(V, vh, k) } }
function compilarTau(spec, donde, dV, fq) {   // fq: factor de temperatura (las τ se DIVIDEN por fq)
  if (!spec) throw new Error(`full2: ${donde}: falta tau`)
  const req = (...cs) => { for (const c of cs) if (!esNum(spec[c])) throw new Error(`full2: ${donde}: tau (${spec.forma}) sin ${c} (MARCADOR sin rellenar)`) }
  switch (spec.forma) {
    case 'instantanea': return null   // la compuerta está siempre en su equilibrio (x = x∞), como la pieza A de la fase 1
    case 'const': { req('tau'); if (!(spec.tau > 0)) throw new Error(`full2: ${donde}: tau ≤ 0`); const t = spec.tau / fq; return () => t }
    case 'tabla': { const Vs = spec.V, Ts = spec.tau
      if (!Array.isArray(Vs) || !Array.isArray(Ts) || Vs.length !== Ts.length || !Vs.length || !Vs.every(esNum) || !Ts.every(x => esNum(x) && x > 0)) throw new Error(`full2: ${donde}: tau (tabla) mal dada (MARCADOR sin rellenar)`)
      for (let j = 1; j < Vs.length; j++) if (!(Vs[j] > Vs[j - 1])) throw new Error(`full2: ${donde}: tau (tabla): V debe ir creciendo`)
      const V = Vs.map(v => v + dV), L = Ts.map(t => Math.log(t / fq)), n = V.length
      return v => { if (v <= V[0]) return Math.exp(L[0]); if (v >= V[n - 1]) return Math.exp(L[n - 1]); let j = 1; while (v > V[j]) j++
        const u = (v - V[j - 1]) / (V[j] - V[j - 1]); return Math.exp(L[j - 1] + u * (L[j] - L[j - 1])) } }
    case 'sigmoide': { req('a', 'b', 'c', 'd'); const { a, b, d } = spec, c = spec.c + dV; return v => (a + b / (1 + Math.exp((v - c) / d))) / fq }
    case 'exp': { req('b', 'c', 'd'); const a = spec.a ?? 0, { b, d } = spec, c = spec.c + dV; return v => (a + b * Math.exp(-(v - c) / d)) / fq }
    case 'empalme': {   // PLAN §13.13 (b): la forma `alto` para V ≥ Va; en Vb el valor medido taub; entre Vb y Va, interpolación lineal de ln τ; constante por debajo de Vb
      if (!esNum(spec.Va) || !esNum(spec.Vb) || !esNum(spec.taub) || !(spec.taub > 0) || !(spec.Va > spec.Vb) || !spec.alto) throw new Error(`full2: ${donde}: tau (empalme) necesita alto, Va > Vb y taub > 0 (MARCADOR sin rellenar)`)
      const alto = compilarTau(spec.alto, donde, dV, fq), Va = spec.Va + dV, Vb = spec.Vb + dV, Lb = Math.log(spec.taub / fq), La = Math.log(alto(Va))
      return v => (v >= Va ? alto(v) : v <= Vb ? Math.exp(Lb) : Math.exp(Lb + (v - Vb) / (Va - Vb) * (La - Lb))) }
    case 'campana': { req('min', 'max', 'vh', 'k'); const { min, max, k } = spec, vh = spec.vh + dV; return v => (min + (max - min) / Math.cosh((v - vh) / k)) / fq }
    default: throw new Error(`full2: ${donde}: tau.forma desconocida ${spec.forma}`) } }

function factorTemp(P, spec) {   // PLAN §13.6: solo si la fuente difiere > 2 °C de la referencia; Q10 3 en compuertas (aquí) y 1,5 en conductancias (gT)
  const T = P.temperatura || {}, ref = T.ref_C ?? 22, tc = spec.temperatura_C
  if (!esNum(tc) || Math.abs(tc - ref) <= (T.umbral_C ?? 2)) return { fq: 1, gT: 1 }
  return { fq: Math.pow(T.Q10_puertas ?? 3, (ref - tc) / 10), gT: Math.pow(T.Q10_conductancias ?? 1.5, (ref - tc) / 10) } }

function compilarCanal(nombre, spec, P) {
  if (spec.tipo === 'bomba') { for (const c of ['Imax_pAporPF', 'Kd', 'n']) if (!esNum(spec[c])) throw new Error(`full2: bomba ${nombre} sin ${c} (MARCADOR sin rellenar)`)
    if (!spec.deposito) throw new Error(`full2: bomba ${nombre} sin deposito`); return { nombre, bomba: true, deposito: spec.deposito, Imax: spec.Imax_pAporPF, Kd: spec.Kd, n: spec.n, nG: 0 } }
  const E = spec.E === 'EK' ? P.EK_mV : spec.E === 'ENa' ? P.ENa_mV : spec.E === 'ECa' ? P.ECa_mV : spec.E
  if (!esNum(E)) throw new Error(`full2: canal ${nombre}: E sin valor (${spec.E}) (MARCADOR sin rellenar)`)
  const dV = spec.desplazamiento_mV ?? 0, { fq, gT } = factorTemp(P, spec)
  if (!Array.isArray(spec.compuertas) || !spec.compuertas.length) throw new Error(`full2: canal ${nombre} sin compuertas`)
  const gates = spec.compuertas.map(c => { const pot = c.pot ?? 1; if (!(pot >= 1)) throw new Error(`full2: ${nombre}.${c.nombre}: pot ≥ 1`)
    const inf = compilarInf(c.inf, pot, `${nombre}.${c.nombre}`, dV); return { nombre: c.nombre, pot, inf: inf.f, ca: inf.ca, deposito: c.inf.deposito || null, tau: compilarTau(c.tau, `${nombre}.${c.nombre}`, dV, fq) } })
  const idx = n => { const j = gates.findIndex(g => g.nombre === n); if (j < 0) throw new Error(`full2: canal ${nombre}: el grupo nombra la compuerta ${n}, que no existe`); return j }
  const usada = new Int8Array(gates.length)
  // grupos ANIDABLES: un elemento de grupo.compuertas es el nombre de una compuerta o { grupo: {...} } (p. ej. Para: P + (1 − P)·h·(0,81·s1 + 0,19·s2))
  const compG = g => { const forma = g.forma || 'suma', suelo = g.suelo ?? 0
    if (!['suma', 'producto'].includes(forma)) throw new Error(`full2: canal ${nombre}: grupo.forma suma o producto`)
    if (!esNum(suelo) || suelo < 0 || suelo > 1) throw new Error(`full2: canal ${nombre}: suelo fuera de [0, 1] (MARCADOR sin rellenar)`)
    const el = g.compuertas.map(e => { if (typeof e === 'string') { const j = idx(e); if (usada[j]) throw new Error(`full2: canal ${nombre}: compuerta ${e} usada dos veces`); usada[j] = 1; return { j } } return { G: compG(e.grupo) } })
    const pesos = g.pesos || el.map(() => 1 / el.length)
    if (forma === 'suma' && (pesos.length !== el.length || !pesos.every(esNum) || Math.abs(pesos.reduce((a, b) => a + b, 0) - 1) > 1e-9)) throw new Error(`full2: canal ${nombre}: los pesos del grupo deben sumar 1 (MARCADOR sin rellenar)`)
    return { el, pesos, suelo, suma: forma === 'suma' } }
  const grupos = (spec.grupos || []).map(compG)
  const sueltas = gates.map((g, j) => j).filter(j => !usada[j])
  const valG = (G, x, o) => { let s = G.suma ? 0 : 1
    for (let r = 0; r < G.el.length; r++) { const e = G.el[r], y = e.G ? valG(e.G, x, o) : ipow(x[o + e.j], gates[e.j].pot); if (G.suma) s += G.pesos[r] * y; else s *= y }
    return G.suelo + (1 - G.suelo) * s }
  const abierto = (x, o) => { let f = 1
    for (let q = 0; q < sueltas.length; q++) { const j = sueltas[q]; f *= ipow(x[o + j], gates[j].pot) }
    for (let q = 0; q < grupos.length; q++) f *= valG(grupos[q], x, o)
    return f }
  return { nombre, E, gates, grupos, abierto, nG: gates.length, gT, deposito: spec.deposito || null, fraccionDe: spec.fraccionDe || null } }

// ---------------------------------------------------------------- modelo (tabla compilada; lo comparten las neuronas con la misma tabla)
function compilarModelo(P, { permitirDespejar = false } = {}) {
  if (!P || !Array.isArray(P.compartimentos) || !P.compartimentos.length) throw new Error('full2: la tabla necesita compartimentos')
  const comp = P.compartimentos, nc = comp.length, nom = comp.map(c => c.nombre), C = Float64Array.from(comp, c => c.C_pF)
  if (!C.every(c => c > 0)) throw new Error('full2: C_pF de algún compartimento sin valor (> 0)')
  const ix = n => { const j = nom.indexOf(n); if (j < 0) throw new Error(`full2: compartimento desconocido ${n}`); return j }
  const un = P.uniones || [], gu = new Float64Array(Math.max(0, nc - 1)); let despejar = -1
  if (un.length !== nc - 1) throw new Error(`full2: hacen falta ${nc - 1} uniones`)
  un.forEach((u, k) => { if (u.nS === 'despejar') { if (despejar >= 0) throw new Error('full2: solo una unión se despeja'); despejar = k; gu[k] = esNum(u.nS_provisional) ? u.nS_provisional : NaN }
    else if (esNum(u.nS)) gu[k] = u.nS; else if (esNum(u.R_MOhm)) gu[k] = 1000 / u.R_MOhm; else throw new Error(`full2: la unión ${k} necesita nS, R_MOhm o 'despejar'`)
    if (!(gu[k] > 0) && !(u.nS === 'despejar')) throw new Error(`full2: unión ${k} ≤ 0`) })
  if (despejar >= 0 && !(gu[despejar] > 0) && !permitirDespejar) throw new Error('full2: la unión marcada «despejar» no tiene valor: pasa antes la tabla por rPasivaPara (o da nS)')
  const F = P.fuga || {}, gL = Float64Array.from(comp, (c, k) => (esNum(c.fuga_nS) ? c.fuga_nS : C[k] / F.tau_ms)), EL = Float64Array.from(comp, c => (esNum(c.Efuga_mV) ? c.Efuga_mV : F.E_mV))
  if (!gL.every(g => g >= 0) || !EL.every(esNum)) throw new Error('full2: fuga sin tau_ms o E_mV')
  const S = P.sitios || {}, sitio = n => ix(S[n] ?? { electrodo: nom[0], sinapsis: nom[nc - 1], uniones: nom[nc - 1], disparo: nom[Math.min(1, nc - 1)] }[n])
  const kEl = sitio('electrodo'), kSin = sitio('sinapsis'), kGap = sitio('uniones'), kDis = sitio('disparo')
  // canales presentes (densidad > 0) por compartimento
  // densidad de un canal en un compartimento: número (nS o nS/pF), o { de: canal, factor } = factor × la densidad de ESE canal en ESE compartimento (V2-K, PLAN §13.19:
  //   Shaker de la zona = 1,11 × g_Na), o { comoEn: compartimento } = la misma densidad por pF que ese canal tiene allí. Una clave presente con null es un MARCADOR: se niega a montar (antes daba 0 en silencio; arreglado en la v2).
  const canales = P.canales || {}, compil = {}, inst = [], dens = (k, c, prof = 0) => { const a = P.densidades_nS && P.densidades_nS[nom[k]], b = P.densidades_nSporPF && P.densidades_nSporPF[nom[k]]
    const val = (x, porPF) => { if (x === null) throw new Error(`full2: densidad ${nom[k]}.${c} sin valor (MARCADOR sin rellenar)`)
      if (typeof x === 'object' && x.comoEn) { const k2 = ix(x.comoEn); if (k2 === k || prof > 3) throw new Error(`full2: densidad ${nom[k]}.${c}: comoEn mal dado`); return dens(k2, c, prof + 1) / C[k2] * C[k] }   // { comoEn: 'siz' } = la MISMA densidad por pF que ese canal en otro compartimento
      if (typeof x === 'object') { if (!x.de || !esNum(x.factor) || prof > 3) throw new Error(`full2: densidad ${nom[k]}.${c}: { de, factor } mal dado`); return x.factor * dens(k, x.de, prof + 1) }
      if (!esNum(x)) throw new Error(`full2: densidad ${nom[k]}.${c} no numérica`); return porPF ? x * C[k] : x }
    if (a && c in a) return val(a[c], false)
    if (b && c in b) return val(b[c], true)
    return 0 }
  for (const tab of [P.densidades_nS || {}, P.densidades_nSporPF || {}]) for (const cn of Object.keys(tab)) { ix(cn); for (const ch of Object.keys(tab[cn])) if (!canales[ch]) throw new Error(`full2: densidad de un canal que no está en la tabla: ${ch}`) }
  let off = 0
  for (let k = 0; k < nc; k++) for (const cn of Object.keys(canales)) { const sp = canales[cn]; if (cn.startsWith('_')) continue
    let g = sp.fraccionDe ? 0 : dens(k, cn)
    if (sp.fraccionDe) { const fr = sp.fraccionDe.fraccion; if (!esNum(fr) || fr < 0 || fr > 1) throw new Error(`full2: ${cn}.fraccionDe.fraccion sin valor (MARCADOR sin rellenar)`); g = fr * dens(k, sp.fraccionDe.canal) }
    if (!(g > 0)) continue
    if (sp.activo === false) throw new Error(`full2: el canal ${cn} está APAGADO (reserva) y tiene densidad en ${nom[k]}`)
    const ch = compil[cn] || (compil[cn] = compilarCanal(cn, sp, P))
    inst.push({ k, ch, g: g * ch.gT, off, nombre: cn }); off += ch.nG }
  for (const I of inst) if (I.ch.fraccionDe && canales[I.nombre].fraccionDe.restar) { const otro = inst.find(J => J.k === I.k && J.nombre === I.ch.fraccionDe.canal); if (otro) otro.g *= 1 - canales[I.nombre].fraccionDe.fraccion }
  // depósitos (reserva): por compartimento donde esté su canal fuente
  // depósito tipo 'corriente' (por defecto): lo llena la corriente de ENTRADA de su canal `de`; tipo 'disparo' (pieza A de la fase 1): salta `salto` en cada cruce
  //   de disparo y vuelve a `reposo_uM` (0 si no se da) con tau_ms; existe en cada compartimento donde haya un canal que lo use.
  const deps = []; for (const [dn, d] of Object.entries(P.depositos || {})) { if (dn.startsWith('_') || d.activo === false) continue
    const porDisparo = d.tipo === 'disparo'
    for (const c of (porDisparo ? ['tau_ms', 'salto'] : ['tau_ms', 'factor', 'reposo_uM'])) if (!esNum(d[c])) throw new Error(`full2: depósito ${dn} sin ${c} (MARCADOR sin rellenar)`)
    for (let k = 0; k < nc; k++) { if (porDisparo) { if (inst.some(I => I.k === k && I.ch.gates.some(g => g.ca && g.deposito === dn))) deps.push({ nombre: dn, k, disparo: true, fuentes: [], tau: d.tau_ms, salto: d.salto, factor: 0, reposo: d.reposo_uM ?? 0 }); continue }
      const fuentes = inst.filter(I => I.k === k && I.nombre === d.de); if (fuentes.length) deps.push({ nombre: dn, k, fuentes, tau: d.tau_ms, factor: d.factor, reposo: d.reposo_uM }) } }
  const depDe = (n, k) => deps.findIndex(d => d.nombre === n && d.k === k)
  for (const I of inst) { I.dep = I.ch.gates.map(g => (g.ca ? depDe(g.deposito, I.k) : -1)); if (I.ch.gates.some((g, j) => g.ca && I.dep[j] < 0)) throw new Error(`full2: ${I.nombre} en ${nom[I.k]} necesita el depósito ${I.ch.gates.find(g => g.ca).deposito} encendido en ese compartimento`)
    if (I.ch.bomba) { I.bdep = depDe(I.ch.deposito, I.k); if (I.bdep < 0) throw new Error(`full2: la bomba ${I.nombre} necesita el depósito ${I.ch.deposito} en ${nom[I.k]}`) } }
  { const pa = canales.para, su = pa && pa.grupos && pa.grupos[0] ? pa.grupos[0].suelo ?? 0 : 0   // C3: un suelo de Para ≠ 0 solo si viene de variantePara (tabla.P_modelo)
    if (su !== 0 && !(P._P_usado && P._P_usado.valor === su)) throw new Error(`full2: el suelo P de Para (${su}) no viene de variantePara con etiqueta ('wang' | 'lin'): el P del modelo se lee de tabla.P_modelo (revisión 36, C3)`) }
  const Pusado = P._P_usado || { etiqueta: 0, valor: 0 }
  const D = P.disparo || {}, umbral = D.umbral_mV ?? -10, hist = D.histeresis_mV ?? 10
  return { P, Pusado, nc, nom, C, gu, despejar, gL, EL, kEl, kSin, kGap, kDis, inst, nX: off, deps, umbral, hist, fuerzaEmpuje: P.fuerzaEmpuje !== false, ix }
}

// ---------------------------------------------------------------- una neurona
class Neurona {
  constructor(M, { dt, dtSub = 0.025, theta = 0.5, tausExc = [1, 3, 28], tauInhI = 25, V0ref = -63, Enic = 8.9, sinReposo = false }) {
    const k = Math.round(dt / dtSub); if (!(k >= 1) || Math.abs(k * dtSub - dt) > 1e-9 * dt) throw new Error(`full2: dt ${dt} no es múltiplo entero de dtSub ${dtSub}`)
    if (!(theta >= 0.5 && theta <= 1)) throw new Error('full2: theta entre 0,5 (CN) y 1 (Euler implícito)')
    this.M = M; this.dt = dt; this.nSub = k; this.h = dt / k; this.theta = theta; this.V0ref = V0ref; this.Enic = Enic
    const nc = M.nc; this.V = new Float64Array(nc); this.x = new Float64Array(M.nX); this.dep = new Float64Array(M.deps.length)
    this.G = new Float64Array(nc); this.J = new Float64Array(nc); this.a = new Float64Array(nc); this.b = new Float64Array(nc); this.c = new Float64Array(nc); this.d = new Float64Array(nc); this.cp = new Float64Array(nc); this.dp = new Float64Array(nc)
    this.Isitio = new Float32Array(nc)   // corrientes por sitio (setCurrentEn), float32 como en el motor
    this.fijo = new Float64Array(nc).fill(NaN)   // fijación de voltaje ideal (pruebas): NaN = libre
    this.tausExc = Float64Array.from(tausExc); this.tauInhI = tauInhI
    this.eExc = Float64Array.from(tausExc, t => Math.exp(-this.h / t)); this.mExc = Float64Array.from(tausExc, t => Math.exp(-0.5 * this.h / t))
    this.eInh = Math.exp(-this.h / tauInhI); this.mInh = Math.exp(-0.5 * this.h / tauInhI)
    this.armado = true; this.tCruces = []; this.nCruces = 0; this.t = 0; this.alSubpaso = null   // alSubpaso(n, s): solo pruebas (registro por subpaso)
    if (sinReposo) { this.V.set(M.EL); this.Vreposo = Float64Array.from(M.EL) } else this.reposo() }   // sinReposo: solo para cuentas con compartimentos FIJADOS (rPasivaPara), que no usan el reposo
  // estado estacionario sin entradas (compuertas en equilibrio): Newton sobre la cadena; también sirve con corrientes constantes por sitio (Iconst[k])
  estacionario(Iconst = null, V0 = null, fijos = null) {
    const M = this.M, nc = M.nc, V = V0 ? Float64Array.from(V0) : Float64Array.from(M.EL), dep = this.depEq.bind(this)
    const F = (V, out) => { const dp = dep(V); for (let k = 0; k < nc; k++) out[k] = -M.gL[k] * (V[k] - M.EL[k]) + (Iconst ? Iconst[k] : 0) + (k > 0 ? M.gu[k - 1] * (V[k - 1] - V[k]) : 0) + (k < nc - 1 ? M.gu[k] * (V[k + 1] - V[k]) : 0)
      for (const I of M.inst) out[I.k] -= this.corrienteEq(I, V[I.k], dp) }
    const f0 = new Float64Array(nc), f1 = new Float64Array(nc)
    if (fijos) for (let k = 0; k < nc; k++) if (!Number.isNaN(fijos[k])) V[k] = fijos[k]   // los fijados, ANTES de iterar (si no, el primer paso de Newton sale ≈ 0 y se para)
    for (let it = 0; it < 200; it++) { F(V, f0); const J = []
      for (let q = 0; q < nc; q++) { const W = Float64Array.from(V); W[q] += 1e-6; F(W, f1); J.push(Array.from(f1, (y, k) => (y - f0[k]) / 1e-6)) }   // J[q][k] = ∂F_k/∂V_q
      const A = Array.from({ length: nc }, (_, k) => Array.from({ length: nc }, (_, q) => J[q][k])), rhs = Array.from(f0, y => -y)
      if (fijos) for (let k = 0; k < nc; k++) if (!Number.isNaN(fijos[k])) { A[k] = A[k].map((_, q) => (q === k ? 1 : 0)); rhs[k] = 0; V[k] = fijos[k] }
      const dx = resolver(A, rhs); let m = 0; for (let k = 0; k < nc; k++) { const s = Math.max(-5, Math.min(5, dx[k])); V[k] += s; m = Math.max(m, Math.abs(s)) }
      if (m < 1e-10) break }
    // FASE 3 (23/11, hallazgo del ingeniero): el Newton de arriba podía acabar SIN converger y sin avisar (recorte de ±5 mV sin mirar el residuo; base B1: reposo
    //   −73/−73/−65 con residuo de 2–14 pA). Ahora se COMPRUEBA el residuo. Si es ≤ 1e-6 pA, el resultado es el de siempre (bit a bit). Si no, respaldo (como
    //   motor3/full3.js): Newton AMORTIGUADO que solo acepta pasos que bajan el residuo, arrancando desde el punto alcanzado y desde las raíces de la corriente
    //   total de la célula ISOPOTENCIAL (barrido de −90 a −10 mV); se queda con el mejor. Si aun así no converge: ERROR explícito.
    const resid = (W, out) => { F(W, out); let r = 0; for (let k = 0; k < nc; k++) { if (fijos && !Number.isNaN(fijos[k])) { out[k] = 0; continue } r = Math.max(r, Math.abs(out[k])) } return r }
    let r0 = resid(V, f0); this.residuoEstacionario = r0
    if (r0 <= 1e-6) return V
    const amort = U => { if (fijos) for (let k = 0; k < nc; k++) if (!Number.isNaN(fijos[k])) U[k] = fijos[k]
      let r = resid(U, f0); const W = new Float64Array(nc)
      for (let it = 0; it < 200 && r > 1e-10; it++) { const fb = Float64Array.from(f0), J = []
        for (let q = 0; q < nc; q++) { const X = Float64Array.from(U); X[q] += 1e-6; F(X, f1); J.push(Array.from(f1, (y, k) => (y - fb[k]) / 1e-6)) }
        const A = Array.from({ length: nc }, (_, k) => Array.from({ length: nc }, (_, q) => J[q][k])), rhs = Array.from(fb, y => -y)
        if (fijos) for (let k = 0; k < nc; k++) if (!Number.isNaN(fijos[k])) { A[k] = A[k].map((_, q) => (q === k ? 1 : 0)); rhs[k] = 0 }
        const dx = resolver(A, rhs); let lam = 1, ok = false
        for (let q = 0; q < 30; q++) { for (let k = 0; k < nc; k++) W[k] = U[k] + lam * Math.max(-5, Math.min(5, dx[k])); const rr = resid(W, f0); if (rr < r) { U.set(W); r = rr; ok = true; break } lam /= 2 }
        if (!ok) break }
      return r }
    let mejor = { r: amort(V), V }
    if (!(mejor.r <= 1e-6)) { const dep0 = U => this.depEq(U)
      const Itot = v => { const U = new Float64Array(nc).fill(v), dp = dep0(U); let sum = 0; for (let k = 0; k < nc; k++) sum += M.gL[k] * (v - M.EL[k]) - (Iconst ? Iconst[k] : 0); for (const I of M.inst) sum += this.corrienteEq(I, v, dp); return sum }
      const ini = []; for (let v = -90, a = Itot(v); v < 50; v += 1) { const b2 = Itot(v + 1); if (a * b2 <= 0) ini.push(v + 0.5); a = b2 }
      for (const v0 of ini.concat([-70, -60, -50, -40])) { const U = new Float64Array(nc).fill(v0), r = amort(U); if (r < mejor.r) mejor = { r, V: U }; if (r <= 1e-6) break }
      // y si aún no: arranques NO isopotenciales (compartimentos casi desacoplados, p. ej. unión SIZ–ramas 1e-4 nS en la búsqueda del pasivo): cada compartimento
      //   en su propia raíz de corriente (sin uniones), y una rejilla de −90 a −10 mV para el resto con las ramas en su fuga
      if (!(mejor.r <= 1e-6)) { const raizK = k => { const Ik = v => { const U = Float64Array.from(mejor.V); U[k] = v; const dp = dep0(U); let sum = M.gL[k] * (v - M.EL[k]) - (Iconst ? Iconst[k] : 0); for (const I of M.inst) if (I.k === k) sum += this.corrienteEq(I, v, dp); return sum }
          const rs = []; for (let v = -90, a = Ik(v); v < 50; v += 1) { const b2 = Ik(v + 1); if (a * b2 <= 0) rs.push(v + 0.5); a = b2 } return rs.length ? rs : [M.EL[k]] }
        const cand = []; const rk = Array.from({ length: nc }, (_, k) => raizK(k)); for (const a0 of rk[0]) cand.push(Array.from({ length: nc }, (_, k) => (k === 0 ? a0 : rk[k][0])))
        for (let v = -90; v <= 40; v += 5) cand.push(Array.from({ length: nc }, (_, k) => (k === nc - 1 ? M.EL[k] : v)))
        for (const c of cand) { const U = Float64Array.from(c), r = amort(U); if (r < mejor.r) mejor = { r, V: U }; if (r <= 1e-6) break } } }
    this.residuoEstacionario = mejor.r
    if (!(mejor.r <= 1e-6)) throw new Error(`full2: estado estacionario SIN CONVERGER (residuo ${mejor.r.toExponential(2)} pA; V ${Array.from(mejor.V, x => x.toFixed(2)).join(' / ')} mV)`)
    return mejor.V }
  depEq(V) { const M = this.M; return M.deps.map(d => { if (d.disparo) return d.reposo; let I = 0; for (const S of d.fuentes) I += this.corrienteEq(S, V[d.k], null); return d.reposo + d.tau * d.factor * Math.max(0, -I) }) }
  corrienteEq(I, v, dp) { const ch = I.ch
    if (ch.bomba) { const c = dp ? dp[I.bdep] : this.M.deps[I.bdep].reposo, r = this.M.deps[I.bdep].reposo, f = z => { const zn = Math.pow(z, ch.n); return zn / (zn + Math.pow(ch.Kd, ch.n)) }; return ch.Imax * this.M.C[I.k] * (f(c) - f(r)) }
    const xs = new Float64Array(ch.nG); ch.gates.forEach((g, j) => { xs[j] = g.ca ? g.inf(v, dp ? dp[I.dep[j]] : this.M.deps[I.dep[j]].reposo) : g.inf(v) }); return I.g * ch.abierto(xs, 0) * (v - ch.E) }
  ponerEquilibrio(V) { const M = this.M; this.V.set(V); const dp = this.depEq(V); this.dep.set(dp)
    for (const I of M.inst) I.ch.gates.forEach((g, j) => { this.x[I.off + j] = g.ca ? g.inf(V[I.k], dp[I.dep[j]]) : g.inf(V[I.k]) }) }
  reposo() { const V = this.estacionario(); this.ponerEquilibrio(V); this.dep.set(this.depEq(V)); this.Vreposo = Float64Array.from(V); this.armado = this.V[this.M.kDis] < this.M.umbral; this.t = 0; this.tCruces.length = 0; this.nCruces = 0; this.Isitio.fill(0) }
  // UN PASO del motor (dt): ent = { Iel (pA, electrodo), Igap (pA), exc: [a1, a3, a80] (pA), inhI: a25 (pA), nCond, cond: Float64Array [g, τ, E]·nCond (nS, ms, mV) }
  //   Devuelve el número de cruces de disparo del paso.
  paso(ent) {
    const M = this.M, nc = M.nc, h = this.h, th = this.theta, V = this.V, x = this.x, G = this.G, J = this.J, a = this.a, b = this.b, c = this.c, d = this.d
    const ex = ent.exc, nE = ex ? ex.length : 0, aE = this._aE || (this._aE = new Float64Array(4)), gC = this._gC || (this._gC = new Float64Array(64)), eC = this._eC || (this._eC = new Float64Array(64))
    const nCo = ent.nCond || 0, co = ent.cond
    for (let j = 0; j < nE; j++) aE[j] = ex[j] * this.mExc[j]
    let aI = (ent.inhI || 0) * this.mInh
    for (let q = 0; q < nCo; q++) { gC[q] = co[3 * q] * Math.exp(-0.5 * h / co[3 * q + 1]); eC[q] = Math.exp(-h / co[3 * q + 1]) }
    let cruces = 0
    for (let s = 0; s < this.nSub; s++) {
      // 1) compuertas (Rush-Larsen) con el voltaje y el calcio del principio del subpaso
      for (let q = 0; q < M.inst.length; q++) { const I = M.inst[q], ch = I.ch, v = V[I.k]; if (ch.bomba) continue
        for (let j = 0; j < ch.nG; j++) { const g = ch.gates[j], xi = g.ca ? g.inf(v, this.dep[I.dep[j]]) : g.inf(v), o = I.off + j; x[o] = g.tau === null ? xi : xi + (x[o] - xi) * Math.exp(-h / g.tau(v)) } }
      // 2) conductancias (nS) y fuentes (pA) por compartimento
      for (let k = 0; k < nc; k++) { G[k] = M.gL[k]; J[k] = M.gL[k] * M.EL[k] + this.Isitio[k] }
      for (let q = 0; q < M.inst.length; q++) { const I = M.inst[q], ch = I.ch
        if (ch.bomba) { const dp = M.deps[I.bdep], f = z => { const zn = Math.pow(z, ch.n); return zn / (zn + Math.pow(ch.Kd, ch.n)) }; J[I.k] -= ch.Imax * M.C[I.k] * (f(this.dep[I.bdep]) - f(dp.reposo)); continue }
        const g = I.g * ch.abierto(x, I.off); G[I.k] += g; J[I.k] += g * ch.E }
      J[M.kEl] += ent.Iel || 0; J[M.kGap] += ent.Igap || 0
      let ie = 0; for (let j = 0; j < nE; j++) ie += aE[j]
      if (ie !== 0 && M.fuerzaEmpuje) { const f = (this.Enic - V[M.kSin]) / (this.Enic - this.V0ref); ie *= f > 0 ? f : 0 }
      J[M.kSin] += ie + aI
      for (let q = 0; q < nCo; q++) { G[M.kSin] += gC[q]; J[M.kSin] += gC[q] * co[3 * q + 2] }
      // 3) voltajes: (C/h + θ·L)·V' = (C/h − (1 − θ)·L)·V + J, L = matriz de conductancias (G en la diagonal + uniones)
      for (let k = 0; k < nc; k++) { const gl = k > 0 ? M.gu[k - 1] : 0, gr = k < nc - 1 ? M.gu[k] : 0, Ck = M.C[k] / h
        if (!Number.isNaN(this.fijo[k])) { a[k] = 0; b[k] = 1; c[k] = 0; d[k] = this.fijo[k]; continue }
        a[k] = -th * gl; c[k] = -th * gr; b[k] = Ck + th * (G[k] + gl + gr)
        d[k] = (Ck - (1 - th) * (G[k] + gl + gr)) * V[k] + (1 - th) * ((k > 0 ? gl * V[k - 1] : 0) + (k < nc - 1 ? gr * V[k + 1] : 0)) + J[k] }
      const vz0 = V[M.kDis]; thomas(a, b, c, d, V, nc, this.cp, this.dp)
      // 4) depósitos (reserva)
      for (let q = 0; q < M.deps.length; q++) { const D = M.deps[q]; if (D.disparo) { this.dep[q] = D.reposo + (this.dep[q] - D.reposo) * Math.exp(-h / D.tau); continue } let I = 0; for (const S of D.fuentes) I += S.g * S.ch.abierto(x, S.off) * (V[D.k] - S.ch.E)
        const inf = D.reposo + D.tau * D.factor * Math.max(0, -I); this.dep[q] = inf + (this.dep[q] - inf) * Math.exp(-h / D.tau) }
      // 5) disparo: cruce hacia arriba de la SIZ
      const vz = V[M.kDis]
      if (this.armado && vz >= M.umbral) { this.armado = false; cruces++; this.nCruces++; for (let q = 0; q < M.deps.length; q++) if (M.deps[q].disparo) this.dep[q] += M.deps[q].salto; const tc = this.t + (s + (vz0 < M.umbral ? (M.umbral - vz0) / (vz - vz0) : 0)) * h; this.tCruces.push(tc); if (this.tCruces.length > 4096) this.tCruces.splice(0, 2048) }
      else if (!this.armado && vz < M.umbral - M.hist) this.armado = true
      if (this.alSubpaso !== null) this.alSubpaso(this, s)
      for (let j = 0; j < nE; j++) aE[j] *= this.eExc[j]
      aI *= this.eInh
      for (let q = 0; q < nCo; q++) gC[q] *= eC[q] }
    this.t += this.dt
    return cruces }
  // lecturas
  corrientes() { const M = this.M, V = this.V, o = {}
    for (const I of M.inst) { const ch = I.ch, key = `${M.nom[I.k]}.${I.nombre}`; if (ch.bomba) { const f = z => { const zn = Math.pow(z, ch.n); return zn / (zn + Math.pow(ch.Kd, ch.n)) }; o[key] = { I_pA: ch.Imax * M.C[I.k] * (f(this.dep[I.bdep]) - f(M.deps[I.bdep].reposo)) }; continue }
      const f = ch.abierto(this.x, I.off); o[key] = { abierto: f, g_nS: I.g * f, I_pA: I.g * f * (V[I.k] - ch.E), compuertas: Object.fromEntries(ch.gates.map((g, j) => [g.nombre, this.x[I.off + j]])) } }
    o._para = { P_usado: M.Pusado, variantes: M.P._variantes || [] }; M.nom.forEach((n, k) => { o[`${n}.fuga`] = { g_nS: M.gL[k], I_pA: M.gL[k] * (V[k] - M.EL[k]) } }); M.deps.forEach((D, q) => { o[`${M.nom[D.k]}.deposito.${D.nombre}`] = { uM: this.dep[q] } }); return o }
}
function thomas(a, b, c, d, x, n, cp, dp) {
  cp[0] = n > 1 ? c[0] / b[0] : 0; dp[0] = d[0] / b[0]
  for (let k = 1; k < n; k++) { const m = b[k] - a[k] * cp[k - 1]; cp[k] = k < n - 1 ? c[k] / m : 0; dp[k] = (d[k] - a[k] * dp[k - 1]) / m }
  x[n - 1] = dp[n - 1]; for (let k = n - 2; k >= 0; k--) x[k] = dp[k] - cp[k] * x[k + 1] }
function resolver(A, y) {   // Gauss con pivote (sistemas pequeños del estacionario)
  const n = y.length, M = A.map((r, k) => [...r, y[k]])
  for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r; [M[i], M[p]] = [M[p], M[i]]
    for (let r = i + 1; r < n; r++) { const f = M[r][i] / M[i][i]; for (let q = i; q <= n; q++) M[r][q] -= f * M[i][q] } }
  const x = new Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let q = i + 1; q < n; q++) s -= M[i][q] * x[q]; x[i] = s / M[i][i] } return x }

// ---------------------------------------------------------------- población (lo que usa el gancho del motor)
// idx: índices de neurona del motor; param: tabla (una para todas) o lista (una por idx); opciones: dt, dtSub, theta, tausExc, tauInhI, V0ref (lista por idx), Enic
function crearPoblacion(idx, param, o) {
  const lista = Array.isArray(param) ? param : idx.map(() => param), cache = new Map()
  const neus = idx.map((i, q) => { const P = lista[q]; if (!cache.has(P)) cache.set(P, compilarModelo(P)); return new Neurona(cache.get(P), { ...o, V0ref: Array.isArray(o.V0ref) ? o.V0ref[q] : o.V0ref }) })
  return { neus, version: VERSION_FULL2 } }

// ---------------------------------------------------------------- neurona SUELTA para los bancos (misma interfaz que el motor con una neurona, índice 0)
function crearSola(param, { dt = 0.05, dtSub = 0.025, theta = 0.5, V0ref = -63, Enic = 8.9, tausExc = [1, 3, 28], tauInhI = 25 } = {}) {
  const M = compilarModelo(param), n = new Neurona(M, { dt, dtSub, theta, V0ref, Enic, tausExc, tauInhI }), Iext = new Float32Array(1), listeners = []
  let t = 0, spikes = new Uint32Array(1), REC = null
  const ent = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null }
  const S = {
    N: 1, dt, version: VERSION_FULL2, modelo: M, neurona: n, get t() { return t }, spikes,
    setCurrent(i, pA) { Iext[0] = pA },
    setCurrentEn(i, donde, pA) { if (donde === 'electrodo') return this.setCurrent(i, pA); n.Isitio[M.ix(donde)] = pA },
    run(ms) { const m = Math.round(ms / dt); for (let q = 0; q < m; q++) { const tn = t + dt; ent.Iel = Iext[0] + 0; const k = n.paso(ent); for (let r = 0; r < k; r++) { spikes[0]++; for (const L of listeners) L(0, tn) } t = tn
      if (REC && ++REC.c % REC.cada === 0) { REC.d.t.push(t); M.nom.forEach((nm, j) => REC.d[nm].push(n.V[j])) } } },
    onSpike(fn) { listeners.push(fn) }, resetCounts() { spikes[0] = 0 },
    reset() { n.reposo(); Iext[0] = 0; t = 0; spikes[0] = 0 },
    v: () => n.V[M.kEl], vZona: () => n.V[M.kDis], v2: () => n.V[M.kSin], vEn: (i, donde) => n.V[M.ix(donde)],
    grabar(i, cada = 1) { REC = i >= 0 ? { c: 0, cada: Math.max(1, Math.round(cada)), d: Object.fromEntries([['t', []], ...M.nom.map(nm => [nm, []])]) } : null },
    grabacion: () => (REC ? REC.d : null),
    corrientes: () => n.corrientes(), cruces: () => n.tCruces.slice(), reposoV: () => Array.from(n.Vreposo),
    membrana: () => ({ P_usado: M.Pusado, variantes: M.P._variantes || [], partes: M.nc, nombres: M.nom, C_pF: Array.from(M.C), uniones_nS: Array.from(M.gu), fuga_nS: Array.from(M.gL), Efuga_mV: Array.from(M.EL), reposo_mV: Array.from(n.Vreposo), version: VERSION_FULL2 }),
  }
  return S }

// ---------------------------------------------------------------- PASIVO: sello y unión despejados DESPUÉS de las densidades (porta rPasivaPara del motor)
//   rPasivaPara(P, { Vantes, dV, Ipaso, Esello, medida: 'estacionario' | 'protocolo', protocolo: { pre, antes, meseta, cada }, dt, dtSub, theta })
//   Incógnitas: Rs (sello, en el electrodo, hacia Esello) y la unión marcada 'despejar' (mantener 'tau': las fugas C/τ quedan). Devuelve
//   { P: tabla con la unión rellenada, Rsello, union_nS, Vantes, Vmeseta, Rmedida, ... }.
// TOLERANCIA DEL DATO en el pasivo (técnico, 26/11/2026; misión 2, PLAN-2 P2-15; informes/matematicas-tolerancias.md §5).
//   Opción `tolerancia: 'dato'` (o variable PASIVO_TOL=dato); por defecto 'vieja' (1e-3 / 1e-5 mV: igual que antes, bit a bit).
//   Con 'dato': se ACEPTA si |V antes − objetivo| ≤ 0,36 mV y |ΔV − objetivo| ≤ 0,5 mV, cada uno por separado; si la función
//   salta, se acepta el lado del salto que quede dentro (con aviso); en el borde de la franja, «imposible» solo si ΔV < dV − 0,5.
const TOL_DATO = { Vantes_mV: 0.36, dV_mV: 0.5 }   // ± 0,36: borde de la pluma (figuras/bm3C.md §2); ± 0,5 ≈ √2 × 0,36 (resta de dos lecturas)
/** Modo de tolerancia del pasivo: 'vieja' (por defecto) o 'dato'. */
function modoTolerancia(t) {
  const m = t || process.env.PASIVO_TOL || 'vieja'
  if (!['vieja', 'dato'].includes(m)) throw new Error(`rPasivaPara: tolerancia «${m}» (vieja | dato)`)
  return m
}
/** Del salto [a, b] de una búsqueda sin raíz, el lado cuyo valor REAL (se recalcula: Illinois divide Fa/Fb) cae a ≤ tol; o null. */
function ladoDentro(F, r, tol) {
  const lados = [[r.a, F(r.a)], [r.b, F(r.b)]].filter(([, v]) => Number.isFinite(v) && Math.abs(v) <= tol)
  lados.sort((u, w) => Math.abs(u[1]) - Math.abs(w[1]))
  return lados.length ? { x: lados[0][0], F: lados[0][1] } : null
}
function rPasivaPara(P, { Vantes = -45.3, dV, Ipaso = 50, Esello = 0, medida = 'protocolo', protocolo = {}, dt = 0.05, dtSub = 0.025, theta = 0.5,
  tolerancia = null } = {}) {
  const TOL = modoTolerancia(tolerancia) === 'dato', avisos = []   // tolerancia del dato (ver arriba)
  const dentroDato = ff => Math.abs(ff[0] - Vantes) <= TOL_DATO.Vantes_mV && Math.abs(ff[1] - dV) <= TOL_DATO.dV_mV
  // v2 (PLAN §13.18–13.20, M1): por defecto 'protocolo' (la MISMA medida que las dianas D1/D3); el estacionario solo da el punto de partida.
  //   Búsqueda corregida (M2, como pasivoBanco v2 del banco): la franja válida (sello hacia Esello posible) es g > g_min; g_min por bisección en log; dentro de la
  //   franja, ΔV baja con g: raíz por bisección en log. Si en el borde de la franja ΔV ya es < dV, no hay solución (imposible de verdad).
  //   Protocolo con la célula ENTERA (Para incluido): si dispara, D1 y la meseta se miden como medias en sus ventanas QUITANDO ±excluir_ms (60 ⚪, como DD) alrededor
  //   de cada disparo, y se informa el número de disparos. ⚪ Aproximación a la «mitad del trazo» del banco.
  if (!(dV > 0) || !(Ipaso > 0)) throw new Error('full2.rPasivaPara: dV e Ipaso > 0')
  if (!['protocolo', 'estacionario'].includes(medida)) throw new Error('full2.rPasivaPara: medida protocolo | estacionario')
  const M0 = compilarModelo(P, { permitirDespejar: true }); if (M0.despejar < 0) throw new Error('full2.rPasivaPara: ninguna unión marcada «despejar»')
  const conG = g => { const Q = copiaProfunda(P); Q.uniones[M0.despejar] = { nS: g, _despejada: true }; return Q }
  const neu = g => new Neurona(compilarModelo(conG(g)), { dt, dtSub, theta, sinReposo: true })   // las cuentas del pasivo fijan el electrodo: no necesitan el reposo libre
  const Icel = (n, v, Vg) => { const fij = new Float64Array(n.M.nc).fill(NaN); fij[n.M.kEl] = v; const V = n.estacionario(null, Vg, fij), M = n.M, dp = n.depEq(V), k = M.kEl
    let I = M.gL[k] * (v - M.EL[k]) - (k > 0 ? M.gu[k - 1] * (V[k - 1] - v) : 0) - (k < M.nc - 1 ? M.gu[k] * (V[k + 1] - v) : 0); for (const S of M.inst) if (S.k === k) I += n.corrienteEq(S, v, dp); return { I, V } }
  const valida = g => Icel(neu(g), Vantes, null).I * (Esello - Vantes) > 0
  const est = g => { const n = neu(g), a = Icel(n, Vantes, null); if (!(a.I * (Esello - Vantes) > 0)) return null
    const Rs = 1000 * (Esello - Vantes) / a.I; let lo = Vantes, hi = Vantes + 80, Vg = a.V
    const r = v => { const q = Icel(n, v, Vg); Vg = q.V; return q.I - 1000 * (Esello - v) / Rs - Ipaso }
    for (let it = 0; it < 80; it++) { const m = (lo + hi) / 2; if (r(m) > 0) hi = m; else lo = m }
    return { Rs, Vp: (lo + hi) / 2 } }
  let a0 = -4, a1 = 4; if (!valida(10 ** a1)) throw new Error(`full2.rPasivaPara: ni con unión 1e4 nS hace falta sello hacia ${Esello} mV`)
  if (!valida(10 ** a0)) { for (let it = 0; it < 70; it++) { const m = (a0 + a1) / 2; if (valida(10 ** m)) a1 = m; else a0 = m } a0 = a1 + 1e-9 }
  const fdv = x => { const r = est(10 ** x); return r ? r.Vp - Vantes - dV : NaN }, fa = fdv(a0), fz = fdv(4)
  let enBorde = false   // tolerancia del dato: ΔV en el borde dentro de dV − 0,5 → la solución es el borde
  if (!(fa > 0)) {
    if (!(TOL && fa >= -TOL_DATO.dV_mV)) throw new Error(`full2.rPasivaPara: en el borde de la franja válida (unión ${(10 ** a0).toExponential(3)} nS) ΔV ya es ${(fa + dV).toFixed(2)} < ${dV}: imposible`)
    enBorde = true; avisos.push(`borde de la franja: ΔV ${(fa + dV).toFixed(3)} < ${dV}, dentro del error del dato (± ${TOL_DATO.dV_mV} mV)`)
  }
  if (!(fz <= 0)) throw new Error(`full2.rPasivaPara: ni con unión 1e4 nS baja ΔV a ${dV}`)
  let lo = 10 ** a0, hi = 1e4; for (let it = 0; it < 100; it++) { const m = Math.sqrt(lo * hi), r = est(m); if (r && r.Vp - Vantes > dV) lo = m; else hi = m }
  let g = enBorde ? 10 ** a0 : Math.sqrt(lo * hi), e = est(g); if (!e) throw new Error('full2.rPasivaPara: sin solución estacionaria')
  let info = { medida: 'estacionario', estacionario: { Rsello: e.Rs, union_nS: g, Vmeseta: e.Vp }, franja_nS: 10 ** a0 }
  if (medida === 'protocolo') {
    const pre = protocolo.pre ?? 8000, wa = protocolo.antes ?? [-1800, -40], wm = protocolo.meseta ?? [300, 5500], cada = protocolo.cada ?? 1, ex = protocolo.excluir_ms ?? 60, inicio = protocolo.inicio ?? 'reposo'
    if (!['reposo', 'equilibrio'].includes(inicio)) throw new Error('full2.rPasivaPara: protocolo.inicio reposo | equilibrio')
    // inicio 'equilibrio' (fase 3, PLAN §14.2.5; = adenda 4 del banco): la célula EMPIEZA en su estado estacionario con la fuga del sello (rama baja), como una célula
    //   que lleva mucho tiempo sellada en ≈ −45; 'reposo' (por defecto, el de siempre): empieza en su reposo sin sello y la fuga la lleva hasta allí (puede disparar al subir).
    const ponerSellada = (n, Rs) => { const r = v => Icel(n, v, null).I - 1000 * (Esello - v) / Rs   // raíz ESTABLE (r sube al cruzar) más cercana a Vantes, en −25…+8 mV de Vantes
      let mejor = null; for (let v = Vantes - 25, rv = r(v); v < Vantes + 8; v += 0.5) { const w = v + 0.5, rw = r(w); if (rv < 0 && rw >= 0) { const d = Math.abs(v + 0.25 - Vantes); if (!mejor || d < mejor[2]) mejor = [v, w, d] } rv = rw }
      if (!mejor) return false; let [lo, hi] = mejor; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (r(m) > 0) hi = m; else lo = m }
      const fij = new Float64Array(n.M.nc).fill(NaN); fij[n.M.kEl] = (lo + hi) / 2; const V = n.estacionario(null, null, fij); n.ponerEquilibrio(V); n.armado = V[n.M.kDis] < n.M.umbral; return true }
    let nDisp = 0
    const mide = (Rs, gg) => { const S = crearSola(conG(gg), { dt, dtSub, theta }), fin = pre + wm[1], v = [], ts = []; S.onSpike((i, t) => ts.push(t - pre))
      if (inicio === 'equilibrio' && !ponerSellada(S.neurona, Rs)) throw new Error(`full2.rPasivaPara (protocolo, equilibrio): con sello ${Rs} MΩ no hay estado sellado cerca de ${Vantes}`)
      for (let q = 0; q < fin; q += cada) { S.setCurrent(0, (q >= pre ? Ipaso : 0) + 1000 * (Esello - S.v(0)) / Rs); S.run(cada); v.push([q + cada - pre, S.v(0)]) }
      const lejos = tq => ts.every(t => Math.abs(tq - t) > ex); let sa = 0, na = 0, sm = 0, nm = 0
      for (const [tq, x] of v) { if (!lejos(tq)) continue; if (tq >= wa[0] && tq < wa[1]) { sa += x; na++ } if (tq >= wm[0] && tq <= wm[1]) { sm += x; nm++ } }
      nDisp = ts.length; if (!na || !nm) throw new Error('full2.rPasivaPara (protocolo): ventanas vacías tras quitar los disparos')
      const Vb = sa / na; return [Vb, sm / nm - Vb] }
    const mideS = (a, b) => { try { return mide(a, b) } catch (er) { return [NaN, NaN] } }
    let x = [e.Rs, g], f = mideS(...x), it = 0; const err = f => Math.hypot(f[0] - Vantes, f[1] - dV)
    while (Number.isFinite(err(f)) && err(f) > 1e-4 && it < 30) { const hx = [x[0] * 1e-3, x[1] * 1e-3], fs = mide(x[0] + hx[0], x[1]), fp = mide(x[0], x[1] + hx[1])
      if (![...fs, ...fp].every(Number.isFinite)) break
      const J = [[(fs[0] - f[0]) / hx[0], (fp[0] - f[0]) / hx[1]], [(fs[1] - f[1]) / hx[0], (fp[1] - f[1]) / hx[1]]], det = J[0][0] * J[1][1] - J[0][1] * J[1][0], e0 = f[0] - Vantes, e1 = f[1] - dV
      const dd = [-(J[1][1] * e0 - J[0][1] * e1) / det, -(-J[1][0] * e0 + J[0][0] * e1) / det]; let lam = 1, xn, fn
      for (let q = 0; q < 8; q++) { xn = [x[0] + lam * dd[0], x[1] + lam * dd[1]]; if (xn[0] > 0 && xn[1] > 0) { fn = mide(...xn); if (err(fn) < err(f)) break } lam /= 2 }
      if (!(fn && err(fn) < err(f))) break; x = xn; f = fn; it++ }
    let via = 'newton'
    if (err(f) > 1e-3 && TOL && dentroDato(f)) { via = 'newton_dato'; avisos.push(`Newton acaba en V antes ${f[0].toFixed(3)}, ΔV ${f[1].toFixed(3)}: dentro del error del dato`) }
    if (err(f) > 1e-3 && !(TOL && dentroDato(f))) {   // FASE 3 (PLAN §14.2.5): Newton no converge cuando un disparo lleva la célula a la rama alta (biestable) y la medida SALTA. Respaldo robusto:
      //   dos búsquedas anidadas de una variable (regula falsi de Illinois en log): por dentro, el sello Rs que deja V antes = Vantes con esa unión; por fuera, la
      //   unión que deja ΔV = dV. Si la función salta por encima del objetivo (rama baja ↔ rama alta), la búsqueda acaba en el salto: entonces NO hay solución con esa
      //   medida y se dice con el salto (imposible de verdad, no fallo numérico).
      via = 'respaldo'
      const illinois = (F, a, b, Fa, Fb, tol, nmax = 60) => { let side = 0, c = a, Fc = Fa
        for (let k = 0; k < nmax; k++) { c = (a * Fb - b * Fa) / (Fb - Fa); Fc = F(c); if (Math.abs(Fc) < tol) return { x: c, F: Fc, ok: true }
          if (Fc * Fb > 0) { b = c; Fb = Fc; if (side === -1) Fa /= 2; side = -1 } else { a = c; Fa = Fc; if (side === 1) Fb /= 2; side = 1 }
          if (Math.abs(b - a) < 1e-12 * Math.max(1, Math.abs(a))) break }
        return { x: c, F: Fc, ok: false, a, b, Fa, Fb } }
      const acotar = (F, x0, paso, nmax = 12) => { let a = x0, Fa = F(a); if (!Number.isFinite(Fa)) return null; let b = x0, Fb = Fa
        for (let k = 1; k <= nmax; k++) { const xa = x0 - k * paso, xb = x0 + k * paso, fa = F(xa), fb = F(xb)
          if (Number.isFinite(fb) && fb * Fa <= 0) return [a, xb, Fa, fb]; if (Number.isFinite(fa) && fa * Fa <= 0) return [xa, a, fa, Fa] }
        return null }
      let ultimo = null
      const RsPara = lg => { const gg = Math.exp(lg), F = lr => { try { const m = mide(Math.exp(lr), gg); ultimo = m; return m[0] - Vantes } catch (er) { return NaN } }, ac = acotar(F, Math.log(e.Rs), 0.25)
        if (!ac) return { ok: false, motivo: `con unión ${gg.toPrecision(4)} nS ningún sello deja V antes en ${Vantes}` }
        const r = illinois(F, ac[0], ac[1], ac[2], ac[3], 1e-5)
        if (!r.ok && TOL) { const l = ladoDentro(F, r, TOL_DATO.Vantes_mV)   // tolerancia del dato: lado del salto dentro de ± 0,36 mV
          if (l) { r.x = l.x; r.ok = true; avisos.push(`V antes salta (unión ${gg.toPrecision(4)} nS); se acepta el lado a ${l.F.toFixed(3)} mV del objetivo`) } }
        if (!r.ok) return { ok: false, motivo: `con unión ${gg.toPrecision(4)} nS V antes SALTA de ${(r.Fa + Vantes).toFixed(2)} a ${(r.Fb + Vantes).toFixed(2)} mV (sello ${Math.exp(r.a).toPrecision(5)}–${Math.exp(r.b).toPrecision(5)} MΩ)` }
        const m = mide(Math.exp(r.x), gg); return { ok: true, Rs: Math.exp(r.x), Vb: m[0], dVm: m[1] } }
      let motivo = null
      const G = lg => { const q = RsPara(lg); if (!q.ok) { motivo = q.motivo; return NaN } return q.dVm - dV }
      const acg = acotar(G, Math.log(g), 0.2)
      if (!acg) throw new Error(`full2.rPasivaPara (protocolo, respaldo): sin solución: ${motivo || 'ΔV no cruza el objetivo con ninguna unión'} (Newton acabó en V antes ${f[0].toFixed(3)}, ΔV ${f[1].toFixed(3)}; disparos ${nDisp})`)
      const rg = illinois(G, acg[0], acg[1], acg[2], acg[3], 1e-5)
      if (!rg.ok && TOL) { const l = ladoDentro(G, rg, TOL_DATO.dV_mV)   // tolerancia del dato: lado del salto dentro de ± 0,5 mV
        if (l) { avisos.push(`ΔV salta de ${(rg.Fa + dV).toFixed(2)} a ${(rg.Fb + dV).toFixed(2)} mV (valores de Illinois); se acepta el lado a ${l.F.toFixed(3)} mV del objetivo`); rg.x = l.x; rg.ok = true } }
      if (!rg.ok) throw new Error(`full2.rPasivaPara (protocolo, respaldo): sin solución: ΔV SALTA de ${(rg.Fa + dV).toFixed(2)} a ${(rg.Fb + dV).toFixed(2)} mV entre las uniones ${Math.exp(rg.a).toPrecision(5)} y ${Math.exp(rg.b).toPrecision(5)} nS (rama baja ↔ rama alta)`)
      const q = RsPara(rg.x); if (!q.ok) throw new Error(`full2.rPasivaPara (protocolo, respaldo): ${q.motivo}`)
      x = [q.Rs, Math.exp(rg.x)]; f = mide(...x) }
    else mide(...x)
    if (err(f) > 1e-3 && !(TOL && dentroDato(f))) throw new Error(`full2.rPasivaPara (protocolo): no converge (V antes ${f[0]}, ΔV ${f[1]}; disparos ${nDisp})`)
    e = { Rs: x[0], Vp: f[0] + f[1] }; g = x[1]; info = { ...info, medida: 'protocolo', via, inicio, iteraciones: it, Vantes_medida: f[0], dV_medida: f[1], disparos: nDisp, excluir_ms: ex } }
  info.tolerancia = TOL ? { modo: 'dato', ...TOL_DATO, avisos } : 'vieja'
  return { P: conG(g), Rsello: e.Rs, union_nS: g, Vantes, Vmeseta: e.Vp, Rmedida: (e.Vp - Vantes) / Ipaso * 1000, ...info } }


// ---------------------------------------------------------------- variantes de Para (PLAN §13.7): s del conjunto cerrado, τ de entrada lenta, P, h∞
//   variantePara(P, { s: [vh, k] (k > 0 como pendiente publicada), tauLenta_ms, P, h: [vh, k] }) → tabla nueva. τ_entrada,rápida = 230 × τ_lenta/5100 (§13.7).
function variantePara(P0, { s = null, tauLenta_ms = null, P = null, h = 'ODowd', ka = null, permitirPNumerico = false } = {}) {
  // C3 (revisión 36): el P DEL MODELO se lee SIEMPRE de tabla.P_modelo según la serie de h∞ (y k_a). P = 0 | 'wang' (medida 0,10) | 'lin' (medida 0,205).
  //   Un número suelto se rechaza (solo `permitirPNumerico`, que usa pruebas/nap_ventana.js para CALCULAR esa tabla). h = etiqueta de tabla.series_h ('ODowd' | 'Ping'):
  //   fija V½, k y la τ de recuperación a −70 de la MISMA serie. s = etiqueta de tabla.series_s o [vh, k]. ka: pendiente de g∞ = m∞³ (V½ la de la tabla).
  //   Lo usado queda en Q._P_usado (y en Neurona.corrientes()._para y membrana()): el banco lo registra en cada corrida.
  const Q = copiaProfunda(P0), para = Q.canales.para, g = n => para.compuertas.find(c => c.nombre === n)
  const SH = P0.series_h || {}, hv = typeof h === 'string' ? SH[h] : null
  if (typeof h === 'string' && !hv) throw new Error(`variantePara: serie de h∞ desconocida ${h} (tabla.series_h: ${Object.keys(SH).join(', ')})`)
  if (h !== null && typeof h !== 'string') { if (!permitirPNumerico) throw new Error('variantePara: h va por etiqueta de tabla.series_h (ODowd | Ping), no como números'); }
  const hh = hv || h
  if (hh) { g('h').inf.vh = hh[0]; g('h').inf.k = -Math.abs(hh[1]); if (hh[2] != null) { if (g('h').tau.forma !== 'empalme') throw new Error('variantePara: h con τ de recuperación necesita tau empalme'); g('h').tau.taub = hh[2] } }
  // series_m (ronda 4, adenda 9b): una serie de h puede traer su propia ACTIVACIÓN medida (g∞ = m∞³ Boltzmann [V½, k], misma conversión que O'Dowd);
  //   entonces fija V½ y k de m y no admite ka (la k es la medida de esa serie).
  const SM = typeof h === 'string' && P0.series_m ? P0.series_m[h] : null
  if (SM) { if (ka != null) throw new Error(`variantePara: la serie ${h} trae su activación medida (k ${SM[1]}): no admite ka`); if (g('m').inf.curva !== 'conductancia') throw new Error('variantePara: series_m necesita m en curva conductancia'); g('m').inf.vh = SM[0]; g('m').inf.k = SM[1] }
  if (ka != null) { if (g('m').inf.curva !== 'conductancia') throw new Error('variantePara: ka solo con m en curva conductancia'); g('m').inf.k = ka }
  const sv = typeof s === 'string' ? (P0.series_s || {})[s] : s; if (typeof s === 'string' && !sv) throw new Error(`variantePara: serie de s desconocida ${s}`)
  if (sv) for (const n of ['s1', 's2']) { g(n).inf.vh = sv[0]; g(n).inf.k = -Math.abs(sv[1]) }
  if (tauLenta_ms != null) { g('s2').tau.tau[g('s2').tau.tau.length - 1] = tauLenta_ms; g('s1').tau.tau[g('s1').tau.tau.length - 1] = 230 * tauLenta_ms / 5100 }
  let usado
  if (P === null || P === 0) usado = { etiqueta: 0, valor: 0 }
  else if (typeof P === 'number') { if (!permitirPNumerico) throw new Error(`variantePara: P numérico (${P}) RECHAZADO: el P del modelo se pide por etiqueta ('wang' | 'lin' | 0) y se lee de tabla.P_modelo (revisión 36, C3)`); usado = { etiqueta: 'número (solo cálculo de P_modelo)', valor: P } }
  else if (P === 'wang' || P === 'lin') { if (typeof h !== 'string') throw new Error('variantePara: con P por etiqueta, h también por etiqueta')
    const PM = P0.P_modelo || {}, mG = (P0._variantes || []).includes('m_Gunay'), otraM = (P0._variantes || []).some(v => /^m_vh/.test(v))
    if (otraM) throw new Error('variantePara: P_modelo no está calculado para las variantes m_vh_*: solo P = 0')
    const clave = mG ? `${h}_mGunay` : `${h}_ka${ka ?? g('m').inf.k}`, fila = PM.todas && PM.todas[clave]
    if (!fila) throw new Error(`variantePara: tabla.P_modelo.todas no tiene ${clave}`)
    usado = { etiqueta: P, valor: fila[P === 'wang' ? 'P_010' : 'P_0205'], serie: clave } }
  else throw new Error(`variantePara: P debe ser 0, 'wang' o 'lin' (dado: ${P})`)
  para.grupos[0].suelo = usado.valor; Q._P_usado = usado
  Q._variantes = (P0._variantes || []).concat([`para:${JSON.stringify({ s, tauLenta_ms, P, h, ka })}`]); return Q }

// ---------------------------------------------------------------- carga de la tabla
function cargarTabla(ruta, variantes = []) { const P = JSON.parse(require('fs').readFileSync(ruta || require('path').join(__dirname, 'parametros-full2.json'), 'utf8')); return variantes.length ? aplicarVariantes(P, variantes) : P }

module.exports = { VERSION_FULL2, compilarModelo, compilarCanal, Neurona, crearPoblacion, crearSola, rPasivaPara, aplicarVariantes, variantePara, cargarTabla, boltz,
  TOL_DATO, modoTolerancia, ladoDentro }
