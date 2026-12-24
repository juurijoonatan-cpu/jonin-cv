"""The photo behind "Green finance". python3 tools/render/shore.py <original picture> -> tools/render/in/shore.webp
Crops so that trees and rock stand above the words, smooths the compression blocks out of the fog only, and gives it back a fine grain.
Photo: Unsplash, misty landscape with rocks and trees by water, Helsinki (VH41qQIf3e4). Unsplash licence. Nothing in the scene is changed."""
import sys, cv2, numpy as np
im = cv2.imread(sys.argv[1])[250:1160, 61:713].astype(np.float32)
im = cv2.resize(im, None, fx=1.4, fy=1.4, interpolation=cv2.INTER_LANCZOS4); h, w = im.shape[:2]
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); edge = cv2.GaussianBlur(np.abs(cv2.Laplacian(cv2.GaussianBlur(g, (0, 0), 2), cv2.CV_32F)), (0, 0), 9)
fog = np.clip((.55 - edge) / .35, 0, 1) * np.clip((.44 * h - np.arange(h)) / (.12 * h), 0, 1)[:, None]
fog = cv2.GaussianBlur(fog.astype(np.float32), (0, 0), 6)[..., None]
soft = cv2.GaussianBlur(im * fog, (0, 0), 22) / (cv2.GaussianBlur(fog, (0, 0), 22)[..., None] + 1e-4)  # fog mixes with fog only, so no halo round the trees
im = im * (1 - fog) + soft * fog
im += cv2.GaussianBlur(np.random.default_rng(3).normal(0, 3.4, (h, w)).astype(np.float32), (0, 0), .6)[..., None]
cv2.imwrite("tools/render/in/shore.webp", np.clip(im, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80]); print(w, h)
