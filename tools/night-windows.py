#!/usr/bin/env python3
"""Make a night light map (lit windows) for a building collection GLB's colour texture.
Finds small dark rectangles framed by light pixels (window panes) and paints them warm; everything else black.
Usage: python3 tools/night-windows.py <sheet.glb> <out.png>    (needs opencv-python and numpy)"""
import sys, json, struct, io
import numpy as np, cv2
src, out = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l]); bin0 = 20 + l + 8
mat = j['materials'][0]; img = j['textures'][mat['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
bv = j['bufferViews'][j['images'][img]['bufferView']]; off = bin0 + bv.get('byteOffset', 0)
im = cv2.imdecode(np.frombuffer(b[off:off + bv['byteLength']], np.uint8), cv2.IMREAD_COLOR); H, W = im.shape[:2]
v = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)[..., 2] / 255.0; gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY) / 255.0
n, lab, st, _ = cv2.connectedComponentsWithStats((v < 0.5).astype(np.uint8), 8)
light = (gray > 0.68).astype(np.uint8); keep = np.zeros(n, bool); s = W / 2048
for i in range(1, n):
    x, y, w, h, a = st[i]
    if a < 25 * s * s or a > 3000 * s * s or w < 4 or h < 4 or w / h > 4 or h / w > 4 or a / (w * h) < 0.55: continue
    x0, y0, x1, y1 = max(0, x - 4), max(0, y - 4), min(W, x + w + 4), min(H, y + h + 4)
    ring = light[y0:y1, x0:x1].sum() - light[y:y + h, x:x + w].sum(); ringA = (x1 - x0) * (y1 - y0) - w * h
    if ringA > 0 and ring / ringA >= 0.35: keep[i] = True
mask = cv2.dilate(keep[lab].astype(np.uint8), np.ones((2, 2), np.uint8))
rng = np.random.default_rng(3); pal = np.array([[120, 215, 255], [90, 190, 255], [150, 225, 255], [60, 160, 240]], np.uint8)
tint = np.array([pal[rng.integers(0, 4)] if rng.random() < 0.8 else [20, 30, 50] for _ in range(n)], np.uint8)   # a few dark windows
cv2.imwrite(out, np.where(mask[..., None] > 0, tint[lab], 0).astype(np.uint8))
print(f"{keep.sum()} windows lit in {src}")
