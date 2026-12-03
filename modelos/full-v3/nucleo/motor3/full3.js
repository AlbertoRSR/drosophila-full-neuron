// equipo/motor3/full3.js — MOTOR 3 DE LA FULL: la neurona con su ÁRBOL REAL (FlyWire v783, reducido) y los MISMOS canales que motor2. Ingeniero, 23/11/2026.
// Diseño y cuentas: informes/ingenieria-motor3.md (PLAN §14.12). Cambios: motor3/CAMBIOS-MOTOR3.md.
//
// QUÉ ES
//   · El árbol de motor3/arbol-7178.json (motor3/reducir.js: soma, cuello, tronco y los dos brazos primarios con detalle; subárboles colapsados en
//     equivalentes de 2 compartimentos que conservan su admitancia; sinapsis de entrada de FlyWire por compartimento). Prueba M3-0: frente al árbol
//     completo (121 671 nodos) Rin, escalón y atenuación dentro del criterio.
//   · Canales, compuertas, densidades, módulos, depósitos, variantes de Para: los de motor2 (se REUTILIZA motor2/full2.js: compilarCanal vía compilarModelo,
//     variantePara, aplicarVariantes, cargarTabla). La tabla es la de motor2 (parametros-full2.json) + el bloque `motor3` (parametros-full3.json).
//   · Cada compartimento pertenece a una CLASE de la tabla de motor2 y toma sus densidades POR pF: 'cuerpo' (soma y cuello ≤ 20 µm), 'siz' (tronco 20–66 µm
//     y neuritas primarias 66–150 µm: Para y los K de la zona REPARTIDOS, uniforme por superficie), 'ramas' (el resto). Variante `m3_solo_tronco`: las
//     primarias pasan a 'ramas' (Para solo en el tronco; sensibilidad fijada antes).
//   · Pasivo: Ri (164 Ω·cm; variantes m3_Ri103 / m3_Ri266), Cm del árbol (C total 595 pF), fuga uniforme C/τ_fuga hacia E_fuga. τ_fuga (= Rm·Cm) es el
//     número que se DESPEJA con D1/ΔV (rPasivaPara de este archivo) en lugar de la unión «despejada» de motor2, que desaparece. 0 gdl nuevos.
//   · Integrador: el de motor2 (Rush-Larsen + θ) con el sistema de ÁRBOL resuelto por el método de Hines (exacto, coste ∝ N).
//   · Disparo: cruce hacia arriba de −10 mV del MÁXIMO voltaje entre los compartimentos con Para (histéresis 10), una vez por disparo.
//   · Sinapsis, uniones eléctricas y conductancias inhibidoras: repartidas por compartimento con los pesos de FlyWire (todas las fuentes con la misma
//     distribución espacial ⚪; la interfaz del motor da la entrada por neurona). Electrodo: en el soma.
// INTERFAZ: la de full2 (crearSola, crearPoblacion, rPasivaPara, variantePara, aplicarVariantes, cargarTabla, compilarModelo, Neurona), para que los bancos
//   (banco/f2/*.js vía motor3/banco3.js) y el gancho `full2` del motor (opción full2.modulo) la usen sin cambios. Lecturas: v = soma, vZona = máximo de la
//   zona, v2 = media de las ramas ponderada por sinapsis, vEn(i, nombre). grabar() guarda t, cuerpo, siz (máx. de la zona) y ramas.
'use strict'
const fs = require('fs'), path = require('path')
const F2 = require(path.join(__dirname, '..', 'motor2', 'full2.js'))
// misión 3 (0.2; revisión externa 2, 05 §3.4): la versión es la HUELLA del propio archivo (antes, un texto fijo que no cambiaba con el código)
const VERSION_FULL3 = 'full3.js sha256:' + require('crypto').createHash('sha256').update(fs.readFileSync(__filename)).digest('hex').slice(0, 16)
const esNum = x => typeof x === 'number' && Number.isFinite(x), copia = o => JSON.parse(JSON.stringify(o))
const P3 = JSON.parse(fs.readFileSync(path.join(__dirname, 'parametros-full3.json'), 'utf8'))
const ARBOLES = new Map(); const arbol = nom => { if (!ARBOLES.has(nom)) ARBOLES.set(nom, JSON.parse(fs.readFileSync(path.join(__dirname, nom), 'utf8'))); return ARBOLES.get(nom) }

// ---------------------------------------------------------------- tabla: la de motor2 + el bloque motor3 y sus variantes
function cargarTabla(ruta, variantes = []) { const T = F2.cargarTabla(ruta)
  T.motor3 = copia(P3.motor3); T.variantes = { ...(T.variantes || {}), ...copia(P3.variantes) }
  return variantes.length ? F2.aplicarVariantes(T, variantes) : T }
// ---------------------------------------------------------------- expansión: tabla de 3 clases → tabla de N compartimentos (la que compila motor2)
function expandir(T) {
  const m3 = T.motor3; if (!m3 || !m3.arbol) throw new Error('full3: la tabla no tiene el bloque motor3 (usa full3.cargarTabla)')
  const rmc = m3.rm_por_clases || null   // F1 (misión 3, 2B): Rm por clases «cerca» / «resto» (sin el campo: fuga uniforme, como siempre)
  if (!rmc && (!esNum(m3.tau_fuga_ms) || !(m3.tau_fuga_ms > 0))) throw new Error('full3: motor3.tau_fuga_ms sin valor: pasa antes la tabla por full3.rPasivaPara (es el número que se despeja)')
  if (!esNum(m3.Ri_Ohm_cm) || !(m3.Ri_Ohm_cm > 0)) throw new Error('full3: motor3.Ri_Ohm_cm sin valor')
  // V6 (técnico, 26/11/2026; informes/biologia-v6.md §5.2): motor3.Cm_uFcm2 fija la Cm (null o ausente = la del árbol, como siempre)
  const A = arbol(m3.arbol), Cm = esNum(m3.Cm_uFcm2) ? m3.Cm_uFcm2 : A.Cm_final_uFcm2, zona = m3.zona || 'repartida'
  if (!['repartida', 'tronco', 'distal'].includes(zona)) throw new Error('full3: motor3.zona repartida | tronco | distal')
  const desde = m3.zona_desde_um ?? 200; if (zona === 'distal' && !(esNum(desde) && desde > 0)) throw new Error('full3: motor3.zona_desde_um (µm) sin valor')
  if (T.densidades_nS && Object.values(T.densidades_nS).some(o => o && Object.keys(o).length)) throw new Error('full3: densidades_nS (absolutas) no admitidas en el motor 3: usa densidades_nSporPF')
  // 'distal' (ronda 4, PLAN §14.40): la zona son las neuritas principales del detalle (primarias y núcleo) a ≥ zona_desde_um por el cable; tronco y
  //   primarias más cerca pasan a ramas; los equivalentes siguen siendo ramas. 'repartida' y 'tronco': como antes (igualdad bit a bit con la v1).
  // (ronda 5, adenda 10 C) motor3.conductor_desde_um: Para y los K de la zona, con la MISMA densidad por pF, también en primarias y núcleo desde esa distancia
  //   (≈ 66 µm: el final del tronco) hasta la zona distal: «primarias conductoras». Sin el campo: como en la ronda 4 (bit a bit).
  const umbralD = esNum(m3.conductor_desde_um) ? Math.min(desde, m3.conductor_desde_um) : desde
  const clase = zona === 'distal' ? (c => (c.clase === 'cuerpo' ? 'cuerpo' : ((c.zona === 'primaria' || c.zona === 'nucleo') && c.dist_um >= umbralD ? 'siz' : 'ramas')))
    : Array.isArray(m3.zona_banda_um)   // V6 (P2-49): zona de disparo = compartimentos del EJE (tronco, primarias, núcleo) con dist en [desde, hasta] µm
      ? (c => (c.clase === 'cuerpo' ? 'cuerpo' : (c.zona === 'tronco' || c.zona === 'primaria' || c.zona === 'nucleo') && c.dist_um >= m3.zona_banda_um[0]
        && c.dist_um <= m3.zona_banda_um[1] ? 'siz' : 'ramas'))
    : esNum(m3.zona_tronco_desde_um) && zona === 'tronco'   // V6 (P2-40): zona solo en el tronco desde esa distancia (p. ej. 40–66 µm); sin el campo, como siempre
      ? (c => (c.clase === 'siz' && (c.zona === 'primaria' || c.dist_um < m3.zona_tronco_desde_um) ? 'ramas' : c.clase))
      : (c => (c.clase === 'siz' && zona === 'tronco' && c.zona === 'primaria' ? 'ramas' : c.clase))
  const nombres = A.comps.map(c => c.nombre), primeraSiz = A.comps.find(c => clase(c) === 'siz')
  if (!primeraSiz) throw new Error('full3: ningún compartimento de la zona')
  const D = T.densidades_nSporPF || {}, dens = {}
  const reescribe = o => { if (o === null || typeof o !== 'object') return o; if (o.comoEn) return { comoEn: o.comoEn === 'siz' ? primeraSiz.nombre : o.comoEn === 'ramas' ? (A.comps.find(c => clase(c) === 'ramas') || {}).nombre : o.comoEn }; return o }
  // conductor_factor (adenda 10a): densidad de las primarias conductoras (siz a menos de zona_desde_um) = factor × la de la zona (1 por defecto; 0,5 informativa)
  const fC = esNum(m3.conductor_factor) ? m3.conductor_factor : 1, esCond = c => zona === 'distal' && clase(c) === 'siz' && c.dist_um < desde
  for (const c of A.comps) { const src = D[clase(c)] || {}; dens[c.nombre] = Object.fromEntries(Object.entries(src).map(([k, v]) => [k, fC !== 1 && esCond(c) && esNum(v) ? v * fC : reescribe(copia(v))])) }
  const kSin = A.comps.reduce((b, c, i) => (c.sinapsis > A.comps[b].sinapsis ? i : b), 0)
  // F1 (2B; informes/m3-plan-2B.md §1): «cerca» = clase 'cuerpo' + clase 'siz' a < cerca_hasta_um (66: final del tronco); «resto», lo demás.
  //   En cada compartimento g_fuga = C / τ, τ (ms) = Rm (kΩ·cm²) · Cm (µF/cm²). Misma E_fuga en todo el árbol (la despeja rPasivaV6).
  if (rmc && !(rmc.cerca_kOhmcm2 > 0 && rmc.resto_kOhmcm2 > 0 && rmc.cerca_hasta_um > 0)) throw new Error('full3: rm_por_clases con cerca_kOhmcm2, resto_kOhmcm2 y cerca_hasta_um > 0')
  const esCerca = c => clase(c) === 'cuerpo' || (clase(c) === 'siz' && c.dist_um < rmc.cerca_hasta_um)
  const fugaDe = (c, C) => (rmc ? { fuga_nS: C / ((esCerca(c) ? rmc.cerca_kOhmcm2 : rmc.resto_kOhmcm2) * Cm) } : {})
  const X = { ...T, compartimentos: A.comps.map(c => { const C = Cm * c.area_um2 * 1e-2; return { nombre: c.nombre, C_pF: C, ...fugaDe(c, C) } }), uniones: A.comps.slice(1).map(() => ({ nS: 1, _: 'marcador: el motor 3 usa el árbol' })),
    fuga: { ...(T.fuga || {}), tau_ms: m3.tau_fuga_ms }, densidades_nSporPF: dens, densidades_nS: null,
    sitios: { electrodo: 'cuerpo', sinapsis: nombres[kSin], uniones: nombres[kSin], disparo: primeraSiz.nombre } }
  return { X, A, clase } }
// ---------------------------------------------------------------- modelo: el de motor2 (canales) + la topología de árbol
const CACHE = new WeakMap()
function compilarModelo(T, op = {}) {
  if (op && op.permitirDespejar) throw new Error('full3: el respaldo pasivoBanco de motor2 (unión despejada) no aplica al motor 3; aquí lo que se despeja es τ_fuga y full3.rPasivaPara ya dijo que no hay solución (célula imposible con estas densidades)')
  if (CACHE.has(T)) return CACHE.get(T)
  const { X, A, clase } = expandir(T), M = F2.compilarModelo(X), nc = M.nc, Ri = T.motor3.Ri_Ohm_cm
  const par = Int32Array.from(A.comps, c => c.padre), gax = Float64Array.from(A.comps, c => (c.padre < 0 ? 0 : 1000 / (Ri * c.intA_um * 1e-2)))
  if (par[0] !== -1 || par.slice(1).some((p, i) => !(p >= 0 && p < i + 1))) throw new Error('full3: el árbol no está en preorden (padre antes que hijo)')
  if (A.comps.filter(c => c.padre === 0).length !== 1) throw new Error('full3: el soma debe tener UN solo hijo (los bancos usan gu[0])')
  const sumg = new Float64Array(nc); for (let i = 1; i < nc; i++) { sumg[i] += gax[i]; sumg[par[i]] += gax[i] }
  const ns = A.comps.reduce((s, c) => s + c.sinapsis, 0), wSin = Float64Array.from(A.comps, c => c.sinapsis / ns)
  const conPara = new Uint8Array(nc); for (const I of M.inst) if (I.nombre === 'para') conPara[I.k] = 1
  const kZona = []; for (let k = 0; k < nc; k++) if (conPara[k]) kZona.push(k); if (!kZona.length) throw new Error('full3: ningún compartimento con Para (¿densidad de Para en siz?)')
  const gu = new Float64Array(Math.max(1, nc - 1)); gu[0] = gax[1]; for (let i = 2; i < nc; i++) gu[i - 1] = gax[i]   // gu[0] = soma↔cuello (lo usan f2lib.Ipara y equilibrioSello)
  const instK = Array.from({ length: nc }, () => []); M.inst.forEach(I => instK[I.k].push(I))
  // (ronda 5, adenda 10 R) ruido sináptico de CONDUCTANCIA en las ramas: pesos por compartimento con las sinapsis de entrada de FlyWire por transmisor
  //   (exc = ACh, inh = GABA + glutamato; motor3/sinapsis-tipo-7178.json), normalizados a 1; E_exc y E_inh de motor3.ruido_sinaptico. Sin el campo: nada.
  let RS = null; const rs = T.motor3.ruido_sinaptico
  if (rs) { const TT = JSON.parse(fs.readFileSync(path.join(__dirname, rs.tipos || 'sinapsis-tipo-7178.json'), 'utf8'))
    if (TT.comps.length !== nc || TT.comps.some((n, i) => n !== A.comps[i].nombre)) throw new Error('full3: ruido_sinaptico: el archivo de tipos no corresponde al árbol')
    const nor = a => { const t = a.reduce((x, y) => x + y, 0); return Float64Array.from(a, v => v / t) }
    if (!esNum(rs.E_exc_mV) || !esNum(rs.E_inh_mV)) throw new Error('full3: ruido_sinaptico necesita E_exc_mV y E_inh_mV')
    RS = { wE: nor(TT.exc), wI: nor(TT.inh), Ee: rs.E_exc_mV, Ei: rs.E_inh_mV }
    if (esNum(rs.escala)) RS.escala = rs.escala }   // V6 (§5.5): factor de escala de g_e y g_i (sin el campo: como siempre)
  // V6 (§5.4): motor3.derivacion_soma_nS = conductancia EXTRA solo en el soma, hacia E_fuga (sin el campo: nada)
  if (esNum(T.motor3.derivacion_soma_nS)) { if (!(T.motor3.derivacion_soma_nS >= 0)) throw new Error('full3: derivacion_soma_nS ≥ 0'); M.gL[0] += T.motor3.derivacion_soma_nS }
  Object.assign(M, { RS, motor3: true, T3: T, arbol: A, par, gax, sumg, wSin, kZona: Int32Array.from(kZona), gu, instK, clases: A.comps.map(clase), version: VERSION_FULL3 })
  CACHE.set(T, M); return M }

// ---------------------------------------------------------------- álgebra de árbol (Hines): matriz simétrica con diagonal d y fuera de la diagonal o[i] (entre i y par[i])
function hines(par, d, o, b, x, n) {   // d y b se MODIFICAN
  for (let i = n - 1; i >= 1; i--) { const p = par[i], m = o[i] / d[i]; d[p] -= m * o[i]; b[p] -= m * b[i] }
  x[0] = b[0] / d[0]; for (let i = 1; i < n; i++) x[i] = (b[i] - o[i] * x[par[i]]) / d[i] }

// ---------------------------------------------------------------- una neurona
class Neurona extends F2.Neurona {
  // estado estacionario (compuertas en equilibrio), corrientes constantes por compartimento (Iconst) y compartimentos fijados (fijos): Newton con el
  //   jacobiano de árbol (derivada propia de cada compartimento por diferencias + acoplamientos) resuelto por Hines.
  estacionario(Iconst = null, V0 = null, fijos = null) {
    const M = this.M, n = M.nc, Fv = new Float64Array(n), d = new Float64Array(n), o = new Float64Array(n), dx = new Float64Array(n), W = new Float64Array(n)
    const fij = k => fijos && !Number.isNaN(fijos[k])
    const Ich = (k, v, dp) => { let s = 0; for (const I of M.instK[k]) s += this.corrienteEq(I, v, dp); return s }
    const resid = (V, out) => { const dp = this.depEq(V); let r = 0
      for (let k = 0; k < n; k++) out[k] = -M.gL[k] * (V[k] - M.EL[k]) + (Iconst ? Iconst[k] : 0) - Ich(k, V[k], dp)
      for (let i = 1; i < n; i++) { const p = M.par[i], g = M.gax[i]; out[i] += g * (V[p] - V[i]); out[p] += g * (V[i] - V[p]) }
      for (let k = 0; k < n; k++) { if (fij(k)) out[k] = 0; r = Math.max(r, Math.abs(out[k])) } return { r, dp } }
    const newton = V => { if (fijos) for (let k = 0; k < n; k++) if (fij(k)) V[k] = fijos[k]
      let { r, dp } = resid(V, Fv)
      for (let it = 0; it < 100 && r > 1e-9; it++) {
        for (let k = 0; k < n; k++) d[k] = fij(k) ? 1 : -M.gL[k] - M.sumg[k] - (Ich(k, V[k] + 1e-6, dp) - Ich(k, V[k], dp)) / 1e-6
        for (let i = 1; i < n; i++) o[i] = fij(i) || fij(M.par[i]) ? 0 : M.gax[i]
        const b = Float64Array.from(Fv, y => -y); hines(M.par, d, o, b, dx, n)
        let lam = 1, ok = false   // paso amortiguado: se acepta si baja el residuo
        for (let q = 0; q < 12; q++) { for (let k = 0; k < n; k++) W[k] = V[k] + lam * Math.max(-5, Math.min(5, dx[k])); const rr = resid(W, Fv); if (rr.r < r) { V.set(W); r = rr.r; dp = rr.dp; ok = true; break } lam /= 2 }
        if (!ok) break }
      return r }
    let V = V0 ? Float64Array.from(V0) : Float64Array.from(M.EL), r = newton(V)
    if (!(r <= 1e-6)) {   // respaldo: arrancar desde los voltajes donde la célula ISOPOTENCIAL tiene corriente total nula (barrido de −90 a −10 mV)
      const Itot = v => { const U = new Float64Array(n).fill(v), dp = this.depEq(U); let s = 0; for (let k = 0; k < n; k++) s += M.gL[k] * (v - M.EL[k]) - (Iconst ? Iconst[k] : 0) + Ich(k, v, dp); return s }
      const ini = []; for (let v = -90, a = Itot(v); v < -10; v += 1) { const b2 = Itot(v + 1); if (a * b2 <= 0) ini.push(v + 0.5); a = b2 }
      let mejor = { r, V }; for (const v0 of ini.concat([-70, -60, -50, -40])) { const U = new Float64Array(n).fill(v0), rr = newton(U); if (rr < mejor.r) mejor = { r: rr, V: U }; if (rr <= 1e-6) break }
      V = mejor.V; r = mejor.r }
    this.residuoEstacionario = r
    return V }
  // TABLAS de las compuertas (coste, M3-4): x∞(V) y e^(−h/τ(V)) cada 0,02 mV entre −150 y +80 mV, interpolación lineal; fuera, cálculo directo.
  //   Compuertas de calcio: siempre directas. Se construyen una vez por canal compilado y por h; opción { tablas: false } = cálculo directo (como full2).
  tablas() { if (this._tab !== undefined) return this._tab; const M = this.M, h = this.h, V0 = -150, V1 = 80, dv = 0.02, nT = Math.round((V1 - V0) / dv) + 1
    if (this.sinTablas) return (this._tab = null)
    const porGate = new Map(); this._tab = M.inst.map(I => I.ch.bomba ? null : I.ch.gates.map(g => { if (g.ca) return null; const clave = g; if (porGate.has(clave)) return porGate.get(clave)
      const inf = new Float64Array(nT), ex = new Float64Array(nT); for (let i = 0; i < nT; i++) { const v = V0 + i * dv; inf[i] = g.inf(v); ex[i] = g.tau === null ? 0 : Math.exp(-h / g.tau(v)) }
      const t = { inf, ex, V0, dv, nT }; porGate.set(clave, t); return t }))
    return this._tab }
  setRuidoSinaptico(ge, gi) { if (this.M.RS === null) throw new Error('full3: ruido sináptico apagado (motor3.ruido_sinaptico)')
    if (this.M.RS.escala !== undefined) { ge *= this.M.RS.escala; gi *= this.M.RS.escala }   // V6: escala del ruido (sin ella, como siempre)
    this.gRe = ge; this.gRi = gi }
  vZonaMax() { const M = this.M; let v = -Infinity; for (let q = 0; q < M.kZona.length; q++) { const x = this.V[M.kZona[q]]; if (x > v) v = x } return v }
  reposo() { super.reposo(); this.armado = this.vZonaMax() < this.M.umbral; this.gRe = 0; this.gRi = 0 }
  paso(ent) {
    const M = this.M, nc = M.nc, h = this.h, th = this.theta, V = this.V, x = this.x, G = this.G, J = this.J, b = this.b, d = this.d
    const o = this._o || (this._o = new Float64Array(nc)), wS = M.wSin
    const ex = ent.exc, nE = ex ? ex.length : 0, aE = this._aE || (this._aE = new Float64Array(4)), gC = this._gC || (this._gC = new Float64Array(64)), eC = this._eC || (this._eC = new Float64Array(64))
    const nCo = ent.nCond || 0, co = ent.cond
    for (let j = 0; j < nE; j++) aE[j] = ex[j] * this.mExc[j]
    let aI = (ent.inhI || 0) * this.mInh
    for (let q = 0; q < nCo; q++) { gC[q] = co[3 * q] * Math.exp(-0.5 * h / co[3 * q + 1]); eC[q] = Math.exp(-h / co[3 * q + 1]) }
    let cruces = 0
    for (let s = 0; s < this.nSub; s++) {
      // 1) compuertas (Rush-Larsen); con tablas (por defecto) x∞ y e^(−h/τ) por interpolación lineal en V
      const TB = this.tablas()
      for (let q = 0; q < M.inst.length; q++) { const I = M.inst[q], ch = I.ch, v = V[I.k]; if (ch.bomba) continue; const tq = TB ? TB[q] : null
        for (let j = 0; j < ch.nG; j++) { const g = ch.gates[j], oo = I.off + j, tb = tq ? tq[j] : null
          if (tb !== null && v > -150 && v < 80) { const u = (v - tb.V0) / tb.dv, i0 = u | 0, w = u - i0, xi = tb.inf[i0] + w * (tb.inf[i0 + 1] - tb.inf[i0]); if (g.tau === null) { x[oo] = xi; continue } const e = tb.ex[i0] + w * (tb.ex[i0 + 1] - tb.ex[i0]); x[oo] = xi + (x[oo] - xi) * e; continue }
          const xi = g.ca ? g.inf(v, this.dep[I.dep[j]]) : g.inf(v); x[oo] = g.tau === null ? xi : xi + (x[oo] - xi) * Math.exp(-h / g.tau(v)) } }
      // 2) conductancias y fuentes por compartimento
      for (let k = 0; k < nc; k++) { G[k] = M.gL[k]; J[k] = M.gL[k] * M.EL[k] + this.Isitio[k] }
      for (let q = 0; q < M.inst.length; q++) { const I = M.inst[q], ch = I.ch
        if (ch.bomba) { const dp = M.deps[I.bdep], f = z => { const zn = Math.pow(z, ch.n); return zn / (zn + Math.pow(ch.Kd, ch.n)) }; J[I.k] -= ch.Imax * M.C[I.k] * (f(this.dep[I.bdep]) - f(dp.reposo)); continue }
        const g = I.g * ch.abierto(x, I.off); G[I.k] += g; J[I.k] += g * ch.E }
      J[M.kEl] += ent.Iel || 0
      let ie = 0; for (let j = 0; j < nE; j++) ie += aE[j]
      const ig = ent.Igap || 0
      if (ie !== 0 || aI !== 0 || ig !== 0 || nCo) for (let k = 0; k < nc; k++) { const w = wS[k]; if (w === 0) continue
        let e = ie; if (e !== 0 && M.fuerzaEmpuje) { const f = (this.Enic - V[k]) / (this.Enic - this.V0ref); e *= f > 0 ? f : 0 }
        J[k] += w * (e + aI + ig); for (let q = 0; q < nCo; q++) { G[k] += w * gC[q]; J[k] += w * gC[q] * co[3 * q + 2] } }
      // ruido sináptico de conductancia (si está encendido): g_e y g_i (nS en total, con signo: fluctuación alrededor de la media tónica ⚪) fijos en el paso del motor
      if (M.RS !== null && (this.gRe !== 0 || this.gRi !== 0)) { const R = M.RS, ge = this.gRe, gi = this.gRi; for (let k = 0; k < nc; k++) { const a = R.wE[k] * ge, c2 = R.wI[k] * gi; G[k] += a + c2; J[k] += a * R.Ee + c2 * R.Ei } }
      // 3) voltajes: método θ en el árbol (Hines)
      for (let k = 0; k < nc; k++) { const Ck = M.C[k] / h, S = G[k] + M.sumg[k]; b[k] = Ck + th * S; d[k] = (Ck - (1 - th) * S) * V[k] + J[k] }
      for (let i = 1; i < nc; i++) { const p = M.par[i], g = M.gax[i]; d[i] += (1 - th) * g * V[p]; d[p] += (1 - th) * g * V[i]; o[i] = -th * g }
      for (let k = 0; k < nc; k++) if (!Number.isNaN(this.fijo[k])) { b[k] = 1; d[k] = this.fijo[k] }
      for (let i = 1; i < nc; i++) { const p = M.par[i], fi = !Number.isNaN(this.fijo[i]), fp = !Number.isNaN(this.fijo[p])
        if (fi || fp) { if (fi && !fp) d[p] -= o[i] * this.fijo[i]; if (fp && !fi) d[i] -= o[i] * this.fijo[p]; o[i] = 0 } }
      const vz0 = this.vZonaMax(); hines(M.par, b, o, d, V, nc)
      // 4) depósitos
      for (let q = 0; q < M.deps.length; q++) { const D = M.deps[q]; if (D.disparo) { this.dep[q] = D.reposo + (this.dep[q] - D.reposo) * Math.exp(-h / D.tau); continue } let I = 0; for (const S of D.fuentes) I += S.g * S.ch.abierto(x, S.off) * (V[D.k] - S.ch.E)
        const inf = D.reposo + D.tau * D.factor * Math.max(0, -I); this.dep[q] = inf + (this.dep[q] - inf) * Math.exp(-h / D.tau) }
      // 5) disparo: cruce hacia arriba del MÁXIMO de la zona
      const vz = this.vZonaMax()
      if (this.armado && vz >= M.umbral) { this.armado = false; cruces++; this.nCruces++; for (let q = 0; q < M.deps.length; q++) if (M.deps[q].disparo) this.dep[q] += M.deps[q].salto; const tc = this.t + (s + (vz0 < M.umbral ? (M.umbral - vz0) / (vz - vz0) : 0)) * h; this.tCruces.push(tc); if (this.tCruces.length > 4096) this.tCruces.splice(0, 2048) }
      else if (!this.armado && vz < M.umbral - M.hist) this.armado = true
      if (this.alSubpaso !== null) this.alSubpaso(this, s)
      for (let j = 0; j < nE; j++) aE[j] *= this.eExc[j]
      aI *= this.eInh
      for (let q = 0; q < nCo; q++) gC[q] *= eC[q] }
    this.t += this.dt
    return cruces }
  vRamas() { const M = this.M; let s = 0; for (let k = 0; k < M.nc; k++) s += M.wSin[k] * this.V[k]; return s }
}
// ---------------------------------------------------------------- población (gancho del motor: opción full2.modulo = require('motor3/full3.js'))
function crearPoblacion(idx, param, o) {
  const lista = Array.isArray(param) ? param : idx.map(() => param)
  const neus = idx.map((i, q) => new Neurona(compilarModelo(lista[q]), { ...o, V0ref: Array.isArray(o.V0ref) ? o.V0ref[q] : o.V0ref }))
  return { neus, version: VERSION_FULL3 } }
// ---------------------------------------------------------------- neurona SUELTA para los bancos (misma interfaz que full2.crearSola)
function crearSola(param, { dt = 0.05, dtSub = 0.025, theta = 0.5, V0ref = -63, Enic = 8.9, tausExc = [1, 3, 28], tauInhI = 25, tablas = true } = {}) {
  const M = compilarModelo(param), n = new Neurona(M, { dt, dtSub, theta, V0ref, Enic, tausExc, tauInhI }); n.sinTablas = !tablas; const Iext = new Float32Array(1), listeners = []
  let t = 0, spikes = new Uint32Array(1), REC = null
  const ent = { Iel: 0, Igap: 0, exc: null, inhI: 0, nCond: 0, cond: null }
  const S = {
    N: 1, dt, version: VERSION_FULL3, modelo: M, neurona: n, get t() { return t }, spikes,
    setCurrent(i, pA) { Iext[0] = pA },
    setCurrentEn(i, donde, pA) { if (donde === 'electrodo') return this.setCurrent(i, pA); n.Isitio[M.ix(donde)] = pA },
    setRuidoSinaptico(i, ge, gi) { n.setRuidoSinaptico(ge, gi) },
    run(ms) { const m = Math.round(ms / dt); for (let q = 0; q < m; q++) { const tn = t + dt; ent.Iel = Iext[0] + 0; const k = n.paso(ent); for (let r = 0; r < k; r++) { spikes[0]++; for (const L of listeners) L(0, tn) } t = tn
      if (REC && ++REC.c % REC.cada === 0) { REC.d.t.push(t); REC.d.cuerpo.push(n.V[0]); REC.d.siz.push(n.vZonaMax()); REC.d.ramas.push(n.vRamas()); for (const [nm, k] of REC.extra) REC.d[nm].push(n.V[k]) } } },
    onSpike(fn) { listeners.push(fn) }, resetCounts() { spikes[0] = 0 },
    reset() { n.reposo(); Iext[0] = 0; t = 0; spikes[0] = 0 },
    v: () => n.V[0], vZona: () => n.vZonaMax(), v2: () => n.vRamas(), vEn: (i, donde) => n.V[M.ix(donde)],
    grabar(i, cada = 1, extra = []) { REC = i >= 0 ? { c: 0, cada: Math.max(1, Math.round(cada)), extra: extra.map(nm => [nm, M.ix(nm)]), d: Object.fromEntries([['t', []], ['cuerpo', []], ['siz', []], ['ramas', []], ...extra.map(nm => [nm, []])]) } : null },
    grabacion: () => (REC ? REC.d : null),
    corrientes: () => n.corrientes(), cruces: () => n.tCruces.slice(), reposoV: () => Array.from(n.Vreposo),
    membrana: () => ({ P_usado: M.Pusado, variantes: M.P._variantes || [], partes: M.nc, nombres: M.nom, C_pF: Array.from(M.C), fuga_nS: Array.from(M.gL), reposo_mV: Array.from(n.Vreposo), motor3: { ...param.motor3 }, version: VERSION_FULL3 }),
  }
  return S }

// ---------------------------------------------------------------- PASIVO: sello Rs y τ de la fuga (Rm uniforme) despejados con D1/ΔV DESPUÉS de las densidades
//   Mismo algoritmo que full2.rPasivaPara (franja válida + bisección en el estacionario; 'protocolo' con Newton 2D y respaldo de Illinois), con la incógnita
//   «unión» sustituida por la tasa de la fuga g = 1000/τ_fuga (1/s): con más fuga, ΔV baja (monótona como la unión). Devuelve { P (tabla con motor3.tau_fuga_ms),
//   Rsello, tau_fuga_ms, Rm_kOhmcm2, union_nS (= τ_fuga en ms: campo de compatibilidad con banco/f2/f2lib.js, que solo comprueba que sea > 0), … }.
// Tolerancia del dato (técnico, 26/11/2026; misión 2): la MISMA opción que motor2/full2.js (`tolerancia: 'dato'` o PASIVO_TOL=dato;
//   por defecto 'vieja', igual que antes). Constantes y reglas en full2.js (TOL_DATO, modoTolerancia, ladoDentro).
function rPasivaPara(P, { Vantes = -45.3, dV, Ipaso = 50, Esello = 0, medida = 'protocolo', protocolo = {}, dt = 0.05, dtSub = 0.025, theta = 0.5,
  tolerancia = null } = {}) {
  const TOL = F2.modoTolerancia(tolerancia) === 'dato', TD = F2.TOL_DATO, avisos = []
  const dentroDato = ff => Math.abs(ff[0] - Vantes) <= TD.Vantes_mV && Math.abs(ff[1] - dV) <= TD.dV_mV
  if (!(dV > 0) || !(Ipaso > 0)) throw new Error('full3.rPasivaPara: dV e Ipaso > 0')
  if (!['protocolo', 'estacionario'].includes(medida)) throw new Error('full3.rPasivaPara: medida protocolo | estacionario')
  const Cm = esNum(P.motor3.Cm_uFcm2) ? P.motor3.Cm_uFcm2 : arbol(P.motor3.arbol).Cm_final_uFcm2   // V6: motor3.Cm_uFcm2
  const conG = g => { const Q = copia(P); Q.motor3.tau_fuga_ms = 1000 / g; Q._variantes = P._variantes; Q._P_usado = P._P_usado; return Q }
  const neu = g => new Neurona(compilarModelo(conG(g)), { dt, dtSub, theta })
  const Icel = (n, v, Vg) => { const M = n.M, fij = new Float64Array(M.nc).fill(NaN); fij[0] = v; const V = n.estacionario(null, Vg, fij), dp = n.depEq(V)
    let I = M.gL[0] * (v - M.EL[0]); for (let i = 1; i < M.nc; i++) if (M.par[i] === 0) I -= M.gax[i] * (V[i] - v); for (const S of M.instK[0]) I += n.corrienteEq(S, v, dp); return { I, V } }
  const valida = g => Icel(neu(g), Vantes, null).I * (Esello - Vantes) > 0
  const est = g => { const n = neu(g), a = Icel(n, Vantes, null); if (!(a.I * (Esello - Vantes) > 0)) return null
    const Rs = 1000 * (Esello - Vantes) / a.I; let lo = Vantes, hi = Vantes + 80, Vg = a.V
    const r = v => { const q = Icel(n, v, Vg); Vg = q.V; return q.I - 1000 * (Esello - v) / Rs - Ipaso }
    for (let it = 0; it < 60; it++) { const m = (lo + hi) / 2; if (r(m) > 0) hi = m; else lo = m }
    return { Rs, Vp: (lo + hi) / 2 } }
  // g (1/s) entre 0,1 (τ 10 s) y 1000 (τ 1 ms)
  let a0 = -1, a1 = 3; if (!valida(10 ** a1)) throw new Error(`full3.rPasivaPara: ni con τ_fuga 1 ms hace falta sello hacia ${Esello} mV`)
  if (!valida(10 ** a0)) { for (let it = 0; it < 50; it++) { const m = (a0 + a1) / 2; if (valida(10 ** m)) a1 = m; else a0 = m } a0 = a1 + 1e-9 }
  const fdv = xx => { const r = est(10 ** xx); return r ? r.Vp - Vantes - dV : NaN }, fa = fdv(a0), fz = fdv(3)
  let enBorde = false   // tolerancia del dato: ΔV en el borde dentro de dV − 0,5 → la solución es el borde
  if (!(fa > 0)) {
    if (!(TOL && fa >= -TD.dV_mV)) throw new Error(`full3.rPasivaPara: en el borde de la franja válida (τ_fuga ${(1000 / 10 ** a0).toPrecision(4)} ms) ΔV ya es ${(fa + dV).toFixed(2)} < ${dV}: imposible`)
    enBorde = true; avisos.push(`borde de la franja: ΔV ${(fa + dV).toFixed(3)} < ${dV}, dentro del error del dato (± ${TD.dV_mV} mV)`)
  }
  if (!(fz <= 0)) throw new Error(`full3.rPasivaPara: ni con τ_fuga 1 ms baja ΔV a ${dV}`)
  let lo = 10 ** a0, hi = 1000; for (let it = 0; it < 60; it++) { const m = Math.sqrt(lo * hi), r = est(m); if (r && r.Vp - Vantes > dV) lo = m; else hi = m }
  let g = enBorde ? 10 ** a0 : Math.sqrt(lo * hi), e = est(g); if (!e) throw new Error('full3.rPasivaPara: sin solución estacionaria')
  let info = { medida: 'estacionario', estacionario: { Rsello: e.Rs, tau_fuga_ms: 1000 / g, Vmeseta: e.Vp } }
  if (medida === 'protocolo') {
    const pre = protocolo.pre ?? 8000, wa = protocolo.antes ?? [-1800, -40], wm = protocolo.meseta ?? [300, 5500], cada = protocolo.cada ?? 1, ex = protocolo.excluir_ms ?? 60
    let nDisp = 0
    const mide = (Rs, gg) => { const S = crearSola(conG(gg), { dt, dtSub, theta }), fin = pre + wm[1], v = [], ts = []; S.onSpike((i, t) => ts.push(t - pre))
      for (let q = 0; q < fin; q += cada) { S.setCurrent(0, (q >= pre ? Ipaso : 0) + 1000 * (Esello - S.v(0)) / Rs); S.run(cada); v.push([q + cada - pre, S.v(0)]) }
      const lejos = tq => ts.every(t => Math.abs(tq - t) > ex); let sa = 0, na = 0, sm = 0, nm = 0
      for (const [tq, xv] of v) { if (!lejos(tq)) continue; if (tq >= wa[0] && tq < wa[1]) { sa += xv; na++ } if (tq >= wm[0] && tq <= wm[1]) { sm += xv; nm++ } }
      nDisp = ts.length; if (!na || !nm) throw new Error('full3.rPasivaPara (protocolo): ventanas vacías tras quitar los disparos')
      const Vb = sa / na; return [Vb, sm / nm - Vb] }
    const mideS = (p, q) => { try { return mide(p, q) } catch (er) { return [NaN, NaN] } }
    let xx = [e.Rs, g], f = mideS(...xx), it = 0; const err = ff => Math.hypot(ff[0] - Vantes, ff[1] - dV)
    while (Number.isFinite(err(f)) && err(f) > 1e-4 && it < 30) { const hx = [xx[0] * 1e-3, xx[1] * 1e-3], fs1 = mideS(xx[0] + hx[0], xx[1]), fp = mideS(xx[0], xx[1] + hx[1])
      if (![...fs1, ...fp].every(Number.isFinite)) break
      const Jm = [[(fs1[0] - f[0]) / hx[0], (fp[0] - f[0]) / hx[1]], [(fs1[1] - f[1]) / hx[0], (fp[1] - f[1]) / hx[1]]], det = Jm[0][0] * Jm[1][1] - Jm[0][1] * Jm[1][0], e0 = f[0] - Vantes, e1 = f[1] - dV
      const dd = [-(Jm[1][1] * e0 - Jm[0][1] * e1) / det, -(-Jm[1][0] * e0 + Jm[0][0] * e1) / det]; let lam = 1, xn, fn
      for (let q = 0; q < 8; q++) { xn = [xx[0] + lam * dd[0], xx[1] + lam * dd[1]]; if (xn[0] > 0 && xn[1] > 0) { fn = mideS(...xn); if (err(fn) < err(f)) break } lam /= 2 }
      if (!(fn && err(fn) < err(f))) break; xx = xn; f = fn; it++ }
    let via = 'newton'
    if (!(err(f) <= 1e-3) && TOL && dentroDato(f)) { via = 'newton_dato'; avisos.push(`Newton acaba en V antes ${f[0].toFixed(3)}, ΔV ${f[1].toFixed(3)}: dentro del error del dato`) }
    if (!(err(f) <= 1e-3) && !(TOL && dentroDato(f))) {   // respaldo (como full2): búsquedas anidadas de Illinois en log (sello para V antes; fuga para ΔV); un SALTO = sin solución de verdad
      via = 'respaldo'
      const illinois = (F, a, b2, Fa, Fb, tol, nmax = 60) => { let side = 0, c = a, Fc = Fa
        for (let k = 0; k < nmax; k++) { c = (a * Fb - b2 * Fa) / (Fb - Fa); Fc = F(c); if (Math.abs(Fc) < tol) return { x: c, F: Fc, ok: true }
          if (Fc * Fb > 0) { b2 = c; Fb = Fc; if (side === -1) Fa /= 2; side = -1 } else { a = c; Fa = Fc; if (side === 1) Fb /= 2; side = 1 }
          if (Math.abs(b2 - a) < 1e-12 * Math.max(1, Math.abs(a))) break }
        return { x: c, F: Fc, ok: false, a, b: b2, Fa, Fb } }
      const acotar = (F, x0, paso, nmax = 12) => { const Fa = F(x0); if (!Number.isFinite(Fa)) return null
        for (let k = 1; k <= nmax; k++) { const xa = x0 - k * paso, xb = x0 + k * paso, fa = F(xa), fb = F(xb)
          if (Number.isFinite(fb) && fb * Fa <= 0) return [x0, xb, Fa, fb]; if (Number.isFinite(fa) && fa * Fa <= 0) return [xa, x0, fa, Fa] }
        return null }
      const RsPara = lg => { const gg = Math.exp(lg), F = lr => { const m = mideS(Math.exp(lr), gg); return m[0] - Vantes }, ac = acotar(F, Math.log(e.Rs), 0.25)
        if (!ac) return { ok: false, motivo: `con τ_fuga ${(1000 / gg).toPrecision(4)} ms ningún sello deja V antes en ${Vantes}` }
        const r = illinois(F, ac[0], ac[1], ac[2], ac[3], 1e-5)
        if (!r.ok && TOL) { const l = F2.ladoDentro(F, r, TD.Vantes_mV)   // lado del salto dentro de ± 0,36 mV
          if (l) { r.x = l.x; r.ok = true; avisos.push(`V antes salta (τ_fuga ${(1000 / gg).toPrecision(4)} ms); se acepta el lado a ${l.F.toFixed(3)} mV del objetivo`) } }
        if (!r.ok) return { ok: false, motivo: `con τ_fuga ${(1000 / gg).toPrecision(4)} ms V antes SALTA de ${(r.Fa + Vantes).toFixed(2)} a ${(r.Fb + Vantes).toFixed(2)} mV` }
        const m = mide(Math.exp(r.x), gg); return { ok: true, Rs: Math.exp(r.x), Vb: m[0], dVm: m[1] } }
      let motivo = null
      const Gf = lg => { const q = RsPara(lg); if (!q.ok) { motivo = q.motivo; return NaN } return q.dVm - dV }
      const acg = acotar(Gf, Math.log(g), 0.2)
      if (!acg) throw new Error(`full3.rPasivaPara (protocolo, respaldo): sin solución: ${motivo || 'ΔV no cruza el objetivo'} (Newton acabó en V antes ${f[0]}, ΔV ${f[1]}; disparos ${nDisp})`)
      const rg = illinois(Gf, acg[0], acg[1], acg[2], acg[3], 1e-5)
      if (!rg.ok && TOL) { const l = F2.ladoDentro(Gf, rg, TD.dV_mV)   // lado del salto dentro de ± 0,5 mV
        if (l) { avisos.push(`ΔV salta de ${(rg.Fa + dV).toFixed(2)} a ${(rg.Fb + dV).toFixed(2)} mV (valores de Illinois); se acepta el lado a ${l.F.toFixed(3)} mV del objetivo`); rg.x = l.x; rg.ok = true } }
      if (!rg.ok) throw new Error(`full3.rPasivaPara (protocolo, respaldo): sin solución: ΔV SALTA de ${(rg.Fa + dV).toFixed(2)} a ${(rg.Fb + dV).toFixed(2)} mV (rama baja ↔ rama alta)`)
      const q = RsPara(rg.x); if (!q.ok) throw new Error(`full3.rPasivaPara (protocolo, respaldo): ${q.motivo}`)
      xx = [q.Rs, Math.exp(rg.x)]; f = mide(...xx) }
    if (err(f) > 1e-3 && !(TOL && dentroDato(f))) throw new Error(`full3.rPasivaPara (protocolo): no converge (V antes ${f[0]}, ΔV ${f[1]}; disparos ${nDisp})`)
    e = { Rs: xx[0], Vp: f[0] + f[1] }; g = xx[1]; info = { ...info, medida: 'protocolo', via, iteraciones: it, Vantes_medida: f[0], dV_medida: f[1], disparos: nDisp, excluir_ms: ex } }
  const tau = 1000 / g
  info.tolerancia = TOL ? { modo: 'dato', ...TD, avisos } : 'vieja'
  return { P: conG(g), Rsello: e.Rs, tau_fuga_ms: tau, Rm_kOhmcm2: tau / Cm, union_nS: tau, Vantes, Vmeseta: e.Vp, Rmedida: (e.Vp - Vantes) / Ipaso * 1000, ...info } }

// ---------------------------------------------------------------- PASIVO V6 (técnico, 26/11/2026; informes/biologia-v6.md §5.3; PLAN-2 P2-29)
//   motor3.pasivo = 'v6': SIN sello, sin Vantes, dV ni Ipaso. Se despejan dos números de la fuga (Rm uniforme):
//     τ_fuga para que la R de entrada medida como Salman (todos los canales en su reposo; escalón de I_pA = −20 pA durante dur_ms = 500 ms;
//       R = (V de reposo − media de los últimos media_ms = 100 ms) / 20 pA) sea R_objetivo_MOhm;
//     E_fuga para que el reposo propio del soma (estado estacionario) sea reposo_objetivo_mV.
//   Por fuera, bisección en log τ_fuga (R crece con τ_fuga); por dentro, bisección en E_fuga (el reposo crece con E_fuga). Si no hay solución, error.
function rPasivaV6(P, { R_objetivo_MOhm = null, reposo_objetivo_mV = null, I_pA = -20, dur_ms = 500, media_ms = 100, dt = 0.05, dtSub = 0.025,
  theta = 0.5, tolR = 1e-3, tolV = 0.005, R_con_ttx = null } = {}) {
  // R_con_ttx (P2-48): la R objetivo se mide con el sodio APAGADO (Para ≈ 0, «con TTX»); el reposo, con todo encendido. Sin ella: como siempre.
  const m3 = P.motor3 || {}, TTX = R_con_ttx !== null ? !!R_con_ttx : !!m3.R_con_ttx, Robj = esNum(R_objetivo_MOhm) ? R_objetivo_MOhm : m3.R_objetivo_MOhm
  const Vobj = esNum(reposo_objetivo_mV) ? reposo_objetivo_mV : m3.reposo_objetivo_mV, RMC = !!m3.rm_por_clases
  if ((!RMC && !(Robj > 0)) || !esNum(Vobj)) throw new Error('full3.rPasivaV6: faltan R_objetivo_MOhm y reposo_objetivo_mV (motor3 o argumentos)')
  const conTE = (tau, E) => { const Q = copia(P); Q.motor3.tau_fuga_ms = tau; Q.fuga = { ...(Q.fuga || {}), E_mV: E }; Q._variantes = P._variantes; Q._P_usado = P._P_usado; return Q }
  const reposoDe = Q => new Neurona(compilarModelo(Q), { dt, dtSub, theta }).Vreposo[0]
  const sinSodio = Q => { const W = copia(Q); W._variantes = Q._variantes; W._P_usado = Q._P_usado; const D = W.densidades_nSporPF || {}
    for (const cl of Object.keys(D)) if (D[cl] && esNum(D[cl].para)) D[cl].para = 1e-9   // casi 0 (el motor 3 necesita saber dónde está la zona)
    return W }
  /** E_fuga que deja el reposo del soma en Vobj con ese τ_fuga (bisección en −130…0 mV). */
  const EPara = tau => { let lo = -130, hi = 0, vlo = reposoDe(conTE(tau, lo)), vhi = reposoDe(conTE(tau, hi))
    if (!(vlo <= Vobj && vhi >= Vobj)) return null
    for (let it = 0; it < 60 && hi - lo > 1e-6; it++) { const m = (lo + hi) / 2, v = reposoDe(conTE(tau, m)); if (Math.abs(v - Vobj) < tolV / 10) return m; if (v < Vobj) lo = m; else hi = m }
    const m = (lo + hi) / 2, vm = reposoDe(conTE(tau, m))
    if (TTX && Math.abs(vm - Vobj) > tolV) return null   // (P2-48) el reposo SALTA por encima de Vobj (biestable): no hay E_fuga que lo deje ahí
    return m }
  /** R de entrada como Salman (célula completa, desde su reposo). */
  const RDe = Q => { const S = crearSola(Q, { dt, dtSub, theta }), v0 = S.v(); S.setCurrent(0, I_pA); let s = 0, n = 0
    const pasos = Math.round(dur_ms / dt), desde = Math.round((dur_ms - media_ms) / dt), disp = S.spikes
    for (let q = 0; q < pasos; q++) { S.run(dt); if (q >= desde) { s += S.v(); n++ } }
    return { R: (s / n - v0) / I_pA * 1000, reposo: v0, disparos: disp[0] } }
  const evalua = lt => { const tau = Math.exp(lt), E = EPara(tau); if (E === null) return { tau, E: null, R: NaN }; const Q = conTE(tau, E)
    if (!TTX) { const r = RDe(Q); return { tau, E, Q, ...r } }
    const r = RDe(sinSodio(Q)); return { tau, E, Q, ...r, reposo: reposoDe(Q), reposo_ttx: r.reposo } }
  // F1 (2B): con Rm por clases la R NO es objetivo (sale de la Rm): solo se despeja E_fuga para el reposo; la R se mide y se informa
  if (RMC) { const E = EPara(null); if (E === null) throw new Error('full3.rPasivaV6 (rm_por_clases): ninguna E_fuga deja el reposo en ' + Vobj + ' mV')
    const Q = conTE(null, E), r = RDe(Q)
    return { P: Q, tau_fuga_ms: null, E_fuga_mV: E, Rm_kOhmcm2: null, rm_por_clases: { ...m3.rm_por_clases }, R_medida_MOhm: r.R, reposo_mV: r.reposo,
      disparos_en_la_medida: r.disparos, R_objetivo_MOhm: null, reposo_objetivo_mV: Vobj, protocolo: { I_pA, dur_ms, media_ms }, medida: 'v6_rm_por_clases' } }
  // horquilla: PRIMER cruce de R por el objetivo subiendo τ_fuga (con fuga muy pequeña los canales activos pueden bajar la R otra vez)
  let a = Math.log(0.2), fa = evalua(a), b = null, fb = null
  if (!(Number.isFinite(fa.R) && fa.R <= Robj)) throw new Error(`full3.rPasivaV6: con τ_fuga 0,2 ms la R ya es ${fa.R} (objetivo ${Robj}) o no hay E_fuga para el reposo`)
  const recorrido = []
  for (const t of [1, 3, 10, 20, 40, 80, 160, 320, 640, 1280, 2560, 5000]) { const fx = evalua(Math.log(t)); recorrido.push([t, fx.R])
    if (Number.isFinite(fx.R) && fx.R >= Robj) { b = Math.log(t); fb = fx; break }
    if (Number.isFinite(fx.R)) { a = Math.log(t); fa = fx } }
  if (b === null) throw new Error(`full3.rPasivaV6: sin solución: la R no llega a ${Robj} MΩ con τ_fuga 0,2–5000 ms (τ, R: ${JSON.stringify(recorrido.map(([t, r]) => [t, +(+r).toFixed(1)]))}; null = ninguna E_fuga deja el reposo en ${Vobj} mV: salta, biestable)`)
  let mejor = null
  for (let it = 0; it < 60; it++) { const m = (a + b) / 2, fm = evalua(m)
    if (!Number.isFinite(fm.R)) throw new Error(`full3.rPasivaV6: sin E_fuga para el reposo con τ_fuga ${fm.tau.toPrecision(4)} ms`)
    mejor = fm; if (Math.abs(fm.R / Robj - 1) < tolR) break
    if (fm.R < Robj) a = m; else b = m }
  if (!(Math.abs(mejor.R / Robj - 1) < 10 * tolR)) throw new Error(`full3.rPasivaV6: no converge (R ${mejor.R} frente a ${Robj})`)
  const Cm = esNum(m3.Cm_uFcm2) ? m3.Cm_uFcm2 : arbol(m3.arbol).Cm_final_uFcm2
  const extra = TTX ? { R_con_ttx: true, R_con_sodio_MOhm: RDe(mejor.Q).R, reposo_ttx_mV: mejor.reposo_ttx } : {}
  return { P: mejor.Q, tau_fuga_ms: mejor.tau, E_fuga_mV: mejor.E, Rm_kOhmcm2: mejor.tau / Cm, R_medida_MOhm: mejor.R, reposo_mV: mejor.reposo, ...extra,
    disparos_en_la_medida: mejor.disparos, R_objetivo_MOhm: Robj, reposo_objetivo_mV: Vobj, protocolo: { I_pA, dur_ms, media_ms }, medida: 'v6' } }

module.exports = { VERSION_FULL3, VERSION_FULL2: F2.VERSION_FULL2, compilarModelo, expandir, Neurona, crearPoblacion, crearSola, rPasivaPara, rPasivaV6, cargarTabla,
  aplicarVariantes: F2.aplicarVariantes, variantePara: F2.variantePara, compilarCanal: F2.compilarCanal, boltz: F2.boltz, hines, arbol }
