// banco/m3/tabla_fase1.js — TABLA DE LA FASE 1 hecha por programa (banco, misión 3; encargo del director 28/11; informes/m3-plan-fase1.md §7).
// Solo LEE resultados. Juzga con el código de la Fase 0, igual para todos: ramaFase1 y rasgosM3 (banco/f3/puntuacion_directa.js, regla z de
// banco/m3/juicio.js), bloqueA_m3 (banco/f3/puntuacion_red.js) y puntuacion_salman.py (C; lo corre el banco y deja su JSON en --salman).
// Uso: node banco/m3/tabla_fase1.js [--desde 20261128-1850] [--salman <carpeta>] [--json salida.json] > banco/registros/m3/fase1.md
//      node banco/m3/tabla_fase1.js --mejor      → la mejor combinación (manera, corriente) del finalista y de V9-A con 3 s, POR CÓDIGO:
//        1.º el veredicto de ramaFase1 (PASA > SIN DECIDIR > NO PASA (por poco) > NO PASA), 2.º el menor exceso_B de rasgosM3 (B-fiel),
//        3.º la menor |z| de R4. Imprime «<manera> <I>» por modelo, para banco/m3/ordenes_fase1.sh 1.1-6s.
//      node banco/m3/tabla_fase1.js --mejor --desde 20261128-2050 --cands f2k_g45_k16,f2r_0_g45 --ruido ttx45   → lo mismo para F4 (tanda 2):
//        solo B-fiel con RUIDO_BFIEL=ttx45 (sin --ruido, solo las que no lo llevan: no se mezclan ruidos); junta por semilla F2 y F4.
// Archivos: los de banco/resultados con TIPO=elegir y corrida posterior a --desde (comienzo de la Fase 1). Si una combinación tiene varios
//   archivos (las 3 semillas más de SIN DECIDIR), se juntan por semilla; una semilla repetida es error.
'use strict'
const fs = require('fs'), path = require('path'), EQ = path.join(__dirname, '..', '..')
const PD = require(path.join(EQ, 'banco', 'f3', 'puntuacion_directa.js'))
const PR = require(path.join(EQ, 'banco', 'f3', 'puntuacion_red.js'))
const J = require(path.join(EQ, 'banco', 'm3', 'juicio.js'))
const arg = process.argv.slice(2), opt = k => arg.includes(k) ? arg[arg.indexOf(k) + 1] : null
const DESDE = opt('--desde') || '20261128-1850', RES = opt('--dir') ? path.resolve(opt('--dir')) : path.join(EQ, 'banco', 'resultados')
const NOMBRE = { v6t_R200_na60_k150: 'finalista', v9a_K70_t230: 'V9-A', v6_wang: 'Wang (control)' }
const ORDEN_MOD = ['v6t_R200_na60_k150', 'v9a_K70_t230', 'v6_wang']
const REAL_SD = { antes: 1.4, meseta: 2.0 }   // DE del ruido de la 3C real (lector 0.8, informes/m3-lectura-tolerancias.md §1)

const nf = (x, d = 1) => x == null || !Number.isFinite(+x) ? '—' : (+x).toFixed(d).replace('-', '−').replace('.', ',')
const zf = j => j ? `${nf(j.z, 2)} ${j.estado === 'CUMPLE' ? '✓' : j.estado === 'FALLA' ? '✗' : '?'}` : '—'
const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN
const corridaDe = f => (f.match(/(\d{8}-\d{6}-[0-9a-f]{6})\.json$/) || [])[1] || ''
const archivos = fs.readdirSync(RES).filter(f => f.endsWith('.json') && corridaDe(f) >= DESDE).sort()

// ───────────── 1.1 B-fiel ─────────────
const RE_B = /^f2c_bfiel_(.+)_(sello|corriente)_i(\d+)_dur(\d)_elegir(?:_opc-[^_]+(?:_[^_]+)*?)?_(\d{8}-\d{6}-[0-9a-f]{6})\.json$/
const B = {}
const RUIDO = opt('--ruido'), CANDS = opt('--cands') ? opt('--cands').split(',') : null   // F4: --cands f2k_g45_k16,f2r_0_g45 --ruido ttx45
for (const f of archivos) { const m = f.match(RE_B); if (!m) continue
  if (RUIDO ? !f.includes('RUIDO_BFIEL' + RUIDO) : f.includes('RUIDO_BFIEL')) continue   // no se mezclan ruidos distintos
  if (CANDS && !CANDS.includes(m[1])) continue
  const [, cand, manera, I, dur] = m, k = `${cand}|${manera}|${I}|${dur}`
  const j = JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'))
  const c = B[k] = B[k] || { cand, manera, I: +I, dur: +dur, archivos: [], semillas: [], extra: [] }
  c.archivos.push(f); c.extra.push({ f, sin_ruido: j.sin_ruido, ttx: j.ttx, ruido: j.ruido, opc: (j.huella && j.huella.opciones_en_nombre) || '' })
  for (const s of j.semillas) { if (c.semillas.some(x => x.semilla === s.semilla)) throw new Error(`${k}: semilla ${s.semilla} repetida (${f})`); c.semillas.push(s) } }
for (const c of Object.values(B)) { c.semillas.sort((a, b) => a.semilla - b.semilla)
  c.rama = PD.ramaFase1(c.semillas, { DUR: c.dur }); c.m3 = PD.rasgosM3(c.semillas, { DUR: c.dur, version: 'fiel' }) }
const RANGO = { 'PASA': 0, 'SIN DECIDIR': 1, 'NO PASA (por poco)': 2, 'NO PASA': 3 }
const ordenB = (a, b) => ORDEN_MOD.indexOf(a.cand) - ORDEN_MOD.indexOf(b.cand) || a.dur - b.dur || a.manera.localeCompare(b.manera) || a.I - b.I
const conds = Object.values(B).sort(ordenB)
function mejor(cand) {
  const L = conds.filter(c => c.cand === cand && c.dur === 3)
  return L.sort((a, b) => RANGO[a.rama.veredicto] - RANGO[b.rama.veredicto] || a.m3.exceso_B - b.m3.exceso_B ||
    Math.abs(a.rama.R4.z) - Math.abs(b.rama.R4.z))[0] }

if (arg.includes('--mejor')) {
  for (const cand of CANDS || ['v6t_R200_na60_k150', 'v9a_K70_t230']) { const c = mejor(cand)
    console.log(c ? `${cand} ${c.manera} ${c.I}   # ${c.rama.veredicto}; exceso_B ${c.m3.exceso_B}; R4 z ${c.rama.R4.z}; ${c.semillas.length} semillas` : `${cand} SIN DATOS`) }
  process.exit(0) }

// ───────────── 1.2 Salman con conductancia de reposo ─────────────
const RE_S = /^salman_v6_(.+)_h(-?\d+)_crs([\d.]+)_elegir.*\.json$/
const SAL = archivos.map(f => [f, f.match(RE_S)]).filter(x => x[1]).map(([f, m]) => ({ f, cand: m[1], hold: +m[2], crs: +m[3] }))
  .sort((a, b) => ORDEN_MOD.indexOf(a.cand) - ORDEN_MOD.indexOf(b.cand) || a.hold - b.hold)
const salDir = opt('--salman')
for (const s of SAL) { const p = salDir && path.join(salDir, s.f); s.P = p && fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null }

// ───────────── 1.3 red, reposo −62 frente a −65 ─────────────
const RED = archivos.filter(f => /^integrar_/.test(f) && /elegir/.test(f)).map(f => { const j = JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'))
  const ent = (j.huella && j.huella.entorno) || {}
  return { f, j, semilla: j.semilla, reposo: ent.REPOSO_MV != null ? +ent.REPOSO_MV : (j.info && j.info.v6 && j.info.v6.reposo_objetivo_mV_por_entorno) } })
const grupos13 = {}; for (const x of RED) (grupos13[x.reposo] = grupos13[x.reposo] || []).push(x)
const bloque13 = {}   // para --json: bloqueA_m3 de cada reposo, con los umbrales usados (casillas «decidido = hecho» de ESTADO-3)
for (const r of Object.keys(grupos13)) { const L = grupos13[r].slice().sort((a, b) => a.semilla - b.semilla), A = PR.bloqueA_m3(PR.prepararA_m3(L.map(x => ({ semilla: x.semilla, j: x.j }))))
  const T = J.tolerancias(); bloque13[r] = { archivos: L.map(x => x.f), A2r_umbral_Hz: T.A2r.umbral_Hz, A2m_sigma_dato_Hz: T.A2m.sigma_dato, A1: A.A1, A2r: A.A2r, A2m: A.A2m, A2g: A.A2g, porCelula: A.porCelula.map(c => ({ idx: c.idx, calladas: c.calladas_en_reposo, responden: c.responden, semillas: c.semillas })), tolerancias_sha256: A.tolerancias_sha256 } }

// ───────────── escritura ─────────────
const o = [], w = s => o.push(s)
w('# Fase 1 — tabla hecha por programa (`banco/m3/tabla_fase1.js`)')
w('')
w(`*Banco, ${new Date().toLocaleString('sv-SE').slice(0, 16)}. No se edita a mano: se rehace con \`node banco/m3/tabla_fase1.js --salman <carpeta> > banco/registros/m3/fase1.md\`. Juzgan \`ramaFase1\` y \`rasgosM3\` (\`banco/f3/puntuacion_directa.js\`, regla z de \`banco/m3/juicio.js\`), \`bloqueA_m3\` (\`banco/f3/puntuacion_red.js\`) y \`puntuacion_salman.py\`. Archivos: los de \`banco/resultados\` con TIPO=elegir y corrida desde ${DESDE} (lista al final).*`)
w('')
w('## 1.1 Prueba decisiva: B-fiel (la célula llevada a −45,3 mV; rampa de 5 s y espera de 20 s; semillas 1–3, emparejadas)')
w('')
w('**Regla (MISION §3, M3-03):** pasa si el finalista **o** V9-A, con una manera y una corriente del protocolo (50/100/125 pA), cumple a la vez R1, R4, R6 y R7 en la mediana de las semillas (`ramaFase1`). Wang es un control y solo informa; no llega a −45,3 mV (plan §1 d).')
w('')
w('### Rama (ramaFase1), condición a condición')
w('')
w('| Modelo | Manera | pA | Escalón | Disparos por semilla | R1 (1 s antes) | R4 (mediana; z) | R6 altura (mediana; z) | R7 (cumplen / semillas) | **Veredicto** |')
w('|---|---|---|---|---|---|---|---|---|---|')
for (const c of conds) { const r = c.rama
  w(`| ${NOMBRE[c.cand] || c.cand} | ${c.manera} | ${c.I} | ${c.dur} s | ${r.disparos.join(' / ')} | ${r.R1 ? '✓' : '✗'} (${c.semillas.map(s => s.D2_disp_antes).join('/')}) | ${nf(r.R4.valor, 0)}; ${zf(r.R4)} | ${nf(r.R6.valor)} mV; ${zf(r.R6)} | ${r.R7.cumplen}/${r.R7.de} (${r.R7.estado}) | **${r.veredicto}** |`) }
w('')
const pasan = conds.filter(c => c.cand !== 'v6_wang' && c.rama.veredicto === 'PASA'), dudosas = conds.filter(c => c.cand !== 'v6_wang' && c.rama.veredicto === 'SIN DECIDIR')
w(`**Resumen de la regla:** ${pasan.length ? `PASAN ${pasan.length} condiciones (${pasan.map(c => `${NOMBRE[c.cand]} ${c.manera} ${c.I} pA ${c.dur} s`).join('; ')})` : 'ninguna condición TEH1 PASA'}` +
  `${dudosas.length ? `; SIN DECIDIR en ${dudosas.length} (${dudosas.map(c => `${NOMBRE[c.cand]} ${c.manera} ${c.I} pA`).join('; ')}): 3 semillas más en esas` : ''}. La decisión de rama la da el matemático con \`ramaFase1\`.`)
for (const cand of ['v6t_R200_na60_k150', 'v9a_K70_t230']) { const m = mejor(cand); if (m) w(`- Mejor combinación de ${NOMBRE[cand]} con 3 s, por código (\`--mejor\`: veredicto, luego exceso_B, luego |z| de R4): **${m.manera} ${m.I} pA** (${m.rama.veredicto}; exceso_B ${nf(m.m3.exceso_B, 2)}).`) }
w('')
w('### R1–R8 con la regla z (rasgosM3, B-fiel; con 3 semillas R7 solo informa)')
w('')
w('| Modelo | Manera | pA | Escalón | R1 | R2 V antes (mV) | R3 primer (s) | R4 disparos | R5 tras la mitad | R6 altura (mV) | R7 | R8 meseta (mV) | exceso_B |')
w('|---|---|---|---|---|---|---|---|---|---|---|---|---|')
for (const c of conds) { const R = c.m3.R
  w(`| ${NOMBRE[c.cand] || c.cand} | ${c.manera} | ${c.I} | ${c.dur} s | ${zf(R.R1)} | ${nf(R.R2.valor)}; ${zf(R.R2)} | ${nf(R.R3.valor, 3)}; ${zf(R.R3)} | ${nf(R.R4.valor)}; ${zf(R.R4)} | ${nf(R.R5.valor)}; ${zf(R.R5)} | ${nf(R.R6.valor)}; ${zf(R.R6)} | ${R.R7.k}/${R.R7.n}${R.R7.informativo ? ' (informa)' : '; ' + zf(R.R7)} | ${nf(R.R8.valor)}; ${zf(R.R8)} | ${nf(c.m3.exceso_B, 2)} |`) }
w('')
w('### Montaje y ruido, condición a condición')
w('')
w(`DE (desviación típica) del ruido: antes del escalón (D13) y en la meseta (D6), frente a la real (≈ ${nf(REAL_SD.antes)} y ≈ ${nf(REAL_SD.meseta)} mV); el ruido es ⚪. R efectiva = (meseta − V antes) / I: con ruido (media de semillas) y sin ruido con el sodio bloqueado (ttx). «2.ª mitad» = disparos en la segunda mitad del escalón, sueltos o en grupos (< 20 ms entre sí).`)
w('')
w('| Modelo | Manera | pA | Escalón | V soma / zona al final de la espera (sin ruido) | Disparos en rampa / espera, por semilla (sin ruido) | R efectiva (MΩ): semillas; ttx | DE antes / meseta (mV) | 2.ª mitad por semilla: disparos (grupos; sueltos) |')
w('|---|---|---|---|---|---|---|---|---|')
for (const c of conds) { const e = c.extra[0], sr = e.sin_ruido
  const rampa = c.semillas.map(s => `${(s.disparos_rampa || []).length}/${(s.disparos_espera || []).length}`).join(' · ')
  const ag = c.semillas.map(s => s.agrupacion ? `${s.agrupacion.segunda_mitad} (${s.agrupacion.grupos}; ${s.agrupacion.sueltos})` : '—').join(' · ')
  w(`| ${NOMBRE[c.cand] || c.cand} | ${c.manera} | ${c.I} | ${c.dur} s | ${nf(sr.v_soma_fin_espera)} / ${nf(sr.v_zona_fin_espera)} | ${rampa} (${sr.disparos_rampa.length}/${sr.disparos_espera.length}) | ${nf(media(c.semillas.map(s => s.R_efectiva_MOhm)), 0)}; ${nf(e.ttx.R_efectiva_MOhm, 0)} | ${nf(media(c.semillas.map(s => s.D13_sd_antes)), 2)} / ${nf(media(c.semillas.map(s => s.D6_sd)), 2)} | ${ag} |`) }
w('')
const espera = conds.filter(c => c.cand !== 'v6_wang').reduce((s, c) => s + c.semillas.filter(x => (x.disparos_espera || []).length + (x.disparos_rampa || []).length > 0).length, 0)
const totS = conds.filter(c => c.cand !== 'v6_wang').reduce((s, c) => s + c.semillas.length, 0)
w(`- Semillas TEH1 (finalista y V9-A) que dispararon en la rampa o en la espera: **${espera} de ${totS}** (bloqueo 2 de la revisión).`)
w('')

// 1.2
w('## 1.2 C (Salman) con la conductancia de reposo de P2-38 en el soma (⚪, no pipeta: S11), ruido 0,8 nS, 3 semillas')
w('')
if (!SAL.length) w('*(sin resultados todavía)*')
else {
  w('| Modelo | Mantenimiento | g reposo (nS) | F–I (disparos en 0,5 s, de 0 a 350 pA) | R (MΩ) | τ (ms) | Umbral (mV) | Altura (mV) | C | Archivo |')
  w('|---|---|---|---|---|---|---|---|---|---|')
  for (const s of SAL) { const P = s.P
    if (!P) { w(`| ${NOMBRE[s.cand]} | ${nf(s.hold, 0)} pA | ${nf(s.crs, 2)} | (falta puntuar: --salman) | | | | | | \`${s.f}\` |`); continue }
    const F = P.filas, fi = Object.entries(F.FI.modelo).map(([k, v]) => `${k}: ${nf(v, 1)}`).join(', ')
    w(`| ${NOMBRE[s.cand]} | ${nf(s.hold, 0)} pA | ${nf(s.crs, 2)} | ${fi} (${F.FI.cumple ? '✓' : '✗'}) | ${nf(F.R_MOhm.modelo, 0)} (${F.R_MOhm.cumple ? '✓' : '✗'}) | ${nf(F.tau1_ms.modelo)} (${F.tau1_ms.cumple ? '✓' : '✗'}) | ${nf(F.umbral_mV.modelo)} | ${nf(F.altura_umbral_mV.modelo)} | **${P.C_dentro ? 'DENTRO' : 'FUERA'}** | \`${s.f}\` |`) }
  w('')
  const mudas = SAL.filter(s => s.P && Object.values(s.P.filas.FI.modelo).every(v => v === 0))
  if (mudas.length) w(`- **Ojo:** en ${mudas.length} de ${SAL.length} no hay ni un disparo de 0 a +350 pA: C sale «DENTRO» porque no dispara. En Salman disparan 2 de las 7 Full reales.`)
  w('- Predicción del biólogo (pizarra): 0–5 disparos a +350 pA.')
}
w('')

// 1.3
w('## 1.3 Sensibilidad al reposo: finalista en la red, −62 frente a −65 mV (semillas 1–3, mismo commit)')
w('')
const repKeys = Object.keys(grupos13).sort((a, b) => +a - +b)
if (!repKeys.length) w('*(sin resultados todavía)*')
else {
  const blo = {}
  for (const r of repKeys) { const L = grupos13[r].sort((a, b) => a.semilla - b.semilla)
    blo[r] = { L, A: PR.bloqueA_m3(PR.prepararA_m3(L.map(x => ({ semilla: x.semilla, j: x.j })))) } }
  w('| Reposo | Semillas | A1 (peor célula; z) | A2-r (peor célula; z) | A2-m pico de la media (Hz; z) | A2-g cociente (z) |')
  w('|---|---|---|---|---|---|')
  for (const r of repKeys) { const A = blo[r].A
    w(`| ${nf(+r, 0)} mV | ${blo[r].L.map(x => x.semilla).join(', ')} | ${A.A1.peor_celula}; ${zf(A.A1)} | ${A.A2r.peor_celula}; ${zf(A.A2r)} | ${nf(A.A2m.valor)}; ${zf(A.A2m)} | ${nf(A.A2g.valor, 2)}; ${zf(A.A2g)} |`) }
  w('')
  w('**Por célula** (calla en reposo / responde con olor ≥ umbral de A2-r de `tolerancias.json`, de las semillas; pico por semilla en Hz, semillas 1 / 2 / 3):')
  w('')
  w('| Célula | ' + repKeys.map(r => `${nf(+r, 0)} mV: calla / responde`).join(' | ') + ' | ' + repKeys.map(r => `${nf(+r, 0)} mV: pico por semilla`).join(' | ') + ' |')
  w('|---|' + repKeys.map(() => '---|').join('') + repKeys.map(() => '---|').join(''))
  const idxs = blo[repKeys[0]].A.porCelula.map(c => c.idx)
  for (const idx of idxs) { const cs = repKeys.map(r => blo[r].A.porCelula.find(c => c.idx === idx))
    w(`| ${idx}${idx === 115447 ? ' (k=2849)' : ''} | ` + cs.map(c => `${c.calladas_en_reposo}/${c.responden} de ${c.semillas}`).join(' | ') + ' | ' +
      repKeys.map(r => { const L = blo[r].L; return L.map(x => { const ce = x.j.full.find(q => q.idx === idx); return nf(Math.max(...PR.curva(ce.ts.map(t => t - x.j.t_olor_ms), 0, 1000, 1)), 0) }).join(' / ') }).join(' | ') + ' |') }
  w('')
  if (repKeys.length === 2) { const [a, b] = repKeys, pa = blo[a], pb = blo[b], com = pa.L.map(x => x.semilla).filter(s => pb.L.some(y => y.semilla === s))
    const pico = (L, s) => PR.medirA([L.find(x => x.semilla === s)].map(x => ({ t0: x.j.t_olor_ms, OL: x.j.olor_ms, cel: x.j.full.filter(c => String(c.tipo).replace(/"/g, '') === 'lLN2F_b') }))).pico
    const d = com.map(s => pico(pb.L, s) - pico(pa.L, s))
    w(`- Emparejado por semilla (${com.join(', ')}): pico de la media a ${nf(+b, 0)} − a ${nf(+a, 0)} mV = ${d.map(x => nf(x)).join(' / ')} Hz (media ${nf(media(d))}). Con 3 semillas no hay IC útil: se enseña, no decide.`) }
}
w('')
w('## Archivos usados')
w('')
for (const c of conds) for (const f of c.archivos) w(`- \`${f}\``)
for (const s of SAL) w(`- \`${s.f}\``)
for (const x of RED) w(`- \`${x.f}\``)
process.stdout.write(o.join('\n') + '\n')
if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify({ condiciones: conds.map(c => ({ cand: c.cand, manera: c.manera, I: c.I, dur: c.dur, archivos: c.archivos, rama: c.rama, m3: c.m3 })),
  bloque13, salman12: SAL.map(s => ({ archivo: s.f, hold: s.hold, cond_reposo_nS: s.crs, C_dentro: s.P ? s.P.C_dentro : null })),
  mejor: Object.fromEntries(['v6t_R200_na60_k150', 'v9a_K70_t230'].map(k => { const m = mejor(k); return [k, m ? { manera: m.manera, I: m.I } : null] })) }, null, 1))
