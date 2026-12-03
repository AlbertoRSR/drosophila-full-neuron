"""Utilidades comunes: abrir Barth-Maron 2023 con PyMuPDF (copia local en ~/.local/lib/pdfimagen,
sin instalar nada en el sistema) y leer los dibujos vectoriales de una página.
Documentalista, misión 3 bis, 2026-12-04."""
import os, sys
sys.path.insert(0, os.path.expanduser('~/.local/lib/pdfimagen'))
import pymupdf  # noqa: E402

PDF_BM = os.path.expanduser('~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf')
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))  # datos/3b


def abrir(pdf=PDF_BM):
    return pymupdf.open(pdf)


def vertices(dr):
    """Vértices en orden de un dibujo (líneas 'l' y curvas 'c': puntos de anclaje)."""
    out = []
    for it in dr['items']:
        if it[0] == 'l':
            out += [(it[1].x, it[1].y), (it[2].x, it[2].y)]
        elif it[0] == 'c':
            out += [(it[1].x, it[1].y), (it[4].x, it[4].y)]
    # quitar duplicados consecutivos
    res = [out[0]]
    for q in out[1:]:
        if abs(q[0] - res[-1][0]) > 1e-6 or abs(q[1] - res[-1][1]) > 1e-6:
            res.append(q)
    return res


def ajuste_lineal(xs, ys):
    n = len(xs); mx = sum(xs) / n; my = sum(ys) / n
    sxx = sum((x - mx) ** 2 for x in xs); sxy = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    b = sxy / sxx; a = my - b * mx
    res = [y - (a + b * x) for x, y in zip(xs, ys)]
    return a, b, res


def mediana(v):
    s = sorted(v); n = len(s)
    return s[n // 2] if n % 2 else 0.5 * (s[n // 2 - 1] + s[n // 2])
