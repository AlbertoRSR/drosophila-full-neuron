// Fase 3: PUNTUACIÓN DEL FINAL (regla v3 + adendas 3, 4, 4b, 5b, 5c). Banco, 23/11/2026. Ligero (no simula). Uso: node banco/f3/final.js
// Compiten: los 2 del motor 3 (B2-m3 M0 y B2-m3 M1) y la referencia de la fase 1. Motor 2: solo información (adenda 5b).
// Cada modelo = sus corridas juntas (40/50/60 pA × D6 1,71/1,87, pesos iguales; semillas 31–60 de la repetición a 50 pA).
// Salidas: registros/fase3/modelos_final*.json y _puntuacion.json; registros/fase3/final.md (puntuación, validación por bloques, sin D4, dianas acierta/falla).
'use strict'
const fs = require('fs'), path = require('path'), cp = require('child_process'), E = path.join(__dirname, '..', '..'), d = E + '/banco/resultados/', R = E + '/banco/registros/fase3/'
const L = require(E + '/banco/f2/f2lib.js'), RM = L.real3C()
const ls = re => fs.readdirSync(d).filter(f => re.test(f)).map(f => d + f)
const C = 13.5 + 2.44
const comp = [
  { nombre: 'motor3_B1m3_M0', gdl: { preset: 'motor3' }, cadena: ls(/^m3_f2c_hPing_ka3\.5_P0_t3580_mB1m3_M0_ENcal_.*\.json$/), curva: ls(/^m3_f2_curva_hPing_ka3\.5_P0_t3580_mB1m3_M0_s/)[0], A: 1 },   // PLAN §14.28: el único del motor 3 con reposo ≈ −62
  { nombre: 'motor3_B2m3_M0', gdl: { preset: 'motor3' }, cadena: ls(/^m3_f2c_hPing_ka5_P0_t1500_mB2m3_M0_ENcal_.*\.json$/), curva: ls(/^m3_f2_curva_hPing_ka5_P0_t1500_mB2m3_M0_s/)[0], A: 1 },
  { nombre: 'motor3_B2m3_M1_gl0.3_tl5', gdl: { preset: 'motor3', continuos: 1, elecciones: [2] }, cadena: ls(/^m3_f2c_hPing_ka5_P0_t1500_mB2m3_M1_gl0\.3_tl5_ENcal_.*\.json$/), curva: ls(/^m3_f2_curva_hPing_ka5_P0_t1500_mB2m3_M1_gl0\.3_tl5_s/)[0], A: 1 },
  { nombre: 'fase1_V1_A2', reposoConstruccion: true, gdl: { preset: 'fase1' }, cadena: ls(/^f2c_f1_V1_a2_u43_.*_ENcal.*\.json$/), curva: d + 'f2_curva_f1_V1_a2.json', A: 2 } ]
// Ronda 3b (adenda 7): los 2 finalistas («solo tronco», Ping 3,5/3580, g_Kdr 30), comparados con los del final sin volver a correrlos
const CU3B = ls(/^m3_f2_curva_hPing_ka3\.5_P0_t3580_xm3_solo_tronco_mr3b_T_k30_s/)[0]
for (const g of [120, 110]) { const c = ls(new RegExp(`^m3_f2c_hPing_ka3\\.5_P0_t3580_xm3_solo_tronco_mr3b_T${g}_30_ENcal_.*\\.json$`)); if (c.length) comp.push({ nombre: `motor3_r3b_tronco_g${g}_k30`, gdl: { preset: 'motor3_r3b' }, cadena: c, curva: CU3B, A: 1 }) }
// Ronda 4 (adendas 9, 9a, 9b, 9c, 9d): zona de disparo distal a 200 µm (y, si entra, la mejor sensibilidad 150/250); + ln 2 + ln 3
for (const [nm, mod, cur, A] of [['r4_d200_50_01', 'r4_d200_50_01', 'mr4_d200_k01', 1], ['r4_d200_60_30_A3', 'r4_d200_60_30_A3', 'mr4_d200_k30', 3]]) {
  const c = ls(new RegExp(`^m3_f2c_hODowd_ka3\\.5_P0_t3580_xm3_distal_200_m${mod}_ENcal_.*\\.json$`)), cu = ls(new RegExp(`^m3_f2_curva_hODowd_ka3\\.5_P0_t3580_xm3_distal_200_${cur}_s`))[0]
  if (c.length) comp.push({ nombre: `motor3_${nm}`, gdl: { preset: 'motor3_r4' }, cadena: c, curva: cu, A }) }
// Ronda 5 (adendas 10, 10a, 10b): r5-R = r4 200 µm 60/30 g_r 3 con ruido sináptico en las ramas (la curva de Seki es la del r4: Seki va sin ruido)
{ const c = ls(/^m3_f2c_hODowd_ka3\.5_P0_t3580_xm3_distal_200\+m3_ruido_sinaptico_mr5R_ENcal_.*\.json$/), cu = ls(/^m3_f2_curva_hODowd_ka3\.5_P0_t3580_xm3_distal_200_mr4_d200_k30_s/)[0]
  if (c.length) comp.push({ nombre: 'motor3_r5R_d200_60_30_A3', gdl: { preset: 'motor3_r5' }, cadena: c, curva: cu, A: 3 }) }
// Ronda 6 (adendas 11, 11a): r4 con g_Kdr alto; g_r recalibrada (4)
for (const gk of [90, 60]) { const c = ls(new RegExp(`^m3_f2c_hODowd_ka3\\.5_P0_t3580_xm3_distal_200_mr6_60_${gk}_ENcal_.*\\.json$`)), cu = ls(new RegExp(`^m3_f2_curva_hODowd_ka3\\.5_P0_t3580_xm3_distal_200_mr6_k${gk}_s`))[0]
  if (c.length) comp.push({ nombre: `motor3_r6_d200_60_${gk}_A4`, gdl: { preset: 'motor3_r6' }, cadena: c, curva: cu, A: 4 }) }
const info = [['B2_M0', /mF_B2_M0_ENcal_/, /mB2_M0_s/, {}], ['B3_M0', /mF_B3_M0_ENcal_/, /mB3_M0_s/, {}], ['B2_M1_gl0.3_tl5', /mF_B2_M1_gl0\.3_tl5_ENcal_/, /mB2_M1_gl0\.3_tl5_s/, { continuos: 1, elecciones: [2] }], ['B2_M1_gl0.424_tl5', /mF_B2_E2_M1_gl0\.424_tl5_ENcal_/, /mB2_E2_M1_gl0\.424_tl5_s/, { continuos: 1, elecciones: [2] }]]
  .map(([n, rc, rv, g]) => ({ nombre: 'motor2_' + n, gdl: { preset: 'motor2', ...g }, cadena: ls(new RegExp('^f2c_.*' + rc.source + '.*\\.json$')), curva: ls(new RegExp('^f2_curva_.*' + rv.source))[0], A: 1 }))
for (const m of [...comp, ...info]) console.log(`${m.nombre}: ${m.cadena.length} corridas · curva ${m.curva ? path.basename(m.curva) : 'FALTA'}`)
const run = (f, ...a) => cp.execFileSync(process.execPath, [__dirname + '/puntuacion.js', f, ...a], { encoding: 'utf8' })
const fc = R + 'modelos_final.json', fi = R + 'modelos_final_info_motor2.json'
fs.writeFileSync(fc, JSON.stringify(comp, null, 1)); fs.writeFileSync(fi, JSON.stringify(info, null, 1))
const ad6 = run(fc, '--reposo', '-61.8'), ad6s = run(fc, '--reposo', '-74.8')   // adenda 6 (PLAN §14.30): −61,8 decide; −74,8 sensibilidad
const bloques6 = ['Seki', 'tiempos', 'voltaje'].map(b => `— sin el bloque ${b} (con adenda 6):\n` + run(fc, '--reposo', '-61.8', '--sin', b)).join('\n')
const txt = run(fc), sinD4 = run(fc, '--sinD4'), bloques = ['Seki', 'tiempos', 'voltaje'].map(b => `— sin el bloque ${b}:\n` + run(fc, '--sin', b)).join('\n'), txtInfo = run(fi, '--informar')
// dianas: real dentro del 5–95 % de las semillas juntas (información)
const K = [['D7_primer', 'D7 primer disparo (s)'], ['D8_grupo_05_1', 'D8 disparos 0,5–1 s'], ['D9_tras2', 'D9 disparos tras 2 s'], ['D10_total', 'D10 total'], ['V_1a2', 'pausa 1,025–2,07 s'], ['D11_vmax', 'D11 máx. sin disparo'], ['D12_antesTardios', 'D12 subida previa'], ['DD_deriva', 'DD deriva'], ['D15_v_01', 'D15 +0,1 s'], ['D15_min', 'D15 mínimo'], ['D15_media_08_18', 'D15 0,8–1,8 s'], ['D5_cambio', 'D5 cambio tras disparo'], ['D3_meseta', 'D3 meseta'], ['D1_v_antes', 'D1 antes'], ['D17_disp', 'D17 disparos en reposo (real 0)'], ['D17_v', 'reposo libre en el cuerpo (adenda 6: −61,8)']]
const pct = (a, p) => { const s = a.filter(Number.isFinite).sort((x, y) => x - y); if (!s.length) return NaN; const i = p * (s.length - 1), f = Math.floor(i); return s[f] + (s[Math.min(f + 1, s.length - 1)] - s[f]) * (i - f) }
const real = { ...RM, D17_disp: 0, D17_v: -61.8 }
let tabla = '| Diana | real | ' + comp.map(m => m.nombre).join(' | ') + ' |\n|---|---|' + comp.map(() => '---|').join('') + '\n'
const sems = comp.map(m => m.cadena.flatMap(f => JSON.parse(fs.readFileSync(f, 'utf8')).semillas || []))
for (const [k, n] of K) tabla += `| ${n} | ${Number.isFinite(real[k]) ? (+real[k]).toFixed(3) : '—'} | ` + sems.map(S => { const xs = S.map(s => s[k]).filter(Number.isFinite), lo = pct(xs, 0.05), hi = pct(xs, 0.95); return xs.length ? `${pct(xs, 0.5).toFixed(3)} [${lo.toFixed(3)}–${hi.toFixed(3)}] ${real[k] >= lo && real[k] <= hi ? '✔' : '✘'}` : 'sin valores' }).join(' | ') + ' |\n'
const reposo = comp.map(m => { const js = m.cadena.map(f => JSON.parse(fs.readFileSync(f, 'utf8'))), j = js.find(x => x.reposoLibre) || js[0], el = j.reposoLibre && j.reposoLibre.elegida
  const rv = js.flatMap(x => (x.semillas || []).map(s => s.D17_v)).filter(Number.isFinite), med = rv.length ? pct(rv, 0.5).toFixed(2) : '—'
  const desc = !j.reposoLibre ? 'motor 1: V0 −63 de construcción (no hay árbol)' : `raíces estables del cuerpo ${JSON.stringify(j.reposoLibre.raices.map(r => [+r.v.toFixed(2), r.estable]))}; en la elegida: cuerpo ${el ? el[0].toFixed(2) : '—'}` + (el ? (el.length === 3 ? ` / zona ${el[1].toFixed(2)} / ramas ${el[2].toFixed(2)}` : ` / resto del árbol (${el.length - 1} compartimentos) ${Math.min(...el.slice(1)).toFixed(2)} … ${Math.max(...el.slice(1)).toFixed(2)}`) : ' (sin raíz estable cerca de −62: marcado)')
  return `- ${m.nombre}: ${desc}; reposo con ruido (mediana de las semillas) ${med} mV; E_n por corrida ${js.map(x => x.imposible ? 'pasivo imposible' : (x.ruido && x.ruido.EN != null ? (+x.ruido.EN).toFixed(1) + (x.ruido.calibrarEN && x.ruido.calibrarEN.imposible ? ' (borde: sin E_n que dé D13)' : '') : '—')).join(' / ')}` }).join('\n')
const md = `# Fase 3 · FINAL · puntuación (banco, ${new Date().toISOString()})\n\nRegla v3 + adendas 3, 4, 4b, 5b, 5c. «Es la mejor Full según la Fig. 3C y los datos de Seki, que se han usado para elegirla. La única prueba a ciegas es el examen sellado, y es débil: X2 apenas distingue modelos y R1 casi solo mide el ruido.» D17 no es predicción ciega (adenda 5c).\n\n## Puntuación CON la adenda 6 (reposo −61,8 ± 3; DECIDE, PLAN §14.30)\n\n\`\`\`\n${ad6}\`\`\`\n\n## Puntuación con la regla congelada hasta la 5c (sin la diana del reposo)\n\n\`\`\`\n${txt}\`\`\`\n\n## Sensibilidad: reposo −74,8 (S2A corregida con −13; solo informa)\n\n\`\`\`\n${ad6s}\`\`\`\n\n## Sin D4 (información)\n\n\`\`\`\n${sinD4}\`\`\`\n\n## Validación por bloques (información obligatoria)\n\n\`\`\`\n${bloques6}\n\n(regla hasta la 5c)\n${bloques}\`\`\`\n\n## Dianas: mediana [5–95 %] de las semillas juntas; ✔ = la real dentro\n\n${tabla}\n## Reposo libre y E_n por modelo\n${reposo}\n\n## Motor 2 (solo información, adenda 5b)\n\n\`\`\`\n${txtInfo}\`\`\`\n`
fs.writeFileSync(R + 'final.md', md); console.log(md)
