"""Genera entrega/full-3b/informe/INFORME-MISION-3B.pdf (MISION §9). Documentalista, misión 3 bis.

Herramienta (sin sudo, sin instalar nada): Python del venv ~/jarvis-hud/fly/atlas/venv (tiene `markdown` 3.x) + PyMuPDF 1.25
(~/.local/lib/pdfimagen) con pymupdf.Story, que convierte HTML+CSS en un PDF A4 paginado. No hay pandoc ni LaTeX en servercasa.

Fuentes del texto: secciones/*.md (escritas a mano), en este orden: portada, §1–§9, anexos A–F, bibliografía.
Partes GENERADAS en cada ejecución (así siempre están al día):
  * §8 y §9: incluyen informes/3b/datos-que-faltan.md y entrega/full-3b/para-mision-4.md;
  * Anexo A: el recuento de corridas de la F3 por modelo y protocolo (datos/3b/comprobacion/f3/);
  * Anexo C: los pares de elegir.js con su IC (ELECCION);
  * Anexo B: los parámetros de cada candidato y control (modelos/<x>/parametros.json: valor, origen, uso, números libres);
  * Anexo D: el presupuesto (`node banco/presupuesto.js`);
  * Anexo E: cada decisión de informes/3b/DECISIONES-3B.md con el commit que la escribió, y la lista de informes de informes/3b/;
  * Anexo F: el LEEME.md de cada candidato (ecuaciones y sentido físico de cada término).
Salidas: INFORME-MISION-3B.pdf, y para revisarlo, INFORME-MISION-3B.md y .html.
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I entrega/full-3b/informe/generar_informe.py
"""
import glob, html, json, os, re, subprocess, sys, datetime
sys.path.insert(0, os.path.expanduser('~/.local/lib/pdfimagen'))
import markdown
import pymupdf

AQUI = os.path.dirname(os.path.abspath(__file__))
EQ = os.path.abspath(os.path.join(AQUI, '..', '..', '..'))
SEC = os.path.join(AQUI, 'secciones')
CANDIDATOS = ['full-A2', 'full-B-sinJ4', 'full-C', 'full-v3', 'ln-generica']   # los que corrieron la F3 (M3B-34, M3B-35)
ELECCION = 'banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json'

def leer(p):
    return open(os.path.join(EQ, p), encoding='utf-8').read()

def incluir(texto):
    def rep(m):
        t = leer(m.group(1).strip())
        t = re.sub(r'^# .*\n', '', t, count=1)            # quita el título propio (ya hay uno en la sección)
        return re.sub(r'^(#+) ', lambda h: '#' + h.group(1) + ' ', t, flags=re.M)   # baja un nivel los títulos
    return re.sub(r'<!-- INCLUIR: (.+?) -->', rep, texto)

def celda(x, n=160):
    s = x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)
    s = s.replace('|', '\\|').replace('\n', ' ')
    return s if len(s) <= n else s[:n - 1] + '…'

def anexo_B():
    out = ['# Anexo B. Los parámetros de cada candidato, con su origen y su uso',
           '', '*Generado de `modelos/<candidato>/parametros.json`. Marcas: 🟢 medido · 🟡 leído de figura · ⚪ supuesto o calibrado. '
           'Los textos largos se cortan (…): el original completo está en el archivo.*', '']
    for m in CANDIDATOS:
        p = os.path.join(EQ, 'modelos', m, 'parametros.json')
        if not os.path.exists(p):
            out += ['## ' + m, '', '*(sin parametros.json)*', '']; continue
        d = json.load(open(p, encoding='utf-8'))
        out += ['## ' + m, '']
        if d.get('_que'): out += ['*' + celda(d['_que'], 600) + '*', '']
        val, ori, uso = d.get('valores', {}), d.get('origen', {}), d.get('uso', {})
        if val:
            out += ['| Parámetro | Valor | Origen | Uso |', '|---|---|---|---|']
            for k, v in val.items():
                out.append('| %s | %s | %s | %s |' % (celda(k, 40), celda(v, 70), celda(ori.get(k, ori.get('*', '')), 220), celda(uso.get(k, ''), 90)))
        elif ori:
            out += ['Origen: ' + celda(ori, 400)]
        nl = d.get('numeros_libres')
        if nl is not None:
            out += ['', '**Números libres:** ' + celda(nl, 900)]
        out.append('')
    return '\n'.join(out)

def anexo_D():
    try:
        r = subprocess.run(['node', 'banco/presupuesto.js'], cwd=EQ, capture_output=True, text=True, timeout=300)
        lin = [l for l in r.stdout.splitlines() if l.startswith('Fase') or l.startswith('   partes') or l.startswith('   montaje')]
        lin = [l for l in lin if 'historia' not in l]
    except Exception as e:
        lin = ['(no se pudo ejecutar banco/presupuesto.js: %s)' % e]
    cuerpo = '\n'.join('- ' + l.strip() if l.startswith('Fase') else '    - ' + l.strip() for l in lin)
    return ('# Anexo D. Presupuesto (corridas×semilla)\n\n*Generado con `node banco/presupuesto.js` el %s, contando las dos máquinas '
            '(PC de Alberto y servercasa). Topes: F1 ≤ 119 (M3B-09/11/12/13) · F2 ≤ 360 (A ≤ 180, B ≤ 60, C ≤ 60) · F3 ≤ 330 (M3B-05) · F4 ≤ 60. '
            'El montaje (andamiaje) va aparte y no gasta tope.*\n\n%s\n' % (datetime.datetime.now().strftime('%d/%m/%Y %H:%M'), cuerpo))

def git(*a):
    return subprocess.run(['git'] + list(a), cwd=EQ, capture_output=True, text=True).stdout.strip()

def anexo_E():
    out = ['# Anexo E. Informes y commits que respaldan cada decisión', '',
           '*Generado de `informes/3b/DECISIONES-3B.md`: cada decisión con su fecha, su título y el primer commit que la escribió. '
           'Después, los informes de `informes/3b/` con su último commit.*', '',
           '| Decisión | Fecha | Qué | Commit |', '|---|---|---|---|']
    for l in leer('informes/3b/DECISIONES-3B.md').splitlines():
        m = re.match(r'- \*\*(M3B-\d+)\*\* · ([0-9-]+ [0-9:]+) · (.*)', l)
        if not m: continue
        cod, fecha, resto = m.groups()
        tit = re.search(r'\*\*(.+?)\*\*', resto)
        tit = tit.group(1) if tit else resto.split(' · ')[0]
        c = git('log', '--reverse', '--format=%h', '-S', cod, '--', 'informes/3b/DECISIONES-3B.md').splitlines()
        out.append('| %s | %s | %s | %s |' % (cod, fecha, celda(tit, 160), c[0] if c else '—'))
    out += ['', '## Informes de la misión', '', '| Informe | Último commit |', '|---|---|']
    for p in sorted(glob.glob(os.path.join(EQ, 'informes/3b/*.md'))):
        rel = os.path.relpath(p, EQ)
        out.append('| `%s` | %s |' % (rel, git('log', '-1', '--format=%h %ad', '--date=format:%d/%m %H:%M', '--', rel) or '—'))
    return '\n'.join(out) + '\n'

def anexo_F():
    out = ['# Anexo F. Las ecuaciones de cada modelo', '', '*Copiado del `LEEME.md` de cada candidato (`modelos/<candidato>/LEEME.md`): ecuaciones y sentido físico de cada término.*', '']
    for m in CANDIDATOS:
        p = os.path.join('modelos', m, 'LEEME.md')
        if os.path.exists(os.path.join(EQ, p)):
            t = re.sub(r'^(#+) ', lambda h: '##' + h.group(1) + ' ', leer(p), flags=re.M)
            out += ['## ' + m, '', t, '']
    return '\n'.join(out)

def anexo_A():
    out = [leer('entrega/full-3b/informe/secciones/A-simulaciones.md'), '', '| Modelo | Protocolo (familia) | Corridas×semilla |', '|---|---|---|']
    tot = 0
    for m in CANDIDATOS:
        cuenta = {}
        for f in glob.glob(os.path.join(EQ, 'datos/3b/comprobacion/f3', m, '*.json')):
            b = os.path.basename(f); pr = re.sub(r'_s\d+_comprobar.*', '', b).replace(m + '_', '')
            cuenta[pr] = cuenta.get(pr, 0) + 1
        for pr in sorted(cuenta):
            out.append('| %s | %s | %d |' % (m, pr, cuenta[pr])); tot += cuenta[pr]
    out += ['', '**Total: %d corridas×semilla** (tope de la F3: 330; M3B-05).' % tot]
    return '\n'.join(out)

def anexo_C():
    e = json.load(open(os.path.join(EQ, ELECCION)))
    out = [leer('entrega/full-3b/informe/secciones/C-comparaciones.md'), '',
           '| Par (a − b) | ' + ' | '.join('%s: dif. [IC 95 %%]' % b for b in e['orden_bloques']) + ' | Decide |',
           '|---|' + '---|' * (len(e['orden_bloques']) + 1)]
    f = lambda x: ('%.1f' % x).replace('.', ',')
    for p in e['pares']:
        cel = []
        for b in e['orden_bloques']:
            q = p['por_bloque'].get(b)
            cel.append('—' if not q else '%s [%s; %s]' % (f(q['dif']), f(q['ic'][0]), f(q['ic'][1])))
        d = p.get('decide') or {}
        out.append('| %s − %s | %s | %s |' % (p['a'], p['b'], ' | '.join(cel), ('%s gana en %s' % (d.get('gana'), d.get('bloque'))) if d.get('gana') else 'empate'))
    out += ['', '*Fuente: `%s` (dif. = Σz²(a) − Σz²(b), negativa si a se acerca más al dato; IC por remuestreo de las semillas; R, S y N son deterministas).*' % ELECCION]
    return '\n'.join(out)

def montar():
    partes = []
    for f in sorted(glob.glob(os.path.join(SEC, '[0-9]*.md'))):
        partes.append(incluir(open(f, encoding='utf-8').read()))
    partes.append(anexo_A())
    partes.append(anexo_B())
    partes.append(anexo_C())
    partes.append(anexo_D()); partes.append(anexo_E()); partes.append(anexo_F())
    partes.append(open(os.path.join(SEC, 'bibliografia.md'), encoding='utf-8').read())
    return '\n\n'.join(partes)

CSS = """
body { font-family: sans-serif; font-size: 9.5pt; line-height: 1.35; }
h1 { font-size: 15pt; color: #1a3d6d; margin-top: 14pt; }
h2 { font-size: 12pt; color: #1a3d6d; margin-top: 10pt; }
h3, h4, h5 { font-size: 10pt; color: #333; }
table { border-collapse: collapse; margin: 4pt 0; }
th, td { border: 0.5pt solid #999; padding: 2pt 3pt; font-size: 7.5pt; vertical-align: top; }
th { background-color: #e8eef6; }
code, pre { font-family: monospace; font-size: 7.5pt; }
pre { background-color: #f4f4f4; padding: 4pt; }
"""

def a_pdf(md, ruta_pdf, ruta_html):
    md = re.sub(r'(?m)^((?![-*] |[|#>\s]|\d+\. )[^\n]+)\n(- |\d+\. )', r'\1\n\n\2', md)   # python-markdown pide línea en blanco antes de una lista
    cuerpo = markdown.markdown(md, extensions=['tables', 'fenced_code'])
    open(ruta_html, 'w', encoding='utf-8').write('<html><head><meta charset="utf-8"><style>%s</style></head><body>%s</body></html>' % (CSS, cuerpo))
    story = pymupdf.Story(html=cuerpo, user_css=CSS, archive=pymupdf.Archive(os.path.join(AQUI, '..', 'figuras')))
    escritor = pymupdf.DocumentWriter(ruta_pdf)
    hoja = pymupdf.paper_rect('a4'); caja = hoja + (50, 50, -50, -60)
    mas = 1
    while mas:
        disp = escritor.begin_page(hoja)
        mas, _ = story.place(caja)
        story.draw(disp)
        escritor.end_page()
    escritor.close()
    # numerar las páginas
    doc = pymupdf.open(ruta_pdf)
    for i, p in enumerate(doc):
        p.insert_text((hoja.width / 2 - 20, hoja.height - 30), 'Equipo Full · misión 3 bis · %d / %d' % (i + 1, doc.page_count), fontsize=7, color=(0.4, 0.4, 0.4))
    doc.saveIncr() if False else doc.save(ruta_pdf + '.tmp'); doc.close(); os.replace(ruta_pdf + '.tmp', ruta_pdf)
    return pymupdf.open(ruta_pdf).page_count

if __name__ == '__main__':
    md = montar()
    open(os.path.join(AQUI, 'INFORME-MISION-3B.md'), 'w', encoding='utf-8').write(md)
    n = a_pdf(md, os.path.join(AQUI, 'INFORME-MISION-3B.pdf'), os.path.join(AQUI, 'INFORME-MISION-3B.html'))
    print('INFORME-MISION-3B.pdf:', n, 'páginas')
