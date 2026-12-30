"""Draws src/assets/note.svg, the fine-line background. Needed only to change it:
   pip install fonttools brotli && python3 tools/note.py"""
import math, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
HERE=os.path.dirname(os.path.abspath(__file__)); A=HERE+'/../src/assets/'
f=TTFont(A+'fonts/hind-600.woff2'); G=f.getGlyphSet(); cm=f.getBestCmap(); U=f['head'].unitsPerEm
PK,HA,TE,WH,BG='#ff9cc0','#ffc53a','#9fe0e6','#ffffff','#a30b4b'
W,H=1200,900; pi=math.pi; n=lambda v:('%.1f'%v).rstrip('0').rstrip('.').replace('-0.','-.').lstrip('0') or '0'
def smooth(p,close=False):
    N=len(p); g=(lambda i:p[i%N]) if close else (lambda i:p[max(0,min(N-1,i))]); s='M%s %s'%(n(p[0][0]),n(p[0][1]))
    for i in range(N if close else N-1):
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        s+='C%s %s %s %s %s %s'%tuple(n(v) for v in(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1]))
    return s+('z' if close else '')
def polar(fn,k): return smooth([(fn(2*pi*i/k)*math.cos(2*pi*i/k),fn(2*pi*i/k)*math.sin(2*pi*i/k)) for i in range(k)],True)
def ring(R,a,m,c): return ''.join(polar(lambda t,j=j:R+a*math.sin(m*t+2*pi*j/c),m*6) for j in range(c))
def arc_text(t,r,size,mid,flip=False):
    s=size/U; tr=.06*size; w=[G[cm[ord(c)]].width*s+tr for c in t]; tot=sum(w); a=mid-(-1 if flip else 1)*tot/2/r; o=''
    for c,x in zip(t,w):
        d=(-1 if flip else 1); th=a+d*x/2/r; a+=d*x/r; pen=SVGPathPen(G,ntos=n)
        q=th+pi/2 if not flip else th-pi/2; co,si=math.cos(q),math.sin(q); adv=(x-tr)/2
        px,py=r*math.cos(th)-co*adv,r*math.sin(th)-si*adv
        G[cm[ord(c)]].draw(TransformPen(pen,(s*co,s*si,s*si,-s*co,px,py))); o+=pen.getCommands()
    return o
# field of interlaced lines, seamless at the tile edges
def field(count,amp,per,twist,ph): 
    o=''
    for k in range(count):
        y=H*k/count; o+=smooth([(x,y+amp*math.sin(2*pi*x/per+2*pi*twist*k/count+ph)+amp*.45*math.sin(4*pi*x/W-2*pi*k/count*3)) for x in [-37.5+37.5*i for i in range(35)]])
    return o
ell=lambda x,y,a,b,r=0:'M'+' '.join(f'{n(x+a*math.cos(t)*math.cos(r)-b*math.sin(t)*math.sin(r))} {n(y+a*math.cos(t)*math.sin(r)+b*math.sin(t)*math.cos(r))}' for t in [i*pi/10 for i in range(20)])+'z'
poly=lambda *p:'M'+' '.join(f'{n(x)} {n(y)}' for x,y in p)+'z'
hexa=lambda r:poly(*[(r*math.cos(pi/6+i*pi/3),r*math.sin(pi/6+i*pi/3)) for i in range(6)])
# each engraving: closed shapes to shade (path, hatch angle, gap), then plain lines
V={}
V['fabric']=([('M-52-34H22a13 13 0 0 1 0 26H-52a13 13 0 0 1 0-26z',90,3.2),('M-40-8C-44 14-30 24-38 52C-14 42-8 58 12 48C28 40 34 52 50 44C40 22 48 8 35-20C36-8 26-8 22-8z',12,3.4)],ell(22,-21,8,13)+ell(22,-21,3.5,6)+'M-20-8C-24 16-10 24-16 49M2-8C-2 16 12 24 6 50M20-8C20 14 32 22 30 45')
V['diamond']=([(poly((-30,-34),(30,-34),(54,-10),(0,50),(-54,-10)),90,4),(poly((-20,-10),(20,-10),(0,50)),0,3)],'M-54-10H54M-30-34L-20-10L0 50L20-10L30-34M-20-10L0-34L20-10M-54-10L-30-34M0-34V-34')
V['paisley']=([('M6-54C44-40 54 4 28 36C8 58-34 52-42 22C-50-6-24-26-6-20C10-14 12 4 0 10C22 4 26-26 6-54z',35,3.2)],'M6-42C34-30 42 6 22 30C6 46-26 42-32 18C-36-2-18-14-6-10'+''.join(ell(-8+22*math.cos(t),18+20*math.sin(t),3,3) for t in [i*pi/3.5 for i in range(7)]))
V['shrimp']=([('M-36-30C2-54 50-26 46 14C42 44 8 54-18 44C2 40 18 30 18 10C18-10-6-16-30-12z',70,3.2),(poly((-18,44),(-44,34),(-34,48),(-46,58),(-16,52)),20,3)],'M-6-42C2-30 2-24-2-14M14-38C16-24 14-16 8-10M32-24C28-12 24-6 16-2M44-2C34 4 28 6 18 8M44 20C34 20 26 18 18 16M34 38C28 32 22 28 14 24M-36-28C-56-38-58-14-52 6M-34-24C-48-26-48-4-40 14M-30-12L-34 4M-20-13L-22 4M-10-13L-10 4'+ell(-26,-25,2.5,2.5))
V['tile']=([(poly((-46,-46),(0,-46),(0,0),(-46,0)),45,3.4),(poly((0,0),(46,0),(46,46),(0,46)),45,3.4),('M0-46H46V0A46 46 0 0 1 0-46z',-45,3.6),('M-46 0A46 46 0 0 1 0 46H-46z',-45,3.6)],'M-46-46H46V46H-46zM0-46V46M-46 0H46'+ell(-23,-23,12,12)+ell(23,23,12,12)+ell(-23,-23,5,5)+ell(23,23,5,5))
V['nut']=([(hexa(50)+ell(0,0,24,24),25,3.2)],hexa(50)+hexa(44)+ell(0,0,24,24)+ell(0,0,20,20)+ell(0,0,16,16))
V['groundnut']=([('M-50 8C-54-22-20-34-4-16C10-34 50-32 50-4C52 26 16 34 0 18C-18 36-46 32-50 8z',60,3.2)],'M-38 2C-34-10-22-16-12-10M-36 12C-30 20-18 20-10 14M12-6C20-18 36-16 40-6M12 8C22 20 36 16 40 6M-4-16C-8-4-6 10 0 18M-46-4C-30-28-14-22-4-16')
V['cumin']=([(ell(a,b,15,5.5,r),math.degrees(r),2.4) for a,b,r in[(-24,-38,.9),(4,-48,1.4),(30,-34,2.1),(-38,-10,.4),(42,-6,2.6),(-22,8,.6),(26,12,2.5)]],'M0 56C2 30 0 4 4-34M1 30C-8 20-14 14-22 8M2 32C10 22 18 16 26 12M2 6C-12 0-26-4-38-10M3 6C16 2 30 0 42-6M3-12C-4-22-14-30-24-38M4-14C12-22 22-28 30-34')
V['dye']=([('M-10-50H10V-20L40 36C44 46 38 52 28 52H-28C-38 52-44 46-40 36L-10-20z',0,20),('M-26 14C-10 6 8 22 27 13L40 36C44 46 38 52 28 52H-28C-38 52-44 46-40 36z',0,2.8)],'M-15-50H15M-26 14C-10 6 8 22 27 13'+ell(-8,30,5,5)+ell(10,36,3.5,3.5)+ell(4,0,3,3))
V['rice']=([(ell(x*s,y,11,4,(.95 if s>0 else pi-.95)+pi),(55 if s>0 else -55),2.2) for s in(1,-1) for x,y in((13,-32),(14,-17),(15,-2),(14,13))]+[(ell(0,-50,4,11),90,2.2)],'M0 58V-40M0 40C-14 30-30 34-44 20M0 44C16 32 30 38 44 24'+''.join(f'M{s*20} {y}l{s*10}-16' for s in(1,-1) for y in(-40,-25,-10,5)))
V['chilli']=([('M-22-34C-4-46 12-30 10-10C8 20-8 42-46 50C-22 30-26 6-28-14C-29-24-28-30-22-34z',65,3),('M18-34C36-42 50-24 46-4C42 22 30 40 4 52C18 32 16 12 14-8C13-20 12-30 18-34z',110,3)],'M-20-36C-16-46-8-52 2-54M22-36C18-46 12-52 2-54M-26-30C-18-24-6-24 2-32M12-30C20-24 34-26 38-32')
V['pot']=([('M-20-36H20C16-24 22-18 34-6C50 12 40 44 14 50H-14C-40 44-50 12-34-6C-22-18-16-24-20-36z',0,3)],'M-26-42H26M-24-36H24M-38 0C-14 10 14 10 38 0M-42 20C-14 32 14 32 42 20'+''.join(ell(x,12+abs(x)*-.06,4,4)+f'M{x} {n(4-abs(x)*.06)}v16' for x in(-28,-14,0,14,28)))
seals=[('fabric','SURAT','GEORGETTE AND CREPE'),('tile','MORBI, GUJARAT','CERAMIC TILES'),('rice','INDIA','BASMATI RICE'),('diamond','SURAT','LAB-GROWN DIAMONDS'),
 ('nut','JAMNAGAR, GUJARAT','BRASS PARTS'),('paisley','SURAT','SAREES AND ZARI WORK'),('chilli','INDIA','CHILLI AND SPICES'),('groundnut','SAURASHTRA, GUJARAT','GROUNDNUT KERNELS'),
 ('shrimp','SOUTH GUJARAT','FROZEN SHRIMP'),('cumin','UNJHA, GUJARAT','CUMIN SEED'),('dye','VAPI, GUJARAT','DYES AND PIGMENTS'),('pot','KUTCH, GUJARAT','HANDICRAFTS')]
defs=''; body=''; hid=0
def hatch(d,ang,gap):
    global defs,hid
    hid+=1; defs+=f'<clipPath id="c{hid}"><path clip-rule="evenodd" d="{d}"/></clipPath>'; k=int(70/gap)
    ln=''.join(f'M-72 {n(i*gap)}q36-5 72 0t72 0' for i in range(-k,k+1))
    return f'<g clip-path="url(#c{hid})"><path transform="rotate({n(ang)})" d="{ln}"/></g><path d="{d}" stroke-width="1.5"/>'
defs+=f'<g id="r" fill="none"><circle r="120" fill="{BG}" stroke="none"/><path stroke="{PK}" stroke-width=".7" d="{ring(113,7,20,8)}"/><path stroke="{HA}" stroke-width=".6" d="{ring(75,5,24,5)}"/><path stroke="{PK}" stroke-width=".8" d="{ell(0,0,104,104)}{ell(0,0,83,83)}"/></g>'
rose=''.join(polar(lambda t,j=j:20+17*math.sin(8*t+2*pi*j/7)*math.cos(3*t+2*pi*j/7),64) for j in range(7))
defs+=f'<g id="q" fill="none"><path stroke="{HA}" stroke-width=".6" d="{ring(40,6,12,6)}"/><path stroke="{TE}" stroke-width=".6" d="{rose}"/></g>'
for i,(k,place,what) in enumerate(seals):
    x=150+(i%4)*300; y=150+(i//4)*300; x+=150 if (i//4)%2 else 0
    sh,ln=V[k]; art=''.join(hatch(*s) for s in sh)
    g=f'<use href="#r"/><g fill="none" stroke="{WH}" stroke-width=".7" stroke-linejoin="round" transform="scale(1.04)">{art}<path stroke-width="1.2" d="{ln}"/></g><path fill="{HA}" d="{arc_text(place,88.5,14.5,-pi/2)}"/><path fill="{WH}" d="{arc_text(what,98.5,14.5,pi/2,True)}"/>'
    defs+=f'<g id="s{i}">{g}</g>'
    for dx in((0,-W) if x+120>W else (0,)): body+=f'<use href="#s{i}" x="{x+dx}" y="{y}"/>'
for r in range(3):
    for c in range(-1,5):
        x=300+c*300+(150 if r%2 else 0)
        if -60<=x<=W+60: body+=f'<use href="#q" x="{x}" y="{150+r*300}"/>'
svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>{defs}</defs><g fill="none" stroke-width=".7"><path stroke="{PK}" opacity=".62" d="{field(110,16,300,8,0)}"/><path stroke="{HA}" opacity=".42" d="{field(80,20,300,-6,1)}"/></g>{body}</svg>'
open(A+'note.svg','w').write(svg); print(len(svg)//1024,'KB')
