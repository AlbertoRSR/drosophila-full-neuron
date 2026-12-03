# Lector — Barth-Maron 2023, Fig. S2A (LN2F_b = Full, 2 células, 2-heptanona 1e-2, 2 pulsos de 2 s)
# Fuente: suplemento mmc1, pág. 3. La figura es UNA IMAGEN (799 x 1107 px en 288 x 399 pt -> 2,77 px/pt).
# Se rasteriza el panel a 6 px/pt (1 px nativo = 2,17 px aquí) y se mide la tinta negra columna a columna.
# Voltaje SIN disparos: dos estimas por columna (los autores quitan disparos con mediana de 40 ms):
#   (a) mediana de las filas con tinta;  (b) borde inferior de la tinta + media pluma.
# Después, mediana móvil de 40 ms sobre cada estima. Error = |a-b|/2 + 1 px nativo + error de escala.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore bmS2A_leer.py
import json, numpy as np, fitz
PDF = '~/proyectos/mosca-lecturas/ciego_barth/Barth-Maron_2023_mmc1_suplemento.pdf'
OUT = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
Z = 6; CLIP = fitz.Rect(105, 150, 230, 222); NAT = 799 / (323.97 - 36.0)
pix = fitz.open(PDF)[2].get_pixmap(matrix=fitz.Matrix(Z, Z), clip=CLIP, colorspace=fitz.csRGB)
rgb = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, 3).astype(float)
g = rgb.mean(2); H, W = g.shape
verde = (rgb[..., 1] > 120) & (rgb[..., 0] < 170) & (rgb[..., 1] - rgb[..., 2] > 60)
negro = g < 110

# eje vertical: columna con más tinta en x < 80
xe = max(range(40, 80), key=lambda x: negro[:, x].sum())
# marcas: filas con tinta a la izquierda del eje (xe-5 .. xe-1)
f = np.where(negro[:, xe - 5:xe].sum(1) >= 3)[0]
gr = np.split(f, np.where(np.diff(f) > 2)[0] + 1); marcas = [float(k.mean()) for k in gr if len(k)]
assert len(marcas) == 4, marcas            # -30, -60 (arriba) y -30, -60 (abajo)
cal = []
for y30, y60 in (marcas[0:2], marcas[2:4]):
    pxmV = (y60 - y30) / 30.0; cal.append(dict(y30=y30, y60=y60, px_por_mV=pxmV))
# barras verdes (2 s cada una)
cols = np.where(verde.any(0))[0]; gb = np.split(cols, np.where(np.diff(cols) > 3)[0] + 1)
barras = [(int(b.min()), int(b.max())) for b in gb if len(b) > 20]
assert len(barras) == 2, barras
pxs = float(np.mean([(b1 - b0) / 2.0 for b0, b1 in barras]))
s_px_nat = Z / NAT / pxs

def leer(i):
    c = cal[i]; ytop = 95 if i == 0 else int((marcas[1] + marcas[2]) / 2)   # 95: debajo de las barras verdes
    ybot = int((marcas[1] + marcas[2]) / 2) if i == 0 else H - 25
    xs, med, inf = [], [], []
    for x in range(xe + 3, W - 3):
        ys = np.where(negro[ytop:ybot, x])[0] + ytop
        if len(ys) == 0: continue
        xs.append(x); med.append(np.median(ys)); inf.append(ys.max())
    xs = np.array(xs, float); med = np.array(med); inf = np.array(inf)
    pluma = float(np.median((inf - med)[:40])) if len(inf) > 40 else 1.0   # media pluma en reposo
    mv = lambda y: -30 - (y - c['y30']) / c['px_por_mV']
    a = mv(med); b = mv(inf - pluma)
    k = max(1, int(round(0.040 * pxs)))                                      # 40 ms en px
    def mm(v): return np.array([np.median(v[max(0, j - k):j + k + 1]) for j in range(len(v))])
    return xs, mm(a), mm(b), pluma / c['px_por_mV']

res = dict(fuente='Barth-Maron 2023 mmc1 pág. 3, Fig. S2A, panel LN2F_b (imagen 2,77 px/pt)',
           calibracion=dict(marcas_px=marcas, px_por_mV=[c['px_por_mV'] for c in cal], mV_por_px_nativo=[Z / NAT / c['px_por_mV'] for c in cal],
                            barras_px=barras, px_por_s=pxs, s_por_px_nativo=s_px_nat), celulas={})
T = [0.05, 0.1, 0.2, 0.3, 0.55, 1.0, 1.5, 2.0]
for i in (0, 1):
    xs, a, b = leer(i)[:3]
    cel = {}
    for p, (b0, b1) in enumerate(barras):
        t = (xs - b0) / pxs
        rep = (t > -0.6) & (t < -0.05)
        base_a, base_b = float(np.median(a[rep])), float(np.median(b[rep]))
        fila = {}
        for tt in T:
            j = int(np.argmin(np.abs(t - tt)))
            w = (np.abs(t - tt) <= max(s_px_nat, 0.03))
            va, vb = float(np.median(a[w])), float(np.median(b[w]))
            fila[str(tt)] = dict(V_a=round(va, 1), V_b=round(vb, 1), dV_a=round(va - base_a, 1), dV_b=round(vb - base_b, 1))
        tras = (t > 2.1) & (t < (3.0 if p == 0 else 3.4))
        cel['pulso%d' % (p + 1)] = dict(reposo_a=round(base_a, 1), reposo_b=round(base_b, 1), puntos=fila,
                                        min_tras_a=round(float(a[tras].min()), 1), min_tras_b=round(float(b[tras].min()), 1),
                                        media_tras_0p2_0p8_a=round(float(np.median(a[(t > 2.2) & (t < 2.8)])), 1),
                                        media_0p3_2_a=round(float(np.mean(a[(t > 0.3) & (t < 2.0)])) - base_a, 1),
                                        media_0p3_2_b=round(float(np.mean(b[(t > 0.3) & (t < 2.0)])) - base_b, 1),
                                        pendiente_0p3_2_mV_s=round(float(np.polyfit(t[(t > 0.3) & (t < 2.0)], a[(t > 0.3) & (t < 2.0)], 1)[0]), 2))
    res['celulas']['celula%d' % (i + 1)] = cel
    np.savez(OUT + 'bmS2A_celula%d.npz' % (i + 1), x=xs, V_a=a, V_b=b)
json.dump(res, open(OUT + 'bmS2A.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(res, indent=1, ensure_ascii=False))
