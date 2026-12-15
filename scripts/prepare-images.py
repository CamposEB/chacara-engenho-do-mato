#!/usr/bin/env python3
"""Converte assets/images/*.jpg|png -> .webp otimizado (qualidade 80, máx. 1600px).
Requer Pillow: pip install Pillow"""
import pathlib, sys
try:
    from PIL import Image
except ImportError:
    sys.exit("Instale o Pillow: pip install Pillow")
pasta = pathlib.Path(__file__).resolve().parent.parent / "assets" / "images"
for origem in sorted(pasta.glob("*")):
    if origem.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        continue
    img = Image.open(origem).convert("RGB")
    if img.width > 1600:
        img = img.resize((1600, int(img.height * 1600 / img.width)))
    destino = origem.with_suffix(".webp")
    img.save(destino, "WEBP", quality=80, method=6)
    print(origem.name, "->", destino.name, destino.stat().st_size, "bytes")
