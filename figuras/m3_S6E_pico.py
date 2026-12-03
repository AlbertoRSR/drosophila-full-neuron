# Lector, misión 3 (0.8): S6E de Barth-Maron 2023 alrededor del pico, columna a columna.
# Renderiza la pág. 7 del suplemento a la escala NATIVA del JPEG (1465 px) y mide, por columna
# (1 columna = 32,6 ms; 1 fila = 0,69 Hz), la envolvente de la tinta gris (6 células) y de la negra (media).
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore m3_S6E_pico.py   (< 100 MB)
import json, numpy as np, fitz
PDF='~/proyectos/mosca-lecturas/ciego_barth/Barth-Maron_2023_mmc1_suplemento.pdf'
OUT='~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
pg=fitz.open(PDF)[6]; s=1465/(570.185-42.725)
r=pg.get_pixmap(matrix=fitz.Matrix(s,s),clip=fitz.Rect(42.725,46.58,570.185,305.62),colorspace=fitz.csRGB)
b=np.frombuffer(r.samples,np.uint8).reshape(r.height,r.width,3).astype(float).mean(2)
def centro(y1,y2,x1,x2):
    w=255-b[y1:y2,x1:x2].mean(1); ys=np.arange(y1,y2); return float((w*ys).sum()/w.sum())
y50=centro(590,597,951,955); y0=centro(661,670,951,955); pxhz=(y0-y50)/50
fila=b[506,970:1055]; ink=np.where(fila<128)[0]; xb0=970+ink.min()-0.5; xb1=970+ink.max()+0.5; pxs=(xb1-xb0)/2.0
hz=lambda y:(y0-y)/pxhz
cols=[]
for x in range(983,1003):
    ys=np.arange(515,668); col=b[515:668,x]
    c=dict(x=x,t_barra_s=round((x-xb0)/pxs,3))
    for th in (205,225):
        g=ys[col<th]; g=g[hz(g)>1.0]
        c[f'gris_min_{th}']=round(hz(g.max()),1) if len(g) else None
        c[f'gris_max_{th}']=round(hz(g.min()),1) if len(g) else None
    n=ys[col<80]; c['negro_min']=round(hz(n.max()),1) if len(n) else None; c['negro_max']=round(hz(n.min()),1) if len(n) else None
    cols.append(c)
techo=hz(521.0)
# ¿transparencia? gris de zonas densas (LN al azar) frente a líneas sueltas
dens=b[560:660,1130:1200]; dens=dens[dens<250]
res=dict(fuente='Barth-Maron 2023 mmc1 pág. 7, Fig. S6E; render a escala nativa del JPEG',
  eje=dict(y_0=y0,y_50=y50,hz_por_px=1/pxhz,techo_hz=round(techo,1)),
  tiempo=dict(barra_x0=xb0,barra_x1=xb1,s_por_px=1/pxs),
  gris_mediano_zona_densa_LN_azar=float(np.median(dens)),
  columnas=cols)
json.dump(res,open(OUT+'m3-S6E-pico.json','w'),indent=1,ensure_ascii=False)
print(json.dumps(res,indent=1,ensure_ascii=False))
