# Matemático, 22/11/2026. Cuentas de apoyo para informes/matematicas-contabilidad.md (no simula el modelo).
import numpy as np
import math
CHI2_3 = (0.2158, 9.348); T3 = 3.182  # cuantiles 2,5 % y 97,5 % de chi² (3 gl) y t (3 gl), de tablas
rng = np.random.default_rng(1)
# 1) Falso «no cumple» de un modelo CORRECTO con el criterio [p5, p95] de 30 semillas (np.percentile lineal)
for n in (30, 100):
    x = rng.standard_normal((200000, n + 1)); real = x[:, 0]; s = x[:, 1:]
    p5, p95 = np.percentile(s, 5, axis=1), np.percentile(s, 95, axis=1)
    print(f"n={n}: P(real fuera de [p5,p95]) = {np.mean((real < p5) | (real > p95)):.3f}")
# 2) Recuento tipo Poisson de media 8: intervalo p5–p95 (lo que «cabe» en D10 con margen 0)
def pcdf(k, m): return sum(math.exp(-m) * m**j / math.factorial(j) for j in range(k + 1))
q = lambda a: next(k for k in range(100) if pcdf(k, 8) >= a)
print("Poisson(8) p5–p95:", q(0.05), q(0.95), f"; P(=8) = {math.exp(-8)*8**8/math.factorial(8):.3f}")
# 3) n = 4 (Seki Tabla 1): IC 95 % de la DE y de un umbral de UNA célula
s, n = 7.9, 4
print(f"DE con n=4: IC95 {math.sqrt(3*s*s/CHI2_3[1]):.1f}–{math.sqrt(3*s*s/CHI2_3[0]):.1f} mV")
print(f"IC95 de la MEDIA: ±{T3*s/2:.1f} mV; predicción de UNA célula: ±{T3*s*math.sqrt(1.25):.1f} mV")
# 4) Fallos esperados con k dianas independientes
for k in (8, 12, 15):
    for pr in (0.10, 0.13):
        p0 = (1-pr)**k; p_ge3 = 1 - sum(math.comb(k, j)*pr**j*(1-pr)**(k-j) for j in range(3))
        print(f"k={k}, p={pr}: E[fallos]={k*pr:.1f}, P(0)={p0:.2f}, P(>=3)={p_ge3:.2f}")
