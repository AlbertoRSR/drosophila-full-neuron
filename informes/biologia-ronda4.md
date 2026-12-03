# Ronda 4 · ¿Cómo puede disparar una LN desde una meseta de −24 mV? (biólogo)

*23/11/2026. Sin simular. Base: PLAN §14.31–14.39 y el diagnóstico del ingeniero (`informes/ingenieria-motor3-excitabilidad.md`). Marcas: 🟢 medido (texto completo) · 🟡 resumen, figura o modelo · ⚪ mío.*

## 0. El nudo, en una frase

En una meseta despolarizada, el sodio disponible y la corriente de ventana (el sodio que queda abierto en reposo, m³·h·s) suben y bajan JUNTOS si las curvas son las de embrión u ovocito:
- si hay poco sodio disponible, no hay disparo;
- si hay mucho, la ventana mete corriente de entrada y el pasivo de 40–50 pA se vuelve imposible.

Para romper ese nudo hace falta cambiar la **proporción** entre lo disponible para un disparo (h·s) y lo que queda abierto en la meseta (m∞³ × h·s). Esa proporción la fija **la activación**: con una activación más a la derecha, a −24 mV el canal está poco abierto en la meseta pero sigue disponible para un disparo rápido.

## 1. Opciones, por orden de probabilidad

### Opción 1 (la más probable): una variante de Para propia de la LN, con la puerta desplazada a la derecha

- **Datos:**
  - Para tiene decenas de variantes por corte y empalme y edición del ARN.
  - La V½ de la inactivación varía **de −30 a −53 mV** según la variante (29 variantes en ovocito; laboratorio de Dong, resumen ESA 2005 🟡; publicado como Olson y otros 2008, Insect Biochem Mol Biol 38:604, sin cifras comprobadas).
  - El exón h basta para correr la inactivación hacia voltajes positivos (Lin y otros 2009, J Neurophysiol 102:1994; resumen 🟡). Exones k/L: corriente persistente del 1,5–2,4 % frente al 4–9,5 % (ibid. 🟡).
  - Las curvas que usa hoy el motor (O'Dowd −40; Ping −48,3; Wang −41/−52) son de embrión en cultivo o de UNA variante en ovocito. Ninguna es de una LN adulta.
- **Apoyo específico de la célula 🟢:** NP2426_class1 tiene un umbral «remarkably high» (−22 mV sin corregir; Seki 2010), el más alto de las cuatro clases. Es lo que daría una variante con activación más a la derecha.
- **Qué cambiaría en el motor 3:** un único paquete «variante LN» = desplazamiento conjunto de la activación (m) y de la inactivación rápida (h) de Para, **dentro del intervalo medido de variantes**:
  - h∞ V½ **−35 mV** ⚪ (centro de la mitad alta de −30…−53);
  - m: V½ **−20 mV** ⚪ (como la DUM, −21,5 🟢 Lapied 2001).
  - s (inactivación lenta) se queda como está.

  Son **dos números ⚪ declarados** (o una sola elección «variante LN sí o no»), no calibrados con la 3C.
- **Predice:**
  - a −24 mV, h∞ ≈ 0,16 (frente a 0,06), con una ventana m∞³ más pequeña (activación a −20);
  - umbral de Seki más alto, lo que ya pide la clase;
  - el pasivo sigue siendo posible.
- **Lo que la tumbaría:** que con esa variante el pasivo a 40 pA siga siendo imposible, o que el umbral de Seki salga > −30 corregido.

### Opción 2: el ruido INHIBIDOR de la red desinactiva el sodio (disparo de rebote desde la meseta)

- **Datos:**
  - todas las LN dan rebote tras hiperpolarizar, y crece con la duración (Nagel y Wilson 2016 🟢);
  - la Full recibe muchas entradas no colinérgicas, el ≈ 48 % (`lecturas/geometria-7178.md` 🟡), entre ellas GABA de otras LN;
  - la 3C es in vivo, con la red activa.
- **Mecanismo ⚪:**
  - a −24 mV, un IPSP de GABA_A (E_Cl ≈ −60…−70) de unos pocos ms baja las ramas y la zona de disparo unos mV;
  - h se recupera en ≈ 4–5 ms (O'Dowd, Ping 🟢), así que al terminar el IPSP la zona tiene más sodio disponible y dispara.
  - El ruido OU de hoy es una corriente simétrica y no hace esto bien: las bajadas por conductancia hacia E_Cl duran y pesan más.
- **Qué cambiaría:** el ruido de la 3C como **conductancias sinápticas** en las ramas (ACh + GABA, con la interfaz `entradaRed` que ya existe), con tasas que reproduzcan la sd y la autocorrelación de D6. Es recalibrar el mismo dato, sin números nuevos de canal.
- **Contra:** Seki (cerebro aislado, sin antenas) también dispara. No explica él solo la célula aislada, pero sí puede ser lo que falta en la 3C.

### Opción 3 (la menos probable): disparo con calcio, o ayudado por él, en la zona

- **Datos:**
  - los canales de calcio de alto umbral se abren hacia −30/−20 mV y se inactivan despacio;
  - en MN5, la corriente de potasio dependiente de calcio empieza hacia −20 mV 🟢 (Ryglewski y Duch 2009), así que allí entra calcio;
  - los disparos de la Full en el cuerpo son pequeños (25–30 mV) 🟡.
- **Contra:** las LN que disparan tienen Para en las neuritas principales (Schenk y Gaudry 2022 🟢), y no hay ningún dato de disparos de calcio en LN de mosca ⚪.
- **Qué cambiaría:** encender la reserva cac (+ BK) en la zona, con números del investigador (Ryglewski 2012, Cav2).
- **Su sitio natural:** sensibilidad, no ganador.

(Descarto que el disparo nazca en neuritas lejanas con menos meseta: el ingeniero ya mostró que no es la geometría.)

## 2. Recomendación

1. **Ronda 4 = la opción 1**, como un único paquete «variante LN» de Para, declarado ⚪ dentro del intervalo medido de variantes. Debe probarse primero contra el pasivo de 40 pA y contra el umbral de Seki, y luego contra la 3C.
2. **La opción 2, como sensibilidad sobre el ganador:** no añade números de canal, y es la más física para la 3C in vivo.
3. **Pedir al investigador** el texto de Olson 2008 y de Lin 2009 (las V½ por variante) antes de congelar la regla. Si existen variantes con activación ≈ −20 e inactivación ≈ −35 medidas juntas, la opción 1 deja de ser ⚪ y pasa a 🟡.
