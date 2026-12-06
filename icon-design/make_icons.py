"""Swim Tracker icons. Concept: the lane rope from the hero - an ink tile with a rope and
five floats, the right-most one coral ("new"). Drawn at 8x, downsampled with LANCZOS.
Run from the repo root:  python3 icon-design/make_icons.py"""
from PIL import Image, ImageDraw

INK=(11,42,60); FLOAT=(143,214,230); CORAL=(194,56,32); WHITE=(255,255,255)
SS=8

def draw(size, scale=1.0, small=False, rounded=True):
    n=size*SS
    img=Image.new("RGBA",(n,n),(0,0,0,0)); d=ImageDraw.Draw(img)
    d.rounded_rectangle((0,0,n-1,n-1),radius=int(n*0.22) if rounded else 0,fill=INK)
    if rounded and size<=48:  # faint edge so the tile separates from dark backgrounds
        d.rounded_rectangle((0,0,n-1,n-1),radius=int(n*0.22),outline=(255,255,255,70),width=SS)
    # content box (scaled about the centre so maskable stays inside the safe zone)
    cx=cy=n/2; w=n*0.70*scale
    x0=cx-w/2; x1=cx+w/2
    count=4 if small else 5
    rope_w=max(int(n*(0.035 if small else 0.022)*scale),SS)
    d.line((x0,cy,x1,cy),fill=(255,255,255,170),width=rope_w)
    r=n*(0.085 if small else 0.065)*scale
    for i in range(count):
        x=x0+i*(w/(count-1))
        last=i==count-1
        d.ellipse((x-r,cy-r,x+r,cy+r),fill=CORAL if last else FLOAT,outline=WHITE if last else None,width=max(int(r*0.22),SS))
    # a short wave under the rope, to read as water
    return img.resize((size,size),Image.LANCZOS)

def save(name,size,**kw): draw(size,**kw).save(f"icons/{name}",optimize=True)
save("icon-192.png",192)
save("icon-512.png",512)
# maskable: full-bleed square, content inside ~72% safe zone
m=draw(512,scale=0.78,rounded=False); m.save("icons/icon-512-maskable.png",optimize=True)
save("apple-touch-icon.png",180,rounded=False)
save("favicon-32.png",32,small=True)
