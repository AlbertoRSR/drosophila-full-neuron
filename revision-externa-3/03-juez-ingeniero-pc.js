// revision-externa-3/03-juez-ingeniero-pc.js — juez ingeniero, 3.ª revisión externa (04/12/2026).
// NO EJECUTADO. Es para el PC del equipo, si el director lo decide (no toca nada por sí solo).
//
// Qué hace: lee entrega/full-v3/parametros.json (el final g45) y ESCRIBE, en la carpeta que se le dé como 2.º argumento
// (por defecto revision-externa-3/03-pc-candidatos/), los parámetros de las variantes «membrana sana + condición propia de cada
// registro» que propongo en 03-juez-ingeniero.md §7 (fase 3bis-1). No lanza simulaciones: imprime las órdenes para que el
// equipo las copie a candidatos/<nombre>/ (con el full.js de una línea, como candidatos/f2r_0_g45/full.js) y las pase por
// banco/turno.sh con su presupuesto y su predicción escrita antes.
//
// Uso: node revision-externa-3/03-juez-ingeniero-pc.js ~/jarvis-hud/fly/fusion/ln/equipo [carpeta_salida]
'use strict'
const fs = require('fs'), path = require('path')
const EQ = path.resolve(process.argv[2] || '.')
const OUT = path.resolve(process.argv[3] || path.join(EQ, 'revision-externa-3', '03-pc-candidatos'))
const base = JSON.parse(fs.readFileSync(path.join(EQ, 'entrega', 'full-v3', 'parametros.json'), 'utf8')).valores

// Membrana «sana» uniforme: se fija por la R de diseño (el núcleo despeja la Rm uniforme con R_objetivo_MOhm, como en la v2).
//   R 200 MΩ ≈ Rm 26,5 kΩ·cm² (la v2); R 260 MΩ ≈ Rm 50 (cuenta lineal 03-juez-ingeniero-pasivo.py: 263,6 MΩ).
// Zona de disparo SOLO en las neuritas primarias (66,5–150 µm), fuera del tronco que sigue al soma (0,93–0,95 en continua).
// g_Na reescalado para el mismo sodio total que g45 en 20–150 µm (el tramo 66–150 lleva ≈ 78 % de la superficie de la zona).
const variantes = []
for (const R of [200, 260]) {
  for (const g of [45, 58, 75]) {
    variantes.push({
      nombre: `j3_sana_R${R}_prim_g${g}`,
      cambios: {
        rm_cerca_kOhmcm2: null, rm_resto_kOhmcm2: null, rm_cerca_hasta_um: null,
        R_objetivo_MOhm: R,
        zona_banda_um: [66.5, 150],
        gNa_nSpF: g, gKdr_nSpF: 2.5 * g,          // se deja atado para comparar con g45; desatarlo es la fase 3bis-2
        para_s: 'Wang', para_ds_mV: 0, kcnq_nSpF: 0,
      },
      // Condición propia de cada registro (NO va en la red):
      //  · Salman: derivacion_soma_nS ≈ 17,8 (R200) / 19,0 (R260) hacia el reposo (N4: E_x ≈ −84 corregido) → R ≈ 46 MΩ.
      //    (v6.js ya admite derivacion_soma_nS si no hay rm_cerca_kOhmcm2.)
      //  · 3C fiel: SOLO la manera a (sello hacia 0 mV en el soma), que es la lectura 1 del biólogo (m3-prueba-decisiva.md).
      salman_derivacion_soma_nS: R === 200 ? 17.8 : 19.0,
    })
  }
}
// Control de «quitar y poner» de la zona: misma membrana sana, zona repartida 20–150 como el final.
variantes.push({ nombre: 'j3_sana_R260_zona_g45', cambios: { rm_cerca_kOhmcm2: null, rm_resto_kOhmcm2: null, rm_cerca_hasta_um: null, R_objetivo_MOhm: 260, zona_banda_um: null, gNa_nSpF: 45, gKdr_nSpF: 112.5 }, salman_derivacion_soma_nS: 19.0 })

fs.mkdirSync(OUT, { recursive: true })
for (const v of variantes) {
  const p = { _que: `Variante del juez ingeniero (revisión externa 3, §7): ${v.nombre}. Parte de entrega/full-v3/parametros.json.`, valores: { ...base, ...v.cambios } }
  fs.writeFileSync(path.join(OUT, `${v.nombre}.json`), JSON.stringify(p, null, 1))
  console.log(`# ${v.nombre}`)
  console.log(`#  1) copiar a candidatos/${v.nombre}/parametros.json y crear su full.js de una línea (como candidatos/f2r_0_g45/full.js)`)
  console.log(`#  2) ANTES de simular: estado estacionario y autovalores a −45,3 con el sello (ingenieria/m3_estabilidad.js), y la tabla por tramos`)
  console.log(`#  3) si es estable: B-fiel manera a (sello) 100 y 125 pA, 3 semillas; Salman con derivacion_soma_nS=${v.salman_derivacion_soma_nS}; red 3 semillas`)
}
console.log(`\n# Escritos ${variantes.length} archivos en ${OUT}. Presupuesto orientativo: 7 variantes × (3 B-fiel + 1 Salman + 3 red) = 49 corridas×semilla.`)
