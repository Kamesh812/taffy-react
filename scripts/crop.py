"""Cover-crop a source image to an exact slot size without stretching.

usage: python3 -I scripts/crop.py SRC OUT WIDTH HEIGHT [focus_x focus_y] [zoom]
  focus_x / focus_y : 0..1 point to keep centred (default 0.5 0.4, slightly above centre for people)
  zoom             : >1 crops tighter for "detail" shots (default 1.0)
Saves progressive JPEG, quality 84, sRGB, metadata stripped.
"""
import sys
from PIL import Image, ImageOps


def cover_crop(src, out, w, h, fx=0.5, fy=0.4, zoom=1.0):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    sw, sh = im.size
    target = w / h
    # largest box with the target ratio that fits, then shrink by zoom
    if sw / sh > target:
        ch = sh
        cw = ch * target
    else:
        cw = sw
        ch = cw / target
    cw, ch = cw / zoom, ch / zoom
    left = min(max(fx * sw - cw / 2, 0), sw - cw)
    top = min(max(fy * sh - ch / 2, 0), sh - ch)
    box = tuple(round(v) for v in (left, top, left + cw, top + ch))
    crop = im.crop(box)
    scale = w / crop.width
    if scale > 1.0001:
        print(f"WARNING {out}: upscaling x{scale:.2f} (source too small for slot)", file=sys.stderr)
    crop = crop.resize((w, h), Image.LANCZOS)
    crop.save(out, "JPEG", quality=84, progressive=True, optimize=False)
    return scale


if __name__ == "__main__":
    a = sys.argv[1:]
    src, out, w, h = a[0], a[1], int(a[2]), int(a[3])
    fx = float(a[4]) if len(a) > 4 else 0.5
    fy = float(a[5]) if len(a) > 5 else 0.4
    z = float(a[6]) if len(a) > 6 else 1.0
    cover_crop(src, out, w, h, fx, fy, z)
