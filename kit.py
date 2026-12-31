import os,sys,json,math,subprocess,cv2,numpy as np,cairocffi as C
from math import sin,cos,pi,exp
os.environ.setdefault('MAPWORK',os.path.dirname(os.path.abspath(__file__))+'/w')
HQ=int(os.environ.get('HQ','480'));W,H={480:(854,480),1080:(1920,1080)}[HQ];U=W/1920;FPS=int(os.environ.get('FPS','60'));tau=2*pi;cv2.setNumThreads(1)
hx=lambda s:tuple(int(s[i:i+2],16)/255 for i in(0,2,4))
N0,N1,N2,N3,N4=map(hx,('0b1222','152240','21335a','35507f','6480ab'));PAR=hx('ead9b0');PAR2=hx('cdb684');RED=hx('c23b2e');GOLD=hx('dfa945');WHT=hx('f3ecdb');INK=hx('0a0d18');SK_=hx('e0b48c');BRN=hx('6b4630');GRN=hx('3f5d4c')
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
def ss(t,a,b):x=cl((t-a)/(b-a));return x*x*(3-2*x)
def snap(t,a,b,p=3.4):x=cl((t-a)/(b-a));return .5*(2*x)**p if x<.5 else 1-.5*(2-2*x)**p
def pop(t,a,d=.38):x=cl((t-a)/d);return 0. if x<=0 else 1+2.2*(x-1)**3+1.2*(x-1)**2
def h(i,k=0):x=sin(i*127.1+k*311.7)*43758.5453;return x-math.floor(x)
mix=lambda a,b,k:tuple(x+(y-x)*k for x,y in zip(a,b))
class K:
    def __init__(s,bg=N0):
        s.b=np.zeros((H,W,4),np.uint8);s.sf=C.ImageSurface.create_for_data(memoryview(s.b).cast('B'),C.FORMAT_ARGB32,W,H,W*4);s.c=C.Context(s.sf);s.c.scale(U,U);s.c.set_line_join(1);s.c.set_line_cap(1);s.c.set_source_rgb(*bg);s.c.paint();s.cam=(960,540,1,0)
    def lay(s,p=1.):
        """layer with parallax p: 0 = far sky, 1 = stage, >1 = foreground"""
        k=s
        class L:
            def __enter__(q):
                c=k.c;c.save();x,y,z,r=k.cam;zz=1+(z-1)*p;c.translate(960,540);c.rotate(r*p);c.scale(zz,zz);c.translate(-960-(x-960)*p,-540-(y-540)*p)
            def __exit__(q,*a):k.c.restore()
        return L()
    def at(s,x,y,k=1,r=0,ky=None):
        c=s.c
        class A:
            def __enter__(q):c.save();c.translate(x,y);c.rotate(r);c.scale(k if abs(k)>1e-3 else 1e-3,(ky if ky is not None else abs(k)) or 1e-3)
            def __exit__(q,*a):c.restore()
        return A()
    def path(s,P,smooth=0,close=True):
        c=s.c;c.new_path();n=len(P)
        if not smooth:[c.line_to(*p) for p in P]
        else:
            c.move_to(*P[0])
            for i in range(n if close else n-1):
                g=(lambda j:P[j%n]) if close else (lambda j:P[max(0,min(n-1,j))]);a,b,d,e=g(i-1),g(i),g(i+1),g(i+2);c.curve_to(b[0]+(d[0]-a[0])/6*smooth,b[1]+(d[1]-a[1])/6*smooth,d[0]-(e[0]-b[0])/6*smooth,d[1]-(e[1]-b[1])/6*smooth,*d)
        if close:c.close_path()
    def fill(s,col,sh=7,a=1,edge=.22,sa=.38):
        """paper piece: soft-ish drop shadow, flat colour, lit rim"""
        c=s.c;p=c.copy_path()
        if sh:
            for o,q in((1,.55),(.55,.45)):c.save();c.new_path();c.translate(sh*.55*o,sh*o);c.append_path(p);c.set_source_rgba(0,0,.02,sa*q*a);c.fill();c.restore()
        c.new_path();c.append_path(p);c.set_source_rgba(*col,a);c.fill()
        if edge:c.append_path(p);c.set_source_rgba(*mix(col,(1,1,1),.55),edge*a);c.set_line_width(2);c.stroke()
        c.new_path()
    def cut(s,P,col,sh=7,smooth=0,**k):s.path(P,smooth);s.fill(col,sh,**k)
    def rect(s,x,y,w,hh,col,sh=7,r=0,**k):
        c=s.c;c.new_path()
        if r:c.arc(x+w-r,y+r,r,-pi/2,0);c.arc(x+w-r,y+hh-r,r,0,pi/2);c.arc(x+r,y+hh-r,r,pi/2,pi);c.arc(x+r,y+r,r,pi,1.5*pi);c.close_path()
        else:c.rectangle(x,y,w,hh)
        s.fill(col,sh,**k)
    def circ(s,x,y,r,col,sh=0,**k):s.c.new_path();s.c.arc(x,y,max(r,.01),0,tau);s.fill(col,sh,**{'edge':0,**k})
    def line(s,P,col,w,a=1,smooth=0):s.path(P,smooth,False);s.c.set_source_rgba(*col,a);s.c.set_line_width(w);s.c.stroke()
    def limb(s,P,col,w):  # thick paper limb with outline shadow
        s.path(P,0,False);p=s.c.copy_path();c=s.c;c.set_source_rgba(0,0,.02,.3);c.set_line_width(w+5);c.stroke();c.append_path(p);c.set_source_rgb(*col);c.set_line_width(w);c.stroke()
    def pin(s,x,y,r=5):s.circ(x,y,r,GOLD);s.circ(x-r*.25,y-r*.3,r*.4,hx('fff0c0'))
    def glow(s,x,y,r,col,a=1):
        g=C.RadialGradient(x,y,0,x,y,r);[g.add_color_stop_rgba(o,*col,a*q) for o,q in((0,1),(.25,.5),(.6,.13),(1,0))];s.c.save();s.c.set_operator(C.OPERATOR_ADD);s.c.set_source(g);s.c.arc(x,y,r,0,tau);s.c.fill();s.c.restore()
    def grad(s,c0,c1,y0=0,y1=1080):g=C.LinearGradient(0,y0,0,y1);g.add_color_stop_rgb(0,*c0);g.add_color_stop_rgb(1,*c1);s.c.set_source(g);s.c.rectangle(-900,-700,3800,2500);s.c.fill()
    def text(s,t,x,y,z,col=WHT,f='Anton',al=.5,a=1,sh=6,sp=0):
        c=s.c;c.select_font_face(f,0,1 if f!='Anton' else 0);c.set_font_size(z);ws=[c.text_extents(q)[4]+sp for q in t];w=sum(ws)-sp;x-=w*al
        for dx,q,al_ in((sh,(0,0,.02),.5),(0,col,1)):
            if dx==0 or sh:
                u=x+dx*.5
                if sp:
                    for q_,w_ in zip(t,ws):c.move_to(u,y+dx);c.text_path(q_);u+=w_
                else:c.move_to(u,y+dx);c.text_path(t)
                c.set_source_rgba(*q,al_*a);c.fill()
        return w
def hills(k,seed,y,amp,col,n=9,sh=14):
    P=[(-900,1700)]+[(-900+i*3700/n,y+(h(i,seed)-.5)*2*amp) for i in range(n+1)]+[(2800,1700)];k.c.new_path();k.path(P[1:-1],1,False);k.c.line_to(2800,1700);k.c.line_to(-900,1700);k.c.close_path();k.fill(col,-sh,edge=.3)
def pine(k,x,y,z,col,sw=0):
    with k.at(x,y,z,sw):
        k.rect(-9,-30,18,40,mix(col,INK,.4),0,edge=0)
        for i in range(4):w=92-i*19;yy=-26-i*52;k.cut([(-w,yy),(-w*.45,yy-10),(0,yy-88),(w*.45,yy-10),(w,yy),(w*.5,yy+9),(0,yy+2),(-w*.5,yy+9)],mix(col,(1,1,1),.035*i),6)
def moon(k,x,y,r=80):k.glow(x,y,r*5,(.45,.55,.8),.5);k.circ(x,y,r,hx('f0e6c8'),8);[k.circ(x+(h(i)-.5)*r,y+(h(i,1)-.5)*r,r*(.08+.1*h(i,2)),hx('d9cda6')) for i in range(6)]
def stars(k,t,n=70):
    for i in range(n):k.circ(h(i,5)*2100-90,h(i,6)*620,1.6+2*h(i,7),WHT,a=.3+.5*abs(sin(t*1.3+i)))
def snow(k,t,n=90,v=1,col=WHT,a=.7):
    for i in range(n):q=h(i,3);k.circ((h(i)*2100+t*(-110-160*q)*v+30*sin(t*2+i))%2100-90,(h(i,1)*1200+t*(90+150*q))%1200-60,2+4*q,col,a=a*(.4+.6*q))
def flame(k,x,y,z,t):
    k.glow(x,y-60*z,430*z*(1+.05*sin(t*13)),(1,.5,.16),.55)
    for j,(s_,co) in enumerate(((1,hx('d9502b')),(.68,hx('f09a35')),(.38,hx('ffe08a')))):
        w=54*z*s_;hh=150*z*s_*(1+.09*sin(t*11+j));q=16*z*sin(t*7+j*2);k.cut([(x-w,y),(x-w*.8,y-hh*.4),(x-w*.2+q*.4,y-hh*.62),(x+q,y-hh),(x+w*.45,y-hh*.5),(x+w,y-hh*.2),(x+w*.6,y+6)],co,4 if j==0 else 0,smooth=.9,edge=0)
def puppet(k,x,y,z=1,t=0,walk=None,coat=N3,trim=None,skin=SK_,hair=BRN,beard=None,hat=None,cloak=None,cross=None,L=(.35,.2),R=(-.35,-.2),face=1,look=0,brow=0,legs=BRN,skirt=0,hold=None,blinkseed=0,mouth=0,ride=0,stache=None,tall=1.,glasses=0,sash=None):
    """jointed paper puppet, feet at (x,y), about 330 units tall. L/R = (shoulder,elbow) angles; brass pins at the joints"""
    c=k.c;b=0 if walk is None else abs(sin(walk))*9;br=2.5*sin(t*2.1+blinkseed)
    with k.at(x,y-b,z*face,ky=z):
        if cloak:q=10*sin((walk or t*1.4)+1);k.cut([(-44,-232),(44,-232),(66,-120),(82+q,-28),(20,-18),(-40,-14),(-98+q,-30),(-72,-120)],mix(cloak,INK,.2),7,smooth=.45)
        for i,sg in(() if ride else ((0,1),(1,-1))):
            a=0 if walk is None else sin(walk+i*pi)*.52;kn=0 if walk is None else max(0,cos(walk+i*pi))*.75;hx_=sg*17;kx,ky_=hx_+sin(a)*62,-112+cos(a)*62;fx,fy=kx+sin(a-kn)*56,ky_+cos(a-kn)*56
            k.limb([(hx_,-112),(kx,ky_),(fx,fy)],mix(legs,INK,.18*i),27);k.cut([(fx-14,fy-8),(fx+14,fy-10),(fx+36,fy+10),(fx+33,fy+18),(fx-16,fy+18)],INK,3,smooth=.4,edge=.12)
        def arm(q,sg,co):
            sx,sy=sg*41,-214+br;e=(sx+sin(q[0])*60,sy+cos(q[0])*60);f=(e[0]+sin(q[0]+q[1])*56,e[1]+cos(q[0]+q[1])*56);k.limb([(sx,sy),e,f],co,25);k.circ(*f,15,skin,3);k.pin(sx,sy,4.5);return f
        fa=arm(L,-1,mix(coat,INK,.22))
        if skirt:k.cut([(-46,-236+br),(46,-236+br),(54,-140),(64+skirt*22,-46),(0,-36),(-64-skirt*22,-46),(-54,-140)],coat,6,smooth=.35)
        else:k.cut([(-46,-236+br),(46,-236+br),(52,-150),(46,-92),(-46,-92),(-52,-150)],coat,6,smooth=.35)
        if trim:k.rect(-51,-146,102,14,trim,0,edge=0);k.rect(-7,-232+br,14,86,trim,0,edge=0)
        if sash:k.cut([(-46,-232+br),(-24,-236+br),(48,-120),(46,-96)],sash,0,edge=0)
        if cross:k.rect(-9,-222+br,18,112,cross,0,edge=0);k.rect(-37,-192+br,74,18,cross,0,edge=0)
        k.rect(-13,-256+br,26,28,mix(skin,INK,.2),0,edge=0)
        with k.at(0,-292+br,1,look*.10+.02*sin(t*1.7+blinkseed)):
            if hair:k.cut([(-47,14),(-52,-22),(-30,-56),(8,-62),(44,-44),(52,-8),(46,22)],hair,5,smooth=.9)
            k.cut([(-38,-26),(0,-42),(38,-26),(42,8),(26,38),(0,48),(-26,38),(-42,8)],skin,5 if not hair else 2,smooth=.8)
            if beard:k.cut([(-41,6),(-22,14),(8,16),(41,4),(38,40),(14,76),(-14,74),(-36,42)],beard,2,smooth=.7)
            bl=.12 if (t*.31+h(blinkseed,9))%1<.035 else 1
            for q in(-1,1):
                with k.at(q*16+7+look*5,-4,1,ky=bl):k.circ(0,0,6.2,INK);k.circ(2,-2,2,WHT)
                k.line([(q*16-2+look*5,-19-brow*q*0-brow*4*(1 if q>0 else 1)+q*brow*5),(q*16+17+look*5,-19-brow*4-q*brow*5)],mix(hair or BRN,INK,.5),5)
            k.cut([(6+look*6,-4),(20+look*8,15),(5+look*6,17)],mix(skin,RED,.22),0,edge=0)
            if glasses:
                for q in(-1,1):k.c.new_path();k.c.arc(q*16+9+look*5,-4,13,0,tau);k.c.set_source_rgb(*GOLD);k.c.set_line_width(3);k.c.stroke()
            if stache:k.cut([(4,16),(-30,12),(-46,26),(-20,30),(4,24),(28,30),(52,26),(38,12)],stache,2,smooth=.6)
            if not beard:
                if mouth:k.circ(8+look*5,29,5+4*abs(sin(t*9)),hx('6d2a25'))
                else:k.line([(-3+look*5,28),(16+look*5,27)],hx('7a3b30'),4)
            if hat=='helm':k.cut([(-50,-2),(-50,-40),(-26,-68),(26,-68),(50,-40),(50,-2),(30,-6),(-30,-6)],hx('9aa7ba'),5);k.rect(-50,-14,100,14,hx('76839a'),0);k.rect(3,-14,12,44,hx('76839a'),2)
            if hat=='great':k.cut([(-48,-58),(48,-58),(52,20),(40,56),(-40,56),(-52,20)],hx('a9b5c6'),5);k.rect(-51,-14,102,11,INK,0,edge=0);k.rect(-5,-58,10,112,hx('7d8aa0'),0,edge=0);[k.circ(20+(i%2)*13,14+(i//2)*13,3,INK) for i in range(4)]
            if hat=='fur':k.cut([(-56,-14),(-50,-58),(-20,-82),(24,-82),(52,-56),(56,-14),(0,-24)],hx('7c5a3e'),5,smooth=.7);k.cut([(-60,-8),(-58,-32),(0,-42),(58,-32),(60,-8),(0,-18)],hx('a98560'),3,smooth=.6)
            if hat=='band':k.rect(-46,-34,92,11,RED,0,edge=0);[k.circ(-34+i*17,-28.5,3,GOLD) for i in range(5)]
            if hat=='tri':k.cut([(-74,-34),(-26,-46),(-20,-74),(24,-74),(30,-46),(76,-38),(30,-22),(-30,-22)],hx('1c2238'),5,smooth=.3);k.line([(-72,-33),(-28,-25),(30,-25),(74,-37)],GOLD,4)
            if hat=='mitre':k.cut([(-38,-28),(-32,-108),(0,-146),(32,-108),(38,-28)],hx('2b4f8c'),5,smooth=.2);k.cut([(-20,-36),(0,-116),(20,-36)],GOLD,2)
            if hat=='officer':k.cut([(-62,-46),(-40,-72),(40,-72),(62,-46),(48,-30),(-48,-30)],mix(coat,INK,.25),4,smooth=.3);k.cut([(-46,-32),(50,-32),(62,-18),(-30,-20)],INK,2);k.circ(2,-52,8,GOLD)
            if hat=='wig':k.cut([(-50,20),(-56,-20),(-30,-60),(10,-64),(46,-44),(50,-20),(20,-30),(-20,-26),(-36,0)],hx('e9e6de'),4,smooth=.8);[k.circ(-48,2+i*17,12,hx('d6d2c8'),2) for i in range(3)]
            if hat=='spike':k.cut([(-52,-18),(-48,-56),(-20,-78),(20,-78),(48,-56),(52,-18)],hx('22252f'),5,smooth=.5);k.cut([(-8,-76),(0,-122),(8,-76)],GOLD,3);k.rect(-56,-24,112,10,GOLD,0,edge=0);k.circ(0,-48,11,GOLD,2)
            if hat=='bicorne':k.cut([(-86,-30),(-60,-58),(0,-96),(60,-58),(86,-30),(0,-22)],hx('171a26'),6,smooth=.5);k.circ(30,-52,9,RED,2)
            if hat=='shako':k.cut([(-42,-22),(-48,-104),(48,-104),(42,-22)],hx('1b1f2e'),5);k.rect(-50,-108,100,12,GOLD,2,edge=0);k.circ(0,-62,13,GOLD,2);k.cut([(-6,-106),(-10,-142),(10,-142),(6,-106)],RED,2)
            if hat=='kepi':k.cut([(-44,-24),(-40,-70),(36,-76),(46,-24)],RED,5,smooth=.2);k.cut([(0,-28),(62,-28),(66,-16),(4,-18)],INK,2)
            if hat=='grenadier':k.cut([(-44,-22),(-34,-110),(0,-160),(34,-110),(44,-22)],GOLD,6,smooth=.2);k.cut([(-26,-34),(0,-122),(26,-34)],RED,2)
            if hat=='wide':k.cut([(-88,-28),(-40,-42),(-34,-84),(34,-84),(40,-42),(88,-28),(0,-16)],hx('3a2a20'),6,smooth=.3);k.rect(-36,-50,72,10,RED,0,edge=0)
            if hat=='cap':k.cut([(-46,-24),(-50,-54),(-10,-70),(46,-56),(48,-24)],hx('4a5060'),5,smooth=.6);k.cut([(6,-30),(64,-28),(60,-16),(4,-18)],INK,2)
            if hat=='top':k.rect(-34,-128,68,96,hx('1a1c26'),5);k.rect(-58,-38,116,14,hx('1a1c26'),4);k.rect(-34,-54,68,12,RED,0,edge=0)
            if hat=='scarf':k.cut([(-52,40),(-56,-20),(-30,-60),(20,-62),(54,-30),(52,40),(34,30),(38,-20),(-10,-38),(-36,-14),(-34,34)],hx('8a4a4a'),5,smooth=.6)
            if hat=='bonnet':k.cut([(-54,24),(-56,-24),(-30,-62),(20,-64),(52,-32),(48,-16),(0,-34),(-34,-10),(-36,24)],WHT,5,smooth=.7)
            if hat=='sailor':k.cut([(-52,-30),(-44,-62),(44,-62),(52,-30)],hx('1f2f55'),5,smooth=.5);k.rect(-48,-34,96,12,WHT,0,edge=0)
            if hat=='beret':k.cut([(-60,-30),(-40,-62),(20,-68),(56,-44),(40,-26)],hx('1c2030'),5,smooth=.7)
            if hat=='crown':k.cut([(-46,-24),(-54,-72),(-26,-50),(0,-84),(26,-50),(54,-72),(46,-24)],GOLD,5);k.rect(-46,-34,92,12,hx('b9822c'),0,edge=0);k.circ(0,-28,6,RED)
            if hat=='tiara':k.cut([(-40,-26),(-30,-50),(-12,-44),(0,-68),(12,-44),(30,-50),(40,-26)],GOLD,4)
            if hat=='bun':k.circ(0,-66,22,hair or BRN,4)
        if ride:k.limb([(0,-104),(44,-62),(30,6)],legs,30);k.cut([(14,-4),(46,-6),(68,14),(64,24),(12,24)],INK,3,smooth=.4,edge=.12);k.pin(0,-104,5)
        k.pin(0,-256+br,4)
        fb=arm(R,1,coat)
        if hold:hold(k,fa,fb)
def fin(b,t,vig=1.,warm=0):
    im=b[...,:3];lo=cv2.GaussianBlur(cv2.subtract(cv2.resize(im,(W//6,H//6),interpolation=cv2.INTER_AREA),(150,150,150,0)),(0,0),7);im=cv2.add(im,cv2.convertScaleAbs(cv2.resize(lo,(W,H)),alpha=.55));im=cv2.multiply(im,PAPER,scale=1/255);im=cv2.multiply(im,VIG,scale=1/255);return im
_x,_y=np.meshgrid(np.linspace(-1,1,W,dtype=np.float32),np.linspace(-1,1,H,dtype=np.float32));VIG=cv2.merge([np.clip(255*(1.04-.40*(_x**2*.8+_y**2*.8)**1.3),0,255).astype(np.uint8)]*3)
_r=np.random.default_rng(4);_n=sum(cv2.resize(_r.standard_normal((int(H*q)+2,int(W*q)+2)).astype(np.float32),(W,H),interpolation=cv2.INTER_LINEAR)*a for q,a in((1,.5),(.5,.6),(.12,.5)));PAPER=cv2.merge([np.clip(245+_n*4.5,215,255).astype(np.uint8)]*3)
def torn(a,b,q,seed=0,ang=.18):
    """torn-paper wipe from a to b, q 0..1: our own transition"""
    x0=(-.25+1.5*q)*W;y=np.arange(H);r=np.random.default_rng(seed);e=np.interp(y,np.linspace(0,H,48),r.standard_normal(48)*13*U*1.6)+np.interp(y,np.linspace(0,H,170),r.standard_normal(170)*5*U*1.6);X=np.arange(W)[None];d=(x0+(H/2-y)*ang+e)[:,None]-X;m=np.clip(d+.5,0,1)[...,None];ed=np.clip(1-np.abs(d+13*U)/(13*U),0,1)[...,None]>0;s=np.clip(1+(d+26*U)/(46*U),0,1)[...,None]*(d[...,None]<0)
    o=a*(1-.55*s);o=np.where(ed&(d[...,None]<0),np.array([190,225,240]),o);return (b*m+o*(1-m)).astype(np.uint8)
MW=os.environ['MAPWORK'];merc=lambda a:math.degrees(math.log(math.tan(pi/4+math.radians(a)/2)))
class MD:merc=staticmethod(merc)
REG={n:[np.array(p) for p in v] for n,v in json.load(open(MW+'/regions.json')).items()}
MP={}
def mapim(n):
    if n not in MP:
        g=json.load(open(f'{MW}/maps/{n}.json'));im=cv2.imread(f'{MW}/maps/{n}.jpg');out=np.empty_like(im)
        for a in range(0,im.shape[0],400):
            q=im[a:a+400];y=cv2.cvtColor(q,6)[...,None].astype(np.float32);sea=(q[...,0].astype(int)-q[...,2]>38);sea=cv2.GaussianBlur(sea.astype(np.float32),(0,0),1.2)[...,None]
            out[a:a+400]=np.clip((y*np.array([.525,.777,.903],np.float32)+np.array([26,24,18],np.float32))*(1-sea)+(y*np.array([.62,.36,.2],np.float32)+np.array([34,18,8],np.float32))*sea,0,255)
        MP[n]=(g,out)
    return MP[n]
def fits(n,lon,lat,w):
    g=json.load(open(f'{MW}/maps/{n}.json'));hh=w*H/W/2;y=-merc(lat);return lon-w/2>=g[0] and lon+w/2<=g[0]+g[3]/g[2] and y-hh>=g[1] and y+hh<=g[1]+g[4]/g[2]
class Map:
    def __init__(s,n,lon,lat,w,r=0,t=0):
        s.S=W/w;s.g,im=mapim(n);cx,cy=lon,-MD.merc(lat);co,si=cos(r)*s.S,sin(r)*s.S;s.A=np.array([[co,-si,W/2-co*cx+si*cy],[si,co,H/2-si*cx-co*cy]]);l,ty,R,_,_=s.g;M=s.A@np.array([[1/R,0,l],[0,1/R,ty],[0,0,1]]);s.im=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_AREA if s.S<R else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    def p(s,lon,lat):q=s.A@np.array([lon,-MD.merc(lat),1]);return q[0]/U,q[1]/U
    def put(s,k):k.b[...,:3]=s.im;k.b[...,3]=255;k.sf.mark_dirty()
