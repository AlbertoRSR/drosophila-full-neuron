# Adenda 2 a la regla de calibración de la fase 2 (banco): corrección de un ERROR DE MONTAJE del pasivo

*Señalado por el matemático (`informes/matematicas-fase2-bloqueo.md`) y ordenado por el director. Es una corrección de método (error de búsqueda), no un cambio de criterio.*

- **Error:** `pasivoBanco` (y `rPasivaPara` del técnico) buscaban la unión SIZ–ramas en una rejilla de 0,25 décadas; la franja de uniones donde el sello hacia 0 mV es posible puede ser estrecha y la rejilla se la saltaba → puntos marcados IMPOSIBLES con solución (ej.: Wang, g_Na 16, g_Kdr 10 → unión 0,554 nS, sello 17 GΩ; comprobado por el banco con la versión corregida: 0,5536 nS, 17 125 MΩ).
- **Corrección (`banco/f2/f2lib.js`, pasivoBanco v2):** la franja válida es g > g_min (bisección en log para g_min); dentro, ΔV − 21,75 baja con g y la raíz se busca por bisección en log. Si en el borde de la franja ΔV ya es < 21,75, el punto es imposible de verdad y se registra el motivo.
- **Qué se repite:** solo los puntos de la malla marcados IMPOSIBLES y los que no se corrieron por el corte «dos imposibles seguidos» (`malla.js` REHACER=1); los demás no cambian (su pasivo lo resolvió `rPasivaPara` o la búsqueda vieja con raíz encontrada, que es la misma cuenta).
- Supuesto declarado: ΔV monótono en la unión dentro de la franja válida.
