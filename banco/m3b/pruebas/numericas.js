// banco/m3b/pruebas/numericas.js — PRUEBAS NUMÉRICAS DE UN MODELO (misión 3 bis, 0.6; técnico, 04/12/2026; roles/tecnico.md).
// MONTAJE, no examen: estímulos deterministas inventados para probar la integración, no protocolos de los bloques B, S, N, A, R.
//   1. DERIVA EN REPOSO: 10 s sin ninguna entrada. Pendiente del voltaje (recta por mínimos cuadrados) en los últimos 5 s, voltaje al
//      empezar y al acabar, y disparos (los disparos espontáneos se informan: son del modelo, no un fallo numérico).
//      Pasa si |pendiente| < 0,01 mV/s, o si el modelo dispara solo (entonces se dice y la deriva no se puede medir así).
//   2. PASO A LA MITAD: el mismo estímulo con (dt, dtSub del modelo) y (dt/2, dtSub/2). Estímulo: 0,3 s sin nada, escalón de I1 pA 0,5 s,
//      rampa de 0 a I2 pA en 1 s y 0,3 s sin nada. Se comparan: nº de disparos, desfase de los disparos emparejados (mediana y máximo) y la
//      diferencia cuadrática media del voltaje en la rejilla de 1 ms, fuera de ±3 ms de cualquier disparo.
//      Pasa si |Δ disparos| ≤ max(1, 5 %), mediana del desfase < 1 ms y diferencia cuadrática media < 0,5 mV.
//   I1 e I2 (por defecto 30 y 120 pA) se pueden cambiar con I1_PA e I2_PA: son de montaje, no de la célula.
// Uso: banco/turno.sh banco/m3b/pruebas/numericas.js MODELO=modelos/<x> PARTE=andamiaje TIPO=montaje LOCAL=1
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), AI = require(path.join(EQ, 'banco', 'm3b', 'aislada.js'))
const env = process.env, m = C.cargarModelo(env.MODELO), I1 = +(env.I1_PA || 30), I2 = +(env.I2_PA || 120), S = 9100
const t0 = process.cpuUsage()
// 1. deriva en reposo
const rep = AI.simular({ modelo: m, protocolo: { nombre: 'reposo_10s', bloque: 'andamiaje', dt: 0.1, grabar_cada_ms: 1, tramos: [{ ms: 10000 }] }, semilla: S })
const v = rep.resultado[0].v, ult = v.slice(5000)
const pend = (() => { const n = ult.length, mx = (n - 1) / 2, my = ult.reduce((a, b) => a + b, 0) / n; let sxy = 0, sxx = 0; ult.forEach((y, i) => { sxy += (i - mx) * (y - my); sxx += (i - mx) ** 2 }); return sxy / sxx * 1000 })()
const dReposo = rep.resultado[0].disparos.length
const deriva = { v_inicio_mV: v[0], v_1s_mV: v[999], v_fin_mV: v[v.length - 1], pendiente_ult5s_mV_por_s: pend, disparos_10s: dReposo,
  pasa: Math.abs(pend) < 0.01 || dReposo > 0, nota: dReposo > 0 ? 'dispara sin entrada: la deriva no se mide así (se informa)' : null }
// 2. paso a la mitad
// PULSO_PA (opcional, 04/12): en vez del escalón y la rampa, 10 pulsos de 2 ms de PULSO_PA pA cada 100 ms (para modelos que solo dan un
// disparo con corriente sostenida porque se bloquean por despolarización: así la prueba tiene disparos que comparar)
const PULSO = env.PULSO_PA ? +env.PULSO_PA : null
const tramos = (dt) => { if (PULSO !== null) { const T = [{ ms: 300 }]; for (let q = 0; q < 10; q++) T.push({ ms: 2, Iel: PULSO }, { ms: 98 }); T.push({ ms: 300 }); return T }
  const T = [{ ms: 300 }, { ms: 500, Iel: I1 }]; const n = Math.round(1000 / 1); for (let q = 0; q < n; q++) T.push({ ms: 1, Iel: I2 * (q + 0.5) / n }); T.push({ ms: 300 }); return T }
const sub0 = rep.describir.subpaso_ms ?? null
const a = AI.simular({ modelo: m, protocolo: { nombre: 'dt', bloque: 'andamiaje', dt: 0.1, dtSub: null, grabar_cada_ms: 1, tramos: tramos(0.1) }, semilla: S })
const b = AI.simular({ modelo: m, protocolo: { nombre: 'dt_mitad', bloque: 'andamiaje', dt: 0.05, dtSub: sub0 ? sub0 / 2 : null, grabar_cada_ms: 1, tramos: tramos(0.05) }, semilla: S })
const da = a.resultado[0].disparos_exactos || a.resultado[0].disparos, db = b.resultado[0].disparos_exactos || b.resultado[0].disparos
const des = []; { let j = 0; for (const t of da) { while (j < db.length - 1 && Math.abs(db[j + 1] - t) < Math.abs(db[j] - t)) j++; if (db.length) des.push(Math.abs(db[j] - t)) } }
const med = x => { if (!x.length) return 0; const s = [...x].sort((p, q) => p - q); return s[Math.floor(s.length / 2)] }
const cerca = new Uint8Array(a.resultado[0].v.length); for (const t of [...da, ...db]) for (let q = Math.max(0, Math.floor(t) - 3); q <= Math.min(cerca.length - 1, Math.ceil(t) + 3); q++) cerca[q] = 1
let s2 = 0, nn = 0; a.resultado[0].v.forEach((x, q) => { if (!cerca[q] && q < b.resultado[0].v.length) { s2 += (x - b.resultado[0].v[q]) ** 2; nn++ } })
const rms = Math.sqrt(s2 / Math.max(1, nn)), dD = Math.abs(da.length - db.length)
const mitad = { dt_ms: [0.1, 0.05], dtSub_ms: [sub0, sub0 ? sub0 / 2 : null], I1_pA: I1, I2_pA: I2, pulso_pA: PULSO, disparos: [da.length, db.length], desfase_mediana_ms: med(des),
  desfase_max_ms: des.length ? Math.max(...des) : 0, rms_v_fuera_disparos_mV: rms, puntos_rms: nn,
  pasa: dD <= Math.max(1, Math.ceil(0.05 * Math.max(da.length, db.length))) && med(des) < 1 && rms < 0.5 }
const cpu = process.cpuUsage(t0)
const res = { prueba: 'numericas', modelo: m.info.nombre, modelo_info: m.info, describir: rep.describir, deriva, paso_mitad: mitad, pasa: deriva.pasa && mitad.pasa, segundos_cpu: (cpu.user + cpu.system) / 1e6,
  trazas: { reposo_1ms: v, dt_1ms: a.resultado[0].v, dt_mitad_1ms: b.resultado[0].v, disparos_dt: da, disparos_dt_mitad: db } }
const etq = HU.anotar(res, { enNombre: ['MODELO'] })
const nom = `numericas_${m.info.nombre}${etq}_${env.CORRIDA || Date.now()}.json`
fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res))
console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelo: m.info.carpeta, corridas_aisladas: 3, maquina: res.huella.maquina }))
console.log('ESCRITO m3b/' + nom + ' ' + JSON.stringify({ deriva: deriva.pasa, paso_mitad: mitad.pasa }))
