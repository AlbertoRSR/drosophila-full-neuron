## 8. Adenda 3 a la v3: correcciones 1, 2 y 5 de la revisión 40 (23/11, antes de simular)

Coste aceptado por el director (PLAN §14.5): ≈ 174 corridas (+12 de parche), con el cribado en las dos bases. La lista de parches (corrección 3) la escriben el director y el biólogo.

### 8.1 Corrección 1: cuenta COMPLETA de gdl de cada competidor, con el mismo criterio para todos

Se penaliza TODO número ajustado mirando datos (1 por número continuo; ln k por cada elección entre k), también los comunes. Cuenta escrita ahora:

| Concepto | Motor2 (todos los modelos) | Modelo de la fase 1 (V1, A 2) |
|---|---|---|
| Elegir el motor (motor 1 / motor 2) | ln 2 = 0,69 | ln 2 = 0,69 |
| Estructura de dos partes y τ (D4) | 1 | 1 |
| Sello (D1) y fuga (ΔV) | 2 | 2 |
| Ruido OU, memoria y amplitud (D6) | 2 | 2 |
| Umbral: g_Na (motor 2) / θ0 (motor 1) | 1 | 1 |
| Anchura: g_Kdr | 1 | — (el motor 1 no tiene forma de disparo) |
| Disponibilidad del sodio en el sostenimiento | combinación de la malla de 18 (h, k_a, τ_s, s): ln 18 = 2,89 | variante de H8 elegida con D7: 1 |
| P (sodio persistente) {0; 0,10; 0,205} | ln 3 = 1,10 (M3 elige otro valor de esta misma elección: no suma nada más) | — |
| A rápida g_r | 1 | 1 |
| Dispersión de umbrales de la población de Seki (DE) | 1 | 1 |
| Base B1 / B2 | ya dentro de ln 18 | — |
| **Total de la base** | **≈ 13,7** | **≈ 9,7** |

- **Módulos, que se suman a su modelo:**
  - M1: g_l 1 + τ_l ln 2;
  - M1v: ln 2;
  - M2: 1 + ln 2;
  - M3: 0 (ya está en P);
  - M4: ln 2;
  - M5: ln 2;
  - parche: 2 por gdl.
- **Dianas que un modelo no puede predecir** (la anchura y D14 en el motor 1, que no tiene forma de disparo) reciben el suelo (§8.3). Es lo honrado: no las reproduce.
- **Información, sin que puntúe** (recomendación del revisor): el número total de modelos y puntos evaluados en las tres etapas, para que se vea el tamaño de la búsqueda. Ese riesgo de sobreajuste no lo recoge la penalización por número.

### 8.2 Corrección 2: la 3C deja de ser comprobación

- Con esta regla, **la 3C y Seki ELIGEN el modelo**. Ninguna de las dos es ya comprobación independiente.
- El **examen sellado** (X2, R1; X5 cuando haya red) se corre DESPUÉS de elegir, solo para informar: **no elige, no desempata y no tumba al ganador.** Lo corren el banco y el director; yo quedo fuera.
- **Frase obligatoria en el informe a Alberto:** «Es la mejor Full según la Fig. 3C y los datos de Seki, que se han usado para elegirla. La única prueba a ciegas es el examen sellado, y es débil: X2 apenas distingue modelos y R1 casi solo mide el ruido.»
- Junto a esa frase va la validación quitando cada bloque (§2). Si el ganador cambia al quitar el bloque de tiempos de la 3C o el de voltaje, se dice.

### 8.3 Corrección 5: el mismo suelo para todas las dianas

- **Cada diana puntúa max(LL, −4,1).**
- −4,1 ≈ log(0,5/31) es el mínimo que ya tienen los recuentos con +0,5 por casilla y 30 semillas.
- Vale igual para las continuas, para D7 (masa de las semillas en 0,169 ± 0,02 s), para cada punto de Seki y para D14.
- El −6,9 del §2 queda sustituido.
