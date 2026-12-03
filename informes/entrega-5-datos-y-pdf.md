# Entrega · Punto 5: datos que faltan y PDF (26/11/2026, director)

> **Aviso del bibliotecario (26/11/2026):** HISTORIA (misión 1). Gouwens y Wilson 2009 ya está en `~/proyectos/mosca-lecturas/texto/` y el correo a Wilson está enviado (MISION §6): no se le pide a Alberto.

*Para Alberto y el equipo principal. Fuentes: `informes/biologia-junta-final.md`, `informes/matematicas-junta-final.md` y `informes/pdf-pendientes-f3.md`.*

## Por qué hace falta esto

La Full no reproduce el tren de disparos (8 disparos, con una pausa y disparos tardíos) porque **las piezas que lo decidirían no están medidas en ningún insecto**. Sin datos nuevos, cualquier cambio sería inventar. Los datos de abajo son los que abrirían otra ronda con fundamento.

## A. Borrador de correo al laboratorio de Rachel Wilson (Harvard)

*Lo envía Alberto si quiere: el equipo no envía nada fuera. Va en inglés. Falta la dirección: búscala en la página del laboratorio o en el artículo.*

> **Subject:** Question about LN recordings in Barth-Maron et al. (2023), Fig. 3C
>
> Dear Dr. Wilson,
>
> I am an amateur working on a detailed computational model of an antennal-lobe GABAergic local neuron of type lLN2F_b (the type labelled by R78F09-Gal4 and recorded in Barth-Maron et al. 2023, Fig. 3C), built on the FlyWire morphology of one right-side lLN2F_b (root ID 720575940609282825).
>
> Our model reproduces the cell's resting potential (within ~1 mV), the plateau during the current step and the latency of the first spike. It does not reproduce the pattern of 7–8 spikes with a pause and late spikes. We traced this to parameters that, as far as we can find, have not been measured in any insect neuron. We would be very grateful for any of the following, if they exist:
>
> 1. Recordings of this LN type (R78F09) with long current steps (≥ 3 s) at several amplitudes, from rest (≈ −60 mV) and from ≈ −45 mV.
> 2. Paired steps separated by 0.5–20 s, and a step preceded by a hyperpolarizing prepulse.
> 3. Any voltage-clamp data on sodium current in antennal-lobe LNs, especially the onset rate of slow inactivation between −40 and −20 mV.
> 4. Any information on where sodium channels (Para) sit along the neurite in this cell type.
> 5. Details of the Fig. 3C recording: the actual step amplitude and duration (the legend says 3 s, the scale bar suggests ~5.8 s), whether holding current was used to compensate the seal leak, bridge balance and access resistance, and whether other cells were recorded.
>
> Even a pointer to existing data or a paper would help a great deal. Thank you for your time.
>
> Best regards,
> Alberto

## B. PDF que no hemos podido descargar

Súbelos a `~/proyectos/mosca-lecturas/pdf/`, por orden de utilidad:

1. **Gouwens NW, Wilson RI (2009)**, *J Neurosci* 29:6239–6249, «Signal propagation in Drosophila central neurons» (PMC2718812). Sirve para afinar el motor 3: la resistencia de la membrana por zonas y el ajuste de la resistencia interna y la capacidad.
2. **Lin WH, Wright DE, Muraro NI, Baines RA (2009)**, *J Neurophysiol* 102:1994–2006 (DOI 10.1152/jn.00613.2009). Faltan sus Tablas 3 y 4 completas: cómo cambia el canal de sodio según la variante.
3. **Manual del amplificador Axopatch 200B** (Molecular Devices). Sirve para saber si la subida brusca de la Fig. 3C puede ser un efecto del electrodo.
4. **Tan J y col. (2002)**, *J Neurosci* 22:5300–5309. Solo confirma un protocolo; no es imprescindible.
