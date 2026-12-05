# Mosca · Equipo Full

**Modelar una neurona real de la mosca de la fruta, con un equipo de agentes de IA que trabaja con método científico.**

*English summary below.*

---

## Qué es

Proyecto personal de neurociencia computacional de **Alberto (AlbertoRSR)**. Su objetivo es simular el sistema nervioso de *Drosophila melanogaster* a partir de su conectoma (FlyWire) y llevarlo de un modelo simplificado a uno «realista», en el que cada pieza se calibra con medidas publicadas.

Este repositorio recoge una parte concreta: **la neurona Full (lLN2F_b)**, una neurona local inhibidora del lóbulo antenal (el centro del olfato) que abarca todos los glomérulos. Es una sola célula, pero no hay manera de que un modelo la reproduzca, y eso la hace un buen banco de pruebas.

**Quién hace qué.** Alberto no es programador. Él concibe y dirige el proyecto, fija los objetivos, decide qué se aprueba y escribe las reglas. El código y los informes los escriben **agentes de IA (Claude, de Anthropic)** siguiendo esas instrucciones.

## Cómo se trabaja

- **Un equipo permanente de agentes** con papeles de laboratorio: director, modeladores, biólogo, matemático, técnico, documentalista y revisor «abogado del diablo». Cada uno tiene su papel escrito (`roles/`).
- **Una misión escrita** por misión (`MISION.md`), con fases fijas, presupuesto de simulaciones y un criterio de fin.
- **Método explícito** (`METODO.md`):
  - predicción escrita antes de cada prueba;
  - una pieza cada vez, con su control;
  - datos de ajuste separados de los datos de comprobación;
  - comparaciones emparejadas con intervalos de confianza;
  - conclusiones negativas solo con frases acotadas.
- **Revisión externa** al final de cada misión: un auditor y varios jueces independientes (matemático, ingeniero, biólogo, programador, generalista y teórico) leen todo, rehacen las cuentas y opinan. Sus informes están en `revision-externa*/`.
- **Todo se puede rehacer:** cada resultado guarda el código que lo produjo y cada entrega trae un `regenerar.sh`.

## Dónde estamos

| Fecha | Qué pasó |
|---|---|
| 21–26/11/2026 | **Misión 1.** Se construye un modelo de la Full con su árbol real de FlyWire (283 compartimentos) y canales de sodio y potasio. No reproduce el tren de disparos de la figura de referencia (Barth-Maron et al. 2023, Fig. 3C). |
| 26–28/11 | **Misión 2.** La Full v2 se calla en reposo dentro de la red del lóbulo antenal (antes disparaba sola a unos 42 disparos/s). |
| 28/11 | **Revisión externa 2.** Encuentra errores reales de estadística, de protocolo y de infraestructura. |
| 28/11–03/12 | **Misión 3.** Una prueba decisiva refuta el canal de sodio elegido. La Full v3 hace que respondan al olor las 4 células, pero sigue sin reproducir la Fig. 3C y responde como un interruptor (todo o nada). |
| 04/12 | **Revisión externa 3** (auditoría y seis jueces, uno de ellos un teórico de sistemas dinámicos nuevo). Conclusión: el modelo falla «de régimen», no por detalle. Probablemente la membrana estaba calibrada con datos de otra preparación. |
| 04/12 | **Misión 3 bis: torneo de modelos.** Un equipo **nuevo que empieza de cero**, sin leer nada de antes, hace competir tres familias de modelos con un examen escrito antes de construirlos: biofísico reconstruido, reducido desde la dinámica, y uno libre razonado a ciegas. Gana quien acierte en datos que no ha visto. |
| 04/12 | **Resultado del torneo: no hay ganador.** Ninguno de los tres modelos cumple el tope de números libres ni reproduce la Full. Conclusión: con los datos publicados no se puede; falta medir el sodio, el potasio y la capacidad de membrana de la propia Full. |
| 05/12 → | **En pausa** hasta conseguir esos datos de algún laboratorio. |

El relato completo, en [`DIARIO-DE-AVANCES.md`](DIARIO-DE-AVANCES.md).

## Qué hay aquí

| Carpeta | Qué contiene |
|---|---|
| `MISION.md`, `DIRECTOR-SESION.md`, `METODO.md`, `roles/` | La misión en curso (3 bis) y los papeles del equipo |
| `archivo/` | Las misiones anteriores, sus papeles y su diario completo |
| `informes/` | Los informes de los agentes, prueba a prueba |
| `revision-externa*/` | Las tres revisiones externas |
| `entrega/` | Lo entregado en cada misión (`full-v2`, `full-v3`): resultado, tabla, parámetros con su origen y el código autónomo |
| `banco/`, `motor*/`, `nucleo_v6/`, `candidatos/`, `ingenieria/`, `matematicas/` | Código: modelos, bancos de prueba, estadística |
| `DIARIO.md` | El diario de la misión en curso (una línea por cosa hecha) |

**Lo que no está:** los PDF de los artículos, los registros en bruto de otros laboratorios y los datos derivados del conectoma. No son nuestros; ver [`NOTICE.md`](NOTICE.md). Por eso algunas pruebas no se pueden volver a correr sin descargar antes esos datos de su fuente.

## Licencia

- Código: MIT ([`LICENSE`](LICENSE)).
- Textos e informes: CC BY 4.0.

---

## English summary

A personal computational-neuroscience project by **Alberto (AlbertoRSR)**. Alberto is not a programmer: he directs the project and sets its rules, and the code and reports are written by AI agents (Anthropic's Claude) under those rules. The aim is a realistic simulation of the *Drosophila* nervous system, built from the FlyWire connectome.

This repository covers one hard case: modelling the **"Full" antennal-lobe local neuron (lLN2F_b)** so that it reproduces published recordings both in isolation and inside the antennal-lobe network.

The work is done by a permanent **team of AI agents** with lab roles (director, modellers, biologist, mathematician, engineer, librarian and a devil's-advocate reviewer). Each mission is written down with fixed phases and pre-registered tests, and ends with an **independent external review** by several AI "judges".

Three missions in, the model still behaves like an all-or-none switch, and the reviews traced this to the regime of the model rather than to its fine details. Mission 3 bis was a **model tournament**: a fresh team, starting from scratch, pitted three model families against a pre-registered exam on held-out data. **No model won**: none met the free-parameter cap or reproduced the Full. The conclusion is that published data cannot pin down this cell; measurements of its own sodium and potassium currents and membrane capacitance are needed. The project is paused until such data can be obtained. All reports are in Spanish.
