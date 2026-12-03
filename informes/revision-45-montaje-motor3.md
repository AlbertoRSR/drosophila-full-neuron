# Revisión 45 · MONTAJE del motor 3 (árbol de FlyWire)

*Revisor, 23/11/2026 ~02:10. Archivos (sha comprobados): full3.js bff9ad39…, arbol-7178.json a178391a…, parametros-full3.json 247dcf3f…, banco3.js ff4d153a…, reducir.js 56b4ea96…. Criterios fijados ANTES en `informes/ingenieria-motor3.md` §3.2. Registros en `motor3/` y `CAMBIOS-MOTOR3.md`.*

## Pruebas frente a sus criterios

| Prueba | Criterio escrito antes | Resultado | ✔/✘ |
|---|---|---|---|
| M3-0 (árbol reducido de 177 compartimentos frente al completo de 121 671 nodos) | Rin ± 2 %; escalón ± 5 %; atenuación ± 10 % | Rin 0,6–1,7 %; escalón ≤ 1,8 %; atenuación −6,3…+3,5 %, con Ri 103, 164 y 266 | ✔ |
| M3-1 (árbol de 3 compartimentos = motor2) | < 0,05 mV | 1e-10 mV (4e-5 mV con tablas); mismos disparos | ✔ |
| M3-2 (canales) | P3 idéntico | por construcción: full3 llama a `full2.compilarModelo`, sin copias | ✔ |
| M3-3 (paso de tiempo) | P2 (a) estadística | **no se puede juzgar todavía**: la célula de montaje no dispara en la 3C. Seki da lo mismo con 0,025 y 0,0125 ms; Crank-Nicolson frente a Euler implícito (0,10 ms en la anchura) | pendiente (condición 1) |
| M3-4 (coste) | ≤ 750 MB | 133–158 MB; 21–34 µs por subpaso; 14–18 s de CPU por 3C; ≈ +15–20 % en la red | ✔ |

- **Corrección de la MEDIDA en M3-0 tras la primera corrida** (voltaje local del árbol completo tomado en los nodos del eje): es de método, el criterio no cambió y está declarada. Aceptada.
- **gdl:** la unión despejada del motor2 desaparece y la sustituye la Rm despejada (1 por 1). Ri es una sensibilidad y el sitio de Para está fijado antes. Coincide con la adenda 4 + 4b.

## Condiciones

1. **M3-3 sigue abierta:** se repite el criterio P2 (a) con la PRIMERA célula calibrada del motor 3 (las estadísticas de la 3C entre 0,025 y 0,0125 ms), ANTES de que el motor 3 entre en el final de la competición. Si no cumple, se baja el subpaso y se dice.
2. **Lista de ⚪ de la entrega (adenda 4b §3):** hay que ACTUALIZARLA. La Cm pasa de 0,785 a **1,1955 µF/cm²**: se despeja de la C total de 595 pF, que es la decisión vigente, sobre la superficie corregida sin los artefactos del soma. No es un número nuevo, pero cambia la cifra declarada y Alberto debe verla. τ_m sin canales queda en ≈ 175–266 ms. Que conste también la estimación de diámetros (radio mínimo 0,1 µm).
3. **Las g del motor2 no se trasladan** (con g_Na 55–120 la célula es imposible): el banco rehace la malla de Seki con banco3.js, como ya dice la adenda 4 («se rehacen g_Na y g_Kdr»). De acuerdo; sin gdl nuevos.
4. **Tandas:** en un registro de M3-3 aparece «COLA LLENA: 24 trabajos esperando». El sistema lo frenó, pero la norma de Alberto es como mucho 16 a la vez: que quien lance espere a que acabe cada tanda.

## Además: full2.js 4ae1e948 (02:01)
El técnico añadió al respaldo de `estacionario` arranques NO isopotenciales, que solo se ejecutan si todo lo anterior ha fallado (donde antes habría dado un error explícito). Es un cambio solo aditivo: donde convergía da lo mismo. **OK** como extensión de la revisión 44. full3 usa su propio estacionario y no le afecta.

## Visado
**OK REVISOR MONTAJE motor 3**, con la condición 1 (M3-3 con la primera célula calibrada) antes del final, y la 2 en la lista de la entrega.
