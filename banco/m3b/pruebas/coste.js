// banco/m3b/pruebas/coste.js — PRUEBA FIJA DE COSTE DE UN MODELO (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5.3). No decide el torneo.
// N = 20 células del modelo, aisladas, 1 s simulado con el ruido de conductancia del banco (el mismo para todos los modelos: ge ~ OU(1; 0,5 nS),
// gi ~ OU(2; 0,8 nS), τ 3 ms, Ee 0, Ei −75 mV) y 20 pA en el electrodo; dt 0,1 ms y el subpaso del modelo. Mide: segundos de cálculo (CPU del
// proceso) por célula y por segundo simulado; memoria: RSS antes de crear las células, después y máxima (MB), y MB por célula.
// Es montaje: no es un protocolo del examen ni mira ningún dato. Para comparar costes entre modelos, en la MISMA máquina (va en la huella).
// Uso: banco/turno.sh banco/m3b/pruebas/coste.js MODELO=modelos/<x> SEMILLA=9101 PARTE=andamiaje TIPO=montaje LOCAL=1
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const HU = require(path.join(EQ, 'banco', 'huella.js'))
const C = require(path.join(EQ, 'banco', 'm3b', 'contrato.js')), AI = require(path.join(EQ, 'banco', 'm3b', 'aislada.js'))
const env = process.env, S = +(env.SEMILLA || 9101), N = 20, m = C.cargarModelo(env.MODELO)
if (S >= 121 && S <= 140) throw new Error('coste: las semillas 121–140 son del torneo')
const mb = () => process.memoryUsage().rss / 1048576
const rss0 = mb(); let rssMax = rss0, rssCel = null
const P = { nombre: 'coste', bloque: 'andamiaje', dt: 0.1, celulas: Array.from({ length: N }, () => ({ indice_cerebro: 7178, tipo: 'lLN2F_b' })), grabar_cada_ms: 1000,
  tramos: [{ ms: 1000, Iel: 20, ruido: { mediaE: 1, sigmaE: 0.5, mediaI: 2, sigmaI: 0.8, tau_ms: 3, Ee: 0, Ei: -75 } }] }
const c0 = process.cpuUsage(), w0 = Date.now()
const r = AI.simular({ modelo: m, protocolo: P, semilla: S, alPaso: (t) => { if (rssCel === null) rssCel = mb(); if (Math.round(t * 10) % 1000 === 0) rssMax = Math.max(rssMax, mb()) } })
const c = process.cpuUsage(c0), seg = (c.user + c.system) / 1e6
rssMax = Math.max(rssMax, mb(), rssCel ?? 0)
const res = { prueba: 'coste', modelo: m.info.nombre, modelo_info: m.info, celulas: N, simulado_s: 1, dt_ms: 0.1, subpaso_ms: r.describir.subpaso_ms ?? null,
  s_calculo_por_celula_y_s_simulado: seg / N / 1, segundos_cpu: seg, segundos_reloj: (Date.now() - w0) / 1000,
  memoria_MB: { antes: +rss0.toFixed(1), con_celulas: rssCel === null ? null : +rssCel.toFixed(1), maxima: +rssMax.toFixed(1), por_celula: rssCel === null ? null : +((rssCel - rss0) / N).toFixed(2) },
  disparos_por_celula: r.resultado.map(x => x.disparos.length), nota: 'incluye crear las células; la memoria del proceso es la de Node con las tablas que cargue el modelo' }
const etq = HU.anotar(res, { enNombre: ['MODELO', 'SEMILLA'] })
const nom = `coste_${m.info.nombre}_s${S}${etq}_${env.CORRIDA || Date.now()}.json`
fs.mkdirSync(path.join(EQ, 'banco', 'resultados', 'm3b'), { recursive: true }); fs.writeFileSync(path.join(EQ, 'banco', 'resultados', 'm3b', nom), JSON.stringify(res, null, 1))
console.log('MANIFIESTO ' + JSON.stringify({ semillas: [S], modelo: m.info.carpeta, maquina: res.huella.maquina }))
console.log('ESCRITO m3b/' + nom + ' ' + res.s_calculo_por_celula_y_s_simulado.toFixed(4) + ' s/(célula·s) ' + JSON.stringify(res.memoria_MB))
