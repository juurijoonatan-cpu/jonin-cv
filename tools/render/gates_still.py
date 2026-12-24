"""Capital planning, the still. Takes one linear frame of gates.py (python3 gates.py --frames 0 --spp 48) and gives it the cards' common light:
cool mist, a dark foot, and ember only where the sun is. python3 tools/render/gates_still.py <np/0000.npy> <grade.py's folder>"""
import sys, cv2, numpy as np
sys.path.insert(0, sys.argv[2]); import grade as G
o = G.grade(G.read(sys.argv[1]))[..., :3]; h, w = o.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype(np.float32); u, v = x / w, y / h
L = (o * [.2126, .7152, .0722]).sum(2)
near = np.exp(-(((u - .5) / .15) ** 2 + ((v - .355) / .17) ** 2)); warm = np.clip(near * 1.25, 0, 1)[..., None]                       # ember keeps to the sun and its water
mist = .30 * np.clip(1 - np.abs(v - .30) / .50, 0, 1) * (1 - np.clip((v - .43) / .1, 0, 1)); hz = L + mist * (.35 + 1.1 * np.clip(L * 3, 0, 1)) * (1 - near * .8)
cool = np.array([18, 24, 29.]) / 255 * (1 - hz[..., None]) + np.array([214, 224, 225.]) / 255 * hz[..., None]
foot = np.clip((v - .58) / .24, 0, 1)[..., None]; im = cool * (1 - warm) + o * warm; im = im * (1 - foot) + np.array([13, 19, 24.]) / 255 * foot
im = cv2.resize(im.astype(np.float32), (912, 1277), interpolation=cv2.INTER_CUBIC) * 255
im += cv2.GaussianBlur(np.random.default_rng(1).normal(0, 4.2, im.shape[:2]).astype(np.float32), (0, 0), .7)[..., None]
cv2.imwrite("src/img/gates.webp", np.clip(im[..., ::-1], 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 84])
