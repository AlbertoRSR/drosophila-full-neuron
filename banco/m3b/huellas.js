// banco/m3b/huellas.js — ¿SE PUEDEN COMPARAR ESTOS RESULTADOS? (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5.2 y §2.5).
// «Una comparación = una sola máquina, comprobado por el código», y con las mismas opciones. Función reutilizable para elegir.js,
// juicio.js y cualquier tabla: recibe los JSON de resultados (con su «huella» de banco/huella.js) y comprueba que
//   1. todos llevan huella y «maquina», y es la MISMA máquina;
//   2. el mismo código del banco: las sha256 de los archivos de banco/ y motor2/ coinciden entre todos (los del modelo pueden cambiar:
//      es lo que se compara);
//   3. las mismas opciones: el entorno de cada corrida es igual salvo las variables que se declaran distintas a propósito
//      (por defecto: SEMILLA, SEMILLAS, CORRIDA, MODELO, CANDIDATO, TIPO, PARTE, VIA y las de la cola);
//   4. ninguno se ejecutó con código sin guardar del banco (sucio_al_ejecutar sin archivos de banco/ ni motor2/), salvo permitirSucio.
// Uso:
//   const HU = require('banco/m3b/huellas.js')
//   HU.exigirComparables(resultados, { distintas: ['SEMILLA', 'MODELO'] })     // lanza un error con TODOS los motivos si no se puede
//   HU.comparables(resultados, opc) → { ok, motivos: [...], maquina, opciones }
//   node banco/m3b/huellas.js archivo1.json archivo2.json …                  // lo mismo desde la terminal (código 0 si se puede, 1 si no)
'use strict'
const fs = require('fs'), path = require('path')
const POR_DEFECTO_DISTINTAS = ['SEMILLA', 'SEMILLAS', 'CORRIDA', 'MODELO', 'CANDIDATO', 'TIPO', 'PARTE', 'VIA', 'COLA_TOPE_S', 'LOCAL', 'SOLO_PC']
const ES_BANCO = r => /(^|\/)fly\/fusion\/ln\/equipo\/(banco|motor2|motor3|nucleo_v6|entrega\/full-v2)\//.test(r) || /^(banco|motor2|motor3|nucleo_v6|entrega\/full-v2)\//.test(r)

function comparables(resultados, { distintas = [], permitirSucio = false } = {}) {
  const motivos = [], dist = new Set([...POR_DEFECTO_DISTINTAS, ...distintas])
  if (!Array.isArray(resultados) || resultados.length < 2) return { ok: false, motivos: ['hacen falta al menos dos resultados'] }
  const hs = resultados.map((r, q) => { const h = r && r.huella; if (!h) motivos.push(`resultado ${q}: sin huella (banco/huella.js)`); return h || {} })
  // 1. máquina
  const maqs = hs.map(h => h.maquina || null)
  if (maqs.some(m => !m)) motivos.push(`sin «maquina» en la huella: ${maqs.map((m, q) => (m ? null : q)).filter(x => x !== null).join(', ')} (resultados de antes del 04/12 o fuera del banco)`)
  const unicas = [...new Set(maqs.filter(Boolean))]
  if (unicas.length > 1) motivos.push(`mezcla máquinas (${unicas.join(' y ')}): una comparación = una sola máquina (MISION §5.2)`)
  // 2. código del banco
  const codBanco = hs.map(h => Object.fromEntries(Object.entries({ ...(h.codigo || {}) }).filter(([r]) => ES_BANCO(r))))
  const todos = new Set(codBanco.flatMap(c => Object.keys(c)))
  for (const r of todos) {
    const vs = new Set(codBanco.map(c => c[r]).filter(Boolean))
    if (vs.size > 1) motivos.push(`código del banco distinto entre resultados: ${r}`)
  }
  // 3. opciones
  const ent = hs.map(h => h.entorno || {}), claves = new Set(ent.flatMap(e => Object.keys(e)))
  const opciones = {}
  for (const k of [...claves].sort()) {
    if (dist.has(k)) continue
    const vs = new Set(ent.map(e => (k in e ? String(e[k]) : '«sin la variable»')))
    if (vs.size > 1) motivos.push(`opción distinta entre resultados: ${k} = ${[...vs].join(' | ')}`); else opciones[k] = [...vs][0]
  }
  const nodes = new Set(hs.map(h => h.node).filter(Boolean))
  if (nodes.size > 1) motivos.push(`versiones de Node distintas: ${[...nodes].join(', ')}`)
  // 4. código sin guardar
  const esCodigo = f => /\.(js|mjs|cjs|py|sh|json)$/.test(f) && !/^banco\/(manifiestos|resultados|registros)\//.test(f) && (ES_BANCO(f) || /^(banco|motor2|motor3|nucleo_v6|modelos)\//.test(f))
  if (!permitirSucio) hs.forEach((h, q) => { const s = (h.sucio_al_ejecutar || []).filter(esCodigo)
    if (s.length) motivos.push(`resultado ${q}: corrió con código sin guardar (${s.slice(0, 3).join(', ')})`) })
  return { ok: motivos.length === 0, motivos, maquina: unicas.length === 1 ? unicas[0] : null, opciones }
}

function exigirComparables(resultados, opc) {
  const r = comparables(resultados, opc)
  if (!r.ok) throw new Error('NO COMPARABLES:\n  · ' + r.motivos.join('\n  · '))
  return r
}

module.exports = { comparables, exigirComparables, POR_DEFECTO_DISTINTAS }

if (require.main === module) {
  const fs_ = process.argv.slice(2)
  const r = comparables(fs_.map(f => JSON.parse(fs.readFileSync(f, 'utf8'))))
  console.log(r.ok ? `COMPARABLES (máquina ${r.maquina}; ${fs_.length} resultados)` : 'NO COMPARABLES:\n  · ' + r.motivos.join('\n  · '))
  process.exit(r.ok ? 0 : 1)
}
