"""Prepara le immagini dell'app dal luppolo ritagliato (assets/grafica/luppolo.png).

Uso: python3 -I scripts/immagini-app.py
Produce in app/public: luppolo.png (per il web, 480 px) e favicon.png (icona 128 px su carta crema).
"""
from PIL import Image, ImageDraw

hop = Image.open("assets/grafica/luppolo.png").convert("RGBA")
bbox = hop.getbbox()
hop = hop.crop(bbox)

web = hop.copy()
web.thumbnail((480, 480), Image.LANCZOS)
web.save("app/public/luppolo.png", optimize=True)

size = 128
icon = Image.new("RGBA", (size, size), (0, 0, 0, 0))
ImageDraw.Draw(icon).rounded_rectangle((0, 0, size - 1, size - 1), radius=26, fill=(253, 245, 226, 255))
small = hop.copy()
small.thumbnail((112, 112), Image.LANCZOS)
icon.alpha_composite(small, ((size - small.width) // 2, (size - small.height) // 2))
icon.save("app/public/favicon.png", optimize=True)
print("luppolo", web.size, "favicon", icon.size)
