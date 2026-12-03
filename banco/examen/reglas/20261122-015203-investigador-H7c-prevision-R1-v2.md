# Previsión numérica de H7c para R1, versión 2 (sustituye a 20261122-015156: corrige el intervalo central, mal copiado del registro; el margen entero no cambia). Escrita ANTES de abrir R1.

Creado 2026-11-22 01:51:56. No he abierto banco/examen/R1.*. Script y registro: descargas/geometria_scripts/h7c_prevision.py, h7c_prevision.log. Detalle en lecturas/h10-red-espontanea.md §5.

**Qué se predice.** Cociente sd(R1) / sd(D13): ruido en reposo de la Fig. 3B (≈ −61 mV) dividido por el de antes del escalón de la 3C (−45,3 mV; D13 = 1,24 mV, se usa como dato y no se ajusta nada con él).

**Modelo (sin calibrar nada):**
- ruido de disparo («shot noise») de las entradas sinápticas espontáneas de la 7178 (FlyWire v783, sin autapsis);
- cada neurona presináptica descarga todas sus sinapsis a la vez (varianza ∝ tasa × Σ n²);
- carga de cada sinapsis = g × p × (V − E) × τ;
- una sola pieza; los moduladores (serotonina, octopamina) y las entradas sin clase (otros_ACh, otros_inh) quedan fuera.

**Números y origen:**
- tasas: ORN 8 Hz (4–12; de Bruyne vía Wilson 2013, Olsen y Wilson 2008 ≈ 10 Hz); PN 3 Hz (1–5; Kazama y Wilson 2009); LN 4,6 Hz (1,8–7,4; Nagel y Wilson 2016, media ± DE);
- g de ACh por sinapsis: 15 pS (q 1,05 pA en PN, Kazama y Wilson 2008, a −60/−70 mV ⚪); p 0,79 (ídem);
- τ: ACh 2,38/ln 2 ms (mEPSC en PN); GABA 3,7 ms (mIPSC en cultivo, Su y O'Dowd 2003);
- g de GABA/glutamato: 1× o 2× la de ACh (cociente de quanta en cultivo, Su y O'Dowd 2003: 0,53 frente a 0,26 nS);
- E de ACh: 0 o −10 mV;
- **ECl: −121 (cloruro de la pipeta) o −74 (cloruro natural medido en la motoneurona adulta MN5 de *Drosophila*, Duch y otros, PMC5614441 🟡)**.

**Previsión:** R1/D13 = **0,86–1,19** con los valores centrales (tasas centrales, E de ACh 0, las dos ECl y los dos cocientes de g); **margen entero 0,83–1,30** (todas las combinaciones de arriba).

**Regla:**
- si R1/D13 queda dentro de [0,83; 1,30], es compatible con H7c;
- si queda fuera, H7c con estos datos queda refutada como fuente del ruido de reposo;
- no se reajusta nada para entrar.
- Nota: H7d (sodio) prevé ≈ 0,12 solo para su parte; el potasio, 0,70 (lecturas/h7-ruido-crece.md §8.3).
