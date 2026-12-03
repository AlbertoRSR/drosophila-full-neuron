// entrega/full-v3/hacer_tabla.js — ESCRIBE entrega/full-v3/tabla.md DESDE LOS RESULTADOS EN BRUTO DE LA FASE 3 (banco, misión 3, M3-16; 3/12/2026).
// tabla.md NO se edita a mano: se cambia este guion y se regenera con entrega/full-v3/regenerar.sh (código fijado a un commit y huella de cada archivo).
// Solo LEE. Juzga con el código oficial, igual para los dos candidatos:
//   banco/m3/elegir.js (preparar y comparar: bloques A, B, C y D con la regla z de banco/m3/juicio.js y el bootstrap emparejado de banco/m3/bootstrap.js),
//   banco/f3/puntuacion_red.js (bloqueA_m3, medirA, medidasA4), banco/f3/puntuacion_directa.js (rasgosM3, ramaFase1, puntuar).
// La lista de archivos es FIJA: entrega/full-v3/archivos.json (se escribe una vez con --congelar a partir de los expedientes y de las órdenes de la
// Fase 3; después ya no se busca por patrón, para que un archivo nuevo no cambie la tabla).
// Uso: node entrega/full-v3/hacer_tabla.js [--congelar] [--lista] > entrega/full-v3/tabla.md
'use strict'
const path = require('path'), EQ = path.join(__dirname, '..', '..')
const H = require(path.join(EQ, 'banco', 'huella.js'))   // primero: apunta todo lo que se lee (para --lista)
const fs = require('fs')
const EL = require(path.join(EQ, 'banco', 'm3', 'elegir.js'))
const PR = require(path.join(EQ, 'banco', 'f3', 'puntuacion_red.js'))
const PD = require(path.join(EQ, 'banco', 'f3', 'puntuacion_directa.js'))
const J = require(path.join(EQ, 'banco', 'm3', 'juicio.js'))
const arg = process.argv.slice(2), RES = path.join(EQ, 'banco', 'resultados'), ARCH = path.join(__dirname, 'archivos.json')
const FINAL = 'f2r_0_g45', ALT = 'f2k_g45_k16', CANDS = [FINAL, ALT]
const NOMBRE = { f2r_0_g45: 'final: g45 sin KCNQ (f2r_0_g45)', f2k_g45_k16: 'alternativa: g45 con KCNQ 16 (f2k_g45_k16)' }
const CORTO = { f2r_0_g45: 'Final (g45)', f2k_g45_k16: 'Alternativa (g45-k16)' }
const EXP = c => path.join(EQ, 'banco', 'm3', 'expedientes', `fase3_${c}.json`)
const OPC = { B: 2000, semilla: 7 }
const leer = f => JSON.parse(fs.readFileSync(path.isAbsolute(f) ? f : path.join(EQ, f), 'utf8'))

// ───────────── --congelar: lista exacta de archivos ─────────────
if (arg.includes('--congelar')) {
  const ls = re => fs.readdirSync(RES).filter(f => re.test(f)).sort().map(f => 'banco/resultados/' + f)
  const out = { _que: 'lista FIJA de archivos de la tabla de la v3 (hacer_tabla.js --congelar, banco); no se busca por patrón al regenerar', candidatos: {} }
  for (const c of CANDS) { const e = leer(EXP(c)), I6 = c === ALT ? 100 : 125
    const res = (spec) => { const D = path.join(EQ, spec.dir || 'banco/resultados'), re = new RegExp(spec.patron)
      return fs.readdirSync(D).filter(f => re.test(f)).sort().map(f => path.relative(EQ, path.join(D, f))) }
    out.candidatos[c] = { A: res(e.A), B: Object.fromEntries(e.B.map(b => [b.etiqueta, res(b)])), C: res(e.C),
      salman_bruto: ls(new RegExp(`^salman_v6_${c}_h-60_comprobar_.*\\.json$`)),
      informa: { bfiel_6s: ls(new RegExp(`^f2c_bfiel_${c}_corriente_i${I6}_dur6_comprobar_.*RUIDO_BFIELttx45.*\\.json$`)),
        bfiel_50pA: ls(new RegExp(`^f2c_bfiel_${c}_corriente_i50_dur3_comprobar_.*RUIDO_BFIELttx45.*\\.json$`)),
        bdv: ls(new RegExp(`^f2c_v6_${c}_pdV_dur3_comprobar_.*\\.json$`)), a3n: ls(new RegExp(`^a3n_v6_${c}_sig0\\.82_comprobar_.*\\.json$`)),
        a4: ls(new RegExp(`^a4_f3_comprobar_${c}_s10[1-3]_.*\\.json$`)) } } }
  fs.writeFileSync(ARCH, JSON.stringify(out, null, 1) + '\n'); console.error('→ ' + path.relative(EQ, ARCH)); process.exit(0) }

const A = leer(ARCH)
const todos = () => { const L = []; for (const c of CANDS) { const x = A.candidatos[c]; L.push(...x.A, ...Object.values(x.B).flat(), ...x.salman_bruto, ...Object.values(x.informa).flat()) } return L }

// ───────────── formato ─────────────
const nf = (x, d = 1) => x == null || !Number.isFinite(+x) ? '—' : (+x).toFixed(d).replace('-', '−').replace('.', ',')
const EST = { CUMPLE: 'CUMPLE', 'SIN DECIDIR': 'SIN DECIDIR', FALLA: '**FALLA**' }
const zj = j => j ? `${EST[j.estado] || j.estado} (z ${nf(j.z, 2)})` : '—'
const ic = a => `[${nf(a[0], 2)} a ${nf(a[1], 2)}]`
const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN

function tabla() {
  const o = [], w = s => o.push(s)
  // expedientes con la lista fija en lugar de los patrones
  const E = {}, P = {}
  for (const c of CANDS) { const e = leer(EXP(c)), x = A.candidatos[c]
    e.A = { archivos: x.A }; e.B = e.B.map(b => ({ ...b, archivos: x.B[b.etiqueta], patron: undefined })); e.C = { archivos: x.C }
    E[c] = e; P[c] = EL.preparar(e) }
  const comp = bl => EL.comparar(E[ALT], E[FINAL], P[ALT], P[FINAL], bl, OPC)
  const ver = comp(['A', 'B', 'C', 'D']), porBloque = Object.fromEntries(['A', 'B', 'C', 'D'].map(b => [b, comp([b]).filas[0]]))
  const S20 = Array.from({ length: 20 }, (_, i) => String(101 + i))

  w('# Tabla de la entrega v3 (Full física, Fase 3)')
  w('')
  w('*Escrita por `entrega/full-v3/hacer_tabla.js` desde los resultados en bruto de la Fase 3; no se edita a mano. Se rehace con `entrega/full-v3/regenerar.sh`, que fija el commit del código y comprueba la huella de cada archivo (`resultados.sha256`; la lista exacta está en `archivos.json`). Banco, M3-16.*')
  w('')
  w('**Siglas:**')
  w('- **Semillas `_comprobar_` 101–120:** semillas nuevas, que no se usaron para elegir, y las mismas en los dos candidatos (emparejadas). Lo que decide va con 20; lo «informativo», con 3 (101–103) o 5 (C: 101–105).')
  w('- **Regla z** (`banco/m3/juicio.js`): |z| ≤ 2 CUMPLE; 2 < |z| ≤ 3 SIN DECIDIR; |z| > 3 FALLA. En los rasgos de sí o no, z de Wilson.')
  w('- **A:** en la copia de la red (X4, olor de 1 s). **B-fiel:** la 3C con la célula llevada a −45,3 mV (ruido ttx45). **B-ΔV:** la 3C desde −65 mV con I_ΔV (solo informa). **C:** Salman con su ruido de base. **D:** distancia a la 3C.')
  w('- **IC:** intervalo de confianza del 95 % «básico», por bootstrap emparejado de semillas (2 000 remuestreos).')
  w('- **F4 (búsqueda):** las corridas `_elegir_` de F4 sirvieron para elegir y **no entran aquí** (lista en `banco/registros/m3/f4.md`).')
  w('')
  // ---------- veredicto ----------
  const v = ver.veredicto
  w('## Elección (`banco/m3/elegir.js`, el mismo código que el veredicto de `banco/registros/m3/`)')
  w('')
  const fv = porBloque[v.bloque]
  w(`**${v.resultado === 'GANA' ? `Gana ${v.ganador}` : v.resultado}** en el bloque ${v.bloque}${fv ? `: alternativa − final = ${nf(fv.diferencia, 2)} ${ic(fv.IC95_basico)}, el IC no contiene el 0` : ''}. Se miran los bloques en orden (A, B, C, D) y decide el primero cuyo IC no contiene el 0 (MISION §2.2).`)
  w('')
  w(`| Bloque | ${CORTO[ALT]} | ${CORTO[FINAL]} | Diferencia (alternativa − final) e IC | ¿El IC excluye el 0? |`)
  w('|---|---|---|---|---|')
  for (const b of ['A', 'B', 'C', 'D']) { const f = porBloque[b]
    w(`| ${b} (${b === 'D' ? 'distancia' : 'suma de excesos'}) | ${nf(f.valor[ALT], 2)} | ${nf(f.valor[FINAL], 2)} | ${nf(f.diferencia, 2)} ${ic(f.IC95_basico)} | ${f.decide ? 'sí' + (b === v.bloque ? ' (**decide**)' : ' (no se llega a mirar)') : 'no'} |`) }
  w('')
  const fC = porBloque.C
  w(`**C iba a favor de la alternativa** (${nf(fC.diferencia, 2)} ${ic(fC.IC95_basico)}): los bloques no van en la misma dirección; decide B, que va antes (MISION §2.2).`)
  w('')
  w('Las dos **fallan la 3C fiel** (bloque B). Que gane el final quiere decir que falla por menos, no que reproduzca la 3C.')
  w('')

  // ---------- A ----------
  w('## A · En la red (20 semillas)')
  w('')
  const dA = Object.fromEntries(CANDS.map(c => [c, P[c].A.detalle(S20)]))
  w(`| Exigencia | ${CORTO[FINAL]} | ${CORTO[ALT]} |`)
  w('|---|---|---|')
  w(`| A1 callada en reposo (peor célula) | ${zj(dA[FINAL].A1)} | ${zj(dA[ALT].A1)} |`)
  w(`| A2-r responde cada Full (≥ 20 Hz; peor célula) | ${zj(dA[FINAL].A2r)} | ${zj(dA[ALT].A2r)} |`)
  w(`| A2-m pico de la media (dato 83,5 Hz) | ${nf(dA[FINAL].A2m.valor)} Hz · ${zj(dA[FINAL].A2m)} | ${nf(dA[ALT].A2m.valor)} Hz · ${zj(dA[ALT].A2m)} |`)
  w(`| A2-g la 115447 entre el 40 y el 100 % de las otras | ${nf(dA[FINAL].A2g.valor, 2)} · ${zj(dA[FINAL].A2g)} | ${nf(dA[ALT].A2g.valor, 2)} · ${zj(dA[ALT].A2g)} |`)
  const a3 = c => { const L = A.candidatos[c].A.map(f => leer(f)); return PR.medirA(L.map(j => ({ t0: j.t_olor_ms, OL: j.olor_ms, cel: j.full.filter(x => String(x.tipo).replace(/"/g, '') === 'lLN2F_b') }))) }
  const m3a = Object.fromEntries(CANDS.map(c => [c, a3(c)]))
  w(`| A3 forma en el tiempo (≈ 12 Hz a +0,3 s y ≈ 4 a +0,55 s; **no decide**) | ${nf(m3a[FINAL].r300)} / ${nf(m3a[FINAL].r550)} Hz | ${nf(m3a[ALT].r300)} / ${nf(m3a[ALT].r550)} Hz |`)
  w('')
  w('### A2 célula a célula (20 semillas)')
  w('')
  w(`| Full | ${CORTO[FINAL]}: calla en reposo / responde | pico de su media (Hz) | cuando responde: mín · mediana · máx | ${CORTO[ALT]}: calla / responde | pico de su media | cuando responde |`)
  w('|---|---|---|---|---|---|---|')
  for (let i = 0; i < dA[FINAL].porCelula.length; i++) { const a = dA[FINAL].porCelula[i], b = dA[ALT].porCelula.find(x => x.idx === a.idx)
    const r = c => c.pico_cuando_responde ? `${c.pico_cuando_responde.min} · ${c.pico_cuando_responde.mediana} · ${c.pico_cuando_responde.max}` : '—'
    w(`| ${a.idx}${a.idx === 115447 ? ' (la que recibe menos)' : ''}${a.es7178 ? ' (la 7178)' : ''} | ${a.calladas_en_reposo}/${a.semillas} · ${a.responden}/${a.semillas} | ${nf(a.pico_celula_media_semillas)} | ${r(a)} | ${b.calladas_en_reposo}/${b.semillas} · ${b.responden}/${b.semillas} | ${nf(b.pico_celula_media_semillas)} | ${r(b)} |`) }
  w('')

  // ---------- B ----------
  w('## B · 3C fiel (la célula llevada a −45,3 mV; 3 s; ruido ttx45; 20 semillas)')
  w('')
  const dB = Object.fromEntries(CANDS.map(c => [c, P[c].B.detalle(S20)]))
  const RS = ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8'], RN = { R1: 'callada antes', R2: 'V de partida', R3: 'primer disparo', R4: 'disparos', R5: 'tras la mitad', R6: 'altura en el soma', R7: 'repartidos', R8: 'meseta' }
  for (const c of CANDS) {
    w(`**${NOMBRE[c]}**`)
    w('')
    w('| Condición | ' + RS.map(r => `${r} ${RN[r]}`).join(' | ') + ' | exceso_B | ramaFase1 |')
    w('|---|' + RS.map(() => '---|').join('') + '---|---|')
    for (const d of dB[c]) { const cond = E[c].B.find(b => b.etiqueta === d.condicion), S = []
      for (const f of cond.archivos) for (const s of leer(f).semillas) S.push(s)
      const rama = PD.ramaFase1(S, { DUR: 3 })
      w(`| ${d.condicion.replace('_', ' ').replace('pA', ' pA')} | ` + RS.map(r => { const j = d.R[r]; const val = j.tipo === 'proporcion' ? `${j.k}/${j.n}` : nf(j.valor, r === 'R3' ? 3 : 1); return `${val}; ${zj(j)}` }).join(' | ') + ` | ${nf(d.exceso_B, 1)} | ${rama.veredicto} |`) }
    w('') }
  w('Reales: R2 −45,3 mV · R3 0,085 s · R4 8 disparos · R5 2 tras la mitad · R6 29,1 mV · R7 ≥ 50 % de semillas · R8 −23,6 mV (`banco/m3/tolerancias.json`).')
  w('')
  // ---------- B informativo ----------
  w('### B informativo (semillas 101–103; no decide)')
  w('')
  w(`| Prueba | ${CORTO[FINAL]} | ${CORTO[ALT]} |`)
  w('|---|---|---|')
  const inf = (c, k) => { const S = []; for (const f of A.candidatos[c].informa[k]) for (const s of leer(f).semillas) S.push(s); return S }
  const filaB = (txt, k, DUR, version) => { const cel = c => { const S = inf(c, k); if (!S.length) return 'sin archivo'
      const r = PD.rasgosM3(S, { DUR, version }), d = PD.puntuar(S, { DUR }); return `disparos ${S.map(s => s.D10_total).join('/')}; R4 ${zj(r.R.R4)}; R6 ${nf(r.R.R6.valor)} mV ${zj(r.R.R6)}; exceso_B ${nf(r.exceso_B, 1)}; D ${nf(d.distancia, 2)}` }
    w(`| ${txt} | ${cel(FINAL)} | ${cel(ALT)} |`) }
  filaB('B-fiel 6 s, corriente (la combinación de F4)', 'bfiel_6s', 6, 'fiel')
  filaB('B-fiel 3 s, corriente 50 pA', 'bfiel_50pA', 3, 'fiel')
  filaB('B-ΔV (desde −65 mV, I_ΔV, 3 s)', 'bdv', 3, 'dV')
  w('')

  // ---------- C ----------
  w('## C · Salman (−60 pA, con su ruido de base, 5 semillas 101–105)')
  w('')
  const dC = Object.fromEntries(CANDS.map(c => [c, P[c].C.detalle(P[c].C.semillas)]))
  w(`| Medida (real: media de las 7 Full) | ${CORTO[FINAL]} | ${CORTO[ALT]} |`)
  w('|---|---|---|')
  for (const k of ['R_MOhm', 'tau_lenta_ms', 'FI_total_0a350']) { const re = dC[FINAL].informa.reales[k]
    const nota = c => { if (k !== 'tau_lenta_ms') return ''; const m = leer(A.candidatos[c].C[0]).semillas.map(x => ({ s: x.semilla, t: x.medidas.tau_lenta_ms })), med = J.mediana(m.map(x => x.t).filter(Number.isFinite)), mx = m.reduce((a, b) => (b.t > a.t ? b : a))
      return ` — media inflada por la semilla ${mx.s} (${nf(mx.t, 0)} ms, ajuste perdido); mediana ${nf(med, 1)} ms, z ${nf((med - re.real) / re.sigma_dato, 1)}, también cumple; por construcción, no cuenta` }
    w(`| ${k} (real ${nf(re.real, 1)} ± ${nf(re.sigma_dato, 1)}) | ${nf(dC[FINAL][k].valor, 1)} · ${zj(dC[FINAL][k])}${nota(FINAL)} | ${nf(dC[ALT][k].valor, 1)} · ${zj(dC[ALT][k])}${nota(ALT)} |`) }
  w('')
  // τ lenta por semilla (aviso del matemático, bb772e2): con 2 escalones negativos por semilla, un ajuste puede irse e inflar la media y su error
  const reT = dC[FINAL].informa.reales.tau_lenta_ms
  const tauTxt = c => { const m = leer(A.candidatos[c].C[0]).semillas.map(x => ({ s: x.semilla, t: x.medidas.tau_lenta_ms })), ts = m.map(x => x.t).filter(Number.isFinite), med = J.mediana(ts), mx = m.reduce((a, b) => (b.t > a.t ? b : a))
    return `${CORTO[c]}: ${m.map(x => nf(x.t, 1)).join(' / ')} ms; mediana ${nf(med, 1)} ms (z ${nf((med - reT.real) / reT.sigma_dato, 1)}); la media la infla el ajuste perdido de la semilla ${mx.s}` }
  w(`**τ lenta, semilla a semilla:** ${tauTxt(FINAL)}. ${tauTxt(ALT)}. El «CUMPLE» de la media es engañoso; con la mediana sigue en CUMPLE (cada semilla tiene solo 2 escalones negativos para el ajuste; informes/m3-eleccion-fase3.md).`)
  w('')
  w('R y τ salen en buena parte por construcción (membrana calibrada con Salman, F1): no cuentan como acierto.')
  w('')
  // ---------- D ----------
  w('## D · Distancia a la 3C (media de las 4 condiciones de B-fiel; 20 semillas, emparejada)')
  w('')
  const dD = Object.fromEntries(CANDS.map(c => [c, P[c].D.detalle(S20)]))
  w(`| Condición | ${CORTO[FINAL]} | ${CORTO[ALT]} |`)
  w('|---|---|---|')
  for (const d of dD[FINAL]) w(`| ${d.condicion.replace('_', ' ').replace('pA', ' pA')} | ${nf(d.D, 2)} | ${nf(dD[ALT].find(x => x.condicion === d.condicion).D, 2)} |`)
  w(`| **Emparejada (alternativa − final)** | ${nf(porBloque.D.diferencia, 2)} ${ic(porBloque.D.IC95_basico)} | |`)
  w('')
  // ---------- A3-n ----------
  w('## A3-n · Full aislada con la meseta real y el ruido de la red (σ 0,82 mV; semillas 101–103; exige ≥ 1 Hz; no decide)')
  w('')
  w(`| | ${CORTO[FINAL]} | ${CORTO[ALT]} |`)
  w('|---|---|---|')
  const a3n = c => { const S = inf(c, 'a3n'); return S.length ? `${S.map(s => nf(s.tasa_ventana_Hz, 1)).join(' / ')} Hz (${media(S.map(s => s.tasa_ventana_Hz)) >= 1 ? 'cumple ≥ 1 Hz' : 'no llega a 1 Hz'})` : 'sin archivo' }
  w(`| Disparos sueltos en 0,3–2 s | ${a3n(FINAL)} | ${a3n(ALT)} |`)
  w('')
  // ---------- A4 ----------
  w('## A4 · Resto de la red (informa, no decide: MISION S15)')
  w('')
  const a4m = c => { const L = A.candidatos[c].A.map(f => PR.medidasA4(leer(f))); const m = k => media(L.map(r => r[k]).filter(Number.isFinite)); return m }
  const m4 = Object.fromEntries(CANDS.map(c => [c, a4m(c)]))
  const bat = (c, sel) => { const L = A.candidatos[c].informa.a4.map(f => leer(f)); if (!L.length) return null; return L.map(sel) }
  const ley = (c, g, ds) => { const r = bat(c, j => ds.map(d => j.P.find(p => p.g === g && p.d === d).r1.pn)); return r ? ds.map((d, i) => nf(media(r.map(x => x[i])), 0)).join(' / ') : 'sin archivo' }
  const pub = (c) => { const r = bat(c, j => [10, 30, 70].map(dp => j.L.find(p => p.g === 'VM7d' && p.d === 20 && p.dPub === dp).r1.pn)); return r ? [0, 1, 2].map(i => nf(media(r.map(x => x[i])), 0)).join(' / ') : 'sin archivo' }
  const nA4 = c => A.candidatos[c].informa.a4.length
  w(`| # | Medida (dato) | ${CORTO[FINAL]} | ${CORTO[ALT]} |`)
  w('|---|---|---|---|')
  w(`| 2 | PN uni, media en reposo (1–5 Hz) | ${nf(m4[FINAL]('PNuni_media'), 2)} Hz | ${nf(m4[ALT]('PNuni_media'), 2)} Hz |`)
  w(`| 3 | PN uni casi mudas (0,31–0,69) | ${nf(m4[FINAL]('PNuni_mudas'), 3)} | ${nf(m4[ALT]('PNuni_mudas'), 3)} |`)
  w(`| 4 | PN uni > 19 Hz (≤ 0,11) | ${nf(m4[FINAL]('PNuni_19'), 3)} | ${nf(m4[ALT]('PNuni_19'), 3)} |`)
  w(`| 5 | LN en reposo (1,8–7,4 Hz; error de la media 3,8–5,4) | ${nf(m4[FINAL]('LN_reposo'), 2)} Hz | ${nf(m4[ALT]('LN_reposo'), 2)} Hz |`)
  w(`| 7–8 | Correlación entre PN y freno lateral | la batería las imprime, pero no las guarda en el JSON: no se extraen aquí (para la misión 4) | |`)
  w(`| 9 | Olor privado, VM7d +5/+10/+20/+40/+80/+160 (real 32,5 / 64,4 / 109 / 139 / 154 / 160 Hz) | ${ley(FINAL, 'VM7d', [5, 10, 20, 40, 80, 160])} [${nA4(FINAL)} s] | ${ley(ALT, 'VM7d', [5, 10, 20, 40, 80, 160])} [${nA4(ALT)} s] |`)
  w(`| 10 | VM7d privado +20 con público +10/+30/+70 (real 80 / 38 / 14 Hz) | ${pub(FINAL)} | ${pub(ALT)} |`)
  w('')
  w('Medidas 2–5: media de las 20 semillas de A (`medidasA4`). Medidas 9 y 10: tasa de las PN con olor (`r1.pn`) en la batería `a4_bateria.js`, media de las semillas 101–103. Medidas 1 y 6 no tienen dato real.')
  w('')
  // ---------- archivos ----------
  w('## Archivos')
  w('')
  w('La lista exacta, archivo a archivo, está en `entrega/full-v3/archivos.json`, y sus huellas en `resultados.sha256`. Por candidato:')
  for (const c of CANDS) { const x = A.candidatos[c]
    w(`- ${c}: A ${x.A.length} · B ${Object.values(x.B).flat().length} (4 condiciones) · C ${x.C.length} (de ${x.salman_bruto.length} Salman en bruto) · informa: 6 s ${x.informa.bfiel_6s.length}, 50 pA ${x.informa.bfiel_50pA.length}, B-ΔV ${x.informa.bdv.length}, A3-n ${x.informa.a3n.length}, A4 ${x.informa.a4.length}.`) }
  return o.join('\n') + '\n'
}

if (arg.includes('--lista')) {
  tabla()
  const rel = f => path.relative(EQ, f).split(path.sep).join('/'), h = H.huella(), raiz = path.join(EQ, '..', '..', '..', '..')
  const L = new Set([...Object.keys(h.codigo), ...Object.keys(h.datos)].map(f => rel(path.join(raiz, f))).filter(f => !f.startsWith('..') && !f.startsWith('banco/resultados/')))
  for (const f of ['banco/m3/c_salman_semillas.py', 'banco/f3/puntuacion_salman.py', 'figuras/salman_abf_leer.py', 'banco/salman_7full.json', 'entrega/full-v3/archivos.json']) L.add(f)   // Python (C): huella.js no lo ve
  for (const f of todos()) L.add(f)
  process.stdout.write([...L].sort().join('\n') + '\n')
} else process.stdout.write(tabla())
