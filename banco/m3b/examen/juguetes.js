// banco/m3b/examen/juguetes.js — JUGUETES DEL EXAMEN 3b (misión 3 bis, 0.5; matemático, 04/12/2026; MISION §3 Fase 0.5).
// Casos sintéticos con respuesta conocida, que el examen tiene que acertar. Los ejecuta el revisor:  node banco/m3b/examen/juguetes.js
//   1. diferencia REAL: dos candidatos, uno a 2σ en el bloque B → elegir.js elige el bueno y el IC de la diferencia excluye 0.
//   2. diferencia NULA: dos candidatos iguales (otro ruido) → empate en todos los bloques (ningún IC excluye 0).
//   3. RUIDOSO: media bien, pero DE entre semillas enorme → falla por «variabilidad» y no pasa la puerta de B.
//   4. RÁFAGA FIJA: el pico no cambia con la intensidad → A2-grad FALLA.
//   5. SOLO AJUSTE: ajuste perfecto, comprobación mal → «calibración, no validación».
//   6. DETECCIÓN: la regla de disparo en JavaScript (medidas.detectarSalman) da lo mismo que en Python sobre 8 barridos reales de Salman
//      (pico: ±1 muestra, por empates de coma flotante entre la media móvil de numpy y la de JS; umbral y altura, exactos)
//      (necesita datos/3b/comprobacion/matematico/juguete_barridos.json, de exportar_barridos.py; si no está, se salta y se dice).
//   7. EMPAREJADO: candidatos con semillas distintas → elegir.js se niega.
//  31. M3B-35: fuera de concurso no gana ni desempata ni tiene AIC; ajustado_con debe ser una lista de códigos.
//  30. Cada s con su propio Ibias (buscarS); una DE no monótona nunca da s = 0.
//  29. M3B-30: s = 0 se decide y se queda con el Ibias sin ruido.
//  28. M3B-22: A3n exige sucesos sueltos (≤ 3 disparos) e irregulares (CV ≥ 0,5).
//  24. DE del ruido como en el dato (mediana de trozos de 0,5 s).  25–27. M3B-13: S fuera de la puerta, AIC con/sin J de Salman, piezas por J4.
//  20–23. M3B-12: máscara de ráfagas enteras, V medio NaN → no fiel, A3n no fiel → sin decidir, calibración del ruido (ventana del examen, ≥ 3 semillas).
//  15–19. M3B-11: asentar (A1 sin arranque), bloque determinista (|ΔΣz²| ≥ 4), --liston, ruido en un salto (lado de arriba), fidelidad de A3n con V medio.
//  14. OLOR: el protocolo A-red (y el de R) de un registro lleva olor numérico en los 4 tramos de olor.
//  13. NO CALIBRADO NO SALVA: un modelo que dispara en reposo con el ruido de la 3C sin calibrar FALLA R1.
//  12. MÁSCARA: J2-salto sin NaN con un disparo al arrancar; DE sin ±60 ms de disparos; ruido no calibrado → B «sin decidir».
//  11. SEKI: quien ajusta con Seki 2010 no valida con N; N2-semianchura solo informa.
//  10. CASI FIJA: sube 0,2 Hz/década sobre 60 Hz con poco ruido: la pendiente sola cumpliría; el tamaño mínimo (A2gT) la hace fallar.
//   9. MEDIDAS: medidas.js sobre trazas dibujadas a mano (una «3C» con 8 disparos; una red con ráfaga fija) da lo que se dibujó.
//   8. BORDES de las reglas: Wilson (19/20 cumple ≥ 0,95; 15/20 falla), pendiente (t), elasticidad (de 2 a 40 disparos con ±10 % falla).
// Los juguetes usan valores reales FALSOS (R_JUGUETE, abajo), no los sellados: así no dependen de los datos y no los enseñan.
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.join(__dirname, '..', '..', '..')
const J = require(path.join(EQ, 'banco', 'm3b', 'juicio.js')), E = require(path.join(EQ, 'banco', 'm3b', 'elegir.js')), M = require(path.join(__dirname, 'medidas.js'))

// ---- valores reales FALSOS (misma forma que reales_ajuste.json + reales_comprobacion.json)
const R_JUGUETE = {
  'J1-tau': { real: 7, escala: 'log', sigma_lectura_log: 0.1, sigma_entre_log: 0.8 }, 'J2-V0': { real: -45, sigma_lectura: 0.2, sigma_entre: 4 },
  'J2-salto': { real: 18, sigma_lectura: 0.2, sigma_entre: 9 }, 'J2-meseta': { real: -24, sigma_lectura: 0.2, sigma_entre: 4 }, 'J3-3C': { real: -17, sigma_lectura: 0.8, sigma_entre: 4 },
  'J3-S': { real: -12, sigma_lectura: 1, sigma_entre: 5 }, J4: { real: 1, sigma_lectura: 0.15, sigma_entre: 0.5 }, J6: { real: 80, sigma_lectura: 1.4, sigma_entre: 16 },
  R3: { real: 0.2, sigma_lectura: 0.03, sigma_entre: 0.1 }, R4: { real: 10, sigma_lectura: 3.16, sigma_entre: 5 }, R5: { real: 3, sigma_lectura: 1.73, sigma_entre: 1.5 },
  S: { grandes: { pendiente_media: 0.4, pendiente_DE: 0.2 }, pequenos: { pendiente_media: 0.6, pendiente_DE: 0.45 } },
  'N1-mV': { real: 4, sigma_lectura: 0.3, sigma_entre: 2 }, 'N1-Hz': { real: 5, sigma_lectura: 0.3, sigma_entre: 3 },
  'N2-adapt': { real: 75, sigma_lectura: 0, sigma_entre: 17 }, A2gT: { real: 0.53, sigma_lectura: 0.01, sigma_entre: 0.12 }, 'N2-semianchura': { real: 2, sigma_lectura: 0, sigma_entre: 0.45 }, _comp: true }

function azar(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function normal(u) { return Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u()) }

/** Un candidato sintético. o: { semilla, desvioB (en σ), ruidoB (factor de la DE), rafaga, ajusteMal, comprobMal, semillas } */
function candidato(nombre, o = {}) {
  const u = azar(o.semilla || 1), S = o.semillas || Array.from({ length: 20 }, (_, i) => 121 + i), V = {}
  const pon = (k, f) => { V[k] = { semillas: S, valores: S.map(f) } }
  const sigmaT = x => Math.sqrt(x.sigma_lectura ** 2 + x.sigma_entre ** 2)
  // ajuste: cerca del real (o lejos si ajusteMal)
  for (const k of ['J2-V0', 'J2-salto', 'J2-meseta', 'J3-3C', 'J3-S', 'J4', 'J6']) { const x = R_JUGUETE[k]; pon(k, () => x.real + (o.ajusteMal ? 4 : 0) * sigmaT(x) + 0.2 * sigmaT(x) * normal(u)) }
  pon('J1-tau', () => 7 * Math.exp(0.1 * normal(u)))
  // B
  const mal = o.comprobMal ? 4 : 0
  pon('R1', () => !o.comprobMal); pon('R7', () => !o.comprobMal); pon('R6', () => 30)
  pon('R3', () => 0.2 + (mal + (o.desvioB || 0)) * 0.104 + 0.02 * normal(u))
  pon('R4', () => Math.max(0, Math.round(10 + (mal + (o.desvioB || 0)) * 5.92 + (o.ruidoB || 1) * 1.5 * normal(u))))
  pon('R5', () => Math.max(0, Math.round(3 + mal * 2.3 + 1 * normal(u))))
  pon('R9', () => (o.comprobMal ? -0.1 : 2) + 0.5 * normal(u))
  // S, N
  pon('S-clase', () => 'grandes'); pon('S-pend', () => 0.4 + mal * 0.2 + 0.02 * normal(u)); pon('S-reobase', () => 14); pon('S-rebote', () => 0)
  pon('N1-mV', () => 4 + mal * 2 + 0.5 * normal(u)); pon('N1-Hz', () => 5 + mal * 3 + 0.5 * normal(u))
  pon('N2-adapt', () => 75 + mal * 17 + 3 * normal(u)); pon('N2-semianchura', () => 2 + mal * 0.45 + 0.05 * normal(u))
  // A (4 Full)
  for (let q = 0; q < 4; q++) {
    pon(`A1-${q}`, () => !o.comprobMal); pon(`A2r-${q}`, () => !o.comprobMal); pon(`A2pico-${q}`, () => 60); pon(`A2n-${q}`, () => 20)
    pon(`A2g-${q}`, () => o.casiFija ? 0.2 + 0.2 * normal(u) : (o.rafaga ? 0 : 8) + (o.comprobMal ? -8 : 0) + 1.5 * normal(u))
    pon(`A2gT-${q}`, () => o.casiFija ? 0.8 / 60 + 0.003 * normal(u) : o.rafaga || o.comprobMal ? 0.01 * Math.abs(normal(u)) : 0.6 + 0.05 * normal(u))
  }
  pon('A3n', () => !o.comprobMal)
  // R (resúmenes por variante: sin semillas)
  for (const id of ['px1.1', 'px0.9', 'entradax1.15', 'entradax0.85']) {
    V[`R-A1-${id}`] = { semillas: null, valores: Array(12).fill(!o.comprobMal) }; V[`R-A2r-${id}`] = { semillas: null, valores: Array(12).fill(!o.comprobMal) }
    V[`R-A2g-${id}`] = { semillas: null, valores: Array(4).fill(!o.rafaga && !o.comprobMal) }
  }
  V['R-int-p'] = { semillas: null, valores: [o.comprobMal ? 14 : 1.2] }; V['R-int-entrada'] = { semillas: null, valores: [0.8] }
  return { candidato: nombre, control: false, ajustado_con: ['J1-tau', 'J2-V0', 'J2-salto', 'J2-meseta', 'J3-3C', 'J3-S', 'J4', 'J6'], numeros_libres: o.k ?? 5, fuentes: [], fidelidad: [], valores: V }
}

const resultados = []
function prueba(nombre, ok, detalle) { resultados.push({ nombre, ok: !!ok, detalle }); console.log(`${ok ? 'BIEN ' : 'MAL  '} ${nombre}: ${detalle}`) }
const opc = { juguete: true, R: R_JUGUETE }

// 1. diferencia real
{ const e = E.elegir([candidato('bueno', { semilla: 1 }), candidato('desviado', { semilla: 2, desvioB: 2 })], opc)
  const p = e.pares[0]; prueba('1 diferencia real', e.ganador === 'bueno' && p.decide.bloque === 'B' && p.por_bloque.B.ic[1] < 0, `gana ${e.ganador} por ${p.decide.bloque}; ΔΣz² B = ${p.por_bloque.B.dif}, IC ${p.por_bloque.B.ic}`) }
// 2. diferencia nula
{ const e = E.elegir([candidato('uno', { semilla: 3 }), candidato('otro', { semilla: 4 })], opc)
  const p = e.pares[0], incl = E.ORDEN.every(b => !p.por_bloque[b] || (p.por_bloque[b].ic[0] <= 0 && p.por_bloque[b].ic[1] >= 0))
  prueba('2 diferencia nula', incl && p.decide.gana === null, `todos los IC incluyen 0: ${incl}; decisión: ${p.decide.bloque}`) }
// 3. ruidoso
{ const jj = J.juzgarCandidato(candidato('ruidoso', { semilla: 5, ruidoB: 25 }), { R: R_JUGUETE }), B = J.porBloque(jj)
  const v = jj.find(x => x.codigo === 'R4-var'), r4 = jj.find(x => x.codigo === 'R4')
  prueba('3 ruidoso no cumple', v && v.veredicto === 'FALLA' && !B.B.puerta, `R4: z = ${r4.z.toFixed(2)} (${r4.veredicto}), DE ${r4.de.toFixed(1)} > límite ${r4.variabilidad.limite.toFixed(1)} → ${v ? v.veredicto : 'sin rasgo var'}; puerta B: ${B.B.puerta}`) }
// 4. ráfaga fija
{ const jj = J.juzgarCandidato(candidato('rafaga', { semilla: 6, rafaga: true }), { R: R_JUGUETE }), g = jj.filter(x => x.base === 'A2g')
  prueba('4 ráfaga fija falla A2-grad', g.length === 4 && g.every(x => x.veredicto !== 'CUMPLE') && g.some(x => x.veredicto === 'FALLA') && !J.porBloque(jj).A.puerta,
    g.map(x => `${x.codigo} t=${x.t.toFixed(2)} ${x.veredicto}`).join('; ')) }
// 5. solo ajuste
{ const e = E.elegir([candidato('bueno', { semilla: 7 }), candidato('calibrado', { semilla: 8, comprobMal: true })], opc)
  const pl = e.pliegues.find(x => x.candidato === 'calibrado'), pb = e.pliegues.find(x => x.candidato === 'bueno')
  prueba('5 solo ajuste → calibración', pl.marca === 'calibración, no validación' && pb.marca === 'validación' && e.ajuste.calibrado.suma_z2 < 10,
    `calibrado: ${pl.marca} (Σz² ajuste ${e.ajuste.calibrado.suma_z2}); bueno: ${pb.marca}`) }
// 6. detección
{ const f = path.join(EQ, 'datos', '3b', 'comprobacion', 'matematico', 'juguete_barridos.json')
  if (!fs.existsSync(f)) prueba('6 detección JS = Python', true, 'SALTADA: falta juguete_barridos.json (python banco/m3b/examen/exportar_barridos.py)')
  else { const B = JSON.parse(fs.readFileSync(f, 'utf8')).barridos; let igual = 0; const det = []
    for (const b of B) { const js = M.detectarSalman(b.v); const ok = js.length === b.python.length && js.every((q, i) => q.i_umbral === b.python[i].i_umbral && Math.abs(q.i_pico - b.python[i].i_pico) <= 1 && Math.abs(q.amp - b.python[i].amp) < 0.01)
      igual += ok; det.push(`${path.basename(b.archivo)}#${b.barrido}: py ${b.python.length} / js ${js.length}${ok ? '' : ' ≠'}`) }
    prueba('6 detección JS = Python', igual === B.length, `${igual}/${B.length} barridos idénticos (${det.join(', ')})`) } }
// 7. emparejado
{ let err = null; try { E.elegir([candidato('a', { semilla: 9 }), candidato('b', { semilla: 10, semillas: Array.from({ length: 20 }, (_, i) => 141 + i) })], opc) } catch (e) { err = e.message }
  prueba('7 semillas distintas → se niega', err && /emparejar/.test(err), err ? err.slice(0, 90) : 'no dio error') }
// 8. bordes
{ const a = J.juzgarSiNo({ vals: [...Array(19).fill(true), false], umbral: 0.95 }), b = J.juzgarSiNo({ vals: [...Array(15).fill(true), ...Array(5).fill(false)], umbral: 0.95 })
  const c = J.juzgarPendiente({ vals: [1, 1.1, 0.9, 1, 1.05] }), d = J.juzgarPendiente({ vals: [0.1, -0.2, 0.3, -0.1, 0.05] })
  const e = Math.log((40 + 1) / (2 + 1)) / Math.log(1.1 / 0.9), ze = 3 * Math.abs(e) / 5
  prueba('8 bordes', a.veredicto === 'CUMPLE' && b.veredicto === 'FALLA' && c.veredicto === 'CUMPLE' && d.veredicto === 'FALLA' && ze > 3,
    `19/20: ${a.veredicto}; 15/20: ${b.veredicto} (Wilson ${b.wilson.map(x => x.toFixed(2))}); pendiente clara: ${c.veredicto} (t=${c.t.toFixed(1)}); ruido: ${d.veredicto}; 2→40 disparos: e=${e.toFixed(1)}, z=${ze.toFixed(1)} → ${J.veredicto(ze)}`) }

// 9. medidas sobre trazas sintéticas (sin simular): una «3C» dibujada a mano y una red con ráfaga fija
{ const c = 1, pre = 12000, dur = 5977, post = 2000, n = (pre + dur + post) / c, v = new Array(n), ts = [180, 604, 879, 1014, 2092, 2894, 4232, 5900].map(t => pre + t)
  for (let i = 0; i < n; i++) { const t = (i + 1) * c; v[i] = t < pre ? -45.3 : t < pre + dur ? -45.3 + 21 * (1 - Math.exp(-(t - pre) / 27)) : -45.3 }
  for (const t of ts) for (let k = -1; k <= 2; k++) v[Math.round(t / c) + k] = 5
  const res = { grabar_cada_ms: c, protocolo_def: { nombre: 'B-3c-5977', V_objetivo_mV: -45.3, tramos: [{ ms: pre, etiqueta: 'pre' }, { ms: dur, etiqueta: 'escalon' }, { ms: post, etiqueta: 'post' }] }, resultado: [{ v, disparos: ts }] }
  const b = M.medirB(res), a = M.medirAjuste3C(res)
  const fullTs = q => { const o = []; for (const on of [2000, 11000, 20000, 29000]) for (let k = 0; k < 6; k++) o.push(on + 20 + 10 * k + q); return o }
  const tr = [['reposo', 2000], ['olor', 1000, 'X4', 1e-2], ['pausa', 8000], ['olor', 1000, 'grad', 1e-6], ['pausa', 8000], ['olor', 1000, 'grad', 1e-4], ['pausa', 8000], ['olor', 1000, 'grad', 1e-2], ['final', 2000]]
  let t0 = 0; const tramos = tr.map(([etiqueta, ms, serie, intensidad]) => { const o = { desde_ms: t0, ms, etiqueta, serie, intensidad }; t0 += ms; return o })
  const A = M.medirA({ tramos, full: [0, 1, 2, 3].map(q => ({ ts: fullTs(q) })) })
  prueba('9 medidas sobre trazas sintéticas', b.R4 === 8 && b.R1 && b.R5 === 2 && Math.abs(b.R3 - 0.18) < 0.002 && b.R7 && Math.abs(a['J2-V0'] + 45.3) < 0.01 && Math.abs(a['J2-meseta'] + 24.3) < 0.5 && A['A1-0'] && A['A2r-0'] && Math.abs(A['A2g-0']) < 1e-9,
    `R4=${b.R4} R5=${b.R5} R3=${b.R3.toFixed(3)} s R1=${b.R1} R7=${b.R7}; J2-V0=${a['J2-V0'].toFixed(2)} J2-meseta=${a['J2-meseta'].toFixed(2)} J2-salto=${a['J2-salto'].toFixed(1)}; ráfaga fija: pendiente A2g=${A['A2g-0'].toFixed(3)}, pico=${A['A2pico-0'].toFixed(0)} Hz`) }

// 10. ráfaga CASI fija (revisor, revision-examen.md §2.1): pico de 60 Hz que sube 0,2 Hz por década con ruido 0,2 → debe FALLAR (por tamaño)
{ const jj = J.juzgarCandidato(candidato('casi_fija', { semilla: 11, casiFija: true }), { R: R_JUGUETE }), g = jj.filter(x => x.base === 'A2g'), t = jj.filter(x => x.base === 'A2gT')
  prueba('10 ráfaga casi fija falla', t.length === 4 && t.every(x => x.veredicto === 'FALLA') && !J.porBloque(jj).A.puerta,
    `pendiente: ${g.map(x => x.veredicto).join('/')}; tamaño G: ${t.map(x => `${x.media.toFixed(3)} z=${x.z.toFixed(1)} ${x.veredicto}`).join('; ')}`) }

// 11. quien declara haber usado Seki 2010 para ajustar no valida con el bloque N (y N2-semianchura no decide para nadie)
{ const c = candidato('usa_seki', { semilla: 12, comprobMal: true }); c.ajustado_con = [...c.ajustado_con, 'Seki2010']
  for (const k of Object.keys(c.valores)) if (/^N/.test(k)) c.valores[k].valores = c.valores[k].valores.map(() => ({ 'N1-mV': 4, 'N1-Hz': 5, 'N2-adapt': 75, 'N2-semianchura': 2 })[k])
  const e = E.elegir([candidato('bueno', { semilla: 13 }), c], opc), pl = e.pliegues.find(x => x.candidato === 'usa_seki')
  const semi = e.juicio.usa_seki.find(x => x.codigo === 'N2-semianchura')
  prueba('11 Seki usado → N no valida; semianchura informa', e.puerta.usa_seki.N && pl.marca === 'calibración, no validación' && semi && !semi.decide,
    `puerta N: ${e.puerta.usa_seki.N}; marca: ${pl.marca}; N2-semianchura decide: ${semi && semi.decide}`) }

// 12. máscara de disparos: J2-salto nunca NaN aunque haya un disparo al empezar el escalón; la DE se mide sin ±60 ms; ruido no calibrado → B SIN DECIDIR
{ const c = 1, n = 16000, v = new Array(n), ts = [12005, 9000]
  for (let i = 0; i < n; i++) { const t = (i + 1) * c; v[i] = (t < 12000 ? -45.3 : -24) + 1.0 * Math.sin(i * 0.7) }
  for (const t of ts) for (let k = -2; k <= 3; k++) v[t + k] = 20
  const res = { grabar_cada_ms: c, protocolo_def: { nombre: 'B-3c-x', tramos: [{ ms: 12000, etiqueta: 'pre' }, { ms: 3000, etiqueta: 'escalon' }, { ms: 1000, etiqueta: 'post' }] }, resultado: [{ v, disparos: ts }] }
  const a = M.medirAjuste3C(res), b = M.medirB(res)
  const cand = candidato('ruido_nc', { semilla: 14 }); cand.no_calibrado = ['3C']
  const jj = J.juzgarCandidato(cand, { R: R_JUGUETE }), B = jj.filter(x => x.bloque === 'B' && x.decide)
  const cs = candidato('salman_nc', { semilla: 15 }); cs.no_calibrado = ['Salman']; for (const k of ['S-pend', 'S-clase', 'J1-tau', 'J3-S', 'J4']) delete cs.valores[k]
  const js = J.juzgarCandidato(cs, { R: R_JUGUETE }), Sx = js.filter(x => (x.bloque === 'S' || ['J1-tau', 'J3-S', 'J4'].includes(x.codigo)) && x.decide)
  prueba('12 máscara y ruido no calibrado', Number.isFinite(a['J2-salto']) && Math.abs(b._fiel.DE_antes_mV - 0.707) < 0.05 && B.every(x => x.veredicto === 'SIN DECIDIR') && J.porBloque(jj).B.puerta && Sx.length >= 4 && Sx.every(x => x.veredicto === 'SIN DECIDIR') && J.porBloque(js).S.puerta,
    `Salman no calibrado: ${Sx.map(x => x.codigo + ' ' + x.veredicto).join(', ')}; J2-salto = ${a['J2-salto'].toFixed(2)} (disparo a 5 ms del escalón); DE antes sin disparos = ${b._fiel.DE_antes_mV.toFixed(3)} (seno de amplitud 1 → 0,707); B con ruido no calibrado: ${[...new Set(B.map(x => x.veredicto))].join('/')}, puerta ${J.porBloque(jj).B.puerta}`) }

// 13. «no calibrado» no salva a quien dispara en reposo: ruido de la 3C sin calibrar y R1 = 0/20 → R1 FALLA y la puerta B no pasa
{ const c = candidato('dispara_en_reposo', { semilla: 16 }); c.no_calibrado = ['3C']; c.valores.R1.valores = c.valores.R1.valores.map(() => false)
  const jj = J.juzgarCandidato(c, { R: R_JUGUETE }), r1 = jj.find(x => x.codigo === 'R1'), r4 = jj.find(x => x.codigo === 'R4')
  prueba('13 no calibrado no mejora veredictos', r1.veredicto === 'FALLA' && !J.porBloque(jj).B.puerta && r4.veredicto === 'SIN DECIDIR',
    `R1: ${r1.k}/${r1.n} → ${r1.veredicto} (z ${r1.z.toFixed(1)}); R4 bien medido → ${r4.veredicto} (z ${r4.z.toFixed(1)}); puerta B ${J.porBloque(jj).B.puerta}`) }

// 14. el protocolo A-red de un registro tiene olor en sus 4 tramos de olor (fallo de la F1: «…_a_1e-2» se leía como resta → NaN → sin olor)
{ const P = require(path.join(__dirname, 'protocolos.js'))
  // registro de un modelo real (full-v3, sellado por el guion del banco) si ya tiene olor_Hz; si no, uno de ejemplo
  let reg = { '3C': { gSello_nS: 0, ESello_mV: 0, Ibias_pA: 0, I_escalon_pA: 100, ruido: null }, Salman: { calibrado: false }, libre: { R_MOhm: 100, Ibias_seki_pA: 0, Ibias_A3n_pA: 0, ruido_A3n: null }, red: { olor_Hz: 254.7 }, sensibles: [] }, de = 'ejemplo'
  try { const r3 = JSON.parse(fs.readFileSync(path.join(EQ, 'modelos', 'full-v3', 'registro.json'), 'utf8')); if (r3.red && Number.isFinite(r3.red.olor_Hz)) { reg = r3; de = 'full-v3' } } catch (e) {}
  const A = P.protocolos(reg)['A-red'].tramos.filter(t => t.etiqueta === 'olor'), Rv = P.redTramos(reg.red.olor_Hz, JSON.parse(fs.readFileSync(path.join(__dirname, 'A2grad_tasas.json'), 'utf8')).resumen_escalar.media_24_con_inhibiciones['olor_extra_relativo_a_1e-2'], 1.15).tramos.filter(t => t.etiqueta === 'olor')
  const src = fs.readFileSync(path.join(__dirname, 'robustez.js'), 'utf8')
  const g = A.filter(t => t.serie === 'grad').map(t => t.olor_extra_Hz)
  prueba('14 A-red con olor numérico', A.length === 4 && A.every(t => Number.isFinite(t.olor_extra_Hz) && t.olor_extra_Hz > 0) && new Set(g).size === 3 && Rv.every(t => Number.isFinite(t.olor_extra_Hz)) && !/\.olor_extra_relativo_a_1e-2/.test(src),
    `registro de ${de}; A-red: ${A.map(t => `${t.intensidad}:${t.olor_extra_Hz}`).join(', ')}; R ×1,15: ${Rv.map(t => t.olor_extra_Hz).join(', ')}`) }

// ---------------------------------------------------------------- M3B-11 (listón F1): un juguete por punto ----------------------------
// 15. «asentar»: el arranque de la red (ráfaga en los primeros 300 ms) no cuenta en A1
{ const P = require(path.join(__dirname, 'protocolos.js'))
  const T = P.redTramos(100, { '1e-6': 0.188, '1e-4': 0.419, '1e-2': 1 }, 1).tramos; let t0 = 0; const tr = T.map(x => { const o = { ...x, desde_ms: t0 }; t0 += x.ms; return o })
  const x4 = tr.find(x => x.serie === 'X4').desde_ms, ts = [...Array(20).keys()].map(k => 10 + 14 * k).concat([...Array(8).keys()].map(k => x4 + 30 + 40 * k))
  const A = M.medirA({ tramos: tr, full: [{ ts }] })
  prueba('15 asentar: el arranque no cuenta en A1', T[0].etiqueta === 'asentar' && T[0].ms === 2000 && T[1].etiqueta === 'reposo' && A['A1-0'] === true, `primer tramo ${T[0].etiqueta} ${T[0].ms} ms; 20 disparos en 0–0,3 s → A1 ${A['A1-0']}`) }
// 16. bloque determinista: una diferencia pequeña de Σz² (IC de anchura 0) NO decide; una grande, sí
{ const base = s => candidato('det' + s, { semilla: 21 }), a = base('a'), b = base('b'), c = base('c')
  a.valores['S-pend'].valores = a.valores['S-pend'].valores.map(() => 0.40); b.valores['S-pend'].valores = b.valores['S-pend'].valores.map(() => 0.70); c.valores['S-pend'].valores = c.valores['S-pend'].valores.map(() => 1.60)
  const e1 = E.elegir([a, b], opc), e2 = E.elegir([a, c], opc), p1 = e1.pares[0], p2 = e2.pares[0]
  prueba('16 determinista: |ΔΣz²| < 4 no decide', p1.decide.bloque !== 'S' && p1.por_bloque.S.determinista && p2.decide.bloque === 'S' && p2.decide.gana === 'deta',
    `ΔΣz² S = ${p1.por_bloque.S.dif} → ${p1.decide.bloque}; ΔΣz² S = ${p2.por_bloque.S.dif} → ${p2.decide.bloque} (gana ${p2.decide.gana})`) }
// 17. --liston: solo controles → sin --liston se niega; con --liston compara y da ganador
{ const a = candidato('ctl-a', { semilla: 22 }), b = candidato('ctl-b', { semilla: 23, desvioB: 2 }); a.control = b.control = true
  let err = null; try { E.elegir([a, b], opc) } catch (e) { err = e.message }
  const e = E.elegir([a, b], { ...opc, liston: true })
  prueba('17 --liston', err && /--liston/.test(err) && e.modo === 'listón' && e.ganador === 'ctl-a' && !e.controles_que_ganan_a_todos.length, `sin --liston: «${err && err.slice(0, 50)}…»; con --liston: ganador ${e.ganador}, modo ${e.modo}`) }
// 18. calibración del ruido (calibrar_registro.elegirS, la elección pura sobre lo medido): objetivo dentro de un SALTO → el primer s que
//     alcanza la DE pedida (lado de arriba; una DE NaN = dispara sin parar cuenta como «alcanza»), calibrado; nunca llega → no calibrado
{ const { elegirS } = require(path.join(__dirname, 'calibrar_registro.js'))
  const salto = elegirS([{ s: 0, de: 0.2 }, { s: 0.1, de: 0.21 }, { s: 0.4, de: 0.25 }, { s: 1.6, de: 3.0 }, { s: 0.8, de: 0.3 }, { s: 1.2, de: null }], 1.37)
  const nunca = elegirS([{ s: 0, de: 0.1 }, { s: 0.1, de: 0.1 }, { s: 102.4, de: 0.4 }], 1.37)
  prueba('18 ruido en un salto → lado de arriba', salto.calibrado === true && salto.s === 1.2 && nunca.calibrado === false, `salto: s = ${salto.s} (calibrado ${salto.calibrado}); inalcanzable: calibrado ${nunca.calibrado}`) }
// 19. fidelidad de A3n: V medio fuera de ±1 mV del objetivo → aviso «no fiel» (la LN genérica quedó despolarizada sin aviso)
{ const R = require(path.join(__dirname, 'rasgos.js')), n = 11000, v = Array.from({ length: n }, (_, i) => -13 + 1.3 * Math.sin(i * 0.9))
  const res = { semilla: 1, grabar_cada_ms: 1, protocolo_def: { nombre: 'A3n', objetivo: { depol_mV: 14.5, DE_mV: 1.37, V_mV: -50.5 }, tramos: [{ ms: 1000, etiqueta: 'arranque' }, { ms: 10000, etiqueta: 'meseta' }] }, resultado: [{ v, disparos: [] }] }
  const x = R.extraer([{ archivo: 'juguete_A3n', res }])
  prueba('19 fidelidad A3n mira el V medio', x.fidelidad.some(f => /V medio/.test(f)), x.fidelidad.join(' | ') || 'sin aviso') }

// ---------------------------------------------------------------- M3B-12 (A3n fiel) -------------------------------------------------
// 20. máscara de ráfagas: una ráfaga con cola de 400 ms sobre ruido de DE 0,5 mV → la DE medida es la del ruido (la de ±60 ms no lo era)
{ const c = 1, n = 11000, ru = azar(31), v = Array.from({ length: n }, () => -50 + 0.5 * normal(ru)), ts = [5000, 5020, 5040, 5060]
  for (let i = 5000; i < 5500; i++) v[i] += i < 5070 ? 30 : 12 * Math.exp(-(i - 5070) / 120)
  const de = M.deSinDisparos(v, c, ts, 1000, 11000), vm = M.vMediaSinDisparos(v, c, ts, 1000, 11000)
  const malo60 = M.enmascarar(v, c, ts).malo, x60 = []; for (let i = 1000; i < 11000; i++) if (!malo60[i]) x60.push(v[i])
  const m60 = x60.reduce((a, b) => a + b, 0) / x60.length, de60 = Math.sqrt(x60.reduce((a, b) => a + (b - m60) ** 2, 0) / x60.length)
  prueba('20 máscara de ráfagas: la cola no cuenta como ruido', Math.abs(de - 0.5) < 0.05 && de60 > 0.7 && Math.abs(vm + 50) < 0.05, `DE con ráfagas tapadas ${de.toFixed(3)} (ruido 0,5); con ±60 ms ${de60.toFixed(3)}; V medio ${vm.toFixed(2)}`) }
// 21. V medio no medible (todo tapado: disparo continuo) → corrida NO fiel
{ const R = require(path.join(__dirname, 'rasgos.js')), n = 11000, v = Array.from({ length: n }, (_, i) => -20 + 10 * Math.sin(i)), ts = Array.from({ length: 1000 }, (_, k) => 1 + 11 * k)
  const res = { semilla: 1, grabar_cada_ms: 1, protocolo_def: { nombre: 'A3n', objetivo: { depol_mV: 14.5, DE_mV: 1.37, V_mV: -50.5 }, tramos: [{ ms: 1000, etiqueta: 'arranque' }, { ms: 10000, etiqueta: 'meseta' }] }, resultado: [{ v, disparos: ts }] }
  const x = R.extraer([{ archivo: 'juguete_A3n_todo', res }])
  prueba('21 V medio no medible → NO fiel', x.fidelidad.some(f => /no medible/.test(f)) && x.no_fiel.includes('A3n'), x.fidelidad.join(' | ')) }
// 22. A3n no fiel → SIN DECIDIR (z = 2,5), y nunca mejor: un A3n que falla sigue fallando
{ const a = candidato('a3n_nf_bien', { semilla: 32 }); a.no_fiel = ['A3n']
  const b = candidato('a3n_nf_mal', { semilla: 33 }); b.no_fiel = ['A3n']; b.valores.A3n.valores = b.valores.A3n.valores.map(() => false)
  const ja = J.juzgarCandidato(a, { R: R_JUGUETE }).find(x => x.codigo === 'A3n'), jb = J.juzgarCandidato(b, { R: R_JUGUETE }).find(x => x.codigo === 'A3n')
  prueba('22 A3n no fiel → sin decidir, nunca mejor', ja.veredicto === 'SIN DECIDIR' && jb.veredicto === 'FALLA', `cumplía → ${ja.veredicto} (z ${ja.z}); fallaba → ${jb.veredicto} (z ${jb.z.toFixed(2)})`) }

// 23. la calibración del ruido usa la ventana que mide el examen y ≥ 3 semillas (calibrar_registro.REGLAS.ruido, técnico) y la misma máscara
{ const C = require(path.join(__dirname, 'calibrar_registro.js')), rr = (C.REGLAS || {}).ruido || {}, src = fs.readFileSync(path.join(__dirname, 'calibrar_registro.js'), 'utf8')
  const ok = Array.isArray(rr.semillas) && rr.semillas.length >= 3 && Array.isArray(rr.ventana_A3n_ms) && rr.ventana_A3n_ms[0] === 2000 && rr.ventana_A3n_ms[1] === 11000 && /deSinDisparos/.test(src) && /vMediaSinDisparos/.test(src)
  prueba('23 calibración: ventana del examen, ≥ 3 semillas, misma máscara', ok, `semillas ${JSON.stringify(rr.semillas)}; ventana A3n ${JSON.stringify(rr.ventana_A3n_ms)} ms (= la de medirA3n: 1 s tras empezar la meseta hasta el final); usa deSinDisparos y vMediaSinDisparos`) }

// 24. la DE del ruido se mide como en el dato (M3B-13): mediana de las DE de trozos de 0,5 s → una deriva lenta no cuenta como ruido
{ const c = 1, ru = azar(41), v = Array.from({ length: 11000 }, (_, i) => -50 + 2 * Math.sin(2 * Math.PI * i / 8000) + 0.5 * normal(ru))
  const de = M.deSinDisparos(v, c, [], 1000, 11000), xs = v.slice(1000), m = xs.reduce((a, b) => a + b, 0) / xs.length, deEntera = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / xs.length)
  prueba('24 DE como en el dato (trozos de 0,5 s)', Math.abs(de - 0.5) < 0.08 && deEntera > 1.2, `DE por trozos ${de.toFixed(3)} (ruido 0,5); ventana entera ${deEntera.toFixed(3)} (lleva la deriva)`) }

// ---------------------------------------------------------------- M3B-13 (Salman de identidad no verificada) -----------------------
// 25. con identidad «no_verificada», S no está en la puerta y va después de A y R: un candidato que solo falla S pasa la puerta
{ const c = candidato('falla_S', { semilla: 51 }); c.valores['S-pend'].valores = c.valores['S-pend'].valores.map(() => 3)
  const e = E.elegir([candidato('ref', { semilla: 52 }), c], opc)
  prueba('25 S fuera de la puerta (identidad no verificada)', e.identidad_salman === 'no_verificada' && e.orden_bloques.join('') === 'BARSN' && !e.puerta.falla_S.S && e.puerta.falla_S.todo === true,
    `orden ${e.orden_bloques.join('→')}; puerta S ${e.puerta.falla_S.S}, puerta total ${e.puerta.falla_S.todo}`) }
// 26. AIC con y sin J1-tau/J3-S/J4: se informan los dos y se avisa si el orden cambia
{ const x = candidato('x_J4_mal', { semilla: 53, k: 4 }); x.valores.J4.valores = x.valores.J4.valores.map(() => 4)
  const y = candidato('y', { semilla: 54, k: 4 }); y.valores['J2-V0'].valores = y.valores['J2-V0'].valores.map(() => -45 + 8)
  const e = E.elegir([x, y], opc)
  prueba('26 AIC con y sin los J de Salman', e.ajuste.x_J4_mal.sin_J_Salman && e.ajuste.x_J4_mal.AIC > e.ajuste.y.AIC && e.ajuste.x_J4_mal.sin_J_Salman.AIC < e.ajuste.y.sin_J_Salman.AIC && e.avisos.some(a => /AIC cambia/.test(a)),
    `AIC con: x ${e.ajuste.x_J4_mal.AIC} / y ${e.ajuste.y.AIC}; sin: x ${e.ajuste.x_J4_mal.sin_J_Salman.AIC} / y ${e.ajuste.y.sin_J_Salman.AIC}; aviso: ${e.avisos.find(a => /AIC/.test(a)) ? 'sí' : 'no'}`) }
// 27. pieza puesta solo por J4: se declara (parametros.json → depende_de_J4) y elegir.js la enseña (en F3 se informa también sin ella)
{ const c = candidato('con_freno', { semilla: 55 }); c.depende_de_J4 = ['gKCa (freno lento)']
  const e = E.elegir([candidato('sin', { semilla: 56 }), c], opc)
  prueba('27 piezas que dependen de J4 se declaran', JSON.stringify(e.ajuste.con_freno.depende_de_J4) === '["gKCa (freno lento)"]' && e.pliegues.find(p => p.candidato === 'con_freno').depende_de_J4.length === 1,
    `depende_de_J4: ${JSON.stringify(e.ajuste.con_freno.depende_de_J4)}`) }

// ---------------------------------------------------------------- M3B-22 (A3n: sueltos e irregulares) ----------------------------
// 28. un reloj (CV 0,09) y unos dobletes rítmicos FALLAN A3n; un proceso tipo Poisson CUMPLE; una ráfaga de 5 disparos por suceso FALLA
{ const T = [{ ms: 1000, etiqueta: 'arranque' }, { ms: 10000, etiqueta: 'meseta' }], v = Array(11000).fill(-50)
  const caso = ts => M.medirA3n({ grabar_cada_ms: 1, protocolo_def: { nombre: 'A3n', tramos: T }, resultado: [{ v, disparos: ts }] })
  const u = azar(61), reloj = [], dob = [], poi = [], raf = []
  for (let t = 1300; t < 11000; t += 600 + 54 * normal(u)) reloj.push(t)
  for (let t = 1200; t < 10900; t += 700) dob.push(t, t + 8)
  for (let t = 1000 - Math.log(u()) * 600; t < 11000; t -= Math.log(u() + 1e-12) * 600) poi.push(t)
  for (let t = 1500; t < 11000; t += 900 - Math.log(u() + 1e-12) * 400) for (let k = 0; k < 5; k++) raf.push(t + 6 * k)
  const r = caso(reloj), d = caso(dob), p = caso(poi), b = caso(raf)
  prueba('28 A3n: reloj y dobletes rítmicos fallan; Poisson cumple', !r.A3n && !d.A3n && p.A3n && !b.A3n,
    `reloj CV ${r['A3n-CV'].toFixed(2)} → ${r.A3n}; dobletes CV ${d['A3n-CV'].toFixed(2)} → ${d.A3n}; Poisson CV ${p['A3n-CV'].toFixed(2)} → ${p.A3n}; ráfagas de 5 → ${b.A3n} (máx ${b['A3n-max_por_suceso']})`) }

// 29. M3B-30: «s = 0 va siempre con el Ibias SIN ruido» (calibrar_registro.ibiasDeRonda), en la 3C y en A3n
{ const C = require(path.join(__dirname, 'calibrar_registro.js')), src = fs.readFileSync(path.join(__dirname, 'calibrar_registro.js'), 'utf8')
  const f = C.ibiasDeRonda, ok = typeof f === 'function' && f(null, 203, 150) === 150 && f({ sigmaE: 0 }, 203, 150) === 150 && f({ sigmaE: 0.5, mediaE: 1.5 }, 203, 150) === 203
  const usos = (src.match(/ibiasDeRonda\(/g) || []).length
  prueba('29 s = 0 con el Ibias sin ruido', ok && usos >= 3, `función ${typeof f}; sin ruido → ${f && f(null, 203, 150)}, con ruido → ${f && f({ sigmaE: 0.5, mediaE: 1.5 }, 203, 150)}; usos en el guion: ${usos} (definición + 3C + A3n)`) }

// 30. M3B (3.ª ronda A): cada s con su propio Ibias (calibrar_registro.buscarS); una DE(s) NO monótona nunca da s = 0 si DE(0) < objetivo
{ const C = require(path.join(__dirname, 'calibrar_registro.js')), src = fs.readFileSync(path.join(__dirname, 'calibrar_registro.js'), 'utf8')
  const curva = s => (s === 0 ? 0.2 : s < 0.5 ? 0.2 : s < 1 ? 3.0 : s < 4 ? 0.8 : 2.0), ya = () => 2.0
  const r1 = typeof C.buscarS === 'function' ? C.buscarS(curva, 1.09) : null, r2 = typeof C.buscarS === 'function' ? C.buscarS(ya, 1.09) : null
  const usa = /deConIbiasPropio/.test(src) && /buscarS\(/.test(src)
  prueba('30 cada s con su Ibias; DE no monótona nunca da s = 0', r1 && r1.s > 0 && r1.calibrado && r2 && r2.s === 0 && usa,
    `no monótona → s = ${r1 && r1.s} (calibrado ${r1 && r1.calibrado}); DE(0) ≥ objetivo → s = ${r2 && r2.s}; el guion usa buscarS con deConIbiasPropio: ${usa}`) }

// 31. M3B-35 y formato: un candidato «fuera de concurso» no gana aunque sea el mejor ni entra en AIC; ajustado_con como objeto → error claro
{ const a = candidato('bueno_fuera', { semilla: 71 }); a.fuera_de_concurso = true; a.rotulo = '6 números ajustados + 4–5 que dependen de valores sin dato'
  const b = candidato('peor_dentro', { semilla: 72, desvioB: 2 })
  const e = E.elegir([a, b], opc)
  const c = candidato('formato_mal', { semilla: 73 }); c.ajustado_con = { J2: 'V0' }
  let err = null; try { E.elegir([c, candidato('x', { semilla: 74 })], opc) } catch (x) { err = x.message }
  prueba('31 fuera de concurso no gana; formato de ajustado_con', e.ganador === 'peor_dentro' && e.ajuste.bueno_fuera.AIC === null && e.fuera_de_concurso.bueno_fuera && err && /LISTA de códigos/.test(err),
    `ganador ${e.ganador} (el mejor está fuera de concurso), AIC del de fuera ${e.ajuste.bueno_fuera.AIC}; formato mal → «${err && err.slice(0, 60)}…»`) }

const mal = resultados.filter(r => !r.ok)
console.log(`\n${resultados.length - mal.length}/${resultados.length} juguetes bien.` + (mal.length ? ' MAL: ' + mal.map(r => r.nombre).join(', ') : ''))
fs.mkdirSync(path.join(EQ, 'banco', 'registros', 'm3b'), { recursive: true })
fs.writeFileSync(path.join(EQ, 'banco', 'registros', 'm3b', 'juguetes_examen.json'), JSON.stringify({ fecha: new Date().toISOString(), resultados }, null, 1))
process.exit(mal.length ? 1 : 0)
