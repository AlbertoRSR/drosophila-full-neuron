"""Genera informe-A2-numeros-libres.pdf a partir del .md (mismo método que entrega/full-3b/informe/generar_informe.py).
Uso: ~/jarvis-hud/fly/atlas/venv/bin/python -I informes/3b/informe-A2/generar_pdf.py"""
import os, subprocess, markdown, pymupdf
EQ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
MD = os.path.join(EQ, 'informes/3b/informe-A2-numeros-libres.md')
PDF = os.path.join(EQ, 'informes/3b/informe-A2/informe-A2-numeros-libres.pdf')
CSS = """
body { font-family: sans-serif; font-size: 9.5pt; line-height: 1.35; }
h1 { font-size: 14pt; color: #1a3d6d; } h2 { font-size: 12pt; color: #1a3d6d; margin-top: 10pt; }
h3 { font-size: 10.5pt; color: #333; }
table { border-collapse: collapse; margin: 4pt 0; }
th, td { border: 0.5pt solid #999; padding: 2pt 3pt; font-size: 7.5pt; vertical-align: top; }
th { background-color: #e8eef6; } code { font-family: monospace; font-size: 7.5pt; }
"""
commit = subprocess.run(['git', '-C', EQ, 'log', '-1', '--format=%h', '--', MD], capture_output=True, text=True).stdout.strip()
md = open(MD, encoding='utf-8').read()
md += '\n\n---\n*Equipo Full · misión 3 bis · generado desde `informes/3b/informe-A2-numeros-libres.md` (commit %s) con `informes/3b/informe-A2/generar_pdf.py`.*\n' % commit
story = pymupdf.Story(html=markdown.markdown(md, extensions=['tables']), user_css=CSS)
w = pymupdf.DocumentWriter(PDF); hoja = pymupdf.paper_rect('a4'); caja = hoja + (50, 50, -50, -60); mas = 1
while mas:
    d = w.begin_page(hoja); mas, _ = story.place(caja); story.draw(d); w.end_page()
w.close()
doc = pymupdf.open(PDF)
for i, p in enumerate(doc):
    p.insert_text((hoja.width / 2 - 40, hoja.height - 30), 'Equipo Full · informe A2 · %d / %d' % (i + 1, doc.page_count), fontsize=7, color=(.4, .4, .4))
doc.save(PDF + '.tmp'); doc.close(); os.replace(PDF + '.tmp', PDF)
print(PDF, pymupdf.open(PDF).page_count, 'páginas')
