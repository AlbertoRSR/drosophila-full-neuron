# Lector, misión 3 (0.8): esquemas de corriente de la Fig. 3C (vector del PDF, pág. 5).
# Altura de cada escalón de la Patchy (50/75/100/125 pA del pie) frente a la del esquema de la Full,
# y comparación vértice a vértice del esquema de la Full con cada línea de la Patchy.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I -W ignore m3_3C_esquema_corriente.py
import fitz, json, numpy as np
pg=fitz.open('~/proyectos/mosca-lecturas/pdf/Barth-Maron_2023.pdf')[4]
L=[]
for d in pg.get_drawings():
    r=d['rect']
    if r.x0>465 and r.x1<550 and 100<r.y0<175 and r.height<15 and len(d['items'])==32:
        pts=np.array([[p.x,p.y] for it in d['items'] for p in it[1:] if hasattr(p,'x')])
        L.append((r,pts))
def nivel(p):   # y del tramo alto (cara interior) y de la línea base
    ys=np.round(p[:,1],3); u=sorted(set(ys)); return u[1], max(u)
full=[p for r,p in L if r.y0>160][0]; pat=[p for r,p in L if r.y0<160]
hf=nivel(full)[1]-nivel(full)[0]
lineas=[]
for p in pat:
    top,base=nivel(p); h=base-top; d=full-p; dy=float(np.median(d[:,1])); res=np.abs(d-[0,dy])
    lineas.append(dict(altura_pt=round(h,3),desplaz_y_pt=round(dy,3),dif_vertical_max_pt=round(float(res[:,1].max()),4),
                       vertices_distintos_en_x=int((res[:,0]>0.01).sum()),n_vertices=len(p)))
lineas.sort(key=lambda d:d['altura_pt'])
I=np.array([50,75,100,125.]); h=np.array([l['altura_pt'] for l in lineas])
for l,i in zip(lineas,I): l['I_pA']=int(i)
a,b0=np.polyfit(I,h,1)
out=dict(patchy=lineas,ajuste=dict(pt_por_pA=round(a,5),ordenada_pt=round(b0,4),residuos_pt=(h-(a*I+b0)).round(4).tolist()),
         full=dict(altura_pt=round(hf,3),I_si_a_escala_pA=round((hf-b0)/a,2),error_pA_por_0_002pt=round(0.002/a,3)),
         barrido_pt=dict(full_traza=[471.665,544.471],patchy_trazas=[471.656,544.465],full_V_escalon=[486.1318,529.2540],patchy_I_escalon=[486.1309,529.2531]))
json.dump(out,open('~/jarvis-hud/fly/fusion/ln/equipo/figuras/m3-3C-esquema-corriente.json','w'),indent=1,ensure_ascii=False)
print(json.dumps(out,indent=1,ensure_ascii=False))
