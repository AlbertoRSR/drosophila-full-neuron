// Fase 3, etapa 1: evaluación del cribado (ligero). Arma modelos_etapa1.json (un modelo por punto: su 3C a 50 pA / D6 1,71 + su curva de Seki con la g_r elegida),
// llama a puntuacion.js y decide qué módulos pasan (regla v3 §3: el mejor punto del módulo mejora a M0 en la MISMA base tras la penalización; como mucho 3,
// los de mayor mejora). Escribe banco/registros/fase3/etapa1.md. Uso: node banco/f3/criba.js
const fs = require('fs'), path = require('path'), cp = require('child_process'), E = path.join(__dirname, '..', '..'), d = E + '/banco/resultados/', R = E + '/banco/registros/fase3/'
const MOD = JSON.parse(fs.readFileSync(__dirname + '/modulos.json', 'utf8')), bases = fs.readFileSync(__dirname + '/bases.txt', 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map((l, i) => { let t = l.split(/\s+/), nom = 'B' + (i + 1); if (/^B\d/.test(t[0])) { nom = t[0]; t = t.slice(1) } const [h, ka, P, tau, s, gNa, gKdr, mallaBase] = t; return { nom, h, ka: +ka, P: 0, tau: +tau, s, gNa: +gNa, gKdr: +gKdr, mallaBase } })
const modelos = [], faltan = []
for (const b of bases) for (const [m, L] of Object.entries(MOD)) if (!m.startsWith('_')) for (const p of L) {
  const nm = `${b.nom}_${p.nom}`, P = p.P ?? 0, pre = `f2c_h${b.h}_ka${b.ka}_P${P}_t${b.tau}_m${nm}_s${b.s}_`, fc = fs.readdirSync(d).filter(f => f.startsWith(pre) && f.includes('_p50_d1.71'))
  const cu = fs.readdirSync(d).filter(f => f.startsWith(`f2_curva_h${b.h}_ka${b.ka}_P${P}_t${b.tau}_m${nm}_s${b.s}_`))
  if (!fc.length || !cu.length) { faltan.push(nm); continue }
  const A = +fc[0].match(/_a([\d.]+)_p50/)[1]
  modelos.push({ nombre: nm, base: b.nom, modulo: m, gdl: { preset: 'motor2', ...(p.gdl || {}) }, cadena: [d + fc[0]], curva: d + cu[0], A }) }
const fm = R + 'modelos_etapa1.json'; fs.writeFileSync(fm, JSON.stringify(modelos, null, 1))
const txtSin = cp.execFileSync(process.execPath, [__dirname + '/puntuacion.js', fm, '--sinD4'], { encoding: 'utf8' })   // adenda 4b: se informa sin D4; decide CON D4
const txt = cp.execFileSync(process.execPath, [__dirname + '/puntuacion.js', fm], { encoding: 'utf8' }), P = JSON.parse(fs.readFileSync(R + 'modelos_etapa1_puntuacion.json', 'utf8')).filas
const por = {}; for (const f of P) { const m = modelos.find(x => x.nombre === f.nombre); (por[m.base] = por[m.base] || {}); const k = m.modulo; if (f.puntuacion != null && (!por[m.base][k] || f.puntuacion > por[m.base][k].puntuacion)) por[m.base][k] = { ...f, modulo: k } }
const pasan = []; for (const [b, Ms] of Object.entries(por)) { const m0 = Ms.M0 && Ms.M0.puntuacion; for (const [k, f] of Object.entries(Ms)) if (k !== 'M0' && m0 != null && f.puntuacion > m0) pasan.push({ base: b, modulo: k, punto: f.nombre, mejora: f.puntuacion - m0 }) }
const porMod = {}; for (const x of pasan) if (!porMod[x.modulo] || x.mejora > porMod[x.modulo].mejora) porMod[x.modulo] = x
const elegidos = Object.values(porMod).sort((a, b) => b.mejora - a.mejora).slice(0, 3)
const md = `# Fase 3 · etapa 1 (cribado) · banco ${new Date().toISOString()}\n\nModelos evaluados: ${modelos.length}${faltan.length ? ` · faltan ${faltan.length}: ${faltan.join(', ')}` : ''}\n\n\`\`\`\n${txt}\`\`\`\n\n### Información: la misma puntuación SIN D4 (no decide)\n\n\`\`\`\n${txtSin}\`\`\`\n\n## Mejor punto por módulo y base (CON D4: decide)\n${Object.entries(por).map(([b, Ms]) => `- ${b}: ` + Object.values(Ms).sort((x, y) => y.puntuacion - x.puntuacion).map(f => `${f.modulo} ${f.puntuacion.toFixed(2)} (${f.nombre})`).join(' · ')).join('\n')}\n\n## Pasan a la etapa 2 (mejoran a M0 en su base tras la penalización; como mucho 3)\n${elegidos.length ? elegidos.map(x => `- ${x.modulo}: ${x.punto} (+${x.mejora.toFixed(2)} sobre M0 de ${x.base})`).join('\n') : '- ninguno'}\n`
fs.writeFileSync(R + 'etapa1.md', md); console.log(md)
