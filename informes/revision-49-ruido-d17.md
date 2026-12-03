# Revisión 49 · Ruido de conductancia para D13/D17 (`informes/ingenieria-ruido-d17.md`; PLAN §14.25)

*Revisor, 23/11/2026 ~03:40. Leído el informe del ingeniero y sus cuentas (linealización, sin simular la neurona) frente a la regla v3 y la adenda 5b.*

## Veredicto: **OK REVISOR ruido D17 (método)**, con 5 condiciones

**Por qué es un cambio de método y no un ajuste a D17:**
- La corriente OU fija en el soma, con la σ de la meseta, da en reposo sd de 8–13 mV en el motor 2, cuando la real es ≈ 1,2. Y el D13 de los modelos sale 7–15 mV frente a 1,21 real.
- El dato va al revés: D13/D6 = 0,71, así que el ruido real CRECE al despolarizarse. Una corriente fija no puede dar eso.
- Un ruido de conductancia (las sinapsis abren canales con su inversión) es la forma física de ese ruido.
- Usar D13 para fijar E_n es correcto con la contabilidad de la v3:
  - D13 no está entre las dianas que puntúan (ni en la v3 ni en las adendas);
  - estaba GASTADA desde la fase 1 (PLAN §10.14);
  - no se come ninguna comprobación limpia. Cuesta +1 gdl, declarado.
- La adenda 5b ya permitía cambiar el ruido «por método, para todos y con revisión, antes de puntuar el final».

## Condiciones
1. **Igual para TODOS los finalistas, también la fase 1.**
   - El motor 1 tiene que llevar el mismo ruido de conductancia, con σ y τ calibradas con D6 y E_n con D13, y con su +1 gdl.
   - Si el motor 1 no puede llevarlo sin tocar su código, la referencia de la fase 1 corre con su ruido de siempre, y la entrega dice que compite con otro ruido (y si eso la favorece o la perjudica en D17).
   - El +1 gdl se suma solo a los modelos que lo usen.
2. **Adenda escrita y congelada (5c) antes de puntuar el final,** con el método completo y fijado sin mirar D17:
   - la fórmula;
   - D6 → σ y τ, y D13 → E_n, en ese orden;
   - qué hacer si E_n sale fuera de −90…0 mV: se informa y no se recorta.
3. **D17 no es una predicción ciega.** El cambio nació de ver que D17 fallaba. Hay que decirlo así en la entrega.
4. **La prueba ciega de este ruido es R1** (ruido en reposo, Fig. 3B, en el examen sellado). Con este modelo R1 gana sentido como juez. Por eso:
   - el ingeniero declara por escrito que no ha abierto `banco/examen/` (fichas ni .json);
   - el examen sigue sin decidir el ganador (adenda 3) y solo informa.
5. **Aviso del ingeniero, aceptado:** en el motor 2 la ganancia en reposo (Rin ≈ 1,5 GΩ) puede seguir haciendo fallar D17 por sí sola. Si pasa, es un resultado y no se toca nada más.

Visto lo pendiente: el MONTAJE OK de la implementación lo daré cuando el técnico la pase, comprobando que con E_n → ∞ (ruido de corriente) se recupera el ruido actual bit a bit, o a 1e-10 si cambia el orden de las operaciones.

**Condición 4, cumplida (03:24):** el ingeniero declara por escrito (§5 de su informe y DIARIO) que no ha abierto fichas, datos ni resultados del examen. Solo buscó texto en `banco/examen/reglas/`, que son las reglas, no sellado, e hizo un `ls` de nombres. Aceptado: R1 sigue ciega para él.
