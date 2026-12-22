import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
fs = sorted(glob.glob(os.path.join(d, 'f*.jpg')))
cols = 6; tw, th = 270, 480; rows = (len(fs) + cols - 1) // cols
im = Image.new('RGB', (cols * tw, rows * (th + 24)), 'white'); dr = ImageDraw.Draw(im)
for i, f in enumerate(fs):
    x, y = (i % cols) * tw, (i // cols) * (th + 24)
    im.paste(Image.open(f).resize((tw, th)), (x, y + 24)); dr.text((x + 6, y + 5), os.path.basename(f)[1:-4], fill='black')
im.save(out, quality=88)
