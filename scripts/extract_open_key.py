from PIL import Image
import numpy as np
from pathlib import Path

out_dir = Path(r'c:\Users\kkkatushkins\Desktop\CurWEdding\CurWEdding-frontend\public\images\templates\evening')
src_ref = Path(r'C:\Users\kkkatushkins\.cursor\projects\c-Users-kkkatushkins-Desktop-CurWEdding\assets\c__Users_kkkatushkins_AppData_Roaming_Cursor_User_workspaceStorage_f222d9b69a54f636215982e0e4fe149c_images_image-a494ff73-c433-45a8-93bf-90992a48b1b6.png')
src_gen = Path(r'C:\Users\kkkatushkins\.cursor\projects\c-Users-kkkatushkins-Desktop-CurWEdding\assets\open-key-gen.png')

# --- 1) Extract key from original reference (pixel-accurate) ---
im = Image.open(src_ref).convert('RGBA')
arr = np.array(im)
h, w = arr.shape[:2]

# Key region from visual layout: below "ОТКРЫТЬ", centered
# Image 296x630 — key roughly y=310..500, x=100..200
y0, y1 = int(h * 0.49), int(h * 0.82)
x0, x1 = int(w * 0.28), int(w * 0.72)
crop = arr[y0:y1, x0:x1].copy()
rr = crop[:, :, 0].astype(np.int16)
gg = crop[:, :, 1].astype(np.int16)
bb = crop[:, :, 2].astype(np.int16)

# Curtain is deep burgundy/red-dark. Key is yellow-gold.
is_key = (
    ((rr > 140) & (gg > 100) & (bb < 150) & (rr + gg > bb * 2 + 60))
    | ((rr > 200) & (gg > 160) & (bb < 180))
    | ((rr > 100) & (gg > 65) & (bb < 95) & (rr > gg) & (rr > bb + 35) & (gg > bb))
)

# Grow mask
mask = is_key.copy()
for _ in range(3):
    p = np.pad(mask, 1, constant_values=False)
    mask = (
        p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
        | p[:-2, :-2] | p[:-2, 2:] | p[2:, :-2] | p[2:, 2:]
    )

# Keep main component from center
ch, cw = mask.shape
cy, cx = ch // 2, cw // 2
if not mask[cy, cx]:
    yy, xx = np.where(mask)
    i = np.argmin((yy - cy) ** 2 + (xx - cx) ** 2)
    cy, cx = int(yy[i]), int(xx[i])

comp = np.zeros_like(mask)
stack = [(cy, cx)]
comp[cy, cx] = True
i = 0
coords = [(cy, cx)]
while i < len(coords):
    y, x = coords[i]
    i += 1
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            ny, nx = y + dy, x + dx
            if 0 <= ny < ch and 0 <= nx < cw and mask[ny, nx] and not comp[ny, nx]:
                comp[ny, nx] = True
                coords.append((ny, nx))

alpha = np.zeros((ch, cw), dtype=np.uint8)
alpha[comp] = 255
# soft edge for near-key pixels
for _ in range(2):
    p = np.pad(comp, 1, constant_values=False)
    border = (
        (p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]) & ~comp
    )
    # only if yellowish
    border &= (rr > 90) & (gg > 50) & (rr > bb)
    alpha[border] = np.maximum(alpha[border], 180)
    comp = comp | border

out = crop.copy()
out[:, :, 3] = alpha
# remove leftover curtain
burgundy = (rr < 140) & (gg < 70) & (bb < 80) & (rr > gg + 20)
out[burgundy, 3] = 0

ref_key = Image.fromarray(out, 'RGBA')
bbox = ref_key.getbbox()
if bbox:
    ref_key = ref_key.crop(bbox)
ref_key = ref_key.resize((ref_key.width * 4, ref_key.height * 4), Image.Resampling.LANCZOS)
pad = 40
canvas = Image.new('RGBA', (ref_key.width + pad * 2, ref_key.height + pad * 2), (0, 0, 0, 0))
canvas.paste(ref_key, (pad, pad), ref_key)
ref_path = out_dir / 'open-key-from-ref.png'
canvas.save(ref_path)
print('ref key', canvas.size, ref_path)

# --- 2) Process generated key: remove dark/neutral background ---
gen = Image.open(src_gen).convert('RGBA')
garr = np.array(gen)
gr, gg2, gb = garr[:, :, 0].astype(np.int16), garr[:, :, 1].astype(np.int16), garr[:, :, 2].astype(np.int16)
# Keep gold / yellow / bronze; drop dark bg and gray
keep = (
    ((gr > 80) & (gg2 > 50) & (gr + gg2 > gb + 40) & (gr > gb))
    | ((gr > 180) & (gg2 > 140))
)
# Corners sample for bg color
corners = np.concatenate([
    garr[0:5, 0:5].reshape(-1, 4),
    garr[0:5, -5:].reshape(-1, 4),
    garr[-5:, 0:5].reshape(-1, 4),
    garr[-5:, -5:].reshape(-1, 4),
])
bg = corners.mean(axis=0)
print('bg sample', bg)
diff = np.abs(garr[:, :, :3].astype(np.float32) - bg[:3]).sum(axis=2)
near_bg = diff < 45
alpha2 = np.where(keep & ~near_bg, 255, 0).astype(np.uint8)
# dilate keep slightly
k = keep.copy()
for _ in range(2):
    p = np.pad(k, 1, constant_values=False)
    k = p[1:-1,1:-1]|p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:]
alpha2[k & ~near_bg] = 255
garr[:, :, 3] = alpha2
gen_out = Image.fromarray(garr, 'RGBA')
bbox = gen_out.getbbox()
if bbox:
    gen_out = gen_out.crop(bbox)
gen_path = out_dir / 'open-key-gen-clean.png'
gen_out.save(gen_path)
print('gen key', gen_out.size, gen_path)

# Prefer reference crop as primary asset
canvas.save(out_dir / 'open-key.png')
print('primary open-key.png from reference crop')

# preview
prev = Image.new('RGBA', canvas.size, (90, 18, 32, 255))
prev.alpha_composite(canvas)
prev.convert('RGB').save(out_dir / '_open-key-preview.jpg', quality=95)
