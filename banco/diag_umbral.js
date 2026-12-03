// DIAGNÓSTICO D-1 de la ronda 4 (PLAN §11.4; reglas banco/examen/reglas/20261122-004810-banco-diagnosticos-ronda4.md). NO puntúa. Banco, 22/11/2026.
// Umbral efectivo θ(t) = base + F + C (el que usa el motor: b.grabar → umbral) frente al voltaje de la ZONA y del soma, en el protocolo de la Fig. 3C
// (fuga del sello, escalón de 6,0 s). Corrida REAL (umbral de verdad) y CONTRAFACTUAL sin disparos (base + 1000): F se graba tal cual; C absoluta también;
// C de uso se RECALCULA con las ecuaciones del motor (su curva está centrada en base − 5·(c − 1)) y se valida contra la C grabada en la corrida real.
// SOLO DESCRIPTIVO (PLAN §11.5, revisión 14): no calcula «cuánto falta» para no disparar hasta 0,17 s ni con el soma a −17,6 (gastaría D7 y D11).
// Uso: turno.sh banco/diag_umbral.js CONFIG=banco/config_corregido.json UMBRAL=-42 [CVAR=absoluta] [ANS=…] SIG=5.54 TAUI=40 [SEMILLAS=5] ETIQUETA=…
const fs = require('fs'), B = require('./banco_full.js')
const cfg = { ...B.leerConfig(), d17: 0, post: 0 }; cfg.dur = cfg.dur || 6000
const NS = process.env.SEMILLAS ? +process.env.SEMILLAS : 5, SHA = B.sha(cfg.motor), SUB = 20 /* pasos de 0,05 ms por ms */
function azar(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
// Una tirada con el mismo protocolo y el mismo orden de llamadas al azar que banco_full.corre; graba cada paso (para recalcular C) y devuelve cada ms.
function tirada(c, semilla, sig) {
  const { b } = B.crear(c, true), FUGA = B.sello(c, b)
  const u = azar(semilla * 7919), gau = () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()), a = Math.exp(-1 / c.taui), bb = Math.sqrt(1 - a * a)
  let paso = 0, eta = sig * gau(); const ts = []; b.onSpike((n, x) => ts.push(x)); b.grabar(0, 1)
  const ms = () => { eta = a * eta + sig * bb * gau(); b.setCurrent(0, paso + eta + 1000 * (0 - b.v(0)) / FUGA); b.run(1) }
  for (let q = 0; q < c.pre; q++) ms()
  const t0 = b.t; paso = c.paso
  for (let q = 0; q < c.dur; q++) ms()
  const g = b.grabacion(); b.grabar(-1)
  return { g, t0, sp: ts.map(x => (x - t0) / 1000), info: b.rTotal ? b.rTotal(0) : null }
}
// C de uso recalculada (mismas ecuaciones que el motor: relaxC con el voltaje medio del paso, entrada τ tauEntrada, salida τ 230/5100, fracción 0,8, ka 5, k 5)
function cDeUso(g, base, ad) {
  const c = ad.C.c[0], tEnt = ad.C.tauEntrada ? ad.C.tauEntrada[0] ?? ad.C.tauEntrada : 0, dt = 0.05, k = 5, ka = ad.C.ka ?? 5, tCf = 230, tCs = 5100, fr = 0.8
  const vH = base - 5 * (c - 1), s = v => 1 / (1 + Math.exp((v - vH) / k)), sR = s(cfg.V0), en = tEnt ? Math.exp(-dt / tEnt) : 0, ef = Math.exp(-dt / tCf), es = Math.exp(-dt / tCs)
  let Sf = 1, Ss = 1, va = cfg.V0; const out = new Float64Array(g.cercana.length)
  for (let k2 = 0; k2 < g.cercana.length; k2++) { const v = g.cercana[k2], um = (va + v) / 2, r = Math.min(1 / sR, s(um) / sR)
    Sf = r + (Sf - r) * (tEnt && r < Sf ? en : ef); Ss = r + (Ss - r) * (tEnt && r < Ss ? en : es); va = v; out[k2] = -ka * Math.log(Math.max(1e-6, fr * Sf + (1 - fr) * Ss)) }
  return out
}
const media = (x, a, z, T) => { let s = 0, n = 0; for (let k = 0; k < x.length; k++) if (T[k] >= a && T[k] < z) { s += x[k]; n++ } return n ? s / n : NaN }
const res = { fecha: new Date().toISOString(), sha256: SHA, cfg, casos: [] }
console.log(`DIAGNÓSTICO D-1 (umbral efectivo) · ${res.fecha} · motor sha256 ${SHA} · C ${cfg.cvar} · umbral base ${cfg.umbral} · A ${cfg.ans} · escalón ${cfg.paso} pA, ${cfg.dur / 1000} s · ruido ${cfg.sig} pA / ${cfg.taui} ms · ${NS} semillas`)
function parC() { // reconstruye las piezas que pasa banco_full.crear al motor (sin crear el cerebro dos veces)
  const fs3 = require('fs'), zlib = require('zlib'), { leerAdapt } = require(cfg.motor), r = zlib.gunzipSync(fs3.readFileSync('~/jarvis-hud/lab/motor/adapt-fusion.bin.gz'))
  const AD = leerAdapt(r.buffer.slice(r.byteOffset, r.byteOffset + r.length)), o = {}; for (const k of Object.keys(AD.C)) o[k] = AD.C[k] && AD.C[k].length ? [AD.C[k][cfg.neurona]] : AD.C[k]
  if (cfg.cc != null) o.c = [cfg.cc]; return { C: o }
}
const AD = parC()
for (const [nombre, sig, ns] of [['sin ruido', 0, 1], ['con ruido', cfg.sig, NS]]) {
  for (let s = 1; s <= ns; s++) {
    const R = tirada({ ...cfg, sig }, s, sig), CF = tirada({ ...cfg, umbral: cfg.umbral + 1000, sig }, s, sig)
    const T = R.g.t.map(x => (x - R.t0) / 1000), Tc = CF.g.t.map(x => (x - CF.t0) / 1000)
    // θ contrafactual con la base de verdad: base + F (grabada) + C (grabada si absoluta; recalculada si de uso)
    const cUso = cfg.cvar === 'uso' ? cDeUso(CF.g, cfg.umbral, AD) : null
    const thCF = CF.g.subeF.map((f, k) => cfg.umbral + f + (cUso ? cUso[k] : CF.g.subeC[k]))
    // validación de la C recalculada: con la corrida real antes de su primer disparo
    let errC = NaN; if (cUso) { const cR = cDeUso(R.g, cfg.umbral, AD), t1 = R.sp.length ? R.sp[0] : 99; errC = 0; for (let k = 0; k < T.length; k++) { if (T[k] >= t1) break; errC = Math.max(errC, Math.abs(cR[k] - R.g.subeC[k])) } }
    const at = t => { let b2 = 0; for (let k = 1; k < Tc.length; k++) if (Math.abs(Tc[k] - t) < Math.abs(Tc[b2] - t)) b2 = k; return { th: thCF[b2], F: CF.g.subeF[b2], C: cUso ? cUso[b2] : CF.g.subeC[b2], v: CF.g.cercana[b2], soma: CF.g.soma[b2] } }
    const p1 = R.sp.filter(x => x >= 0)[0], k1 = p1 === undefined ? -1 : T.findIndex(x => x >= p1 - 1e-9)
    const caso = { nombre, semilla: s, primer: p1 ?? null, enPrimer: k1 >= 0 ? { th: R.g.umbral[Math.max(0, k1 - 1)], v: R.g.cercana[Math.max(0, k1 - 1)] } : null, disparos: R.sp.filter(x => x >= 0 && x <= cfg.dur / 1000).length,
      antes: { th: media(thCF, -1, 0, Tc), F: media(CF.g.subeF, -1, 0, Tc), C: media(cUso ? Array.from(cUso) : CF.g.subeC, -1, 0, Tc), v: media(CF.g.cercana, -1, 0, Tc) },
      a005: at(0.05), a017: at(0.17), a03: at(0.3), a143: at(1.43), meseta: { th: media(thCF, 0.3, 5.5, Tc), v: media(CF.g.cercana, 0.3, 5.5, Tc) }, errC_validacion: errC }
    res.casos.push(caso)
    const fm = x => (x === null || x === undefined || isNaN(x)) ? '—' : (+x).toFixed(2)
    console.log(`\n[${nombre}, semilla ${s}] corrida real: ${caso.disparos} disparos; primero a ${fm(p1)} s (θ ${fm(caso.enPrimer?.th)}, zona ${fm(caso.enPrimer?.v)} mV justo antes)`)
    console.log(`  contrafactual sin disparos · θ = base ${cfg.umbral} + F + C:`)
    for (const [et, o] of [['antes (−1…0 s)', caso.antes], ['0,05 s', caso.a005], ['0,17 s', caso.a017], ['0,30 s', caso.a03], ['1,43 s', caso.a143]]) console.log(`    ${et.padEnd(15)} θ ${fm(o.th)} (F ${fm(o.F)}, C ${fm(o.C)}) · zona ${fm(o.v)}${o.soma !== undefined ? ' · soma ' + fm(o.soma) : ''}`)
    console.log(`    meseta 0,3–5,5 s: θ medio ${fm(caso.meseta.th)} · zona media ${fm(caso.meseta.v)}`)
    if (cUso) console.log(`  validación de la C de uso recalculada (corrida real, antes del 1.er disparo): error máx. ${errC.toExponential(2)} mV`)
  }
}
fs.mkdirSync(__dirname + '/resultados', { recursive: true })
fs.writeFileSync(__dirname + `/resultados/diag_umbral_${cfg.etiqueta || (cfg.cvar + '_u' + (-cfg.umbral))}.json`, JSON.stringify(res, null, 1))
