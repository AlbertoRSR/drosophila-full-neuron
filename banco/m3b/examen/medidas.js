// banco/m3b/examen/medidas.js — DE LAS TRAZAS DEL MODELO A LOS RASGOS DEL EXAMEN (misión 3 bis, 0.5; matemático, 04/12/2026).
// Mide en el modelo EXACTAMENTE lo que se midió en el dato real (MISION §4.9: replicar protocolo, voltaje de partida y ventana):
//   · disparos «como en Salman»: la misma regla que banco/m3b/fase0/salman_leer.py, sobre el voltaje del modelo remuestreado a 5 kHz,
//     con las DOS CLASES (pequeños: 2 ≤ altura < 10 mV; grandes: ≥ 10 mV; altura = pico − umbral). Probado contra la lectura en Python de
//     los ABF reales en banco/m3b/examen/juguetes.js (prueba «deteccion»).
//   · disparos del modelo para B, N y A: los que el modelo declara (contrato: paso() → disparos). En la 3C los disparos se contaron por
//     su forma en la figura (> 10 mV sobre la base, DATOS.md §2); un modelo cuyos disparos declarados no se ven en su voltaje lo enseña R6.
// Entrada: los JSON de resultados de banco/m3b/aislada.js y banco/m3b/red.js (con su protocolo, de banco/m3b/examen/protocolos.js).
// Salida: { rasgo: valor } por semilla; banco/m3b/examen/rasgos.js los junta en el archivo de rasgos de un candidato.
'use strict'

// ----------------------------------------------------------------- detección «como en Salman» -----------------------------------
/** v: voltaje (mV) muestreado a 5 kHz (0,2 ms). Devuelve [{ i_umbral, i_pico, umbral, pico, dvdt, amp }]. Copia de salman_leer.detectar. */
function detectarSalman(y) {
  const n = y.length, FS = 5.0, ys = new Float64Array(n)
  for (let i = 1; i < n - 1; i++) ys[i] = (y[i - 1] + y[i] + y[i + 1]) / 3
  ys[0] = y[0]; ys[n - 1] = y[n - 1]
  const d = new Float64Array(n)   // np.gradient: centrada dentro, de un lado en los bordes
  d[0] = (ys[1] - ys[0]) * FS; d[n - 1] = (ys[n - 1] - ys[n - 2]) * FS
  for (let i = 1; i < n - 1; i++) d[i] = (ys[i + 1] - ys[i - 1]) / 2 * FS
  const sp = []
  let i = 6
  const maxEn = (a, b) => { let k = a; for (let j = a; j < Math.min(b, n); j++) if (ys[j] > ys[k]) k = j; return k }
  const minEn = (a, b) => { let m = Infinity; for (let j = Math.max(0, a); j < Math.min(b, n); j++) if (ys[j] < m) m = ys[j]; return m }
  const argminEn = (a, b) => { let k = a, m = Infinity; for (let j = a; j < Math.min(b, n); j++) if (ys[j] < m) { m = ys[j]; k = j } return k }
  while (i < n - 40) {
    if (d[i] >= 2.0 && d[i] >= d[i - 1] && d[i] >= d[i + 1]) {
      const k = i, pk = maxEn(i, i + 15), vp = ys[pk]
      const foot = minEn(i - 20, i + 1), caida = vp - minEn(pk, pk + 30)
      if (vp - foot >= 2.0 && caida >= 1.0) {
        let j = k; const lim = Math.max(1, k - 20)
        while (j > lim && d[j] > 0.2 * d[k]) j--
        const mitad = 0.5 * (vp + ys[j]); let estrecho = false
        for (let q = pk; q < Math.min(pk + 20, n); q++) if (ys[q] < mitad) { estrecho = true; break }
        if (estrecho) {
          sp.push({ i_umbral: j, i_pico: pk, umbral: ys[j], pico: vp, dvdt: d[k], amp: vp - ys[j] })
          const fin = argminEn(pk, pk + 75); i = Math.max(pk + 15, fin + 10); continue
        }
      }
    }
    i++
  }
  return sp
}
const clase = amp => (amp >= 10 ? 'grandes' : amp >= 2 ? 'pequenos' : null)

/** Remuestrea un voltaje grabado cada `cada_ms` a 5 kHz (0,2 ms) por interpolación lineal. */
function a5kHz(v, cada_ms) {
  if (Math.abs(cada_ms - 0.2) < 1e-9) return Float64Array.from(v)
  const T = (v.length - 1) * cada_ms, m = Math.floor(T / 0.2) + 1, out = new Float64Array(m)
  for (let q = 0; q < m; q++) { const x = q * 0.2 / cada_ms, a = Math.floor(x), f = x - a; out[q] = a + 1 < v.length ? v[a] * (1 - f) + v[a + 1] * f : v[v.length - 1] }
  return out
}

// ----------------------------------------------------------------- utilidades -----------------------------------------------------
const media = a => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN)
const contar = (ts, a, b) => ts.filter(t => t >= a && t < b).length
/** Tasa con ventana de Hanning de anchura total `w` ms (área 1), muestreada cada `paso` ms en [a, b). Devuelve el máximo (Hz). */
function picoHanning(ts, a, b, w = 150, paso = 1) {
  let best = 0
  for (let t = a; t < b; t += paso) {
    let s = 0
    for (const x of ts) { const u = x - t; if (Math.abs(u) < w / 2) s += (1 + Math.cos(2 * Math.PI * u / w)) / w }
    best = Math.max(best, s * 1000)
  }
  return best
}
function regresion(xs, ys) {
  const mx = media(xs), my = media(ys); let sxy = 0, sxx = 0
  for (let i = 0; i < xs.length; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2 }
  return sxx > 0 ? sxy / sxx : NaN
}
/** Inicio (ms) de cada tramo del protocolo y su definición (el banco guarda protocolo_def). */
function tramos(res) {
  const def = (res.protocolo_def && res.protocolo_def.tramos) || res.tramos_def || []
  let t = 0; return def.map(T => { const o = { ...T, desde: t, hasta: t + T.ms }; t += T.ms; return o })
}
const disparosDe = (res, q = 0) => res.resultado[q].disparos_exactos || res.resultado[q].disparos
/** Voltaje «como lo graba el electrodo de Salman»: V del modelo + I·R_e (puente sin equilibrar; REPARTO §4: R_e es un número del
 *  registro de Salman, declarado en registro.json). I = corriente inyectada de cada tramo (pA); pA·MΩ/1000 = mV. */
function vRegistro(res) {
  const Re = (res.protocolo_def && res.protocolo_def.Re_MOhm) || 0, v = res.resultado[0].v, c = res.grabar_cada_ms
  if (!Re) return v
  const T = tramos(res), out = new Array(v.length); let k = 0
  for (let i = 0; i < v.length; i++) { const t = (i + 1) * c; while (k < T.length - 1 && t > T[k].hasta) k++; out[i] = v[i] + (T[k].Iel || 0) * Re / 1000 }
  return out
}

/** Máscara de disparos como en el dato (leer_3C.py): las muestras a ±60 ms de un disparo se sustituyen por la recta entre los bordes
 *  del hueco (interpolación lineal). Así la DE del ruido y J2-salto se miden igual en el dato y en el modelo y nunca salen NaN. */
function enmascarar(v, c, ts, ancho = 60) {
  const out = Float64Array.from(v), malo = new Uint8Array(v.length)
  for (const t of ts) { const a = Math.max(0, Math.floor((t - ancho) / c)), b = Math.min(v.length - 1, Math.ceil((t + ancho) / c)); for (let i = a; i <= b; i++) malo[i] = 1 }
  let i = 0
  while (i < v.length) {
    if (!malo[i]) { i++; continue }
    let j = i; while (j < v.length && malo[j]) j++
    const izq = i > 0 ? out[i - 1] : (j < v.length ? v[j] : v[i]), der = j < v.length ? v[j] : izq
    for (let k = i; k < j; k++) out[k] = izq + (der - izq) * (k - i + 1) / (j - i + 1)
    i = j
  }
  return { v: out, malo }
}
/** Máscara de RÁFAGAS ENTERAS (M3B-12; para la DE del ruido y el V medio, en la calibración y en la fidelidad): los disparos con ISI < 300 ms
 *  forman un grupo; se tapa desde 60 ms antes de su primer disparo hasta que V vuelve a ±max(DE previa, 0,5 mV) de la mediana de los
 *  300–60 ms previos al grupo (tope: 2 s tras el último disparo). Las colas de una ráfaga no cuentan como ruido. */
function mascaraRafagas(v, c, ts) {
  const malo = new Uint8Array(v.length), t = [...ts].sort((x, y) => x - y), grupos = []
  for (const x of t) { const g = grupos[grupos.length - 1]; if (g && x - g[g.length - 1] < 300) g.push(x); else grupos.push([x]) }
  const med = a => { const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)] }
  for (const g of grupos) {
    const i0 = Math.max(0, Math.floor((g[0] - 300) / c)), i1 = Math.max(0, Math.floor((g[0] - 60) / c))
    const pre = v.slice(i0, i1), base = pre.length ? med(pre) : v[i1], m = pre.length ? media(pre) : base
    const dp = pre.length > 1 ? Math.sqrt(media(pre.map(y => (y - m) ** 2))) : 0, tol = Math.max(dp, 0.5)
    let k = Math.ceil((g[g.length - 1] + 60) / c); const kmax = Math.min(v.length - 1, Math.ceil((g[g.length - 1] + 2000) / c))
    while (k < kmax && Math.abs(v[k] - base) > tol) k++
    for (let i = i1; i <= Math.min(k, v.length - 1); i++) malo[i] = 1
  }
  return malo
}
/** DE del ruido en [a, b) ms, DEFINIDA COMO EN EL DATO (M3B-13; documentalista, leer_3C.ruido): trozos de 0,5 s con paso 0,5 s; en cada
 *  trozo, DE poblacional de las muestras NO tapadas (máscara de ráfagas) respecto a la media del trozo (quita la deriva lenta, que no es
 *  ruido); se toma la MEDIANA de esas DE. Un trozo cuenta si le queda ≥ 20 % de muestras sin tapar. null si no cuenta ninguno. */
function deSinDisparos(v, c, ts, a, b) {
  const malo = mascaraRafagas(v, c, ts), ds = [], paso = Math.round(500 / c)
  for (let s0 = Math.floor(a / c); s0 + paso <= Math.min(v.length, Math.floor(b / c)); s0 += paso) {
    const x = []; for (let i = s0; i < s0 + paso; i++) if (!malo[i]) x.push(v[i])
    if (x.length >= Math.max(20, 0.2 * paso)) { const m = media(x); ds.push(Math.sqrt(media(x.map(y => (y - m) ** 2)))) }
  }
  if (!ds.length) return null
  ds.sort((p, q) => p - q); const k = ds.length >> 1
  return ds.length % 2 ? ds[k] : (ds[k - 1] + ds[k]) / 2
}
/** V medio de las muestras no tapadas en [a, b) ms; null si queda < 10 % (M3B-12: entonces la corrida NO es fiel). */
function vMediaSinDisparos(v, c, ts, a, b) {
  const malo = mascaraRafagas(v, c, ts), x = [], i0 = Math.floor(a / c), i1 = Math.min(v.length, Math.floor(b / c))
  for (let i = i0; i < i1; i++) if (!malo[i]) x.push(v[i])
  return x.length < Math.max(10, 0.1 * (i1 - i0)) ? null : media(x)
}

// ----------------------------------------------------------------- bloque B (3C) -------------------------------------------------
/** Protocolo B-fiel: tramos con etiqueta 'pre' (≥ 12 s), 'escalon', 'post'. Ventana «antes» = los 2,02 s antes del escalón (la de la figura). */
function medirB(res) {
  const T = tramos(res), esc = T.find(x => x.etiqueta === 'escalon'), ts = disparosDe(res)
  const on = esc.desde, dur = esc.ms, off = on + dur
  const antes = contar(ts, on - 2020, on), durante = ts.filter(t => t >= on && t < off + 12)   // +12 ms: tolerancia del flanco, como en la 3C
  const n = durante.length, lat = n ? (durante[0] - on) / 1000 : dur / 1000   // sin disparos: latencia = duración (censurada)
  const segunda = durante.filter(t => t >= on + dur / 2).length, ultimo25 = durante.filter(t => t >= on + 0.75 * dur).length
  // fidelidad del estado de partida: voltaje medio en los 2 s antes del escalón (la 3C: −45,3 mV)
  const cada = res.grabar_cada_ms, v = res.resultado[0].v
  const vm = enmascarar(v, cada, ts).v, vAntes = media(Array.from(vm.slice(Math.floor((on - 2000) / cada), Math.floor(on / cada)))), deAntes = deSinDisparos(v, cada, ts, on - 2000, on)
  // R6 (informa): altura media de los disparos declarados sobre la mediana del voltaje 60–200 ms antes
  const alt = durante.map(t => { const k = Math.round(t / cada); const pk = Math.max(...v.slice(Math.max(0, k - 3), k + 5)); const base = media(v.slice(Math.max(0, Math.round((t - 200) / cada)), Math.round((t - 60) / cada))); return pk - base })
  return { R1: antes === 0, R3: lat, R4: n, R5: segunda, R7: ultimo25 >= 1 && segunda >= 2, R9: n / (dur / 1000) - antes / 2.02, R6: alt.length ? media(alt) : null,
    _fiel: { V_antes_mV: vAntes, DE_antes_mV: deAntes, duracion_ms: dur } }
}

// ----------------------------------------------------------------- bloque S (Salman) ----------------------------------------------
/** Protocolo S-fiel: barridos de 1 s (65,6 ms antes, 500 ms de escalón, 434,4 ms después), cada tramo 'escalon' con su empuje_mV.
 *  Se mide la F–I por clase con la regla de Salman sobre el voltaje a 5 kHz. Devuelve la reobase en mV de empuje y la pendiente
 *  (Hz/mV) por encima de ella, para la clase del modelo (la de la mayoría de sus disparos), y el rebote (informa). */
function medirS(res) {
  const T = tramos(res), v5 = a5kHz(vRegistro(res), res.grabar_cada_ms), fil = []
  for (const tr of T.filter(x => x.etiqueta === 'escalon')) {
    const a = Math.round(tr.desde * 5), b = Math.round(tr.hasta * 5)
    const seg = v5.slice(Math.max(0, a - 328), Math.min(v5.length, b + 2172))   // barrido como en el ABF: 328 muestras antes
    const p1 = Math.min(328, a), p2 = p1 + (b - a)
    const sp = detectarSalman(seg).filter(q => q.i_umbral >= p1 + 50 && q.i_umbral < p2 && !(q.i_pico >= p2 - 15))
    const g = sp.filter(q => clase(q.amp) === 'grandes').length, p = sp.filter(q => clase(q.amp) === 'pequenos').length
    const reb = detectarSalman(seg).filter(q => q.i_umbral >= p2 + 50 && q.i_umbral < p2 + 1000).length
    fil.push({ D: tr.empuje_mV, g: g / (tr.ms / 1000), p: p / (tr.ms / 1000), reb, amps: sp.map(q => q.amp) })
  }
  const pos = fil.filter(f => f.D > 0).sort((x, y) => x.D - y.D)
  const ng = pos.reduce((s, f) => s + f.g, 0), np = pos.reduce((s, f) => s + f.p, 0)
  const cl = ng + np === 0 ? null : ng >= np ? 'grandes' : 'pequenos', k = cl === 'grandes' ? 'g' : 'p'
  let reo = null, pend = null
  if (cl) {
    const i0 = pos.findIndex(f => f[k] > 0); reo = pos[i0].D
    const xs = pos.slice(i0).map(f => f.D), ys = pos.slice(i0).map(f => f[k]); pend = xs.length >= 2 ? regresion(xs, ys) : null
  }
  return { 'S-clase': cl, 'S-reobase_mV': reo, 'S-pendiente': pend, 'S-max_empuje_mV': pos.length ? pos[pos.length - 1].D : null,
    'S-rebote': fil.filter(f => f.D < 0).reduce((s, f) => s + f.reb, 0) }
}

// ----------------------------------------------------------------- bloque N ------------------------------------------------------
/** Nagel 2016 Fig. 7: tramos 'hiper' (0,2, 2 y 10 s) seguidos de 'rec'. Rebote = V media de los 2 s tras soltar − la de los 2 s antes;
 *  tasa igual. Rasgo = pendiente frente a log10(duración en s), por semilla. */
function medirNagel(res) {
  const T = tramos(res), v = res.resultado[0].v, c = res.grabar_cada_ms, ts = disparosDe(res)
  const mV = (a, b) => media(v.slice(Math.floor(a / c), Math.floor(b / c)))
  const xs = [], yv = [], yh = []
  for (const h of T.filter(x => x.etiqueta === 'hiper')) {
    xs.push(Math.log10(h.ms / 1000))
    yv.push(mV(h.hasta, h.hasta + 2000) - mV(h.desde - 2000, h.desde))
    yh.push((contar(ts, h.hasta, h.hasta + 2000) - contar(ts, h.desde - 2000, h.desde)) / 2)
  }
  return { 'N1-mV': regresion(xs, yv), 'N1-Hz': regresion(xs, yh) }
}
/** Seki 2010: escalones de 3 s crecientes (tramos 'escalon'). Adaptación = disparos en los 500 ms desde el primero / disparos en el 1.er s,
 *  en la primera traza con > 5 disparos en 1 s (×100). Semianchura del primer disparo de la primera traza que dispara (voltaje del modelo). */
function medirSeki(res) {
  const T = tramos(res).filter(x => x.etiqueta === 'escalon'), ts = disparosDe(res), v = res.resultado[0].v, c = res.grabar_cada_ms
  let adapt = null, semi = null
  for (const e of T) {
    const d = ts.filter(t => t >= e.desde && t < e.hasta)
    if (d.length && semi === null) semi = semianchura(v, c, d[0])
    if (contar(d, e.desde, e.desde + 1000) > 5 && adapt === null) adapt = 100 * contar(d, d[0], d[0] + 500) / contar(d, e.desde, e.desde + 1000)
  }
  return { 'N2-adapt': adapt, 'N2-semianchura': semi }
}
function semianchura(v, c, t) {
  const k = Math.round(t / c), a = Math.max(0, k - Math.round(5 / c)), b = Math.min(v.length, k + Math.round(10 / c))
  let pk = a; for (let i = a; i < b; i++) if (v[i] > v[pk]) pk = i
  const base = Math.min(...v.slice(a, pk + 1)), mid = (v[pk] + base) / 2
  let i1 = pk, i2 = pk; while (i1 > a && v[i1] > mid) i1--; while (i2 < b - 1 && v[i2] > mid) i2++
  return (i2 - i1) * c
}

// ----------------------------------------------------------------- bloque A (red) ------------------------------------------------
/** Protocolo A-red: 'reposo' (2 s), 'olor' (1 s, intensidad 1e-2: X4), pausas, y la serie creciente 1e-6, 1e-4, 1e-2 ('olor' con intensidad).
 *  Por cada Full q: A1 (reposo ≤ 1 Hz), A2r (pico Hanning 150 ms ≥ 20 Hz en el X4), pico por intensidad (para A2-grad) y recuento. */
function medirA(res) {
  const T = res.tramos_def ? tramos(res) : res.tramos.map((x, i, arr) => ({ ...x, desde: x.desde_ms, hasta: x.desde_ms + x.ms }))
  const rep = T.find(x => x.etiqueta === 'reposo'), x4 = T.find(x => x.etiqueta === 'olor' && x.serie === 'X4')
  const serie = T.filter(x => x.etiqueta === 'olor' && x.serie === 'grad')
  const out = {}
  res.full.forEach((f, q) => {
    const ts = f.ts
    out[`A1-${q}`] = contar(ts, rep.desde, rep.hasta) / (rep.ms / 1000) <= 1
    out[`A2r-${q}`] = picoHanning(ts, x4.desde, x4.hasta + 200) >= 20
    out[`A2pico-${q}`] = picoHanning(ts, x4.desde, x4.hasta + 200)
    out[`A2n-${q}`] = contar(ts, x4.desde, x4.hasta)
    const xs = serie.map(s => Math.log10(s.intensidad)), ys = serie.map(s => picoHanning(ts, s.desde, s.hasta + 200))
    out[`A2g-${q}`] = regresion(xs, ys)   // Hz por década de concentración; se juzga como pendiente (IC > 0)
    out[`A2g_picos-${q}`] = ys
    const base = contar(ts, rep.desde, rep.hasta) / (rep.ms / 1000), d2 = ys[ys.length - 1] - base, d6 = ys[0] - base
    out[`A2gT-${q}`] = d2 > 0 ? (d2 - d6) / d2 : 0   // tamaño de la gradación (unilateral; ver tolerancias.json → A2gT)
  })
  return out
}
/** A3-n (Full aislada con la meseta real + ruido sináptico): tramo 'meseta' de 10 s. Sí/no: ≥ 1 disparo en los últimos 4 s, ≤ 10 Hz de media,
 *  sucesos sueltos (≤ 3 disparos por suceso) e irregulares (CV de los intervalos entre sucesos ≥ 0,5; M3B-22). */
function medirA3n(res) {
  const T = tramos(res).find(x => x.etiqueta === 'meseta'), ts = disparosDe(res), v = res.resultado[0].v, c = res.grabar_cada_ms
  const tasa = contar(ts, T.desde, T.hasta) / (T.ms / 1000), ult = contar(ts, T.hasta - 4000, T.hasta)
  // M3B-22: «disparos sueltos ocasionales» de un proceso irregular. Suceso = disparos separados < 50 ms. Sueltos: ≤ 3 disparos por suceso.
  // Irregular: CV de los intervalos entre sucesos ≥ 0,5 (Poisson da 1; un reloj, ≈ 0). Con < 4 sucesos el CV no se puede estimar y no se exige.
  const d = ts.filter(t => t >= T.desde && t < T.hasta).sort((a, b) => a - b), suc = []
  for (const t of d) { const u = suc[suc.length - 1]; if (u && t - u[u.length - 1] < 50) u.push(t); else suc.push([t]) }
  const maxPorSuceso = suc.reduce((m, u) => Math.max(m, u.length), 0), isi = suc.slice(1).map((u, i) => u[0] - suc[i][0])
  const mi = isi.length ? media(isi) : NaN, cv = isi.length >= 3 ? Math.sqrt(media(isi.map(x => (x - mi) ** 2))) / mi : null
  const sueltos = maxPorSuceso <= 3, irregular = suc.length < 4 || (cv !== null && cv >= 0.5)
  const m = vMediaSinDisparos(v, c, ts, T.desde + 1000, T.hasta), de = deSinDisparos(v, c, ts, T.desde + 1000, T.hasta)
  return { 'A3n': ult >= 1 && tasa <= 10 && sueltos && irregular, 'A3n-tasa': tasa, 'A3n-CV': cv, 'A3n-max_por_suceso': maxPorSuceso, _fiel: { V_media_mV: m, V_DE_mV: de } }
}

// ----------------------------------------------------------------- AJUSTE (J), medidos en las mismas corridas -------------------
/** De la corrida B (3C): J2-V0, J2-salto, J2-meseta y J3-3C, con la misma lectura que la figura (sin ±60 ms alrededor de cada disparo). */
function medirAjuste3C(res) {
  const T = tramos(res), esc = T.find(x => x.etiqueta === 'escalon'), on = esc.desde, c = res.grabar_cada_ms, v = res.resultado[0].v, ts = disparosDe(res)
  const lejos = t => ts.every(x => Math.abs(x - t) > 60)
  const tramo = (a, b) => { const o = []; for (let t = a; t < b; t += c) if (lejos(t)) o.push(v[Math.floor(t / c)]); return o }
  const med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : NaN }
  const mov = []; const pl = tramo(on + 200, esc.hasta)
  for (let i = 0; i + 10 <= pl.length; i++) mov.push(med(pl.slice(i, i + 10)))
  const vi = enmascarar(v, c, ts).v, mi = (a, b) => media(Array.from(vi.slice(Math.floor(a / c), Math.floor(b / c))))
  return { 'J2-V0': mi(on - 2000, on), 'J2-salto': mi(on + 30, on + 50) - mi(on - 50, on - 30),
    'J2-meseta': med(tramo(on + 200, on + 700)), 'J3-3C': mov.length ? Math.max(...mov) : NaN }
}
/** De la corrida S (Salman): J1-tau (1 exponencial a la carga media normalizada de los escalones negativos, 0–500 ms, a 5 kHz),
 *  J3-S (umbral del primer disparo grande del primer barrido que los da, en la ESCALA DEL ARCHIVO: V_modelo − LJP declarado) y
 *  J4 (pendiente mediana del umbral frente al número de disparo, barridos con ≥ 3 disparos grandes). */
function medirAjusteSalman(res) {
  const T = tramos(res), v5 = a5kHz(vRegistro(res), res.grabar_cada_ms), LJP = res.protocolo_def.LJP_mV ?? 0
  const neg = T.filter(x => x.etiqueta === 'escalon' && x.empuje_mV < 0), curvas = []
  for (const e of neg) { const a = Math.round(e.desde * 5), base = media(Array.from(v5.slice(a - 250, a))); const dv = media(Array.from(v5.slice(a + 2000, a + 2500))) - base
    if (Math.abs(dv) > 0.5) curvas.push(Array.from(v5.slice(a, a + 2500), x => (x - base) / dv)) }
  let tau = NaN
  if (curvas.length) { const m = curvas[0].map((_, i) => media(curvas.map(cv => cv[i]))); let best = Infinity
    for (let lt = Math.log(0.2); lt <= Math.log(500); lt += 0.01) { const t = Math.exp(lt); let sse = 0; for (let i = 0; i < m.length; i++) sse += (m[i] - (1 - Math.exp(-(i * 0.2) / t))) ** 2; if (sse < best) { best = sse; tau = t } } }
  let J3 = null; const pend = []
  for (const e of T.filter(x => x.etiqueta === 'escalon' && x.empuje_mV > 0)) {
    const a = Math.round(e.desde * 5), b = Math.round(e.hasta * 5), seg = v5.slice(a - 328, b + 2172)
    const g = detectarSalman(seg).filter(q => q.i_umbral >= 328 + 50 && q.i_umbral < 328 + (b - a) && clase(q.amp) === 'grandes')
    if (g.length && J3 === null) { const u = g[0].umbral - LJP; J3 = u >= -150 && u <= 100 ? u : null }   // fuera de −150…100 mV: sin valor
    if (g.length >= 3) pend.push(regresion(g.map((_, k) => k + 1), g.map(q => q.umbral)))
  }
  pend.sort((x, y) => x - y)
  return { 'J1-tau': tau, 'J3-S': J3, 'J4': pend.length ? pend[Math.floor(pend.length / 2)] : null }
}
/** De la corrida A (red): J6 = media entre las 4 Full de (pico Hanning del X4 − tasa media del reposo), en Hz. */
function medirAjusteRed(res) {
  const T = res.tramos.map(x => ({ ...x, desde: x.desde_ms, hasta: x.desde_ms + x.ms }))
  const rep = T.find(x => x.etiqueta === 'reposo'), x4 = T.find(x => x.etiqueta === 'olor' && x.serie === 'X4')
  return { J6: media(res.full.map(f => picoHanning(f.ts, x4.desde, x4.hasta + 200) - contar(f.ts, rep.desde, rep.hasta) / (rep.ms / 1000))) }
}

module.exports = { enmascarar, mascaraRafagas, deSinDisparos, vMediaSinDisparos, vRegistro, medirAjuste3C, medirAjusteSalman, medirAjusteRed, detectarSalman, clase, a5kHz, picoHanning, regresion, medirB, medirS, medirNagel, medirSeki, medirA, medirA3n, tramos }
