// F y C en el voltaje de partida del protocolo de la 3C (solo lee; motor d4cad0f5 vía el banco común)
const B = require('~/jarvis-hud/fly/fusion/ln/equipo/banco/banco_full.js')
for (const cvar of ['uso', 'absoluta']) for (const umb of [-43, -42, -41, -40]) {
  const cfg = B.leerConfig({ CONFIG: '~/jarvis-hud/fly/fusion/ln/equipo/banco/config_corregido.json', CVAR: cvar, UMBRAL: String(umb), PASO: '50' })
  const { b } = B.crear(cfg, true), F = B.sello(cfg, b), marcas = [0, 50, 200, 1000, 2000, 4000, 8000, 20000, 60000], out = []
  const ad = () => b.adaptacion(0); let q = 0
  for (const m of marcas) { while (q < m) { b.setCurrent(0, 1000 * (0 - b.v(0)) / F); b.run(1); q++ } const a = ad(); out.push(`${(m / 1000).toFixed(2)} s: V ${b.v(0).toFixed(2)} · F +${a.subeF_mV.toFixed(2)} · C +${a.subeUmbral_mV.toFixed(2)} · umbral ${(umb + a.subeF_mV + a.subeUmbral_mV).toFixed(2)}`) }
  console.log(`C ${cvar} · umbral base ${umb}:\n  ` + out.join('\n  ')) }
