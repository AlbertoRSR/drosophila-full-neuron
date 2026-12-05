// banco/m3b/pruebas/diag_red.js — DIAGNÓSTICO: ¿le llega el olor a la Full por el contrato? (técnico, 04/12/2026; encargo del director). MONTAJE.
// Para cada modelo (MODELOS=a,b,…) corre la copia de la red con 2 s de asentar + 2 s de reposo + 1 s de olor (OLOR_HZ extra, por defecto 200)
// y REGISTRA, en la primera Full, lo que el banco le pasa en cada paso (ent): suma de las 3 corrientes excitadoras exc (pA al empezar el paso),
// la inhibición en corriente (inhI), la conductancia inhibidora total (Σ g de cond, nS), Igap e Iel; y el voltaje v() y los disparos.
// Da medias por tramo (reposo / olor). Con TRAZA=1 guarda además la traza cada ms de la primera Full (v soma, v ramas, exc, g inhibidora). full-v3 entra por el contrato (igual bit a bit que su gancho propio: banco/m3b/pruebas/igualdad_v3.js).
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), R = require(path.join(EQ, 'banco', 'm3b', 'red.js'))
const env = process.env, S = +(env.SEMILLA || 9501), OL = +(env.OLOR_HZ || 200), mods = (env.MODELOS || 'ejemplo,full-v3').split(',')
const res = { prueba: 'diag_red', semilla: S, olor_extra_Hz: OL, modelos: {} }
for (const nm of mods) {
  const m = C.cargarModelo('modelos/' + nm), orig = m.mod.crearPoblacion.bind(m.mod), acc = { reposo: null, olor: null }
  let t = 0, tramo = 'asentar'
  const traza = env.TRAZA === '1' ? { t_ms: [], v_soma_mV: [], v_ramas_mV: [], exc_pA: [], g_inh_nS: [] } : null
  const nuevo = () => ({ pasos: 0, exc: 0, excMax: 0, inhI: 0, gInh: 0, Igap: 0, Iel: 0, v: 0, disparos: 0 })
  acc.reposo = nuevo(); acc.olor = nuevo()
  const mod = { ...m.mod, crearPoblacion(idx, par, opc) {
    const pob = orig(idx, par, opc), c = pob.neus[0], p0 = c.paso.bind(c)
    c.paso = ent => {
      const k = p0(ent); t += opc.dt; tramo = t <= 2000 ? 'asentar' : t <= 4000 ? 'reposo' : 'olor'
      const a = acc[tramo]
      if (traza && Math.abs(t - Math.round(t)) < 1e-6) { let e = 0; for (const x of (ent.exc || [])) e += x; let g = 0; for (let q = 0; q < (ent.nCond || 0); q++) g += ent.cond[3 * q]
        traza.t_ms.push(Math.round(t)); traza.v_soma_mV.push(+c.v().toFixed(3)); traza.v_ramas_mV.push(+c.vRamas().toFixed(3)); traza.exc_pA.push(+e.toFixed(2)); traza.g_inh_nS.push(+g.toFixed(3)) }
      if (a) { let e = 0; for (const x of (ent.exc || [])) e += x; let g = 0; for (let q = 0; q < (ent.nCond || 0); q++) g += ent.cond[3 * q]
        a.pasos++; a.exc += e; a.excMax = Math.max(a.excMax, e); a.inhI += ent.inhI || 0; a.gInh += g; a.Igap += ent.Igap || 0; a.Iel += ent.Iel || 0; a.v += c.v(); a.disparos += k }
      return k }
    return pob } }
  const w0 = Date.now()
  const r = R.simularRed({ modelo: { ...m, mod }, semilla: S, bloque: 'andamiaje', grabarV: false,
    tramos: [{ ms: 2000, etiqueta: 'asentar' }, { ms: 2000, etiqueta: 'reposo' }, { ms: 1000, etiqueta: 'olor', serie: 'X4', olor_extra_Hz: OL }] })
  const fin = a => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, k === 'pasos' || k === 'disparos' || k === 'excMax' ? v : +(v / Math.max(1, a.pasos)).toFixed(4)]))
  res.modelos[nm] = { primera_full: r.full[0].indice_cerebro, reposo: fin(acc.reposo), olor: fin(acc.olor),
    traza_primera_full_1ms: traza, disparos_primera_full_ms: r.full[0].ts, disparos_4_full: r.full.map(f => ({ reposo: f.ts.filter(x => x > 2000 && x <= 4000).length, olor: f.ts.filter(x => x > 4000).length })), segundos: (Date.now() - w0) / 1000 }
  console.error(nm, JSON.stringify(res.modelos[nm]))
}
const etq = HU.anotar(res, { enNombre: ['MODELOS', 'SEMILLA', 'OLOR_HZ'] }), nom = `diag_red_s${S}${etq}_${env.CORRIDA || Date.now()}.json`
fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelos: mods, maquina: res.huella.maquina }))
console.log('ESCRITO m3b/' + nom)
