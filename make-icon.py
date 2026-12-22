#!/usr/bin/env python3
"""Original Marginalia bookplate monogram; raster outputs are already bundled.
Optional recreation: Pillow plus a calligraphic OTF, e.g. Z003 Medium Italic.
"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math, random, sys
root=Path(__file__).resolve().parent
fontpath=Path(sys.argv[1]) if len(sys.argv)>1 else Path('/usr/share/fonts/opentype/urw-base35/Z003-MediumItalic.otf')
if not fontpath.exists(): fontpath=root/'vendor/fonts/CormorantGaramond_400Regular_Italic.ttf'
n=1024
rng=random.Random(47)
im=Image.new('RGB',(n,n),'#e7d5b5')
pix=im.load()
for y in range(n):
    for x in range(n):
        # Fine, matte paper fibres and gentle edge patina; no gloss.
        edge=min(x,y,n-1-x,n-1-y)
        shade=-int(7*max(0,1-edge/105)**2)+rng.choice([-2,-1,0,0,0,1,2])
        pix[x,y]=(231+shade,213+shade,181+shade)
d=ImageDraw.Draw(im)
ink='#572927';line='#946d56'
# Double ruled bookplate, set inside launcher masks.
d.rounded_rectangle((128,128,896,896), radius=12, outline=line,width=3)
d.rounded_rectangle((146,146,878,878), radius=8, outline='#b59a78',width=2)
# Small diamond ornaments.
for x,y in [(146,146),(878,146),(146,878),(878,878)]:
    d.polygon([(x,y-12),(x+12,y),(x,y+12),(x-12,y)],fill=ink)
f=ImageFont.truetype(str(fontpath),680)
b=d.textbbox((0,0),'m',font=f)
cx=(n-(b[2]-b[0]))/2-b[0];cy=(n-(b[3]-b[1]))/2-b[1]-24
d.text((cx,cy),'m',font=f,fill=ink)
# A printer's flourish below the initial, hand-drawn as a cubic curve.
def bez(a,b,c,e):
    return [((1-t)**3*a[0]+3*(1-t)**2*t*b[0]+3*(1-t)*t*t*c[0]+t**3*e[0], (1-t)**3*a[1]+3*(1-t)**2*t*b[1]+3*(1-t)*t*t*c[1]+t**3*e[1]) for t in (i/120 for i in range(121))]
d.line(bez((332,707),(427,770),(557,755),(689,701)),fill=ink,width=5)
d.line(bez((689,701),(730,688),(734,728),(691,740)),fill=ink,width=3)
for size,p in [(192,root/'icon-192.png'),(512,root/'icon-512.png'),(192,root/'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png')]:
    im.resize((size,size),Image.Resampling.LANCZOS).save(p,optimize=True)
