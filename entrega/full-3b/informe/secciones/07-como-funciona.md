# 7. Cómo funciona la Full según el ganador

**No hay ganador, así que esta misión no puede decir cómo funciona la Full.** Lo que sí se puede decir es por qué fallan los modelos (Fase 4, `informes/3b/fase-4.md`), según el juez biofísico externo (`revision-externa-3b-A2/02-juez-biofisico.md`, 93756c7). Son hipótesis de un experto, no hechos medidos en la Full:

1. **El sodio es de ovocito.** full-A2 usa la variante del canal de sodio DmNav22 medida en ovocitos de rana (Wang et al. 2013). Su inactivación lenta (la parte del canal que se cierra poco a poco cuando la célula está despolarizada) provoca el «pliegue» del reposo, el punto en el que el reposo deja de ser estable, y con él los fallos de J6 y J3-S. Es el fallo principal.
2. **El sodio está en el sitio equivocado.** El modelo lo pone en el soma (el cuerpo de la célula); en la mosca, el canal de sodio Para se concentra en un segmento parecido al inicio del axón, lejos del soma (Ravenscroft et al. 2020).
3. **Un potasio hace dos trabajos.** El potasio retardado (Kdr), que debería solo devolver el voltaje tras cada disparo, hace también de fuga por debajo del umbral: en la meseta conduce ≈ 25,7 nS (nanosiemens), más que toda la membrana pasiva (22,9 nS).
4. **El margen de la capacidad de membrana era demasiado ancho.** Se usó 0,8–2,6 µF/cm²; la medida directa da ≈ 0,9 en muchas neuronas (Gentet et al. 2000) y la motoneurona MN5 de la mosca usa 1,15 (Ryglewski y Duch 2009). Margen honrado: 0,9–1,3.

**La pieza más cercana, full-B-sinJ4**, es un modelo reducido de dos compartimentos (soma y árbol) con un disparo de tipo exponencial (el voltaje se dispara solo al pasar un umbral VT) y una inactivación lenta del sodio. Reproduce bien los datos de ajuste (Σz² 6,7), pero en la 3C su inactivación lenta lo silencia tras la primera ráfaga. Sus ecuaciones y el sentido físico de cada término están en el anexo F.
