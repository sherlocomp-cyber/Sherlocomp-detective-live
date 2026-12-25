#!/usr/bin/env python3
"""Potong sprite dari lembar konsep. Butuh: pip install pillow numpy scipy."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SHEETS = ROOT / "assets/concept-sheets"
OUT = ROOT / "apps/game/src/assets"
SHEET3 = "03-detectives-suspects-props-scenes.png"

# nama keluaran -> kotak (kiri, atas, kanan, bawah) pada lembar 3
SPRITES = {
    "characters/sherloco": (314, 5, 412, 264),
    "characters/holmes": (285, 272, 412, 540),
    "characters/sherloco-talk": (415, 7, 533, 264),  # menunjuk
    "characters/holmes-talk": (639, 273, 766, 538),  # menjelaskan
    "characters/a": (200, 543, 326, 700),  # Raka
    "characters/b": (98, 546, 199, 704),  # Sinta
    "characters/c": (685, 544, 757, 700),  # Bima
    "scene/cat": (1337, 229, 1426, 369),
    "scene/logo": (13, 8, 309, 344),
}
# latar buram penuh: dipotong apa adanya
HQ = ("02-full-character-ui-environments.png", (12, 818, 312, 994))


def cut(sheet, box):
    """Ambil komponen terbesar di dalam kotak, buang serpihan gambar tetangga."""
    pixels = np.array(sheet.crop(box))
    labels, count = ndimage.label(pixels[..., 3] > 128)
    sizes = ndimage.sum_labels(np.ones_like(labels), labels, range(1, count + 1))
    keep = ndimage.binary_dilation(labels == int(np.argmax(sizes)) + 1, iterations=2)
    pixels[..., 3] = np.where(keep, pixels[..., 3], 0)
    image = Image.fromarray(pixels)
    return image.crop(image.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox())


def main():
    sheet = Image.open(SHEETS / SHEET3).convert("RGBA")
    for name, box in SPRITES.items():
        cut(sheet, box).save(OUT / f"{name}.png", optimize=True)
    name, box = HQ
    hq = Image.open(SHEETS / name).convert("RGB").crop(box)
    # Perbesar dengan Lanczos lalu tajamkan: lebih rapi daripada diperbesar oleh browser.
    hq = hq.resize((1080, round(hq.height * 1080 / hq.width)), Image.LANCZOS)
    hq.filter(ImageFilter.UnsharpMask(radius=2, percent=90, threshold=2)).save(OUT / "scene/hq.png", optimize=True)


if __name__ == "__main__":
    main()
