"""Genera tabla.md desde el veredicto del anexo de elegir.js (M3B-37) y los recuentos oficiales (M3B-38). Documentalista, 04/12/2026."""
import json, os
AQUI = os.path.dirname(os.path.abspath(__file__)); EQ = os.path.abspath(os.path.join(AQUI, '..', '..'))
F = 'banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json'
e = json.load(open(os.path.join(EQ, F)))
LIBRES = {'full-A2': '≈ 10–11 (6 ajustados + 4–5 sin dato; medido en full-A, no en A2)', 'full-B-sinJ4': '10 (6 si VT sale del rango de Wang)',
          'full-C': '13', 'full-v3': '— (control)', 'ln-generica': '0 (control)'}
FAM = {'full-A2': 'A (canales; fuera de concurso)', 'full-B-sinJ4': 'B (reducido)', 'full-C': 'C (C1 v2)', 'full-v3': 'control', 'ln-generica': 'control'}
from decimal import Decimal, ROUND_HALF_UP
n = lambda x: ('—' if x is None else str(Decimal(str(x)).quantize(Decimal('0.1'), ROUND_HALF_UP)).replace('.', ','))  # redondeo escolar, como resultado-f3.md
L = ['# Tabla del torneo (misión 3 bis, Fase 3)', '',
     f'*Generada por `hacer_tabla.py` desde `{F}` (semillas 121–140, servercasa, examen-3b r13) y los recuentos de M3B-37/38. '
     'Σz² = suma de errores al cuadrado en unidades del error del dato; k = números libres usados por `elegir.js` en el AIC (criterio que penaliza los libres).*', '',
     '**Resultado oficial: ningún candidato cumple MISION §2.6 (≤ 8 números libres). No hay ganador** (M3B-38). '
     'Lo de abajo es el anexo informativo de `elegir.js`, con los tres como «calibración, no validación».', '',
     '| Modelo | Familia | Números libres (oficial) | Puerta B · S · A · R · N | Σz² B | Σz² S | Σz² A | Σz² R | Σz² N | Σz² ajuste | k | AIC |',
     '|---|---|---|---|---|---|---|---|---|---|---|---|']
for m in ['full-A2', 'full-B-sinJ4', 'full-C', 'full-v3', 'ln-generica']:
    p, s, a = e['puerta'][m], e['suma_z2'][m], e['ajuste'].get(m) or {}
    pu = ' · '.join('✔' if p[b] else '✘' for b in ['B', 'S', 'A', 'R', 'N'])
    k = a.get('k'); aic = a.get('AIC') if m != 'full-v3' else None
    L.append(f"| {m} | {FAM[m]} | {LIBRES[m]} | {pu} | " + ' | '.join(n(s[b]) for b in ['B', 'S', 'A', 'R', 'N'])
             + f" | {n(a.get('suma_z2'))} | {k if k is not None and aic is not None else '—'} | {n(aic)} |")
L += ['', '✔ pasa · ✘ falla. S está fuera de la puerta por M3B-13 (identidad de las células de Salman sin verificar).', '',
      '**Pares** (primer bloque, en el orden B → A → R → S → N, cuyo IC del 95 % excluye el 0): full-B-sinJ4 gana a todos '
      '(a full-A2 en A; a full-C, full-v3 y ln-generica en B). Lectura del revisor: eso no lo hace buen modelo; ninguno reproduce la Full (`informes/3b/revision-f3.md`).', '']
open(os.path.join(AQUI, 'tabla.md'), 'w', encoding='utf-8').write('\n'.join(L))
