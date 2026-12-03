// motor2/pruebas/p_modulos.js (técnico, 23/11/2026; fase 3, regla v3 + adendas): ¿están bien montados los módulos de la fase 3 en la tabla v3?
//   (0) APAGADOS = v2b BIT A BIT: la tabla v3 sin activar módulos frente a la v2b (copia en pruebas/tabla_v2b_78240b19.json), con las mismas densidades
//       de prueba (g_Na, g_Kdr, A), 3 s con escalón y ruido: mismos disparos y voltajes bit a bit.
//   (1) M1 (A lenta): 10 cruces de disparo forzados → c_l y g/gmax = c_l/(c_l + K_l), con τ_l 2 s y K_l 1 (y K_l 2).
//   (2) M2 (Kv-D): densidad central (cuerpo 0,0049 nS/pF; zona 0,0555 × g_Na) y escalas; b2∞(−45) y τ_b2 135/400.
//   (3) M4 (B, KCNQ): g_B 0,125 y 0,25 nS en el cuerpo; el grupo de dos compuertas (0,5/0,5) responde a 0 mV con las dos τ (78,6 y 1665 ms).
//   (4) M1v: con la V½/pendiente por rellenar, la variante se niega a montar (MARCADOR).
'use strict'
const { F2, cabecera, sha, ou } = require('./comun.js'), path = require('path'), fs = require('fs')
cabecera('MÓDULOS fase 3'); let f = 0; const ok = (c, t) => { if (!c) f++; console.log(`  ${c ? '✓' : '✗'} ${t}`) }
const V2B = path.join(__dirname, 'tabla_v2b_78240b19.json'), T3 = F2.cargarTabla(), T2 = JSON.parse(fs.readFileSync(V2B, 'utf8'))   // V2B: copia de la v2b (los .bak no llegan al PC)
console.log(`  (v2b: ${sha(V2B).slice(0, 12)}…)`)
const llenar = T => { const Q = F2.variantePara(JSON.parse(JSON.stringify(T)), { P: 0 }); Q.uniones = [{ R_MOhm: 51 }, { nS: 1.5 }]; Object.assign(Q.densidades_nSporPF.siz, { para: 60, shab: 8, kca_A: 3 / 15.94 }); Object.assign(Q.densidades_nSporPF.cuerpo, { kca_A: 3 / 15.94 }); return Q }
const corre = (Q, ms = 3000) => { const S = F2.crearSola(Q, { dt: 0.05 }), n = ou(5, 80, 4.9), ts = [], vs = []; S.onSpike((i, t) => ts.push(t)); for (let q = 0; q < ms; q++) { S.setCurrent(0, (q > 300 ? 40 : 0) + n(1)); S.run(1); vs.push(S.v(0), S.vZona(0), S.v2(0)) } return { ts, vs } }
{ const a = corre(llenar(T2)), b = corre(llenar(T3)), ig = a.ts.length === b.ts.length && a.ts.every((t, k) => Object.is(t, b.ts[k])) && a.vs.every((v, k) => Object.is(v, b.vs[k]))
  ok(ig, `(0) módulos apagados: tabla v3 = v2b, ${a.ts.length} disparos y 3000 ms × 3 voltajes ${ig ? 'idénticos bit a bit' : 'DISTINTOS'}`) }
const celda = (canales, dens, extra = {}) => { const P = { compartimentos: [{ nombre: 'c', C_pF: 1 }], uniones: [], fuga: { tau_ms: 1e12, E_mV: 0 }, sitios: { electrodo: 'c', sinapsis: 'c', uniones: 'c', disparo: 'c' }, EK_mV: -90, ENa_mV: 45, canales, densidades_nS: { c: dens }, ...extra }
  return new F2.Neurona(F2.compilarModelo(P), { dt: 0.025 }) }
const fijar = (n, V, ms) => { n.fijo[0] = V; n.V[0] = V; for (let q = 0, m = Math.round(ms / n.h); q < m; q++) n.paso({}) }
for (const K of [1, 2]) { const Q = K === 2 ? F2.aplicarVariantes(T3, ['A_l_K2']) : T3, n = celda({ x: Q.canales.kca_Al }, { x: 1 }, { depositos: { calcioAl: Q.depositos.calcioAl } }); n.ponerEquilibrio([-60]); n.fijo[0] = -60; n.armado = true
  let c = 0; const tau = Q.depositos.calcioAl.tau_ms; for (let k = 0; k < 10; k++) { fijar(n, 0, 1); fijar(n, -60, 9); c = (c + 1) * Math.exp(-10 / tau) }
  const g = n.corrientes()['c.x'].abierto; ok(Math.abs(g - c / (K + c)) < 1e-3 && n.nCruces === 10, `(1) M1 A lenta (τ_l ${tau} ms, K_l ${K}): 10 cruces → c_l ${n.dep[0].toFixed(4)} (esperado ${c.toFixed(4)}), g/gmax ${g.toFixed(4)} (esperado ${(c / (K + c)).toFixed(4)})`) }
{ const Q0 = llenar(T3), gD = (vs) => { const M = F2.compilarModelo(F2.aplicarVariantes(Q0, vs)), z = M.inst.find(I => M.nom[I.k] === 'siz' && I.nombre === 'kvD'), c = M.inst.find(I => M.nom[I.k] === 'cuerpo' && I.nombre === 'kvD'), na = M.inst.find(I => M.nom[I.k] === 'siz' && I.nombre === 'para'); return [z ? z.g : 0, c ? c.g : 0, na.g] }
  const [z, c, na] = gD(['M2_kvD']), [z5, c5] = gD(['M2_kvD_x05']), [z2, c2] = gD(['M2_kvD_x2']), [z0, c0] = gD([])
  ok(Math.abs(z - 0.0555 * na) < 1e-9 && Math.abs(c - 0.0049 * 13.5) < 1e-9 && Math.abs(z5 - z / 2) < 1e-9 && Math.abs(z2 - 2 * z) < 1e-9 && Math.abs(c2 - 2 * c) < 1e-12 && Math.abs(c5 - c / 2) < 1e-12 && z0 === 0 && c0 === 0,
    `(2) M2 Kv-D: zona ${z.toFixed(4)} nS = 0,0555 × g_Na ${na.toFixed(2)}; cuerpo ${c.toFixed(5)} nS = 0,0049 × 13,5; ×0,5 y ×2 bien; sin variante, 0`)
  const g135 = F2.compilarCanal('x', T3.canales.kvD, { EK_mV: -90 }).gates[1], g400 = F2.compilarCanal('x', F2.aplicarVariantes(T3, ['M2_kvD_tau400']).canales.kvD, { EK_mV: -90 }).gates[1]
  ok(Math.abs(g135.inf(-45) - 1 / (1 + Math.exp(-0.8 / 1.5))) < 1e-12 && g135.tau(-45) === 135 && g400.tau(-45) === 400, `(2) M2 b2∞(−45) ${g135.inf(-45).toFixed(3)} (biólogo ≈ 0,63); τ_b2 ${g135.tau(-45)} / ${g400.tau(-45)} ms`) }
{ const Q0 = llenar(T3), gB = vs => { const M = F2.compilarModelo(F2.aplicarVariantes(Q0, vs)), I = M.inst.find(I => M.nom[I.k] === 'cuerpo' && I.nombre === 'kcnq'); return I ? I.g : 0 }
  ok(gB([]) === 0 && gB(['B_0125']) === 0.125 && gB(['B_025']) === 0.25, `(3) M4: g_B sin variante ${gB([])}, B_0125 → ${gB(['B_0125'])} nS, B_025 → ${gB(['B_025'])} nS`)
  const n = celda({ x: T3.canales.kcnq }, { x: 1 }); n.ponerEquilibrio([-80]); n.fijo[0] = 0; n.V[0] = 0; const y = []; for (let q = 0; q < 400; q++) { n.paso({}); n.paso({}); for (let r = 0; r < 38; r++) n.paso({}); y.push(n.corrientes()['c.x'].abierto) }
  const inf = 1 / (1 + Math.exp(-4.9 / 15.2)), a0 = 1 / (1 + Math.exp((-4.9 + 80) / 15.2)), t = q => (q + 1) * 40 * 0.025, esp = q => inf + (a0 - inf) * (0.5 * Math.exp(-t(q) / 78.6) + 0.5 * Math.exp(-t(q) / 1665))
  const err = Math.max(...y.map((v, q) => Math.abs(v - esp(q)))); ok(err < 1e-9, `(3) M4 grupo 0,5/0,5: apertura a 0 mV desde −80 = suma de dos exponenciales (78,6 y 1665 ms); error máx. ${err.toExponential(2)}`) }
{ let msg = ''; try { F2.compilarModelo(F2.aplicarVariantes(llenar(T3), ['M1v_Ar_voltaje'])) } catch (e) { msg = e.message } ok(/MARCADOR/.test(msg), `(4) M1v sin V½/pendiente: no monta («${msg}»)`) }
console.log(f ? `MODULOS_FALLA (${f})` : 'MODULOS_OK')
