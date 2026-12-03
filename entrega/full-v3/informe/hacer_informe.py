#!/usr/bin/env python3
"""Hace el informe final de la misión 3 en PDF (MISION §11).

Uso (desde cualquier sitio):
    ~/jarvis-hud/fly/atlas/venv/bin/python -I entrega/full-v3/informe/hacer_informe.py [--solo-html]

Lee: informe.md (texto del cuerpo, escrito a mano), ../RESULTADO.md, ../tabla.md, ../parametros.json,
../archivos.json, ../figuras/*.svg, banco/manifiestos/<id>.json,
banco/registros/m3/eleccion_20261203-220617_fase3.json, informes/m3-*.md y `node banco/presupuesto.js --md`.
Escribe: informe/INFORME-MISION-3.html y ../INFORME-MISION-3.pdf.
El PDF lo imprime Chromium sin cabeza a través de pdf.js (node), con un perfil temporal fuera de ~/.hermes.
Chromium: variable CHROME o ~/.hermes/tools/chromium-1208/chrome-linux64/chrome (solo se ejecuta).
Necesita el paquete markdown (está en el venv de atlas).
"""
import base64, html, json, os, re, shutil, subprocess, sys, tempfile
import markdown

AQUI = os.path.dirname(os.path.abspath(__file__))
ENTREGA = os.path.dirname(AQUI)
EQUIPO = os.path.dirname(os.path.dirname(ENTREGA))
ELECCION = 'banco/registros/m3/eleccion_20261203-220617_fase3.json'
CHROME = os.environ.get('CHROME', os.path.expanduser('~/.hermes/tools/chromium-1208/chrome-linux64/chrome'))
NOMBRES = {'f2r_0_g45': 'final (g45)', 'f2k_g45_k16': 'alternativa (g45 · KCNQ 1,6)'}


def leer(ruta):
    with open(ruta, encoding='utf-8') as f:
        return f.read()


def esc(x):
    return html.escape(str(x), quote=False).replace('|', '\\|')


def fila(*c):
    return '| ' + ' | '.join(esc(x) if not str(x).startswith('`') else str(x) for x in c) + ' |'


def tabla_resultado():
    t = leer(os.path.join(ENTREGA, 'RESULTADO.md'))
    a = t.index('## La tabla')
    b = t.index('**Cómo se eligió')
    trozo = t[a:b].split('\n', 1)[1]
    return trozo.strip() + '\n\n' + t[b:t.index('## Lo que sale por construcción')].strip()


def tabla_detalle():
    t = leer(os.path.join(ENTREGA, 'tabla.md'))
    t = t.split('\n', 1)[1]  # quita el título
    t = re.sub(r'^### ', '##### ', t, flags=re.M)
    t = re.sub(r'^## ', '#### ', t, flags=re.M)
    return t


def figura(nombre, pie):
    ruta = os.path.join(ENTREGA, 'figuras', nombre)
    datos = base64.b64encode(open(ruta, 'rb').read()).decode()
    return (f'<figure><img src="data:image/svg+xml;base64,{datos}" alt="{html.escape(nombre)}">'
            f'<figcaption>{html.escape(pie)} <span class="ruta">(<code>entrega/full-v3/figuras/{html.escape(nombre)}</code>)</span></figcaption></figure>')


def ident(ruta):
    m = re.search(r'(\d{8}-\d{6}-[0-9a-f]{6})\.json$', ruta)
    return m.group(1) if m else None


def manifiesto(i):
    p = os.path.join(EQUIPO, 'banco', 'manifiestos', i + '.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}


def protocolo(bloque, ruta):
    b = os.path.basename(ruta)
    if bloque == 'A':
        return 'red X4, olor 1 s'
    if b.startswith('f2c_bfiel'):
        m = re.search(r'_(corriente|sello)_i(\d+)_dur(\d)', b)
        return f'3C fiel, {m.group(1)}, {m.group(2)} pA, {m.group(3)} s' if m else '3C fiel'
    if b.startswith('f2c_v6') and '_pdV_' in b:
        return '3C desde −65 mV (B-ΔV)'
    if b.startswith('salman'):
        return 'Salman, −60 pA, ruido de base 0,17 mV'
    if b.startswith('a3n'):
        return 'A3-n, meseta real, σ 0,82 mV'
    if b.startswith('a4_'):
        return 'batería A4 (medidas 7–10)'
    return bloque


def anexo_a():
    d = json.load(open(os.path.join(ENTREGA, 'archivos.json'), encoding='utf-8'))['candidatos']
    lineas = ['| Candidato | Bloque | Protocolo | Semillas | Id del trabajo | Máquina | Estado | Script |',
              '|---|---|---|---|---|---|---|---|']
    n = 0
    for cand, bl in d.items():
        entradas = []
        for r in bl['A']:
            entradas.append(('A (decide)', r))
        for cond, rs in bl['B'].items():
            for r in rs:
                entradas.append(('B (decide)', r))
        for r in bl['salman_bruto']:
            entradas.append(('C (decide)', r))
        for k, rs in bl['informa'].items():
            for r in rs:
                entradas.append(('informa', r))
        for bloque, r in entradas:
            i = ident(r)
            m = manifiesto(i) if i else {}
            dec = m.get('declarado', {}) if isinstance(m.get('declarado'), dict) else {}
            sem = dec.get('semillas')
            if isinstance(sem, list):
                sem = f'{sem[0]}–{sem[-1]}' if len(sem) > 1 else str(sem[0])
            if not sem:
                ms = re.search(r'_s(\d{3})_', os.path.basename(r))
                sem = ms.group(1) if ms else '—'
            script = os.path.basename((m.get('script') or {}).get('ruta', '')) if isinstance(m.get('script'), dict) else ''
            estado = f"{m.get('estado', '?')} (código {m.get('codigo', '?')})" if m else 'sin manifiesto'
            lineas.append(f"| {cand} | {bloque[0]} | {esc(protocolo(bloque[0], r))} | {sem} | `{i}` | {esc(m.get('donde', '—'))} | {esc(estado)} | {esc(script or '—')} |")
            n += 1
        lineas.append(f"| {cand} | C (registro) | resumen de 5 semillas | 101–105 | — | — | — | `{bl['C'][0]}` |")
    cab = (f'**{n} trabajos** de los dos candidatos. Bloque: A = red; B = 3C fiel; C = Salman; i = informa '
           '(no decide). Registro en bruto: `banco/resultados/*<id>.json`.\n\n')
    return cab + '\n'.join(lineas)


def anexo_b():
    p = json.load(open(os.path.join(ENTREGA, 'parametros.json'), encoding='utf-8'))
    v, o, u = p['valores'], p.get('origen', {}), p.get('uso', {})
    aj = p.get('ajustado_mirando_exigencia', {})
    lineas = [esc(p.get('_que', '')), '', '| Número | Valor | Origen | Uso | ¿Ajustado mirando una exigencia? |', '|---|---|---|---|---|']
    for k, val in v.items():
        a = aj.get(k, '') if isinstance(aj, dict) else ''
        if isinstance(a, bool):
            a = 'sí' if a else 'no'
        lineas.append(f"| `{k}` | {esc(val)} | {esc(o.get(k, '—'))} | {esc(u.get(k, '—'))} | {esc(a or '—')} |")
    if isinstance(aj, (str, list)):
        lineas += ['', 'Ajustado mirando exigencia: ' + esc(aj)]
    if p.get('_marcas'):
        lineas += ['', '*Marcas:* ' + esc(json.dumps(p['_marcas'], ensure_ascii=False)
                                          if not isinstance(p['_marcas'], str) else p['_marcas'])]
    return '\n'.join(lineas)


def num(x, n=2):
    return f'{x:.{n}f}'.replace('.', ',') if isinstance(x, (int, float)) else str(x)


def anexo_c():
    d = json.load(open(os.path.join(EQUIPO, ELECCION), encoding='utf-8'))
    out = [f"*Archivo `{ELECCION}` · fecha {d.get('fecha')} · commit `{str(d.get('commit'))[:7]}` · bootstrap {esc(d.get('bootstrap'))}*", '']
    for par in d['pares']:
        a, b = par['entre']
        out += [f'**{NOMBRES.get(a, a)} frente a {NOMBRES.get(b, b)}** (diferencia = {a} − {b})', '',
                '| Bloque | Semillas comunes | ' + a + ' | ' + b + ' | Diferencia | IC 95 % básico | IC percentil | P(dif > 0) | ¿Decide? |',
                '|---|---|---|---|---|---|---|---|---|']
        for f in par['filas']:
            ic = f.get('IC95_basico') or ['—', '—']
            icp = f.get('IC95_percentil') or ['—', '—']
            out.append(f"| {f['bloque']} | {len(f.get('semillas_comunes', []))} | {num(f['valor'].get(a))} | {num(f['valor'].get(b))} | "
                       f"{num(f.get('diferencia'))} | [{num(ic[0])} a {num(ic[1])}] | [{num(icp[0])} a {num(icp[1])}] | "
                       f"{num(f.get('P_dif_mayor_0'), 3)} | {'**sí**' if f.get('decide') else 'no'} |")
        out.append('')
    if d.get('aviso'):
        out.append('*Aviso del programa:* ' + esc(d['aviso']))
    return '\n'.join(out)


def anexo_d():
    try:
        r = subprocess.run(['node', 'banco/presupuesto.js', '--md'], cwd=EQUIPO, capture_output=True, text=True, timeout=120)
        linea = r.stdout.strip().splitlines()[-1]
    except Exception as e:  # sin node: se dice
        return f'(No se pudo ejecutar `node banco/presupuesto.js --md`: {esc(e)})'
    partes = [x.strip() for x in linea.split(' · ')]
    filas = ['| Fase | Gastado |', '|---|---|']
    for p in partes:
        m = re.match(r'(Fase [0-9A-Z]+):\s*(.*)', p)
        if m:
            filas.append(f'| {m.group(1)} | {esc(m.group(2))} |')
    pie = [p for p in partes if not p.startswith('Fase ')]
    return ('Salida de `node banco/presupuesto.js --md`, que cuenta desde los manifiestos (no a mano). '
            'Topes de la misión: Fase 1 ≤ 90, 2A ≤ 150, 2B ≤ 300, Fase 3 ≤ 240. «Montaje aparte» son pruebas del '
            'técnico que no gastan tope. La Fase 2A no se hizo (la Fase 1 dio NO PASA).\n\n'
            + '\n'.join(filas) + '\n\n' + esc(' · '.join(pie)))


def anexo_e():
    filas = ['| Informe | Título | Primer *commit* |', '|---|---|---|']
    carpeta = os.path.join(EQUIPO, 'informes')
    for f in sorted(os.listdir(carpeta)):
        if not (f.startswith('m3-') and f.endswith('.md')):
            continue
        t = leer(os.path.join(carpeta, f)).lstrip().split('\n', 1)[0].lstrip('# ').strip()
        try:
            c = subprocess.run(['git', 'log', '--format=%h', '--diff-filter=A', '--', 'informes/' + f], cwd=EQUIPO,
                               capture_output=True, text=True, timeout=30).stdout.split()
            c = c[-1] if c else '—'
        except Exception:
            c = '—'
        filas.append(f'| `informes/{f}` | {esc(t)} | `{c}` |')
    for f in ['entrega/full-v3/RESULTADO.md', 'entrega/full-v3/tabla.md', 'entrega/full-v3/para-mision-4.md',
              'entrega/full-v3/portar-al-motor-real.md', 'informes/ESTADO-3.md', 'informes/DECISIONES-3.md']:
        filas.append(f'| `{f}` | (entrega y estado) | — |')
    return '\n'.join(filas)


def listas_con_aire(md):
    """Python-Markdown pide una línea en blanco antes de una lista: se añade si falta."""
    out, prev = [], ''
    for l in md.split('\n'):
        es_lista = re.match(r'^\s*(- |\d+\. )', l) is not None
        prev_lista = re.match(r'^\s*(- |\d+\. )', prev) is not None
        if es_lista and prev.strip() and not prev_lista and not prev.lstrip().startswith('|'):
            out.append('')
        out.append(l)
        prev = l
    return '\n'.join(out)


MARCAS = {'🟢': '<span class="m v" title="medido"></span>', '🟡': '<span class="m a" title="leído de figura"></span>',
          '⚪': '<span class="m b" title="supuesto o calibrado"></span>'}

CSS = """
@page { size: A4; }
body { font-family: 'DejaVu Serif', serif; font-size: 10pt; line-height: 1.42; color: #1b1b1b; }
h1 { font-family: 'DejaVu Sans', sans-serif; font-size: 18pt; color: #17324d; margin-top: 0; }
h2 { font-family: 'DejaVu Sans', sans-serif; font-size: 13.5pt; color: #17324d; border-bottom: 1.5px solid #17324d; padding-bottom: 2px; margin-top: 22px; page-break-after: avoid; }
h3 { font-family: 'DejaVu Sans', sans-serif; font-size: 11.2pt; color: #24507a; margin-top: 16px; page-break-after: avoid; }
h4, h5 { font-family: 'DejaVu Sans', sans-serif; font-size: 10pt; color: #24507a; page-break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 8px 0 12px; font-size: 7.8pt; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th, td { border: 0.6px solid #9aa7b4; padding: 2.5px 4px; vertical-align: top; text-align: left; }
th { background: #e6edf4; font-family: 'DejaVu Sans', sans-serif; }
code { font-family: 'DejaVu Sans Mono', monospace; font-size: 0.86em; color: #3b3b3b; word-break: break-all; }
figure { margin: 12px 0; page-break-inside: avoid; text-align: center; }
figure img { width: 100%; max-height: 118mm; object-fit: contain; }
figcaption { font-size: 8.6pt; color: #333; text-align: left; margin-top: 4px; }
.ruta { color: #666; }
.portada { border-bottom: 3px solid #17324d; margin-bottom: 14px; padding-bottom: 8px; }
.portada h1 { font-size: 22pt; } .portada h2 { border: none; font-size: 13pt; color: #24507a; margin-top: 4px; }
.sub { color: #444; font-size: 9.5pt; margin: 3px 0; }
.formula { text-align: center; font-family: 'DejaVu Sans', sans-serif; background: #f2f5f8; padding: 6px; }
.salto { page-break-after: always; }
.m { display: inline-block; width: 0.72em; height: 0.72em; border-radius: 50%; vertical-align: -0.05em; border: 0.6px solid #555; }
.m.v { background: #2e9b47; } .m.a { background: #e3c22b; } .m.b { background: #ffffff; }
.anexo-a table { font-size: 6.6pt; }
"""


def main():
    md = leer(os.path.join(AQUI, 'informe.md'))
    md = md.replace('<!--TABLA_RESULTADO-->', tabla_resultado())
    md = md.replace('<!--TABLA_DETALLE-->', tabla_detalle())
    md = md.replace('<!--ANEXO_A-->', '<div class="anexo-a" markdown="1">\n\n' + anexo_a() + '\n\n</div>')
    md = md.replace('<!--ANEXO_B-->', anexo_b())
    md = md.replace('<!--ANEXO_C-->', anexo_c())
    md = md.replace('<!--ANEXO_D-->', anexo_d())
    md = md.replace('<!--ANEXO_E-->', anexo_e())
    md = re.sub(r'<!--FIG ([^|]+?) \| (.+?)-->', lambda m: figura(m.group(1).strip(), m.group(2).strip()), md, flags=re.S)
    md = listas_con_aire(md)
    cuerpo = markdown.markdown(md, extensions=['tables', 'md_in_html', 'sane_lists'])
    for k, v in MARCAS.items():
        cuerpo = cuerpo.replace(k, v)
    doc = ('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Informe de la misión 3 · Full</title>'
           f'<style>{CSS}</style></head><body>{cuerpo}</body></html>')
    sal_html = os.path.join(AQUI, 'INFORME-MISION-3.html')
    with open(sal_html, 'w', encoding='utf-8') as f:
        f.write(doc)
    print('HTML', sal_html, len(doc), 'bytes')
    if '--solo-html' in sys.argv:
        return
    perfil = tempfile.mkdtemp(prefix='informe_chrome_')
    try:
        pdf = os.path.join(ENTREGA, 'INFORME-MISION-3.pdf')
        r = subprocess.run(['node', os.path.join(AQUI, 'pdf.js'), CHROME, sal_html, pdf, perfil], timeout=200)
        if r.returncode != 0:
            sys.exit('pdf.js falló (código %d)' % r.returncode)
    finally:
        shutil.rmtree(perfil, ignore_errors=True)


if __name__ == '__main__':
    main()
