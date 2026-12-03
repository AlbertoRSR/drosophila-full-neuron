# Banco, 22/11/2026 (revisión 34, corrección 7): error de lectura de la autocorrelación de R1, medido como la dispersión
# mitad / borde inferior / borde superior del trazo (mismo criterio que la sd). Ejecuta R1_leer.py SIN reescribir R1.json. SOLO banco/examen.
import io, json
src = open('~/jarvis-hud/fly/fusion/ln/equipo/banco/examen/R1_leer.py').read()
src = src.replace("json.dump(R1, open(OUT + 'R1.json', 'w'), indent=1, ensure_ascii=False)", "").replace("print(json.dumps(R1, indent=1, ensure_ascii=False))", "")
g = {}; exec(src, g)
r = {n: g['acf'](g['t_ini'], g['t_fin'], V) for n, V in (('mitad', g['Vg']), ('inferior', g['Vig']), ('superior', g['Vsg']))}
dif = [max(abs(r['inferior'][i] - r['mitad'][i]), abs(r['superior'][i] - r['mitad'][i])) for i in range(4)]
out = dict(acf_19_38_57_95ms=r, error_lectura=dif, nota='error = máx |borde − mitad| por desfase; mismo criterio que la sd')
json.dump(out, open('~/jarvis-hud/fly/fusion/ln/equipo/banco/examen/R1_error_acf.json', 'w'), indent=1); print(json.dumps(out, indent=1))
