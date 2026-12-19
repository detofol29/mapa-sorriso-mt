#!/usr/bin/env python3
"""Gera as imagens do site (public/img/) a partir do PDF final dos mapas.

Uso: py -I scripts/gerar_previas.py caminho/do/ebook.pdf [mapas...]
Ex.: py -I scripts/gerar_previas.py "../Mapa da Aprovação Sorriso-MT 2027 - Profissional de Apoio Escolar.pdf" 2 37 47

Layout do PDF: página 1 = capa, páginas 2-3 = sumário, mapa N = página N+3.
Saída: img/capa.webp, img/capa.jpg, img/capa-nova.png (og:image) e img/mapa-NNN.webp.
"""
import sys
from pathlib import Path

import pypdfium2 as pdfium

PADRAO = [2, 15, 29, 37, 47, 48, 54, 73, 87, 102, 104, 114]
PAGINAS_ANTES = 3  # capa + 2 de sumário

pdf = Path(sys.argv[1])
mapas = [int(x) for x in sys.argv[2:]] or PADRAO
doc = pdfium.PdfDocument(str(pdf))
out = Path(__file__).resolve().parent.parent / "public" / "img"
out.mkdir(parents=True, exist_ok=True)

capa_hi = doc[0].render(scale=1.7717).to_pil().convert("RGB")
capa_hi.save(out / "capa-nova.png", optimize=True)
print("capa-nova.png", capa_hi.size)

capa = doc[0].render(scale=1.5).to_pil().convert("RGB")
capa.save(out / "capa.webp", quality=84, method=6)
capa.save(out / "capa.jpg", quality=84, optimize=True)
print("capa.webp / capa.jpg", capa.size)

for n in mapas:
    idx = PAGINAS_ANTES + n - 1  # índice 0-based
    img = doc[idx].render(scale=1.6).to_pil().convert("RGB")
    img.save(out / f"mapa-{n:03d}.webp", quality=82, method=6)
    print(f"mapa-{n:03d}.webp  (página {idx + 1})", img.size)
