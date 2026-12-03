# Revisión 41 · Montaje de los módulos de la fase 3 (motor2) — MONTAJE OK fase 3

*Revisor, 23/11/2026 ~00:40. full2.js 54e6c0b2…, tabla 001c8c60… (sha comprobados), `banco/f2/curva.js`, `motor2/modulos.log`, `p3_fijacion.log` y `CAMBIOS-MOTOR2.md`, frente a la regla v3 + adendas 2 y 3 y `biologia-fase3-A.md`.*

## Comprobado
- **Apagados = v2b bit a bit:** MODULOS_OK (0), con 3000 ms × 3 voltajes idénticos y el mismo disparo. Densidades por defecto: kca_Al 0, kvD 0, kcnq 0.
- **M1 (A de dos depósitos):** g_l·c_l/(c_l + K_l), con +1 por disparo, τ_l 2 s (5 s como variante) y K_l 1 (0,5 y 2 solo como sensibilidad). Mismo sitio y reparto que la A rápida. La A rápida no cambia (K 10, τ 150). En curva.js, GL va en nS totales repartidos por capacidad, junto a TAUL y KL; la salida incluye la tardía; sin GL no cambia nada. ✔
- **M2 (Kv-D):** a⁴ de la Kf de Gunay × b2 (−44,2 / 1,5); τ 135 ms (400 como variante). Zona 0,0555 × Para (5 % de 1,11); escalas ×0,5 y ×2; b2∞(−45) = 0,630, el número del biólogo. ✔
- **M4 (B):** {0,125; 0,25} nS en el cuerpo, con las curvas de Cavaliere y Hodge. ✔
- **M3** (P por etiqueta) y **M5** (`shab_hK_vh40`) ya estaban.
- **P3_OK (56)**, con las compuertas nuevas kvD.a y kvD.b2. C3_OK.
- **rPasivaPara:** con el respaldo robusto, los 201 puntos P 0 convergidos son los mismos de la fase 2. Los otros 194 se declaran «sin solución» con el salto, no «no converge»: es más honesto.

## Decisiones menores del revisor (Alberto duerme; quedan escritas)
1. **Pesos 0,5/0,5 de las dos velocidades de KCNQ (M4):** son un ⚪ nuevo que la regla no nombraba. Los acepto fijos (son el reparto de la B de la fase 1, porque Cavaliere no lo publica), sin gdl, y declarados en la entrega.
2. **Kv-D en el cuerpo, 0,0049 nS/pF:** es el 5 % de Shal solo. Si fuera el 5 % de toda la A del cuerpo (Shal + Shaker) serían 0,0069. Se queda 0,0049 porque es la cifra de la adenda 2 congelada (cambiarla ahora sería tocar la regla). Se declara en la entrega.
3. **M1v:** la V½ y la pendiente siguen como MARCADOR (el módulo no monta). El biólogo las lee de Ryglewski y Duch 2009, Fig. 2E, y las deja escritas con su origen 🟡 ANTES de que el banco reporte la etapa 1. No pueden fijarse mirando resultados. Si no hay lectura posible, M1v no compite.
4. **Arranque de las simulaciones de la 3C y del pasivo:** el mismo en las dos, el de equilibrio con el sello (PLAN §13.27, adenda 4). El banco lo apunta en cada corrida.
5. Kv-D se suma a Shal y Shaker como canal aparte (el 5 % no se resta de ellos): es una pequeña doble cuenta, declarada y sin efecto en los gdl.

## Visado
**MONTAJE OK fase 3** (full2.js 54e6c0b2 · tabla 001c8c60 · curva.js de las 00:33). El banco puede seguir con la etapa 1. Lo que hay ya en `banco/registros/fase3/etapa1_*.txt` son solo las órdenes de las corridas, sin resultados.
