// banco/m3/resumen_f2r.js — resumen rápido de corridas de F2 para el ingeniero (solo lee; juzga con bloqueA_m3 y ramaFase1)
const EQ = '~/jarvis-hud/fly/fusion/ln/equipo', fs = require('fs'), path = require('path')
const PR = require(EQ + '/banco/f3/puntuacion_red.js'), PD = require(EQ + '/banco/f3/puntuacion_directa.js')
// Uso: node banco/m3/resumen_f2r.js [desde AAAAMMDD-HHMMSS] [candidato …]   (sin candidatos: la rejilla de F2-(ii))
const ARG = process.argv.slice(2), DESDE = ARG[0] || '20261128-2022'
const R = EQ + '/banco/resultados', L = fs.readdirSync(R).filter(f => /_elegir/.test(f) && (f.match(/(\d{8}-\d{6})-[0-9a-f]{6}\.json$/) || [])[1] >= DESDE)
const cands = ARG.length > 1 ? ARG.slice(1) : ['f2r_m5_g30', 'f2_zona49', 'f2r_m5_g120', 'f2r_0_g30', 'f2r_0_g60', 'f2r_0_g120', 'f2r_p5_g30', 'f2r_p5_g60', 'f2r_p5_g120']
for (const c of cands) {
  const red = L.filter(f => f.startsWith(`integrar_${c}_`)).map(f => { const j = JSON.parse(fs.readFileSync(path.join(R, f))); return { semilla: j.semilla, j, f } })
  let s = `${c.padEnd(12)} red[${red.map(x => x.semilla).join(',')}]`
  if (red.length) { const A = PR.bloqueA_m3(PR.prepararA_m3(red)); s += ` A1 ${A.A1.estado} A2r ${A.A2r.estado}(${A.A2r.peor_celula}) A2m ${A.A2m.valor} ${A.A2m.estado} A2g ${A.A2g.valor} ${A.A2g.estado} | resp ${A.porCelula.map(x => x.responden + '/' + x.semillas).join(' ')}` }
  const sal = L.find(f => f.startsWith(`salman_v6_${c}_h-60`)); if (sal) s += ` | salman ${sal.match(/-([0-9a-f]{6})\.json/)[1]}`
  for (const b of L.filter(f => f.startsWith(`f2c_bfiel_${c}_`))) { const j = JSON.parse(fs.readFileSync(path.join(R, b)))
    const ra = PD.ramaFase1(j.semillas, { DUR: 3 })
    s += `\n     bfiel ${j.manera} ${b.match(/-([0-9a-f]{6})\.json/)[1]} llega ${j.llega_al_objetivo} Vfin ${j.sin_ruido.v_soma_fin_espera} sinruido rampa/espera ${j.sin_ruido.disparos_rampa.length}/${j.sin_ruido.disparos_espera.length} · por semilla espera ${j.semillas.map(x => x.disparos_espera.length).join('/')} escalón ${ra.disparos.join('/')} R1 ${ra.R1 ? '✓' : '✗'} (1 s antes: ${j.semillas.map(x => x.D2_disp_antes).join('/')}) R6 ${ra.R6.valor} ${ra.R6.estado} R7 ${ra.R7.cumplen}/${ra.R7.de} → ${ra.veredicto} · DE antes/meseta ${j.semillas.map(x => x.D13_sd_antes.toFixed(1) + '/' + x.D6_sd.toFixed(1)).join(' ')}` }
  console.log(s)
}
