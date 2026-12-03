#!/usr/bin/env python3
# entrega/full-v2/figuras/hacer_figuras.py — banco, misión 3, tarea 0.9 (28/11/2026). SIN SIMULAR: solo lee JSON ya guardados de la v2.
# Sin numpy ni matplotlib en el servidor: lee los .npz a mano y escribe SVG a mano.
# Uso (desde equipo/):  nice python3 entrega/full-v2/figuras/hacer_figuras.py
#   → entrega/full-v2/figuras/{traza_3C_3s,traza_3C_6s,tasa_S6E_finalista,tasa_S6E_v9a}.svg
import ast, json, os, struct, zipfile

EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
R = os.path.join(EQ, 'banco', 'resultados')
OUT = os.path.join(EQ, 'entrega', 'full-v2', 'figuras')

# --- archivos usados (lista escrita, no por patrón) ---
F3C_FIN_3 = 'f2c_v6_v6t_R200_na60_k150_pdV_dur3_20261127-030252-ac1a99.json'   # finalista, I_ΔV, 3 s, semillas 1–20 (traza: semilla 1)
F3C_V9A_3 = 'f2c_v6_v9a_K70_t230_pdV_dur3_20261127-232300-490892.json'         # V9-A, I_ΔV, 3 s, semillas 1–20 (traza: semilla 1)
F3C_FIN_6 = 'f2c_v6_v6t_R200_na60_k150_pdV_dur6_20261128-004408-681a24.json'   # finalista, I_ΔV, 6 s, semillas 1–5 (traza: semilla 1)
RED_FIN = ['integrar_v6_o2000_s12345_20261127-005841-9df551.json', 'integrar_v6_o2000_s2_20261127-005841-642486.json',
           'integrar_v6_o2000_s3_20261127-005841-1d320c.json'] + [
    'integrar_v6t_R200_na60_k150_o2000_s%d_%s.json' % x for x in [
        (4, '20261127-030253-64d61e'), (5, '20261127-030252-ff195c'), (6, '20261127-030252-6dc707'), (7, '20261127-030253-177a16'),
        (8, '20261127-030252-3af0b9'), (9, '20261127-030253-44d65a'), (10, '20261127-222429-ad1269'), (11, '20261127-222429-b98a65'),
        (12, '20261127-222429-2de4db'), (13, '20261127-222429-3ea8f6'), (14, '20261127-222429-1edb99'), (15, '20261127-222429-512af2'),
        (16, '20261127-222429-ce84e9'), (17, '20261127-222429-8a1547'), (18, '20261127-222429-ae48d0'), (19, '20261127-222430-e8ab78'),
        (20, '20261127-222430-8c45fd')]]
RED_V9A = ['t1red_v9a_K70_red20_s%d_%s.json' % x for x in [
    (1, '20261127-230547-7e2e3a'), (2, '20261127-230547-92006c'), (3, '20261127-230547-1278ae'), (4, '20261127-230548-69d445'),
    (5, '20261127-230549-bce72e'), (6, '20261127-230548-d4f72d'), (7, '20261127-230547-3dc6f9'), (8, '20261127-230548-4ccaab'),
    (9, '20261127-230547-513439'), (10, '20261127-230548-07ff56'), (11, '20261127-230549-e16ce2'), (12, '20261127-230547-f72cfa'),
    (13, '20261127-230548-835cdd'), (14, '20261127-230548-411cac'), (15, '20261127-230547-4247b1'), (16, '20261127-230548-eb636d'),
    (17, '20261127-230607-5182c1'), (18, '20261127-230607-cd4e86'), (19, '20261127-230607-1bcc59'), (20, '20261127-230607-4a949f')]]
REAL_3C = os.path.join(EQ, 'figuras', 'bm3C_traza_vector.npz')   # leído de figura de la Fig. 3C (figuras/bm3C.md); t = 0 en el salto
REAL_S6E = os.path.join(EQ, 'figuras', 'bmS6E_traza.npz')        # 🟡 media de las 6 Full de S6E (borde inf/sup del trazo); t = 0 válvula


def npz(p):
    z, out = zipfile.ZipFile(p), {}
    for n in z.namelist():
        b = z.read(n); hl = struct.unpack('<H', b[8:10])[0]; h = ast.literal_eval(b[10:10 + hl].decode()); N = h['shape'][0]
        out[n[:-4]] = list(struct.unpack('<%dd' % N, b[10 + hl:10 + hl + 8 * N]))
    return out


def js(f): return json.load(open(os.path.join(R, f)))


# --- colores (paleta validada: dataviz, modo claro) ---
TXT, TXT2, GRID, REAL = '#191919', '#666666', '#e6e6e6', '#191919'
SER = ['#257de0', '#f47230', '#00b894', '#f2a600']


class Svg:
    def __init__(s, w, h): s.w, s.h, s.el = w, h, []
    def add(s, x): s.el.append(x)
    def text(s, x, y, t, size=12, col=TXT, anchor='start', weight='normal'):
        t = t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
        s.add(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{col}" text-anchor="{anchor}" font-weight="{weight}">{t}</text>')
    def save(s, nombre):
        with open(os.path.join(OUT, nombre), 'w') as f:
            f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{s.w}" height="{s.h}" viewBox="0 0 {s.w} {s.h}" '
                    f'font-family="Helvetica, Arial, sans-serif">\n<rect width="100%" height="100%" fill="#ffffff"/>\n' + '\n'.join(s.el) + '\n</svg>\n')


class Panel:
    """Ejes: (x0, y0) arriba a la izquierda, ancho w, alto h; rangos de datos."""
    def __init__(p, svg, x0, y0, w, h, xr, yr): p.s, p.x0, p.y0, p.w, p.h, p.xr, p.yr = svg, x0, y0, w, h, xr, yr
    def X(p, x): return p.x0 + (x - p.xr[0]) / (p.xr[1] - p.xr[0]) * p.w
    def Y(p, y): return p.y0 + p.h - (y - p.yr[0]) / (p.yr[1] - p.yr[0]) * p.h
    def ejes(p, xt, yt, xl, yl, titulo):
        for v in yt: p.s.add(f'<line x1="{p.x0}" x2="{p.x0 + p.w}" y1="{p.Y(v):.1f}" y2="{p.Y(v):.1f}" stroke="{GRID}" stroke-width="1"/>'); p.s.text(p.x0 - 6, p.Y(v) + 4, f'{v:g}'.replace('-', '−'), 11, TXT2, 'end')
        for v in xt: p.s.text(p.X(v), p.y0 + p.h + 15, f'{v:g}'.replace('-', '−').replace('.', ','), 11, TXT2, 'middle')
        p.s.add(f'<line x1="{p.x0}" x2="{p.x0 + p.w}" y1="{p.y0 + p.h}" y2="{p.y0 + p.h}" stroke="{TXT2}" stroke-width="1"/>')
        p.s.text(p.x0 + p.w / 2, p.y0 + p.h + 32, xl, 12, TXT2, 'middle')
        p.s.add(f'<text x="{p.x0 - 42}" y="{p.y0 + p.h / 2}" font-size="12" fill="{TXT2}" text-anchor="middle" transform="rotate(-90 {p.x0 - 42} {p.y0 + p.h / 2})">{yl}</text>')
        p.s.text(p.x0, p.y0 - 10, titulo, 13, TXT, 'start', 'bold')
    def linea(p, xs, ys, col, ancho=1.5, op=1.0, guion=None):
        pts = ' '.join(f'{p.X(x):.1f},{p.Y(max(p.yr[0], min(p.yr[1], y))):.1f}' for x, y in zip(xs, ys) if p.xr[0] <= x <= p.xr[1])
        d = f' stroke-dasharray="{guion}"' if guion else ''
        p.s.add(f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="{ancho}" stroke-opacity="{op}" stroke-linejoin="round"{d}/>')
    def banda(p, xs, lo, hi, col, op=0.25):
        a = [(x, y) for x, y in zip(xs, hi) if p.xr[0] <= x <= p.xr[1]]; b = [(x, y) for x, y in zip(xs, lo) if p.xr[0] <= x <= p.xr[1]][::-1]
        pts = ' '.join(f'{p.X(x):.1f},{p.Y(max(p.yr[0], min(p.yr[1], y))):.1f}' for x, y in a + b)
        p.s.add(f'<polygon points="{pts}" fill="{col}" fill-opacity="{op}" stroke="none"/>')
    def sombra(p, a, z, txt):
        p.s.add(f'<rect x="{p.X(a):.1f}" y="{p.y0}" width="{p.X(z) - p.X(a):.1f}" height="{p.h}" fill="#f2f2f2"/>')
        p.s.text(p.X(a) + 4, p.y0 + 12, txt, 10, TXT2)


def leyenda(svg, x, y, items):
    for i, (col, txt, guion, op) in enumerate(items):
        yy = y + 16 * i; d = f' stroke-dasharray="{guion}"' if guion else ''
        svg.add(f'<line x1="{x}" x2="{x + 22}" y1="{yy}" y2="{yy}" stroke="{col}" stroke-width="2.5" stroke-opacity="{op}"{d}/>'); svg.text(x + 28, yy + 4, txt, 11)


# ---------------- 3C ----------------
def traza_modelo(f):
    d = js(f); s = d['semillas'][0]; v = s['traza_1ms']; t = [(k + 1 - 1800) / 1000 for k in range(len(v))]
    antes = [x for x, tt in zip(v, t) if -1.8 <= tt < -0.04]; base = sum(antes) / len(antes)
    return d, s, t, v, base


def fig_3C(nombre, dur, modelos, titulo):
    real = npz(REAL_3C); esc = dur / 6.0   # la figura real dura 6 s; con «3 s» se lee a mitad de escala (lector 0.8: 3 s 60/40)
    tr = [x * esc for x in real['t']]; vr = real['V_mit']
    br = [x for x, tt in zip(vr, real['t']) if -1.8 <= tt < -0.04]; br = sum(br) / len(br)
    svg = Svg(900, 720); xr = (-0.6 * esc - 0.2, dur + 1.0 * esc + 0.2)
    svg.text(20, 24, titulo, 15, TXT, 'start', 'bold')
    svg.text(20, 42, 'B-ΔV (la de la misión 2): el modelo parte de su reposo (−65 mV) con la corriente I_ΔV (≈ 116 pA); la 3C real parte de −45,3 mV. Semilla 1.', 11, TXT2)
    # arriba: voltaje absoluto
    p = Panel(svg, 70, 80, 600, 230, xr, (-75, 15)); p.sombra(0, dur, f'escalón ({dur} s)')
    p.ejes([x for x in range(0, int(xr[1]) + 1)], [-70, -50, -30, -10, 10], 'tiempo desde el escalón (s)', 'mV', 'Voltaje tal cual')
    p.linea(tr, vr, REAL, 1.2, 0.85)
    for i, (f, et) in enumerate(modelos):
        d, s, t, v, b = traza_modelo(f); p.linea(t, v, SER[i], 1.0, 0.9)
    # abajo: voltaje menos el de antes del escalón (lo que compara B-ΔV)
    q = Panel(svg, 70, 370, 600, 200, xr, (-15, 60)); q.sombra(0, dur, '')
    q.ejes([x for x in range(0, int(xr[1]) + 1)], [0, 20, 40, 60], 'tiempo desde el escalón (s)', 'mV sobre el de antes', 'Voltaje menos el de antes del escalón (lo que compara B-ΔV)')
    q.linea(tr, [x - br for x in vr], REAL, 1.2, 0.85)
    items = [(REAL, f'3C real (Barth-Maron 2023, 8 disparos; leído de figura{", tiempo × 0,5" if dur == 3 else ""})', None, 0.85)]
    for i, (f, et) in enumerate(modelos):
        d, s, t, v, b = traza_modelo(f); q.linea(t, [x - b for x in v], SER[i], 1.0, 0.9)
        n = s['D10_total']; pr = s['D7_primer']; ult = max(s['tiempos']) if s['tiempos'] else float('nan')
        items.append((SER[i], f'{et}: {n} disparos (1.º {pr:.3f} s, último {ult:.2f} s), parte de {b:.1f} mV'.replace('.', ',').replace('-', '−'), None, 0.9))
    leyenda(svg, 690, 100, [(c, t.split(':')[0].split(' (')[0], g, o) for c, t, g, o in items])
    y = 628
    for c, t, g, o in items: leyenda(svg, 20, y, [(c, t, g, o)]); y += 17
    svg.text(20, 710, 'Archivos: ' + ', '.join(f for f, _ in modelos) + '; figuras/bm3C_traza_vector.npz. Orden: entrega/full-v2/figuras/hacer_figuras.py', 9, TXT2)
    svg.save(nombre)


# ---------------- S6E ----------------
def curva(ts, a, z):
    s = sorted(ts); out = []; i0 = 0
    for t in range(a, z + 1):
        while i0 < len(s) and s[i0] <= t - 75: i0 += 1
        v = 0.0; i = i0
        while i < len(s) and s[i] < t + 75: v += 0.5 * (1 + __import__('math').cos(__import__('math').pi * (s[i] - t) / 75)); i += 1
        out.append(v / 75 * 1000)
    return out


def fig_S6E(nombre, archivos, titulo):
    A, Z = -800, 3000; cel = {}; picos = {}
    for f in archivos:
        d = js(f); t0 = d['t_olor_ms']
        for c in d['full']:
            if str(c['tipo']).replace('"', '') != 'lLN2F_b': continue
            cv = curva([t - t0 for t in c['ts']], A, Z); k = c['idx']
            cel.setdefault(k, []).append(cv); picos.setdefault(k, []).append(max(cv[-A:-A + 1001]))
    orden = [7178, 58146, 110077, 115447]; nsem = len(archivos)
    med = {k: [sum(x[i] for x in cel[k]) / nsem for i in range(Z - A + 1)] for k in orden}
    m4 = [sum(med[k][i] for k in orden) / 4 for i in range(Z - A + 1)]; tt = [(A + i) / 1000 for i in range(Z - A + 1)]
    real = npz(REAL_S6E)
    svg = Svg(900, 640); svg.text(20, 24, titulo, 15, TXT, 'start', 'bold')
    svg.text(20, 42, f'Copia de la red, X4 (olor de 2 s), FULL_TIPOS=b, {nsem} semillas. Cada Full: media entre semillas de su tasa (Hanning de 150 ms, como S6E).', 11, TXT2)
    p = Panel(svg, 70, 80, 600, 360, (-0.8, 3.0), (0, 200)); p.sombra(0, 2, 'olor (2 s)')
    p.ejes([0, 1, 2, 3], [0, 50, 100, 150, 200], 'tiempo desde el olor (s)', 'disparos por segundo (Hz)', 'Tasa de cada Full encima de la media real de S6E')
    p.banda(real['t'], real['hz_inf'], real['hz_sup'], REAL, 0.35); p.linea(real['t'], real['hz'], REAL, 1.5)
    for i, k in enumerate(orden): p.linea(tt[::2], med[k][::2], SER[i], 1.8)
    p.linea(tt[::2], m4[::2], TXT, 1.5, 1.0, '5,3')
    items = [(REAL, 'S6E real: media de 6 Full (leída de figura; banda = grosor del trazo; pico 83,5 Hz; t = 0 en la válvula)', None, 0.8)]
    for i, k in enumerate(orden):
        cal = sum(1 for x in picos[k] if x < 5); res = sorted(x for x in picos[k] if x >= 5)
        items.append((SER[i], f'Full {k}: calla en {cal}/{nsem}' + (f'; cuando responde, pico {res[0]:.0f}–{res[-1]:.0f} Hz' if res else ''), None, 1))
    items.append((TXT, f'media de las 4 Full del modelo (pico de esta curva {max(m4[-A:-A + 1001]):.1f} Hz)'.replace('.', ','), '5,3', 1))
    leyenda(svg, 690, 100, [(c, t.split(':')[0] if i < 5 else 'media de las 4', g, o) for i, (c, t, g, o) in enumerate(items)])
    y = 500
    for c, t, g, o in items: leyenda(svg, 20, y, [(c, t, g, o)]); y += 17
    svg.text(20, 615, 'Ojo: la media entre semillas mezcla semillas en que la Full calla con otras en que da ≈ 150 Hz; «calla» = pico < 5 Hz en 0–1 s. Orden: entrega/full-v2/figuras/hacer_figuras.py', 9, TXT2)
    svg.save(nombre)
    return {k: picos[k] for k in orden}


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    fig_3C('traza_3C_3s.svg', 3, [(F3C_FIN_3, 'Finalista v2'), (F3C_V9A_3, 'V9-A K 70')], 'Fig. 3C · escalón de 3 s: finalista v2 y V9-A encima de la 3C real')
    fig_3C('traza_3C_6s.svg', 6, [(F3C_FIN_6, 'Finalista v2')], 'Fig. 3C · escalón de 6 s: finalista v2 encima de la 3C real (V9-A sin medir con 6 s)')
    a = fig_S6E('tasa_S6E_finalista.svg', RED_FIN, 'Fig. S6E · las 4 Full del finalista v2 (por separado) frente a la real')
    b = fig_S6E('tasa_S6E_v9a.svg', RED_V9A, 'Fig. S6E · las 4 Full de V9-A K 70 (por separado) frente a la real')
    for nom, x in (('finalista', a), ('V9-A', b)):
        print(nom, {k: f'calla {sum(1 for y in v if y < 5)}/{len(v)}' for k, v in x.items()})
