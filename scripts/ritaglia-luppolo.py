"""Ritaglia il luppolo dall'illustrazione della copertina e toglie lo sfondo color carta.

Uso: python3 -I scripts/ritaglia-luppolo.py <illustrazione> <cartella-uscita> <nome> <x0> <y0> <x1> <y1> [cx0 cy0 cx1 cy1]
(l'ultimo rettangolo, facoltativo, in coordinate del ritaglio, viene svuotato: serve a togliere pezzi estranei)
Produce: <nome>.png (a colori, sfondo trasparente) e <nome>-bn.png (in scala di grigi, per l'interno).
"""
import sys
import numpy as np
from PIL import Image

src, out, name = sys.argv[1], sys.argv[2], sys.argv[3]
x0, y0, x1, y1 = map(int, sys.argv[4:8])

im = np.asarray(Image.open(src).convert("RGB").crop((x0, y0, x1, y1))).astype(np.float32)
# Colore della carta: la mediana dei bordi del ritaglio
border = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]])
paper = np.median(border, axis=0)

# Opacità = quanto il pixel si allontana dalla carta (verso il più scuro), con una soglia per il rumore della grana
diff = np.clip(paper - im, 0, None).max(axis=2)
alpha = np.clip((diff - 6) / 70, 0, 1)
if len(sys.argv) > 11:
    cx0, cy0, cx1, cy1 = map(int, sys.argv[8:12])
    alpha[cy0:cy1, cx0:cx1] = 0
# Colore "pieno" del pixel, togliendo l'effetto della carta dove è semitrasparente
a = np.maximum(alpha[..., None], 1e-3)
color = np.clip(paper + (im - paper) / a, 0, 255)

rgba = np.dstack([color, alpha * 255]).astype(np.uint8)
Image.fromarray(rgba, "RGBA").save(f"{out}/{name}.png")

# Bianco e nero dai pixel originali (sulla carta bianca): così la grana della carta non diventa grigia
lum = 0.299 * im[..., 0] + 0.587 * im[..., 1] + 0.114 * im[..., 2]
paper_lum = 0.299 * paper[0] + 0.587 * paper[1] + 0.114 * paper[2]
ink = np.clip((paper_lum - lum) / paper_lum, 0, 1)       # 0 = carta, 1 = nero
ink = np.clip((ink - 0.05) / 0.95, 0, 1) ** 0.8 * 1.15    # toglie la grana e scurisce un po' i toni chiari dell'acquerello
ink = np.clip(ink, 0, 1)
if len(sys.argv) > 11:
    ink[cy0:cy1, cx0:cx1] = 0
gray = np.full_like(ink, 20.0)
bn = np.dstack([gray, gray, gray, ink * 255]).astype(np.uint8)
Image.fromarray(bn, "RGBA").save(f"{out}/{name}-bn.png")
print("paper", paper.round(), "size", rgba.shape[1], "x", rgba.shape[0])
