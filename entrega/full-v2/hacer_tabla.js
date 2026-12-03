// entrega/full-v2/hacer_tabla.js — ESCRIBE entrega/full-v2/tabla.md DESDE LOS RESULTADOS EN BRUTO (banco, misión 3, tareas 0.4 y 0.6; 28/11/2026).
// tabla.md NO se edita a mano: se cambia este guion y se regenera con entrega/full-v2/regenerar.sh (que fija el commit del código y comprueba
// la huella de cada archivo con resultados.sha256). Plantilla para la v3.
// Solo LEE: no simula. Usa los programas oficiales de puntuación, iguales para todos:
//   banco/f3/puntuacion_red.js (curva Hanning, medirA, medidasA4) · banco/f3/puntuacion_directa.js (puntuar: R1–R6 y D)
//   banco/m3/bootstrap.js (IC por bootstrap de semillas, emparejado si hay semillas comunes; 2 000 remuestreos, azar 7)
//   banco/f3/puntuacion_salman.py (C; lo corre regenerar.sh y deja sus JSON en --salman <carpeta>)
// Uso: node entrega/full-v2/hacer_tabla.js --salman <carpeta con los JSON de puntuacion_salman.py> [--lista] > tabla.md
//   --lista: en vez de la tabla, escribe la lista de archivos de código y datos que se han leído (para resultados.sha256).
'use strict'
const path = require('path'), EQ = path.join(__dirname, '..', '..')
const H = require(path.join(EQ, 'banco', 'huella.js'))   // primero: apunta todo lo que se lee
const fs = require('fs')
const PR = require(path.join(EQ, 'banco', 'f3', 'puntuacion_red.js'))
const PD = require(path.join(EQ, 'banco', 'f3', 'puntuacion_directa.js'))
const BS = require(path.join(EQ, 'banco', 'm3', 'bootstrap.js'))
const arg = process.argv.slice(2), opt = k => arg.includes(k) ? arg[arg.indexOf(k) + 1] : null
const RES = path.join(EQ, 'banco', 'resultados'), SAL = opt('--salman')

// ───────────── LISTA EXACTA DE RESULTADOS (escrita, no por patrón: en banco/resultados hay otros integrar_v6_* con las mismas semillas) ─────────────
const RED = {
  fin: ['integrar_v6_o2000_s12345_20261127-005841-9df551.json', 'integrar_v6_o2000_s2_20261127-005841-642486.json', 'integrar_v6_o2000_s3_20261127-005841-1d320c.json',
    ...[[4, '20261127-030253-64d61e'], [5, '20261127-030252-ff195c'], [6, '20261127-030252-6dc707'], [7, '20261127-030253-177a16'], [8, '20261127-030252-3af0b9'],
      [9, '20261127-030253-44d65a'], [10, '20261127-222429-ad1269'], [11, '20261127-222429-b98a65'], [12, '20261127-222429-2de4db'], [13, '20261127-222429-3ea8f6'],
      [14, '20261127-222429-1edb99'], [15, '20261127-222429-512af2'], [16, '20261127-222429-ce84e9'], [17, '20261127-222429-8a1547'], [18, '20261127-222429-ae48d0'],
      [19, '20261127-222430-e8ab78'], [20, '20261127-222430-8c45fd']].map(([s, c]) => `integrar_v6t_R200_na60_k150_o2000_s${s}_${c}.json`)],
  v9a: [[1, '20261127-230547-7e2e3a'], [2, '20261127-230547-92006c'], [3, '20261127-230547-1278ae'], [4, '20261127-230548-69d445'], [5, '20261127-230549-bce72e'],
    [6, '20261127-230548-d4f72d'], [7, '20261127-230547-3dc6f9'], [8, '20261127-230548-4ccaab'], [9, '20261127-230547-513439'], [10, '20261127-230548-07ff56'],
    [11, '20261127-230549-e16ce2'], [12, '20261127-230547-f72cfa'], [13, '20261127-230548-835cdd'], [14, '20261127-230548-411cac'], [15, '20261127-230547-4247b1'],
    [16, '20261127-230548-eb636d'], [17, '20261127-230607-5182c1'], [18, '20261127-230607-cd4e86'], [19, '20261127-230607-1bcc59'], [20, '20261127-230607-4a949f']]
    .map(([s, c]) => `t1red_v9a_K70_red20_s${s}_${c}.json`),
  v9b: ['t1red_v9b_sk3nS_red_s12345_20261127-232325-5472fd.json'],
  hoy: ['m2t0_x4_uso_o2000_s12345_20261126-201534.json', 'm2t0_x4_uso_o2000_s2_20261126-201542.json', 'm2t0_x4_uso_o2000_s3_20261126-201554.json'],
  hoyPN: ['integrar_red-actual_o2000_s12345_20261127-031237-18cff3.json'] }
const SEM_ELEGIR_FIN = [12345, 2, 3]   // con estas 3 se eligió g_Na 60 (P2-56); las 17 restantes son nuevas
const B3C = {
  fin3: ['f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json'],
  v9a3: ['f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json'],
  v9b3: ['f2c_v6_v9b_sk3nS_pdV_dur3_20261127-232326-dfd959.json'],
  fin6: ['f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-681a24.json', 'f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-45f617.json',
    'f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004409-1c008a.json', 'f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-59426f.json'],
  fin40: ['f2c_v6_v6t_R200_na60_k150_p40_dur3_20261127-030252-bd9846.json'],
  fin50: ['f2c_v6_v6t_R200_na60_k150_p50_dur3_20261127-030252-160a9c.json'],
  fin60: ['f2c_v6_v6t_R200_na60_k150_p60_dur3_20261127-030253-d2ba44.json'] }
const SALMAN = {
  fin: ['salman_v6_v6t_R200_na60_k150_h-60_20261127-030252-131b3a.json', 'salman_v6_v6t_R200_na60_k150_h0_20261127-030252-6505ef.json'],
  v9a: ['salman_v6_v9a_K70_t230_h-60_20261127-230547-f949ec.json', 'salman_v6_v9a_K70_t230_h0_20261127-230548-18051a.json'] }
const A4_OTRO = 'a4_v6_k1_20261127-223458-747ea2.json'   // batería A4 completa (medidas 7–10): de candidatos/v6 (sodio Wang), NO del finalista
const COLA_6S = { perdida: '20261127-030251-ba6f1f' }    // la prueba de 6 s de 20 semillas en un trabajo: perdida en la cola (MISION S18)

const lee = f => JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'))
const todos = () => [...Object.values(RED).flat(), ...Object.values(B3C).flat(), ...Object.values(SALMAN).flat(), A4_OTRO]

// ───────────── formato ─────────────
const nf = (x, d = 1) => Number.isFinite(x) ? x.toFixed(d).replace('-', '−').replace('.', ',') : '—'
const ic = (a, d = 1) => `[${nf(a[0], d)}–${nf(a[1], d)}]`
const media = a => a.reduce((x, y) => x + y, 0) / a.length
const mediana = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2 }
const tipo = c => String(c.tipo).replace(/"/g, '')
const B = 2000, AZAR = 7

// ───────────── A: red ─────────────
const CEL = [[7178, 172], [58146, 1474], [110077, 2734], [115447, 2849]]   // [idx, k] de las 4 lLN2F_b
function red(lista) {
  const J = lista.map(f => { const j = lee(f); return { f, j, s: j.semilla } })
  const sel = j => ({ t0: j.t_olor_ms, OL: j.olor_ms, cel: j.full.filter(c => tipo(c) === 'lLN2F_b') })
  const porSem = Object.fromEntries(J.map(x => [String(x.s), x.j]))
  const pico = ks => PR.medirA(ks.map(k => sel(porSem[k]))).pico
  const m = PR.medirA(J.map(x => sel(x.j)))
  // desglose célula a célula: pico (Hanning 150 ms) de cada célula en 0–1 s del olor, por semilla
  const cel = CEL.map(([idx, k]) => { const p = J.map(x => { const c = x.j.full.find(c => c.idx === idx)
      return Math.max(...PR.curva(c.ts.map(t => t - x.j.t_olor_ms), 0, 1000, 1)) })
    return { idx, k, p, calla: p.filter(v => v < 5).length, responde: p.filter(v => v >= 40).length, en82_100: p.filter(v => v >= 82 && v <= 100).length, n: p.length } })
  const sin115447 = PR.medirA(J.map(x => ({ ...sel(x.j), cel: sel(x.j).cel.filter(c => c.idx !== 115447) }))).pico
  // A4 medidas 2–5 por semilla
  const a4 = J.map(x => { const r = PR.medidasA4(x.j)
    if (r.PNuni_media === undefined && x.j.a4 && x.j.a4.PN_uni_n) { const a = x.j.a4; r.PNuni_media = a.PN_uni_media; r.PNuni_mudas = a.PN_uni_casi_mudas / a.PN_uni_n; r.PNuni_19 = a.PN_uni_mas19 / a.PN_uni_n; r._deA4 = true }
    return r })
  return { J, porSem, pico, m, cel, sin115447, a4, ks: J.map(x => String(x.s)) }
}
function bootA2(R, ks) {   // IC del pico de la media (bootstrap de semillas) y P(en 82–100), con el mismo azar que bootstrap.js
  const u = BS.parkMiller(AZAR), th = R.pico(ks), bs = []
  for (let b = 0; b < B; b++) { const k = Array.from({ length: ks.length }, () => ks[Math.floor(u() * ks.length)]); bs.push(R.pico(k)) }
  const I = BS.intervalos(th, bs)
  return { ...I, P_en: bs.filter(x => x >= 82 && x <= 100).length / B, P_sobre: bs.filter(x => x > 100).length / B, P_bajo: bs.filter(x => x < 82).length / B }
}
const a4m = (L, k) => { const xs = L.map(r => r[k]).filter(Number.isFinite); return xs.length ? media(xs) : NaN }

// ───────────── B: 3C aislada ─────────────
function semillas3C(lista) { const S = []; for (const f of lista) for (const s of lee(f).semillas) S.push(s); return S }
function b3c(lista, DUR) { const S = semillas3C(lista), P = PD.puntuar(S, { DUR }), m = Object.fromEntries(S.map(s => [String(s.semilla), s]))
  const D = ks => PD.puntuar(ks.map(k => m[k]), { DUR }).distancia, ks = Object.keys(m)
  return { S, P, m, D, ks, IC: ks.length >= 3 ? BS.simple(ks, D, { B, semilla: AZAR }) : null, total: S.map(s => s.D10_total) } }
const marca = x => x === true ? '✓' : x === false ? '**✗**' : '—'

// ───────────── C: Salman ─────────────
function salman(f) { const p = path.join(SAL, f); return JSON.parse(fs.readFileSync(p, 'utf8')) }

function tabla() {
  const o = []; const w = s => o.push(s)
  const F = red(RED.fin), V = red(RED.v9a), VB = red(RED.v9b), HOY = red(RED.hoy), HOYPN = red(RED.hoyPN)
  const nuevas = F.ks.filter(k => !SEM_ELEGIR_FIN.includes(+k))
  const aF = bootA2(F, F.ks), aF17 = bootA2(F, nuevas), aV = bootA2(V, V.ks)
  const com = BS.comunes(F.porSem, V.porSem).comunes
  const difA2 = BS.emparejado(com, F.pico, V.pico, { B, semilla: AZAR })
  const b = { fin3: b3c(B3C.fin3, 3), v9a3: b3c(B3C.v9a3, 3), v9b3: b3c(B3C.v9b3, 3), fin6: b3c(B3C.fin6, 6), fin40: b3c(B3C.fin40, 3), fin50: b3c(B3C.fin50, 3), fin60: b3c(B3C.fin60, 3) }
  const cD = BS.comunes(b.fin3.m, b.v9a3.m).comunes, difD = BS.emparejado(cD, b.fin3.D, b.v9a3.D, { B, semilla: AZAR })
  const sem6 = b.fin6.S.map(s => s.semilla).sort((x, y) => x - y)
  const C = Object.fromEntries(Object.entries(SALMAN).map(([k, L]) => [k, L.map(f => ({ f, P: salman(f), j: lee(f) }))]))
  const a4o = lee(A4_OTRO)

  w('# Tabla de la entrega v2 — CORREGIDA según la revisión externa 2 (misión 3, tarea 0.6)')
  w('')
  w('*Escrita por `entrega/full-v2/hacer_tabla.js` desde los resultados en bruto; no se edita a mano. Se rehace con `entrega/full-v2/regenerar.sh`, que fija el commit del código y comprueba la huella de cada archivo (`resultados.sha256`). Banco, 28/11/2026.*')
  w('')
  w('**Qué cambia respecto a la tabla del 28/11 00:49** (revisión externa 2: 01-auditoria-fable §3 y §5, 02-juez-matemático §3.1–3.2, 05-juez-programador §3.2–3.5):')
  w('- **D se compara emparejada** (finalista y V9-A comparten las semillas 1–20): V9-A es mejor. El «empate» de la v2 venía de un bootstrap sin emparejar.')
  w('- **A2 pasa de ✓ a SIN DECIDIR**: el IC del pico cruza los dos lados de la banda. Va con su probabilidad de caer en la banda y con el **desglose célula a célula**: la Full 115447 calla en casi todas las semillas.')
  w('- **B lleva sus condiciones.** El 5/6 sale solo con I_ΔV, con el escalón de 3 s y desde −65 mV. Con 6 s da 4/6. B-fiel (desde −45,3 mV) no se ha probado.')
  w('- **C** se corrió sin la corrección de soma de P2-38.')
  w('- **A4** da las medidas 2–5 con la orden exacta. Las medidas 7–10 que había son **de otro modelo**.')
  w('- **Semillas:** las 20 del finalista son 3 de elegir más 17 nuevas.')
  w('- Fuera «confirmado fuera de muestra»: repetir la misma medida con otras semillas no es validar fuera de muestra (MISION §1).')
  w('')
  w('**Siglas:**')
  w('- A1–A4: en la COPIA de la red, protocolo X4 con olor de 2 s, FULL_TIPOS=b; tasa con ventana Hanning de 150 ms (`banco/f3/puntuacion_red.js`).')
  w('- R1–R6 y D: 3C aislada (Fig. 3C de Barth-Maron 2023) con `banco/f3/puntuacion_directa.js` (`puntuar`, la de la misión 2).')
  w('- C: protocolo de Salman 2026, con `banco/f3/puntuacion_salman.py`.')
  w('- I_ΔV: corriente calculada para que el modelo suba los mismos 21,7 mV que la 3C.')
  w('- IC: intervalo de confianza del 95 % por bootstrap de semillas (`banco/m3/bootstrap.js`, 2 000 remuestreos). Se da el «básico», que es el oficial, y entre paréntesis el de percentiles, que es el que usaron los jueces.')
  w('- [n s]: número de semillas.')
  w('')
  w('## Candidatos')
  w('- **(a) Finalista v2** (la que va en `full.js`): `entrega/full-v2/candidatos/v6t_R200_na60_k150`. Árbol v6, R 200 MΩ, reposo −65 mV, Para con TEH1 solo en s∞ ⚪ (calibración, no dato), g_Na 60 / Kdr 150 nS/pF.')
  w(`  - Sus ${F.ks.length} semillas de la red son ${SEM_ELEGIR_FIN.length} de elegir (${SEM_ELEGIR_FIN.join(', ')}: con ellas se eligió g_Na 60, P2-56) más ${nuevas.length} nuevas (${nuevas[0]}–${nuevas[nuevas.length - 1]}).`)
  w('- **(b) V9-A K 70 τ 230**: `ingenieria/v9cand/v9a_K70_t230` (copia en `alternativas/`). Es (a) más la pérdida de sodio por uso: K 70 ⚪, elegida mirando A2 con 1 semilla; τ 230 ms medida a −120 mV, ⚪ en el uso.')
  w(`  - Sus ${V.ks.length} semillas de la red (1–20) son nuevas.`)
  w('- **(c) V9-B SK 3 nS**: (a) más SK en la zona. 1 semilla en la red y 3 en la 3C; Salman sin medir. Con 1 semilla no decide nada (MISION §4.7).')
  w('')
  w(`**Cómo quedan con el orden de la misión 2 (A, B, C y D):** en A, B y C empatan (a) y (b). **D emparejada desempata a favor de V9-A**: D(a) − D(b) = +${nf(difD.valor, 3)}, IC ${ic(difD.basico, 3)} (percentiles ${ic(difD.percentil, 3)}), ${cD.length} semillas comunes. El IC no contiene el 0.`)
  w('')

  // ---------- A ----------
  w('## A · En la red (copia, X4, olor de 2 s)')
  w('')
  w('| | (a) Finalista v2 | (b) V9-A K 70 | (c) V9-B SK 3 nS |')
  w('|---|---|---|---|')
  w(`| **A1** reposo ≤ 1 Hz (media de las 4) | ✓ ${nf(F.m.reposo)} Hz [${F.ks.length} s] | ✓ ${nf(V.m.reposo)} Hz [${V.ks.length} s] | ${nf(VB.m.reposo)} Hz [1 s] |`)
  const a2txt = (R, A) => `**SIN DECIDIR** ${nf(R.m.pico)} Hz, IC ${ic(A.basico)} (${ic(A.percentil)}); P(en 82–100) = ${nf(A.P_en, 2)}, P(> 100) = ${nf(A.P_sobre, 2)}, P(< 82) = ${nf(A.P_bajo, 2)}`
  w(`| **A2** pico de la media de las 4 (banda 82–100 Hz; dato S6E 83,5) | ${a2txt(F, aF)} [${F.ks.length} s]. Solo con las ${nuevas.length} nuevas: ${nf(F.pico(nuevas))} Hz, IC ${ic(aF17.basico)}, P(en banda) = ${nf(aF17.P_en, 2)} | ${a2txt(V, aV)} [${V.ks.length} s] | ${nf(VB.m.pico)} Hz [1 s]: no decide |`)
  w(`| A2 sin la 115447 (media de las otras 3) | ${nf(F.sin115447)} Hz: fuera de la banda | ${nf(V.sin115447)} Hz: fuera de la banda | — |`)
  w(`| A2 emparejado (a) − (b), ${com.length} semillas comunes | +${nf(difA2.valor)} Hz, IC ${ic(difA2.basico)} (${ic(difA2.percentil)}): el pico de (a) está por encima del de (b) de verdad | | |`)
  w(`| **A3** forma en el tiempo (≈ 10 Hz a +0,3 s, ≈ 4 a +0,55 s) | **✗** ${nf(F.m.r300)} / ${nf(F.m.r550)} Hz a +0,3 / +0,55 s desde el arranque | **✗** ${nf(V.m.r300)} / ${nf(V.m.r550)} Hz | **✗** ${nf(VB.m.r300)} / ${nf(VB.m.r550)} Hz [1 s] |`)
  w('')
  w('### A2 célula a célula')
  w('')
  w('Pico de cada Full en 0–1 s del olor, semilla a semilla (Hanning de 150 ms). «Calla»: pico < 5 Hz. «Responde»: pico ≥ 40 Hz, el umbral de A2-r de la misión 3.')
  w('')
  w('| Full (idx · k) | (a) calla / responde | (a) pico cuando responde: mín · mediana · máx | (a) en 82–100 | (b) calla / responde | (b) pico cuando responde | (b) en 82–100 |')
  w('|---|---|---|---|---|---|---|')
  const rng = c => { const r = c.p.filter(v => v >= 40); return r.length ? `${nf(Math.min(...r), 0)} · ${nf(mediana(r), 0)} · ${nf(Math.max(...r), 0)} Hz` : '—' }
  for (let i = 0; i < 4; i++) { const a = F.cel[i], v = V.cel[i], neg = a.idx === 115447 ? '**' : ''
    w(`| ${neg}${a.idx} · k=${a.k}${neg}${a.idx === 7178 ? ' (la 7178)' : ''} | ${neg}${a.calla} / ${a.responde} de ${a.n}${neg} | ${rng(a)} | ${a.en82_100} | ${neg}${v.calla} / ${v.responde} de ${v.n}${neg} | ${rng(v)} | ${v.en82_100} |`) }
  const tot = R => R.cel.reduce((s, c) => s + c.en82_100, 0), totN = R => R.cel.reduce((s, c) => s + c.n, 0)
  w(`| **Todas** | | | **${tot(F)} de ${totN(F)}** | | | **${tot(V)} de ${totN(V)}** |`)
  w('')
  w('**Lectura.** El que no responda no es azar de semilla. Una célula, la 115447, casi nunca responde: recibe un 13–17 % menos de excitación (MISION S4). Las otras tres, cuando responden, dan unos 100–200 Hz. El pico de la media cae en la banda por la mezcla de una célula muda con tres que se pasan.')
  w('')
  w('### A4 · El resto de la red (medidas 2–5; informan, no deciden: MISION §2.1 y S15)')
  w('')
  w('| # | Medida (dato) | (a) Finalista [20 s] | (b) V9-A [20 s] | Red de hoy |')
  w('|---|---|---|---|---|')
  const hoyLN = a4m(HOY.a4, 'LN_reposo'), pn = k => a4m(HOYPN.a4, k)
  const dentro = (x, a, z) => x >= a && x <= z ? 'dentro' : '**fuera**'
  w(`| 2 | PN uni, media en reposo (1–5 Hz, Kazama y Wilson 2009) | ${nf(a4m(F.a4, 'PNuni_media'), 2)} Hz: ${dentro(a4m(F.a4, 'PNuni_media'), 1, 5)} | ${nf(a4m(V.a4, 'PNuni_media'), 2)} Hz¹: ${dentro(a4m(V.a4, 'PNuni_media'), 1, 5)} | ${nf(pn('PNuni_media'), 2)} Hz [1 s]² |`)
  w(`| 3 | PN uni casi mudas, ≤ 0,67 Hz (banda 0,31–0,69, Gouwens 2009) | ${nf(a4m(F.a4, 'PNuni_mudas'), 3)}: ${dentro(a4m(F.a4, 'PNuni_mudas'), 0.31, 0.69)} | ${nf(a4m(V.a4, 'PNuni_mudas'), 3)}¹: ${dentro(a4m(V.a4, 'PNuni_mudas'), 0.31, 0.69)} | ${nf(pn('PNuni_mudas'), 3)} [1 s]²: ${dentro(pn('PNuni_mudas'), 0.31, 0.69)} |`)
  w(`| 4 | PN uni > 19 Hz (≤ 0,11) | ${nf(a4m(F.a4, 'PNuni_19'), 3)}: ${dentro(a4m(F.a4, 'PNuni_19'), 0, 0.11)} | ${nf(a4m(V.a4, 'PNuni_19'), 3)}¹: ${dentro(a4m(V.a4, 'PNuni_19'), 0, 0.11)} | ${nf(pn('PNuni_19'), 3)} [1 s]² |`)
  w(`| 5 | LN en reposo, media con las lLN2F_a (4,6 ± 2,8 Hz, Nagel 2015; banda 1,8–7,4; con el error de la media 3,8–5,4) | ${nf(a4m(F.a4, 'LN_reposo'), 2)} Hz: ${dentro(a4m(F.a4, 'LN_reposo'), 1.8, 7.4)} | ${nf(a4m(V.a4, 'LN_reposo'), 2)} Hz: ${dentro(a4m(V.a4, 'LN_reposo'), 1.8, 7.4)} | ${nf(hoyLN, 2)} Hz [3 s]³ |`)
  w('')
  w('- **Medida 3: fuera de la banda en los dos lados.** Están fuera el candidato y la red de hoy, así que el candidato no la empeora. Ojo: `puntuacion_red.js` cambia su veredicto según qué referencia se le dé (05 §3.3). Por eso aquí van los valores y no el veredicto.')
  w('- ¹ En V9-A, las PN uni salen del campo `a4` de su JSON (`t1red_*`), que es el mismo recuento con otro formato.')
  w(`- ² Red de hoy, medidas 2–4: \`${RED.hoyPN[0]}\`, 1 semilla. Es la única con las tasas de las PN uni.`)
  w(`- ³ Red de hoy, medida 5: \`m2t0_x4_uso_o2000_s{12345,2,3}\`, 3 semillas.`)
  w(`- **Medidas 7–10 (batería completa): no existen para (a) ni para (b).** La batería que había (\`${A4_OTRO}\`, \`propuesta-red.md\`) se corrió con \`${a4o.copia.candidato.carpeta}\`. Ese es **otro modelo**: sodio Wang, que dispara en reposo, y no el finalista (TEH1). No cuenta (MISION S14).`)
  w('- Medidas 1 y 6 (ORN y olor X4) no tienen dato real: solo informan.')
  w('')

  // ---------- B ----------
  w('## B · Fig. 3C aislada')
  w('')
  w('**Condiciones de todo lo de esta sección (B-ΔV, la de la misión 2).** El modelo parte de su reposo (≈ −65 mV) y la célula real estaba a −45,3 mV. El escalón es la corriente I_ΔV, no la del experimento. El escalón dura 3 s, salvo donde se dice. **B-fiel (la célula llevada a −45,3 mV, con 100 y 125 pA) no se ha probado: es la Fase 1 de la misión 3.**')
  w('')
  w('| | (a) Finalista [20 s] | (b) V9-A [20 s] | (c) V9-B [3 s] |')
  w('|---|---|---|---|')
  const r = (x, k) => x.P.R[k], rs = x => x.P.resumen
  w(`| R1 callada antes del escalón | ${marca(r(b.fin3, 'R1'))} (${nf(rs(b.fin3).quietas * 20, 0)}/20) | ${marca(r(b.v9a3, 'R1'))} (${nf(rs(b.v9a3).quietas * 20, 0)}/20) | ${marca(r(b.v9b3, 'R1'))} |`)
  w(`| R2 reposo −68…−56 mV | ${marca(r(b.fin3, 'R2'))} ${nf(rs(b.fin3).reposo)} | ${marca(r(b.v9a3, 'R2'))} ${nf(rs(b.v9a3).reposo)} | ${marca(r(b.v9b3, 'R2'))} ${nf(rs(b.v9b3).reposo)} |`)
  w(`| R3 primer disparo 0,025–0,25 s | ${marca(r(b.fin3, 'R3'))} ${nf(rs(b.fin3).primer, 3)} | ${marca(r(b.v9a3, 'R3'))} ${nf(rs(b.v9a3).primer, 3)} | ${marca(r(b.v9b3, 'R3'))} ${nf(rs(b.v9b3).primer, 3)} |`)
  const rngT = x => `${Math.min(...x.total)}–${Math.max(...x.total)}`
  w(`| R4 4–16 disparos (real 8) | ${marca(r(b.fin3, 'R4'))} ${nf(rs(b.fin3).total, 1)} (${rngT(b.fin3)}) | ${marca(r(b.v9a3, 'R4'))} ${nf(rs(b.v9a3).total, 1)} (${rngT(b.v9a3)}) | ${marca(r(b.v9b3, 'R4'))} ${nf(rs(b.v9b3).total, 0)} (${b.v9b3.total.join(' / ')}) |`)
  w(`| R5 frena (tras 1 s < total/2 + 2) | ${marca(r(b.fin3, 'R5'))} ${nf(rs(b.fin3).tras2, 0)} | ${marca(r(b.v9a3, 'R5'))} ${nf(rs(b.v9a3).tras2, 0)} | ${marca(r(b.v9b3, 'R5'))} ${nf(rs(b.v9b3).tras2, 0)} |`)
  w(`| R6 altura en el soma ≥ 15 mV | ${marca(r(b.fin3, 'R6'))} ${nf(rs(b.fin3).altura)} | ${marca(r(b.v9a3, 'R6'))} ${nf(rs(b.v9a3).altura)} | ${marca(r(b.v9b3, 'R6'))} ${nf(rs(b.v9b3).altura)} |`)
  w(`| **Rasgos** (con I_ΔV, 3 s, desde −65) | **${b.fin3.P.rasgos}/6** | **${b.v9a3.P.rasgos}/6** | **${b.v9b3.P.rasgos}/6** (3 semillas, «al cribar») |`)
  w(`| **D** (IC básico; percentiles) | ${nf(b.fin3.P.distancia, 3)} ${ic(b.fin3.IC.basico, 2)}; ${ic(b.fin3.IC.percentil, 2)} | ${nf(b.v9a3.P.distancia, 3)} ${ic(b.v9a3.IC.basico, 2)}; ${ic(b.v9a3.IC.percentil, 2)} | ${nf(b.v9b3.P.distancia, 3)} (3 semillas: sin IC útil) |`)
  w(`| | Cada D sola tiene un IC ancho y los dos se solapan: por eso hay que compararlas **emparejadas** (fila siguiente) | | |`)
  w(`| **D emparejada** (a) − (b), ${cD.length} semillas comunes | **+${nf(difD.valor, 3)} ${ic(difD.basico, 3)}** (${ic(difD.percentil, 3)}): **V9-A mejor**. Sale casi entera del número de disparos (02 §3.1) | | |`)
  w(`| Con 40 / 50 / 60 pA (3 s) | ${[b.fin40, b.fin50, b.fin60].map(x => `${nf(mediana(x.total), 0)} disparos`).join(' / ')} → ${b.fin40.P.rasgos}/6 / ${b.fin50.P.rasgos}/6 / ${b.fin60.P.rasgos}/6 [${b.fin40.S.length} s c/u]. Nota: esas corrientes no tienen base (MISION S20) | sin medir | sin medir |`)
  w(`| **Escalón de 6 s** (I_ΔV) | **${b.fin6.P.rasgos}/6** [${b.fin6.S.length} s]: R3 ${marca(r(b.fin6, 'R3'))} (${nf(rs(b.fin6).primer, 3)} s; con 6 s se pide 0,05–0,5), R4 ${marca(r(b.fin6, 'R4'))} (${nf(rs(b.fin6).total, 0)}); D ${nf(b.fin6.P.distancia, 2)} ${ic(b.fin6.IC.basico, 2)} (percentiles ${ic(b.fin6.IC.percentil, 2)}) | sin medir | sin medir |`)
  w('')
  w(`- **La prueba de 6 s sí se corrió.** El trabajo único de 20 semillas (\`${COLA_6S.perdida}\`) se perdió en la cola (MISION S18) y se volvió a lanzar el 28/11 a las 00:44 en 4 trozos de 5 semillas (DIARIO 28/11 00:44 y 00:49). Los 4 archivos están y juntan las semillas ${sem6[0]}–${sem6[sem6.length - 1]} (${sem6.length}):`)
  for (const f of B3C.fin6) w(`  - \`${f}\``)
  w('  Por eso no queda nada «en curso». La frase «la prueba de 6 s no se corrió» de MISION §3 (0.6) no se ajusta a los archivos.')
  w('- **5/6 solo con I_ΔV, 3 s y desde −65 mV. Con 6 s, 4/6.** El primer disparo no depende de cuánto dure el escalón, y con 6 s R3 pide el doble de retraso.')
  w('- **La forma no se parece** (`figuras/traza_3C_3s.svg`): el modelo da una ráfaga de ≈ 20 disparos en 0,2 s y calla; la real da 8 disparos sueltos por todo el escalón.')
  w('')

  // ---------- C ----------
  w('## C · Salman 2026 (7 Full; mantenimiento −60 pA, el oficial, y 0 pA, de sensibilidad)')
  w('')
  w('**Condición.** Se corrió **sin la corrección de soma decidida en P2-38**: `derivacion_soma_nS` = ' +
    [...C.fin, ...C.v9a].map(x => String(x.j.derivacion_soma_nS)).filter((v, i, a) => a.indexOf(v) === i).join(', ') +
    ' en los 4 archivos. Por eso el «fuera de Salman» es en buena parte por construcción (MISION S10). La versión con la conductancia de reposo de P2-38 (que no es una fuga de pipeta, S11) es la Fase 1.2.')
  w('')
  w('| | (a) Finalista [−60 / 0 pA] | (b) V9-A [−60 / 0 pA] |')
  w('|---|---|---|')
  const fi = P => { const v = Object.values(P.filas.FI.modelo).filter(x => x > 0); return v.length ? `${nf(Math.min(...v), 0)}–${nf(Math.max(...v), 0)}` : '0' }
  const fila = (k, txt, fmt) => w(`| ${txt} | ${C.fin.map(x => fmt(x.P.filas[k])).join(' / ')} (${C.fin.map(x => x.P.filas[k].cumple ? '✓' : '✗').join(' / ')}) | ${C.v9a.map(x => fmt(x.P.filas[k])).join(' / ')} (${C.v9a.map(x => x.P.filas[k].cumple ? '✓' : '✗').join(' / ')}) |`)
  w(`| F–I (disparos en 0,5 s; las reales 0–11) | ${C.fin.map(x => fi(x.P)).join(' / ')} (${C.fin.map(x => x.P.filas.FI.cumple ? '✓' : '✗').join(' / ')}) | ${C.v9a.map(x => fi(x.P)).join(' / ')} (${C.v9a.map(x => x.P.filas.FI.cumple ? '✓' : '✗').join(' / ')}) |`)
  fila('R_MOhm', 'R de entrada (MΩ), por construcción', x => nf(x.modelo, 0))
  fila('tau1_ms', 'τ (ms), por construcción', x => nf(x.modelo, 1))
  fila('umbral_mV', 'Umbral (mV; solo informa, n = 2)', x => nf(x.modelo, 1))
  fila('altura_umbral_mV', 'Altura pico − umbral (mV; solo informa, n = 2)', x => nf(x.modelo, 1))
  fila('adaptacion', 'Adaptación', () => 'sí')
  w(`| **C** | **${C.fin.every(x => x.P.C_dentro) ? 'DENTRO' : 'FUERA'}** (F–I) | **${C.v9a.every(x => x.P.C_dentro) ? 'DENTRO' : 'FUERA'}** (F–I) |`)
  w('')
  w('## Lectura en una línea por candidato')
  w('')
  w(`- **(a) Finalista v2:** A1 ✓. A2 SIN DECIDIR (${nf(F.m.pico)} Hz, P(en banda) ${nf(aF.P_en, 2)}): la 115447 calla en ${F.cel[3].calla}/${F.cel[3].n} y las otras tres se pasan. A3 ✗. B ${b.fin3.P.rasgos}/6 solo con I_ΔV, 3 s y desde −65 (con 6 s, ${b.fin6.P.rasgos}/6); B-fiel sin probar. C fuera, sin la corrección de P2-38.`)
  w(`- **(b) V9-A K 70:** A1 ✓. A2 SIN DECIDIR (${nf(V.m.pico)} Hz, P(en banda) ${nf(aV.P_en, 2)}; la 115447 calla en ${V.cel[3].calla}/${V.cel[3].n}). A3 ✗. B ${b.v9a3.P.rasgos}/6 con las mismas condiciones. **D mejor que (a) emparejada.** C fuera, sin la corrección.`)
  w(`- **(c) V9-B SK 3 nS:** ${b.v9b3.P.rasgos}/6 en la 3C (${b.v9b3.total.join(' / ')} disparos) con 3 semillas. En la red, 1 semilla (${nf(VB.m.pico)} Hz). Salman sin medir. «No ha salido V9-B…» (ingenieria-a3.md §13).`)
  w('')
  w('## Referencia: la red de hoy (Full actual en las 8 Full; olor de 2 s; `m2t0_x4_uso_o2000_s*`, 3 semillas)')
  w('')
  w('| A1 | A2 (media) | A3 a +0,3 / +0,55 s | Medida 5 |')
  w('|---|---|---|---|')
  w(`| ✗ ${nf(HOY.m.reposo)} Hz | ✗ ${nf(HOY.m.pico)} Hz | ${nf(HOY.m.r300)} / ${nf(HOY.m.r550)} Hz | ${nf(hoyLN, 2)} Hz |`)
  w('')
  w('## Archivos (lista exacta; huellas en `resultados.sha256`)')
  w('')
  w(`- Red (a): ${RED.fin.length} archivos \`${RED.fin[0]}\` … (ver \`hacer_tabla.js\`, constante RED.fin). Red (b): ${RED.v9a.length} \`t1red_v9a_K70_red20_s*\`. Red (c): \`${RED.v9b[0]}\`.`)
  w(`- 3C: ${Object.values(B3C).flat().map(f => '`' + f + '`').join(', ')}.`)
  w(`- Salman: ${Object.values(SALMAN).flat().map(f => '`' + f + '`').join(', ')}.`)
  w(`- Otro modelo (no cuenta): \`${A4_OTRO}\`.`)
  return o.join('\n') + '\n'
}

if (arg.includes('--lista')) {
  tabla()   // para que se lea todo
  const rel = f => path.relative(EQ, f).split(path.sep).join('/')
  const h = H.huella(), raiz = path.join(EQ, '..', '..', '..', '..')   // huella.js da las rutas relativas a ~/jarvis-hud (su RAIZ)
  const L = new Set([...Object.keys(h.codigo), ...Object.keys(h.datos)].map(f => rel(path.join(raiz, f))).filter(f => !f.startsWith('..') && !f.startsWith('banco/resultados/')))
  // lo que carga puntuacion_salman.py (Python: huella.js no lo ve)
  for (const f of ['banco/f3/puntuacion_salman.py', 'figuras/salman_abf_leer.py', 'banco/salman_7full.json']) L.add(f)
  for (const f of todos()) L.add('banco/resultados/' + f)
  process.stdout.write([...L].sort().join('\n') + '\n')
} else process.stdout.write(tabla())
