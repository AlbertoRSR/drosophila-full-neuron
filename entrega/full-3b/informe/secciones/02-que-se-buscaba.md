# 2. Qué se buscaba y por qué empezamos de cero

**La pregunta.** ¿Qué modelo explica de verdad cómo funciona la neurona Full? No «qué números hacen que el modelo de siempre falle menos», sino qué idea de la neurona aguanta un examen escrito de antemano (MISION §0).

**Por qué de cero.** Al terminar la misión 3, una revisión externa (una auditoría y seis jueces, entre ellos un teórico de sistemas dinámicos) vio que el equipo anterior estaba anclado en una sola forma de modelo: quince variantes con la misma estructura y muchas «lecciones» que podían estar mal. Alberto lo dijo así: «Asegúrate de que el equipo no tenga nada "aprendido" de la anterior misión; deben comportarse de nuevo, como una reprogramación». Por eso (MISION §1):

- **Equipo nuevo.** Todos los agentes de esta misión son nuevos; ninguno conserva memoria de las misiones 1–3.
- **Solo datos originales.** Se trabaja con artículos (PDF y texto) y registros en bruto. Todo dato que se usa se ha vuelto a comprobar en su fuente durante esta misión (`datos/3b/DATOS.md`); lo que no se pudo comprobar no se usa.
- **Archivo cerrado.** Las misiones anteriores, sus informes y sus números no cuentan como datos. La versión 3 del modelo (v3) solo entra como control, congelada.
- **Las sospechas de los jueces son hipótesis, no hechos.** Se ponen a prueba como cualquier otra idea:
  - H1: la 3C y Salman son preparaciones distintas.
  - H2: el disparo nace lejos del soma.
  - H3: es una célula de umbral que acompaña al voltaje.
  - H4: faltan un potasio A y un freno lento.
  - H5: en la 3C la célula está al borde de la zona de bloqueo.

**El método, en cuatro ideas.**
1. **Tres familias de modelos compiten con el mismo examen**, escrito antes de construir ninguna (§3 y §4).
2. **Datos de ajuste y datos de comprobación separados.** Los números se fijan con unos; los otros están guardados bajo llave (sellados) hasta el torneo, y gana quien acierta en ellos.
3. **Pocos números libres.** Cada número ajustado se cuenta y tiene que ganarse su sitio: el objetivo es 5 y el tope, 8.
4. **Un programa decide** (`banco/m3b/elegir.js`), con semillas nuevas emparejadas y en una sola máquina. El director no lo argumenta.

**Las fuentes de datos.**
- **Barth-Maron et al. 2023** (Current Biology), del laboratorio de Wilson: una Full con escalones de corriente (Fig. 3C), las Full con tres concentraciones de olor (Fig. 2D) y su tasa de disparo con olor (Fig. S6E).
- **Los registros en bruto de Salman** (Salman et al. 2026, J Neurophysiol; datos en su OSF), del laboratorio de Dacks: 16 neuronas con escalones de corriente. Marcan las células con otra línea genética (VT043679, frente a la R78F09 de Barth-Maron). No se ha podido comprobar que sean el mismo tipo de neurona (M3B-13), y todo lo que se concluye con Salman lo lleva dicho.
- **Otras LN**, como comprobación de otra observable: Nagel y Wilson 2016 y Seki et al. 2010.
- **Los canales de la mosca:** Wang et al. 2013 (sodio Para) y O'Dowd y Aldrich 1988, entre otros.
- **La forma real de las 4 Full**, del conectoma FlyWire.
