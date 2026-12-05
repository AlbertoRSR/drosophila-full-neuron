// banco/presupuesto.js — PRESUPUESTO EN CORRIDAS × SEMILLAS, contado desde los manifiestos (MISION §4.11; banco, misión 3, 28/11/2026).
// Sustituye a banco/presupuesto.md, que se llevaba a mano (y estaba sin actualizar: revisión externa 2, 01 §3). Solo lee.
//
// Qué cuenta: cada manifiesto de banco/manifiestos/<id>.json es un trabajo de la cola (banco/turno.sh). Su coste = número de semillas:
//   1. «declarado.semillas» (lo que el script dice que corrió) si es una lista;
//   2. si no, SEMILLAS=n en los parámetros (n semillas) o SEMILLA=x (1);
//   3. si no, 1 (y se marca «semillas sin declarar»).
// Fase: la de la variable FASE=… del trabajo si la lleva; si no, por la hora de lanzamiento según banco/fases.json (el director añade
//   una línea cuando empieza cada fase). Lo anterior al comienzo de la misión 3 sale como «m2 (historia)».
// Vía: la variable VIA=… si la lleva; si no, «<script> · <carpeta del candidato>».
// Vigila la cola (roles/banco.md §4): trabajos «perdido», con código ≠ 0, y «lanzado» (sin acabar) desde hace más de 2 h.
// Misión 3 bis (técnico, 04/12/2026): fases de banco/m3b/fases.json, cuenta por máquina (PC y servercasa: «maquina» del manifiesto) y las
//   partes de montaje (PARTE=andamiaje). Lo de antes del 04/12 sale como historia. --mision 3: las cuentas de la misión 3.
// Uso: node banco/presupuesto.js [--fase 1] [--vias] [--json salida.json] [--md] [--mision 3]
//   --md: una línea para «Presupuesto» de informes/ESTADO-3.md.
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..'), MAN = path.join(EQ, 'banco', 'manifiestos')
const arg = process.argv.slice(2), opt = k => arg.includes(k) ? arg[arg.indexOf(k) + 1] : null
// Misión 3 bis (técnico, 04/12/2026): por defecto las fases de banco/m3b/fases.json; --mision 3 usa las viejas (banco/fases.json).
const M3B = !arg.includes('--mision') || opt('--mision') !== '3'
const FASES = JSON.parse(fs.readFileSync(path.join(EQ, 'banco', M3B ? 'm3b' : '', 'fases.json'), 'utf8'))
const HISTORIA = M3B ? 'historia (misiones 1–3)' : 'm2 (historia)'
/** Máquina de un trabajo: la del manifiesto (desde el 04/12) o, si no la tiene, por «equipo» y «donde». */
function maquinaDe(m) {
  if (m.maquina) return m.maquina
  const e = String(m.equipo || '')
  if (/^servercasa/.test(e) || m.donde === 'servidor' || e === 'servidor') return 'servercasa'
  if (m.estado === 'lanzado') return 'sin acabar'
  return 'PC'
}

const hora = s => new Date(String(s).replace(' ', 'T'))
function faseDe(m) {
  const p = m.parametros || {}
  if (p.FASE) return String(p.FASE)
  const t = hora(m.lanzado); let f = HISTORIA
  if (M3B && t < hora(FASES.inicio_mision)) return HISTORIA
  for (const x of FASES.fases) if (t >= hora(x.desde)) f = x.fase
  return f
}
function semillasDe(m) {
  const d = m.declarado, p = m.parametros || {}
  if (d && Array.isArray(d.semillas)) return { n: d.semillas.length, como: 'declarado' }
  if (p.SEMILLAS != null && Number.isFinite(+p.SEMILLAS)) return { n: +p.SEMILLAS, como: 'SEMILLAS' }
  if (p.SEMILLA != null) return { n: 1, como: 'SEMILLA' }
  return { n: 1, como: 'sin declarar' }
}
// Pruebas de montaje (no son ciencia: no gastan tope; se cuentan aparte): TIPO=montaje, o juguetes y pruebas de igualdad
function esMontaje(m) { const p = m.parametros || {}, s = String((m.script && m.script.ruta) || '')
  return p.TIPO === 'montaje' || p.PARTE === 'montaje' || /juguete|igualdad/.test(path.basename(s)) }
// Parte de la fase (subtopes de banco/fases.json): PARTE=… si la lleva (2B: F1, F2-i…F2-iv, F3, F4); si no, la regla de cada fase
function parteDe(m, fase) { const p = m.parametros || {}, s = path.basename(String((m.script && m.script.ruta) || ''))
  if (p.PARTE) return String(p.PARTE) === 'F2-i' ? 'F2-ii' : String(p.PARTE)   // (i) cuenta dentro de (ii) (revisor F1 §4)
  if (fase === '2B' && hora(m.lanzado) < hora('2026-11-28 20:30:00')) return 'F1'   // F1 paso 2 se lanzó sin PARTE
  if (fase === '1') { if (p.PROTO === 'bfiel') return '1.1'; if (p.PROTO === 'salman' && p.COND_REPOSO_SOMA_NS) return '1.2'; if (s === 'integrar.js' && p.REPOSO_MV) return '1.3' }
  return 'otras' }
function viaDe(m) {
  const p = m.parametros || {}
  if (p.VIA) return String(p.VIA)
  const s = path.basename(String((m.script && m.script.ruta) || '?')), c = p.CANDIDATO ? path.basename(String(p.CANDIDATO)) : ''
  return c ? `${s} · ${c}` : s
}

// M3B-08 (director, 04/12): una corrida que la PUERTA de la comprobación rechaza antes de simular no gasta tope (se ve aparte)
function rechazadaPuerta(m) {
  if (m.codigo == null || m.codigo === 0) return false
  try { const h = JSON.parse(fs.readFileSync(path.join(EQ, 'remoto', 'hechos', m.id + '.json'), 'utf8')); return /PUERTA DE LA COMPROBACIÓN/.test(String(h.error || '') + String(h.salida || '')) } catch (e) { return false }
}
const ahora = new Date(), todos = []
for (const f of fs.readdirSync(MAN).filter(f => /^\d{8}-\d{6}-[0-9a-f]+\.json$/.test(f)).sort()) {
  let m; try { m = JSON.parse(fs.readFileSync(path.join(MAN, f), 'utf8')) } catch (e) { todos.push({ id: f, error: 'no se puede leer' }); continue }
  const s = semillasDe(m), estado = m.estado || '?'
  const horas = (ahora - hora(m.lanzado)) / 3.6e6
  const fase = faseDe(m), montaje = esMontaje(m), puerta = rechazadaPuerta(m)
  todos.push({ id: m.id, fase, montaje, puerta, maquina: maquinaDe(m), parte: montaje ? ((m.parametros || {}).PARTE ? String(m.parametros.PARTE) : 'montaje') : parteDe(m, fase), via: viaDe(m), semillas: s.n, como: s.como, estado, codigo: m.codigo, lanzado: m.lanzado,
    alerta: puerta ? null : estado === 'perdido' ? (/juguete_cola/.test(viaDe(m)) ? 'perdido (prueba de la cola, a propósito)' : 'perdido') : (m.codigo != null && m.codigo !== 0) ? `código ${m.codigo}` : (estado === 'lanzado' && horas > 2) ? `sin acabar desde hace ${horas.toFixed(1)} h` : null })
}

// resumen por fase (y por vía)
const porFase = {}
for (const t of todos.filter(t => !t.error)) {
  const F = porFase[t.fase] = porFase[t.fase] || { trabajos: 0, corridas_x_semillas: 0, gastado_valido: 0, perdidos: 0, fallidos: 0, en_cola: 0, sin_declarar: 0, montaje: { trabajos: 0, corridas_x_semillas: 0 }, partes: {}, vias: {}, maquinas: {} }
  if (t.puerta) { F.puerta = (F.puerta || 0) + 1; continue }   // rechazada por la puerta sin simular: no gasta (M3B-08)
  const Mq = F.maquinas[t.maquina] = F.maquinas[t.maquina] || { trabajos: 0, corridas_x_semillas: 0 }; Mq.trabajos++; Mq.corridas_x_semillas += t.semillas   // las dos máquinas (misión 3 bis)
  if (t.montaje) { F.montaje.trabajos++; F.montaje.corridas_x_semillas += t.semillas   // no gasta tope; con PARTE, se cuenta en su parte (p. ej. andamiaje)
    if (t.parte !== 'montaje') { const Pt = F.partes[t.parte] = F.partes[t.parte] || { trabajos: 0, corridas_x_semillas: 0 }; Pt.trabajos++; Pt.corridas_x_semillas += t.semillas }
    continue }
  F.trabajos++; F.corridas_x_semillas += t.semillas
  for (const pk of /^F2-/.test(t.parte) ? ['F2', t.parte] : [t.parte]) {   // un paso F2-x cuenta en F2 y en su opción
    const Pt = F.partes[pk] = F.partes[pk] || { trabajos: 0, corridas_x_semillas: 0 }; Pt.trabajos++; Pt.corridas_x_semillas += t.semillas }
  if (t.estado === 'hecho' && (t.codigo === 0 || t.codigo == null)) F.gastado_valido += t.semillas
  if (t.estado === 'perdido') F.perdidos++
  if (t.codigo != null && t.codigo !== 0 && t.estado !== 'perdido') F.fallidos++
  if (t.estado === 'lanzado') F.en_cola++
  if (t.como === 'sin declarar') F.sin_declarar++
  const V = F.vias[t.via] = F.vias[t.via] || { trabajos: 0, corridas_x_semillas: 0 }; V.trabajos++; V.corridas_x_semillas += t.semillas
}
const tope = f => { const x = FASES.fases.find(x => x.fase === f); return x ? x.tope : null }
const subtopes = f => { const x = FASES.fases.find(x => x.fase === f); return (x && x.subtopes) || {} }
const txtPartes = (f, F) => { const st = subtopes(f), ks = [...new Set([...Object.keys(st), ...Object.keys(F ? F.partes : {})])]
  return ks.map(k => { const g = F && F.partes[k] ? F.partes[k].corridas_x_semillas : 0; return `${k}: ${g}${st[k] != null ? ' de ' + st[k] : ''}${st[k] != null && g > st[k] ? ' ← PASADO' : ''}` }).join(', ') }
const alertas = todos.filter(t => t.alerta && t.fase !== HISTORIA)
const alertasViejas = todos.filter(t => t.alerta && t.fase === HISTORIA)
const soloFase = opt('--fase')

if (arg.includes('--md')) {
  const fs3 = FASES.fases.map(x => x.fase).filter(f => !soloFase || f === soloFase)
  console.log(fs3.map(f => { const F = porFase[f]; const tp = tope(f)
    const pt = txtPartes(f, F)
    return `Fase ${f}: ${F ? F.corridas_x_semillas : 0}${tp != null ? ' de ' + tp : ''} corridas×semillas (${F ? F.trabajos : 0} trabajos${pt ? '; ' + pt : ''}${F ? '; ' + Object.entries(F.maquinas).map(([k, v]) => k + ' ' + v.corridas_x_semillas).join(', ') : ''}${F && F.perdidos ? `, ${F.perdidos} perdidos` : ''}${F && F.en_cola ? `, ${F.en_cola} sin acabar` : ''}${F && F.montaje.trabajos ? `; montaje aparte: ${F.montaje.corridas_x_semillas}` : ''}${F && F.puerta ? `; rechazadas por la puerta: ${F.puerta}` : ''})` }).join(' · ') +
    ` — \`node banco/presupuesto.js\` (${ahora.toLocaleString('sv-SE').slice(0, 16)})` + (alertas.length ? ` · **${alertas.length} alertas de cola**` : ''))
} else {
  console.log(`PRESUPUESTO (corridas × semillas, desde ${todos.length} manifiestos de banco/manifiestos/; fases según ${M3B ? 'banco/m3b/fases.json' : 'banco/fases.json'})`)
  for (const [f, F] of Object.entries(porFase)) { if (soloFase && f !== soloFase) continue
    const tp = tope(f)
    console.log(`\n${f.startsWith('m2') ? '' : 'Fase '}${f}: ${F.corridas_x_semillas}${tp != null ? ` de ${tp}` : ''} corridas×semillas en ${F.trabajos} trabajos` +
      ` (válidas ${F.gastado_valido}; perdidos ${F.perdidos}; con error ${F.fallidos}; sin acabar ${F.en_cola}; semillas sin declarar en ${F.sin_declarar})` +
      (F.puerta ? `; rechazadas por la puerta sin simular (no gastan, M3B-08): ${F.puerta}` : '') +
      (tp != null && F.corridas_x_semillas > tp ? `  ← PASADO DEL TOPE: se decide y se escribe en ESTADO-3.md (MISION §4.11)` : ''))
    if (!f.startsWith('m2') && f !== HISTORIA) console.log(`   por máquina: ${Object.entries(F.maquinas).map(([k, v]) => `${k} ${v.corridas_x_semillas} (${v.trabajos} trab.)`).join(' · ')}`)
    if (!f.startsWith('m2')) { const pt = txtPartes(f, F); if (pt) console.log(`   partes: ${pt}`)
      if (F.montaje.trabajos) console.log(`   montaje (aparte, no gasta tope): ${F.montaje.corridas_x_semillas} corridas×semillas en ${F.montaje.trabajos} trabajos`) }
    if (arg.includes('--vias') || !f.startsWith('m2')) for (const [v, V] of Object.entries(F.vias).sort((a, b) => b[1].corridas_x_semillas - a[1].corridas_x_semillas))
      console.log(`   ${String(V.corridas_x_semillas).padStart(5)}  ${String(V.trabajos).padStart(4)} trab.  ${v}`)
  }
  console.log(`\nCOLA (${M3B ? 'misión 3 bis' : 'misión 3'}): ${alertas.length ? alertas.map(t => `${t.id} ${t.via}: ${t.alerta}`).join('\n   ') : 'sin trabajos perdidos, con error ni de más de 2 h'}`)
  if (alertasViejas.length) console.log(`(${HISTORIA}: ${alertasViejas.length} con alerta, p. ej. ${alertasViejas.slice(0, 3).map(t => t.id + ' ' + t.alerta).join('; ')})`)
}
if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify({ fecha: ahora.toISOString(), fases: FASES, porFase, alertas, trabajos: todos }, null, 1))
