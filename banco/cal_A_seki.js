// CALIBRACIÓN de A con Seki 2010 Fig. 2 panel D4 (NP2426_class1). Reglas: 20261122-021236 (v1), -021401 (v2), v3, v4 del director; detalles del banco
// 20261122-021452 y -021635 (v2). Banco, 22/11/2026.
// MODO=corrientes → corriente de cada punto: la que deja al modelo SIN disparos y SIN ruido en V_eje − 13,8 (meseta 0,45–2,9 s); no depende de A ni de la variante.
//                   Guarda resultados/seki_fig2_corrientes.json.
// MODO=cal  (con A=… una sola A, o MALLA) → frecuencia INICIAL (200 ms tras el 1.er disparo; 0 si no hay) en cada punto. Imprime SOLO la inicial (+ la media
//                   del trazo como información). Guarda resultados/calA_seki_<etiqueta>_a<A>.json.
// MODO=comp → frecuencia TARDÍA (2,0–2,2 s) en −25/−20/−15 para las A del margen (MALLA=…). Guarda en el mismo JSON.
// Variante por variables de banco_full (FVI, FKI, FKA, UMBRAL, ADAPT_JSON…). Sin ruido.
const fs = require('fs'), B = require('./banco_full.js'), cfg = B.leerConfig(), SHA = B.sha(cfg.motor), env = process.env
const MODO = env.MODO || 'cal', FIG = __dirname + '/seki2_panel4.json'   // COPIA exacta de figuras/seki2_panel4.json (el PC de Alberto no ve figuras/)
const D4 = JSON.parse(fs.readFileSync(FIG, 'utf8')).paneles.D4, CORR = cfg.corrSeki ?? 13
const RT3C = cfg.rtotal ? B.crear(cfg, true).b.rTotal(0) : null, RP = RT3C ? RT3C.R : cfg.R, IH = 1000 * (-50 - CORR - cfg.V0) / RP
function celda(A, umbral) { return { ...cfg, ans: A ?? cfg.ans, umbral: umbral ?? cfg.umbral, sig: 0, ek: cfg.ekSeki ?? cfg.ek, rtotal: null, R: RP } }
function pulso(c, I) { const { b } = B.crear(c, false), ts = []; b.onSpike((n, x) => ts.push(x))
  for (let q = 0; q < 8000; q++) { b.setCurrent(0, IH); b.run(1) } const t0 = b.t; let sm = 0, sa = 0, na = 0
  for (let q = 0; q < 3000; q++) { b.setCurrent(0, IH + I); b.run(1); sm += b.v(0) / 3000; if (q >= 450 && q < 2900) { sa += b.v(0); na++ } }
  return { sp: ts.filter(x => x >= t0).map(x => (x - t0) / 1000), media: sm, meseta: sa / na } }
const SAL_I = __dirname + '/resultados/seki_fig2_corrientes.json'
console.log(`A CON SEKI FIG. 2 D4 (${MODO}) · ${new Date().toISOString()} · motor sha256 ${SHA} · figura ${JSON.parse(fs.readFileSync(FIG, 'utf8')).hora_lectura} · F Vi ${cfg.fvi ?? 'motor'} ki ${cfg.fki ?? 'motor'} ka ${cfg.fka} · C ${JSON.stringify(cfg.adapt.C || {})} · umbral ${cfg.umbral} · sin ruido`)
if (MODO === 'corrientes') {
  const pts = D4.lleno.map(p => Math.round(p.V_mV)), out = []
  for (const V of pts) { const obj = V - CORR; let I = 0
    if (V > -50) { let a = 0, z = 150; for (let k = 0; k < 28; k++) { const m = (a + z) / 2; if (pulso(celda(null, cfg.umbral + 1000), m).meseta < obj) a = m; else z = m } I = (a + z) / 2 }
    const chk = pulso(celda(null, cfg.umbral + 1000), I).meseta; out.push({ V_eje: V, objetivo: obj, I_pA: I, meseta: chk }); console.log(`  ${V} mV (modelo ${obj.toFixed(1)}) → ${I.toFixed(2)} pA (meseta ${chk.toFixed(2)})`) }
  fs.writeFileSync(SAL_I, JSON.stringify({ fecha: new Date().toISOString(), sha256: SHA, Rpasiva: RP, partida: -50 - CORR, puntos: out }, null, 1))
} else {
  const P = JSON.parse(fs.readFileSync(SAL_I, 'utf8')).puntos, MALLA = (env.MALLA || env.A || '').split(',').filter(Boolean).map(Number)
  for (const A of MALLA) {
    const sal = __dirname + `/resultados/calA_seki_${cfg.etiqueta || 'x'}_a${A}.json`, prev = fs.existsSync(sal) ? JSON.parse(fs.readFileSync(sal, 'utf8')) : { fecha: new Date().toISOString(), sha256: SHA, cfg: { ...cfg, ans: A }, A }
    if (MODO === 'cal') {
      // Lectura (a) BASE (v4): corriente de la meseta sin disparos (común). Lectura (b) MEDIA DEL TRAZO (v3): para esta A, la corriente que deja el potencial
      // medio del trazo de 3 s (con disparos) en V_eje − 13,8 (bisección, 16 pasos en 0–150 pA). Se imprime solo la inicial y la diferencia media − meseta.
      const fiDe = o => { const t1 = o.sp[0]; return t1 === undefined ? 0 : o.sp.filter(t => t >= t1 && t < t1 + 0.2).length / 0.2 }
      const ra = P.map(p => { const o = pulso(celda(A), p.I_pA); return { V_eje: p.V_eje, I: p.I_pA, fi: fiDe(o), dif: o.media - p.meseta } })
      const rb = P.map(p => { if (p.V_eje <= -50) return { V_eje: p.V_eje, I: 0, fi: fiDe(pulso(celda(A), 0)), dif: 0 }
        let a = 0, z = 150; for (let k = 0; k < 16; k++) { const m = (a + z) / 2; if (pulso(celda(A), m).media < p.objetivo) a = m; else z = m }
        const I = (a + z) / 2, o = pulso(celda(A), I); return { V_eje: p.V_eje, I, fi: fiDe(o), media: o.media } })
      prev.inicial_base = ra; prev.inicial_media = rb
      console.log(`  A ${A} nS · (a) base: inicial (Hz) ${ra.map(x => x.fi.toFixed(0)).join(' · ')} · media del trazo − meseta (mV) ${ra.map(x => x.dif.toFixed(1)).join(' · ')}`)
      console.log(`  A ${A} nS · (b) media del trazo: corriente (pA) ${rb.map(x => x.I.toFixed(1)).join(' · ')} · inicial (Hz) ${rb.map(x => x.fi.toFixed(0)).join(' · ')}`)
    } else {
      const r = P.filter(p => p.V_eje >= -25).map(p => { const o = pulso(celda(A), p.I_pA); return { V_eje: p.V_eje, I: p.I_pA, ft: o.sp.filter(t => t >= 2.0 && t < 2.2).length / 0.2 } })
      prev.tardia = r; console.log(`  A ${A} nS · tardía (Hz) en ${r.map(x => x.V_eje).join('/')}: ${r.map(x => x.ft.toFixed(0)).join(' · ')}`)
    }
    fs.writeFileSync(sal, JSON.stringify(prev, null, 1))
  }
}
