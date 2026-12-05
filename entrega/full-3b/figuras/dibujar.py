"""Dibuja las trazas de la Fase 3 (semilla 121) desde los brutos sellados de datos/3b/comprobacion/f3/.
No simula nada. Uso: nice ~/jarvis-hud/fly/atlas/venv/bin/python -I dibujar.py  (documentalista, 04/12/2026)."""
import glob, json, os
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
AQUI = os.path.dirname(os.path.abspath(__file__))
EQ = os.path.abspath(os.path.join(AQUI, '..', '..', '..'))
F3 = os.path.join(EQ, 'datos/3b/comprobacion/f3')
MOD = ['full-A2', 'full-B-sinJ4', 'full-C', 'full-v3', 'ln-generica']
plt.rcParams.update({'font.size': 8, 'svg.hashsalt': 'full3b', 'pdf.fonttype': 42})
def bruto(m, prot):
    f = sorted(glob.glob(os.path.join(F3, m, f'aislada_{m}_{prot}_s121_*.json')))
    return json.load(open(f[0])) if f else None
# 1) 3C: modelo (semilla 121) y disparos reales de la 3C (bm3C_disparos.json, tiempos desde el inicio del escalón)
real = json.load(open(os.path.join(EQ, 'datos/3b/comprobacion/bm3C_disparos.json')))
fig, ax = plt.subplots(len(MOD), 1, figsize=(7, 1.6*len(MOD)), sharex=True)
for a, m in zip(ax, MOD):
    d = bruto(m, 'B-3c-5977'); paso = d['grabar_cada_ms']/1000; t0 = d['tramos'][1]['desde_ms']/1000
    v = d['resultado'][0]['v']; t = [i*paso - t0 for i in range(len(v))]
    a.plot(t, v, lw=0.5, color='#1f4e79', label=f'{m} (semilla 121)')
    for s in real['disparos']:
        a.plot([s['t_s']]*2, [s['base_local_mV'], s['pico_mV']], color='#c0392b', lw=1.2)
    a.axvspan(0, real['duracion_escalon_dibujada_s'], color='0.92', zorder=0)
    a.set_xlim(-2, 8); a.set_ylabel('mV'); a.legend(loc='upper right', frameon=False)
ax[-1].set_xlabel('s desde el inicio del escalón (gris: escalón de 5,98 s; rojo: disparos de la Full de la 3C, Barth-Maron 2023)')
fig.tight_layout(); fig.savefig(os.path.join(AQUI, 'trazas-3C.png'), dpi=130, metadata={'Software': None}); plt.close(fig)
# 2) Salman: los primeros escalones del protocolo S-salman (solo el modelo; los barridos reales están en datos/3b/comprobacion/figuras/salman_todos_barridos.png)
fig, ax = plt.subplots(len(MOD), 1, figsize=(7, 1.6*len(MOD)), sharex=True)
for a, m in zip(ax, MOD):
    d = bruto(m, 'S-salman'); paso = d['grabar_cada_ms']/1000; v = d['resultado'][0]['v']
    n = int(12/paso); a.plot([i*paso for i in range(min(n, len(v)))], v[:n], lw=0.5, color='#1f4e79', label=m)
    a.set_ylabel('mV'); a.legend(loc='upper right', frameon=False)
ax[-1].set_xlabel('s (protocolo S-salman: escalones de 500 ms cada segundo desde los 3 s)')
fig.tight_layout(); fig.savefig(os.path.join(AQUI, 'trazas-salman.png'), dpi=130, metadata={'Software': None}); plt.close(fig)
print('hecho')
