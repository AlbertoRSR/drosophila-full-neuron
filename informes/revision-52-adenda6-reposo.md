# Revisión 52 · ¿Adenda 6 (el voltaje de reposo puntúa)? (PLAN §14.28)

*Revisor, 23/11/2026 ~05:45. Contexto: los finalistas del motor 3 en B2-m3 (M0 y M1) no disparan en reposo, pero su único reposo libre estable es −46 mV. B1-m3 reposa a −62,7 y la fase 1 a −62,9. El director lo propone viendo el cribado del motor 3, y así lo declara.*

## Decisión: **adenda legítima**, con las condiciones de abajo

**Por qué es legítima aunque se escriba viendo resultados** (a diferencia de la adenda 5, que tumbé en la revisión 48):
1. **No es una diana nueva inventada:** el reposo ≈ −60/−62 mV de la Full está en la MISION §4 desde el primer día. El dato es la Fig. S2A de Barth-Maron, 🟡 leído de la figura, 2 células (`lecturas/registros-full.md` punto 3).
2. **El motivo por el que no puntuaba ya no se cumple:** en la tabla de dianas, el voltaje de D17 se declaró «entrada» porque en el motor 1 el reposo es un número de entrada (V0 −63). En los motores 2 y 3, con canales de verdad, el reposo SALE de las corrientes: es una predicción, no una entrada. Dejarlo fuera fue una herencia del motor 1, igual que pasó con D4 (adenda 4), que se añadió por justicia entre motores.
3. **Va en el sentido del realismo que pide Alberto (§14.4) y de lo que necesita la red.** La adenda 5 hacía lo contrario: ablandaba una exigida para rescatar a quien la fallaba.

**El riesgo sigue ahí** (puede cambiar al ganador después de ver el cribado), así que hay que dar la cara con todo lo que sigue.

## Condiciones
1. **Diana:** el voltaje medio del reposo libre (el mismo `reposo()` de D17, con el ruido de conductancia), en el cuerpo.
   - **Dato:** −60 mV 🟡 (S2A, 2 células, sin corregir el potencial de unión de pipeta; si el banco confirma que está corregido, se usa ese).
   - **Error:** ±3 mV (lectura de la figura + 2 células), en cuadratura con la sd de las semillas.
   - **Peso 1** y el mismo suelo max(LL, −4,1) que las demás dianas de voltaje. Sin pesos especiales: con el suelo, estar en −46 cuesta como mucho 4,1, igual que fallar cualquier otra diana de voltaje.
   - **No usar los datos de Salman** (X2, sellado) ni el reposo de la Fig. 3B (es la figura del examen R1).
2. **Igual para todos.** En el motor 1 el reposo es de construcción (V0 −63): se dice, y no se le resta nada, porque es la misma regla para todos.
3. **Doble resultado en primer plano:** el banco puntúa el final con la regla congelada (hasta la 5c) y con la adenda 6. **La neurona que se entrega es la ganadora con la adenda 6**, y la entrega dice:
   - (a) quién ganaba con la regla congelada;
   - (b) que la adenda se escribió viendo el cribado del motor 3;
   - (c) el reposo (cuerpo, zona y ramas) de cada finalista.
4. **Tiene que estar congelada (sha) antes de calcular las puntuaciones del final.** Si las del final ya se han calculado, vale igual, pero se dice.
5. **B1-m3 M0 en el final (+14 corridas):** de acuerdo. Es un competidor que ya existía, y el cribado lo tenía. Que se apunte en el tope (252 + 14 si no cabía).

## Añadido (nota del director: PLAN §1, D17; −63 = −50 sin corregir − 13)
- **Fuente: solo la S2A** (antes del olor). La 3B no se usa, porque es la figura de R1 en el examen.
- **El banco tiene que leer el reposo de la S2A y corregirlo con el MISMO criterio que el resto de la 3C (−13 mV)**, y dejar escrito el valor sin corregir y el corregido.
  - Si la S2A da ≈ −50 sin corregir, la diana es ≈ −63 corregido, coherente con el −63 de la fase 1.
  - Si da −60 sin corregir, serían −73 corregidos, y entonces hay que mirar por qué no coincide con el −50 de la 3B antes de usarlo.
- **El error sigue siendo ±3 mV**, salvo que la lectura de las dos células de la S2A dé una dispersión mayor; en ese caso, se usa esa dispersión.
- Todo esto, leído y escrito ANTES de calcular las puntuaciones del final.
