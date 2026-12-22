# Board artwork: colour map plus a metal/height mask. 200 px per unit, board 26 x 16.
from PIL import Image, ImageDraw, ImageFont
import random, json
random.seed(7)
S=200; W,H=26*S,16*S
col=Image.new('RGB',(W,H),(10,22,48)); met=Image.new('L',(W,H),0)
c=ImageDraw.Draw(col); m=ImageDraw.Draw(met)
def P(x,y): return ((x+13)*S,(8-y)*S)
TR=(22,44,86); GOLD=(214,160,72); SILK=(196,206,226)
def trace(pts,w=7):
    q=[P(*p) for p in pts]; c.line(q,fill=TR,width=w,joint='curve'); m.line(q,fill=90,width=w,joint='curve')
def via(x,y,r=11):
    X,Y=P(x,y); c.ellipse((X-r,Y-r,X+r,Y+r),fill=GOLD); m.ellipse((X-r,Y-r,X+r,Y+r),fill=255); r//=2; c.ellipse((X-r,Y-r,X+r,Y+r),fill=(4,8,18)); m.ellipse((X-r,Y-r,X+r,Y+r),fill=0)
def pad(x,y,w,h):
    X,Y=P(x,y); b=(X-w*S/2,Y-h*S/2,X+w*S/2,Y+h*S/2); c.rectangle(b,fill=GOLD); m.rectangle(b,fill=255)
def bundle(x0,y0,x1,y1,n,gap=.075,horiz=True):
    # parallel lines with a 45 degree jog in the middle
    for i in range(n):
        o=(i-n/2)*gap
        if horiz:
            ax,ay,bx,by=x0,y0+o,x1,y1+o; d=by-ay; mx=(ax+bx)/2+(o if d*(bx-ax)<0 else -o); s=1 if bx>ax else -1
            trace([(ax,ay),(mx-s*abs(d)/2,ay),(mx+s*abs(d)/2,by),(bx,by)])
            via(bx,by) if i%2 else via(bx-s*.14,by)
        else:
            ax,ay,bx,by=x0+o,y0,x1+o,y1; d=bx-ax; my=(ay+by)/2+(o if d*(by-ay)<0 else -o); s=1 if by>ay else -1
            trace([(ax,ay),(ax,my-s*abs(d)/2),(bx,my+s*abs(d)/2),(bx,by)])
            via(bx,by) if i%2 else via(bx,by-s*.14)
for k in range(8): bundle(-1.6+k*.75,2,-8.5+k*2.55,4.3,9,.07,False)      # to the ports
bundle(-1,.9,-9,2.4,14); bundle(-1,-.4,-7,-1.2,12); bundle(-1,-1.3,-5.2,-3.1,12)
bundle(3,1,7.2,2.2,16); bundle(3,-.6,7.2,-1.4,16)
for k in range(5): bundle(-1.2+k*.95,-2,-3+k*2.6,-6.2,9,.075,False)
bundle(-6.6,-2.6,-12,-1.4,10); bundle(-6.6,-3.6,-12,-5.5,10); bundle(-5.2,-4.6,-4.2,-7.4,9,.075,False)
for _ in range(420): via(random.uniform(-12.6,12.6),random.uniform(-7.6,7.6),random.choice((7,8,9)))
f=ImageFont.truetype('/System/Library/Fonts/Menlo.ttc',38)
def silk(x,y,w,h,t):
    X,Y=P(x,y); c.rectangle((X-w*S/2,Y-h*S/2,X+w*S/2,Y+h*S/2),outline=SILK,width=5); c.text((X-w*S/2,Y+h*S/2+8),t,font=f,fill=SILK)
silk(1,0,4.5,4.5,'U1'); silk(-5.9,-3.1,2.7,2.7,'U7')
for i,(x,y) in enumerate([(8.4,2.4),(8.4,-1.2),(8.4,-4.6),(-9.4,2.2),(-9.6,-6.2)]): silk(x,y,2.6,1.9,f'U{10+i}')
# passives: pads here, bodies in the scene
parts=[]
def row(x,y,n,dx,dy,rot):
    for i in range(n): parts.append((round(x+i*dx,3),round(y+i*dy,3),rot))
row(-7.6,-1.3,8,.42,0,1); row(-7.7,-4.95,9,.42,0,1); row(-3.95,-4.4,7,0,.4,0); row(-8.1,-4.2,6,0,.4,0)
row(-1.2,-2.9,11,.42,0,1); row(-1.2,-3.45,11,.42,0,1); row(3.9,-2,10,0,.42,0); row(4.4,-2,10,0,.42,0); row(-2,-1.8,9,0,.42,0)
row(-1.2,2.8,11,.42,0,1); row(6,-6.4,9,.42,0,1); row(-11.6,.1,9,.42,0,1); row(5.6,-3.2,6,0,-.42,0); row(-2.2,-5.6,10,.42,0,1)
for x,y,r in parts:
    for s in (-1,1): pad(x+(0 if r else s*0),y+s*.13 if r else y,.2,.12) if r else pad(x+s*.13,y,.12,.2)
col.save('r3d/col.png'); met.save('r3d/met.png'); json.dump(parts,open('r3d/parts.json','w'))
