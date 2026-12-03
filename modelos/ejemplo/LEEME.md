# ejemplo — plantilla del contrato (integra-y-dispara de juguete)

**No es un modelo de la Full y no compite.** Sirve para que los modeladores vean el contrato funcionando (`modelos/CONTRATO.md`) y para
probar el banco (paso a la mitad, deriva en reposo, coste, igualdad entre máquinas).

**Hipótesis que encarna:** ninguna de la Full. Es una membrana pasiva de un compartimento con un umbral fijo.

| Término | Sentido físico (en una neurona cualquiera) | Dato |
|---|---|---|
| C·dV/dt | capacidad de la membrana | ⚪ juguete |
| −gL·(V − EL) | fuga pasiva (canales abiertos en reposo) | ⚪ juguete |
| entradas del contrato | sinapsis, unión eléctrica, electrodo, sello y ruido del banco, tal cual llegan | — |
| umbral, reinicio, refractario | caricatura del disparo (no lo dibuja) | ⚪ juguete |

Copia esta carpeta para empezar un modelo nuevo: cambia `modelo.js`, rellena `parametros.json` (origen y uso de cada número, y el
recuento de números libres) y este `LEEME.md` (cada término con su sentido físico y su dato, o su ausencia declarada).
