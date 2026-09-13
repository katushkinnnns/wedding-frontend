from PIL import Image
from pathlib import Path

src = Path(
    r"c:\Users\kkkatushkins\Desktop\CurWEdding\CurWEdding-frontend\public\images\templates\wedding2\fountain-roses.png"
)
img = Image.open(src).convert("RGBA")
pixels = img.load()
w, h = img.size

threshold = 28
for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if r <= threshold and g <= threshold and b <= threshold:
            pixels[x, y] = (0, 0, 0, 0)
        else:
            brightness = (r + g + b) / 3
            if brightness < 45 and max(r, g, b) < 55:
                pixels[x, y] = (r, g, b, 0)

alpha = img.split()[-1]
bbox = alpha.getbbox()
if not bbox:
    raise SystemExit("No non-transparent pixels found")

pad = 10
l, t, r, b = bbox
l = max(0, l - pad)
t = max(0, t - pad)
r = min(w, r + pad)
b = min(h, b + pad)
cropped = img.crop((l, t, r, b))
cropped.save(src, "PNG")
print(f"saved {src.name}: {img.size} -> {cropped.size}")
