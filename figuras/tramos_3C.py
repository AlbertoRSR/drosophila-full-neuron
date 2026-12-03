# Lector de figuras — encargo PLAN §10.19: sd de la meseta de la Fig. 3C en tres tramos (lectura vectorial,
# mitad del trazo = con pluma, como D6), sin ±60 ms de cada disparo; cada sd alrededor de la media de su tramo.
# Error de la sd: sd/sqrt(2·Neff), Neff = N/(1 + 2·Σρ_k) sumando la autocorrelación hasta su primer cero.
import json, numpy as np
F = '~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
B = json.load(open(F + 'bm3C_bruto.json')); z = np.load(F + 'bm3C_traza_vector.npz')
t = z['t'] - B['escalon']['salto_voltaje_inicio_respecto_linea_corriente_s']
td = np.array([d['t_pico_s'] for d in B['disparos']])
tg = np.arange(0.3, 5.5, 0.001); Vg = np.interp(tg, t, z['V_mit'])
lejos = np.all(np.abs(tg[:, None] - td[None, :]) > 0.06, axis=1)
out = {}
for a, b in ((0.3, 2.0), (2.0, 3.7), (3.7, 5.5)):
    m = (tg >= a) & (tg < b)
    x = Vg[m].copy(); ok = lejos[m]; mu = x[ok].mean(); sd = x[ok].std()
    y = np.where(ok, x - mu, np.nan)
    rho = []
    for L in range(1, 400):
        p = y[:-L] * y[L:]; r = np.nanmean(p) / np.nanmean(y * y)
        if r <= 0: break
        rho.append(r)
    tau = 1 + 2 * sum(rho); N = int(ok.sum()); Neff = N / tau
    out['%.1f-%.1f' % (a, b)] = dict(media_mV=float(mu), sd_mV=float(sd), n_ms=N, tau_integrada_ms=float(tau), N_eff=float(Neff),
                                     error_sd_mV=float(sd / np.sqrt(2 * Neff)), n_disparos_excluidos=int(((td > a - 0.06) & (td < b + 0.06)).sum()))
k = list(out); s1, s3 = out[k[0]], out[k[2]]
q = s3['sd_mV'] / s1['sd_mV']; eq = q * np.sqrt((s1['error_sd_mV'] / s1['sd_mV']) ** 2 + (s3['error_sd_mV'] / s3['sd_mV']) ** 2)
out['cociente_ultimo_primero'] = dict(valor=float(q), error=float(eq))
json.dump(out, open(F + 'tramos_3C.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(out, indent=1))
