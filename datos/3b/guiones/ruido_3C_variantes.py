"""Rehace el ruido de la 3C (ruido_DE_mV de ajuste/bm3C_pasivo.json) y la variante «ventana entera». Ejecuta leer_3C.py (sus salidas no cambian: es determinista).
Uso: python3 -I datos/3b/guiones/ruido_3C_variantes.py. Documentalista, 04/12/2026."""
import runpy, sys, io, contextlib, statistics as st
sys.argv=['x']; sys.path.insert(0,'~/jarvis-hud/fly/fusion/ln/equipo/datos/3b/guiones')
with contextlib.redirect_stdout(io.StringIO()):
    g=runpy.run_path('~/jarvis-hud/fly/fusion/ln/equipo/datos/3b/guiones/leer_3C.py')
L=g['L']; dur=g['dur']; t=g['t']; de=g['de']
for nom,(a,b) in {'antes':(t[0],-0.02),'meseta':(0.2,dur-0.02)}.items():
    w=[v for tt,v in L if a<=tt<b]
    print(nom,'n',len(w),'DE_ventana_entera_pob',round(de(w),3),'DE_muestral',round(st.stdev(w),3),'mediana_DE_0.5s',g['ruido'](a,b))
