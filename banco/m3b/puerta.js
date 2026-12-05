// banco/m3b/puerta.js — PUERTA DE LA COMPROBACIÓN (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §3 Fase 2 y §4.3; roles/tecnico.md).
// «La puntuación de comprobación NO se ejecuta sobre un candidato hasta la Fase 3 (el técnico lo impide en el código).» Reglas:
//   1. Un protocolo de COMPROBACIÓN (bloques B, S, N, A, R de MISION §2.3) solo corre con el examen CONGELADO: banco/m3b/examen-3b.json
//      existe (lo escribe `node banco/m3b/congelar.js examen` al poner la etiqueta examen-3b) y todos sus archivos tienen todavía la misma sha256.
//   2. Sobre un CANDIDATO (todo lo que no sea control: full-v3, ln-generica), además: FASE=3 en el entorno y la ORDEN de la Fase 3
//      (banco/m3b/ORDEN-FASE3.json, la escribe el director tras el «OK REVISOR» de los candidatos) que nombra a ese candidato y a esta máquina.
//   3. Las semillas de comprobación 121–140 (MISION §4.8) solo se usan con lo mismo que en 2 (FASE=3 y la orden), para cualquier modelo.
// Funciona también en el espejo del PC y de servercasa (sin git): solo lee archivos sincronizados (.json y .js de banco/).
// Uso en cada protocolo: const PU = require('banco/m3b/puerta.js'); PU.exigir({ bloque: 'B', semillas: [s], modelo: m.info })  (lanza si no se puede)
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const EQ = path.join(__dirname, '..', '..')
const BLOQUES_COMPROBACION = new Set(['B', 'S', 'N', 'A', 'R'])
const CONTROLES = new Set(['full-v3', 'ln-generica'])
const SEMILLAS_COMPROBACION = Array.from({ length: 20 }, (_, k) => 121 + k)
const esSemillaComprobacion = s => Number.isInteger(+s) && +s >= 121 && +s <= 140
const shaArchivo = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const leerJson = f => JSON.parse(fs.readFileSync(f, 'utf8'))

/** ¿Está congelado (etiqueta + archivo de huellas) y sin cambios? que = 'examen' | 'banco'. Devuelve { ok, motivo, congelado }. */
function congelado(que, raiz = EQ) {
  const f = path.join(raiz, 'banco', 'm3b', `${que}-3b.json`)
  if (!fs.existsSync(f)) return { ok: false, motivo: `${que} sin congelar: falta banco/m3b/${que}-3b.json (node banco/m3b/congelar.js ${que})` }
  const c = leerJson(f), distintos = []
  // En el espejo del PC y de servercasa solo se copian .js, .json, .npy, .gz, .txt, .csv, .mjs y .cjs (remoto/puente_pc.py, EXT): allí los
  // demás (.md, .py) no existen ni los carga la corrida, y no se comprueban (técnico, 04/12, Fase 1: fallaban todas las corridas en la cola).
  const enEspejo = !!process.env.LAB_ESPEJO, EXT = ['.js', '.json', '.npy', '.gz', '.txt', '.csv', '.mjs', '.cjs']
  for (const [rel, sh] of Object.entries(c.archivos || {})) {
    if (enEspejo && !EXT.includes(path.extname(rel))) continue
    const p = path.join(raiz, rel)
    if (!fs.existsSync(p)) distintos.push(rel + ' (no existe)'); else if (shaArchivo(p) !== sh) distintos.push(rel)
  }
  if (!Object.keys(c.archivos || {}).length) return { ok: false, motivo: `banco/m3b/${que}-3b.json sin archivos` }
  return distintos.length ? { ok: false, motivo: `${que}-3b cambiado desde que se congeló (${c.etiqueta || '?'}): ${distintos.slice(0, 5).join(', ')}`, congelado: c } : { ok: true, congelado: c }
}

/** La orden de la Fase 3 (si existe), con sus comprobaciones de forma. */
function orden(raiz = EQ) {
  const f = path.join(raiz, 'banco', 'm3b', 'ORDEN-FASE3.json')
  if (!fs.existsSync(f)) return null
  const o = leerJson(f)
  for (const k of ['ok_revisor', 'candidatos', 'maquina', 'firmado', 'fecha']) if (o[k] == null) throw new Error(`puerta: ORDEN-FASE3.json sin «${k}»`)
  return o
}

/** Comprueba si se puede correr. bloque: 'B'|'S'|'N'|'A'|'R' (comprobación) o cualquier otro texto (ajuste, andamiaje, montaje…).
 *  modelo: info de contrato.cargarModelo (nombre, control). maquina: la de banco/huella.js. env: process.env. Devuelve { ok, motivo }. */
function permitido({ bloque, semillas = [], modelo, maquina, env = process.env, raiz = EQ }) {
  const comp = BLOQUES_COMPROBACION.has(String(bloque)), conSemComp = semillas.some(esSemillaComprobacion)
  const esControl = !!(modelo && (modelo.control || CONTROLES.has(modelo.nombre)))
  if (!comp && !conSemComp) return { ok: true, motivo: 'no es comprobación' }
  if (conSemComp && !comp) return { ok: false, motivo: `las semillas 121–140 son solo para la comprobación del torneo (bloque «${bloque}»)` }
  const ex = congelado('examen', raiz)
  if (!ex.ok) return { ok: false, motivo: ex.motivo }
  if (esControl && !conSemComp) return { ok: true, motivo: 'control con el examen congelado (Fase 1)' }
  if (String(env.FASE) !== '3') return { ok: false, motivo: `bloque ${bloque} sobre ${modelo ? modelo.nombre : '?'}${conSemComp ? ' con semillas 121–140' : ''}: hace falta FASE=3` }
  const o = orden(raiz)
  if (!o) return { ok: false, motivo: 'FASE=3 sin orden: falta banco/m3b/ORDEN-FASE3.json (la escribe el director tras el OK REVISOR de los candidatos)' }
  if (!esControl && !o.candidatos.includes(modelo.carpeta) && !o.candidatos.includes(modelo.nombre)) return { ok: false, motivo: `${modelo.nombre} no está en la orden de la Fase 3` }
  if (maquina && o.maquina !== maquina) return { ok: false, motivo: `la orden de la Fase 3 es para ${o.maquina} y esto corre en ${maquina} (una sola máquina, MISION §3 Fase 3)` }
  if (o.examen_3b && ex.congelado && ex.congelado.commit && o.examen_3b !== ex.congelado.commit) return { ok: false, motivo: 'la orden no corresponde al examen congelado' }
  return { ok: true, motivo: 'Fase 3 con orden' }
}

/** Como permitido(), pero lanza un error si no se puede (para la cabecera de cada protocolo). */
function exigir(a) {
  const r = permitido(a)
  if (!r.ok) throw new Error('PUERTA DE LA COMPROBACIÓN: ' + r.motivo)
  return r
}

/** Etiqueta de las semillas para el nombre de los archivos (MISION §4.8). */
const tipoSemilla = s => (esSemillaComprobacion(s) ? 'comprobar' : 'elegir')

module.exports = { permitido, exigir, congelado, orden, tipoSemilla, esSemillaComprobacion, SEMILLAS_COMPROBACION, BLOQUES_COMPROBACION, CONTROLES }
