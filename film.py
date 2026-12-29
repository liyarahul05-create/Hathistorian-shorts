"""Snowiest country. frame(tv): tv = voice time; pictures run on the reference timeline t = warp(tv)."""
import os,sys,json,cv2,numpy as np,cairocffi as C
import mapfx as X
from mapfx import *
import mapdata as MD
from film_data import ctry,pref
HERE=os.path.dirname(os.path.abspath(__file__));AL=json.load(open(HERE+'/align.json'));CH=[(a,[tuple(w) for w in r]) for a,r in AL['ch']];_wv,_wo=zip(*AL['warp']);DUR=AL['dur']
warp=lambda tv:float(np.interp(tv,_wv,_wo))
T_=f'_{HQ}';MP=[(json.load(open(f'{WORK}/maps/{n}{T_}.json')),[np.load(f'{WORK}/maps/{n}{T_}{k}.npy',mmap_mode='r') for k in(0,1,2)],lo) for n,lo in(('world',0),('eur',11.5),('asia',12),('jp',32),('aom',240))]
CAP=dict(np.load(f'{WORK}/maps/caps{T_}.npz'));URB=np.load(f'{WORK}/maps/aom{T_}_u.npy')
rgb=lambda s:tuple(int(s[i:i+2],16)/255 for i in(0,2,4));YEL=(1,.90,.08);ICE=(.10,.55,1)
R_=lambda n,s=.05,c=None:ctry(n,s,clip=c)
PAL=dict(Canada='e0383f',Greenland='a9efdf',Russia='58b04a',USA='5c7fe0',Norway='f2a23a',Sweden='2aa7e8',Finland='8b63d6',Iceland='ff7a3c',Ukraine='f3d13c',Poland='4cbf5a',Turkey='e2413f',Estonia='9a5be0',Latvia='c98a5a',Argentina='f09a2a',Antarctica='eef6ff')
NM={'USA':'United States of America'};CT={n:R_(NM.get(n,n),.05) for n in PAL};JP=R_('Japan',.004,(128,30,147,46));PF={n:pref(k) for n,k in dict(Hokkaido='Hokkaidō',Aomori='Aomori',Akita='Akita',Yamagata='Yamagata',Niigata='Niigata').items()}
# ---------- map layer
_yy=np.linspace(0,1,H,dtype=np.float32)[:,None,None]
def _blue():
    b=np.array([140,78,24],np.float32)*(1-_yy)+np.array([96,60,18],np.float32)*_yy;b=np.repeat(b,W,1);st=int(110*U)
    for k in range(0,max(W,H),st):
        if k<W:b[:,k:k+max(1,int(2*U))]+=16
        if k<H:b[k:k+max(1,int(2*U))]+=16
    return np.clip(b,0,255).astype(np.uint8)
BLUE=_blue()
def ground2(v,q=1):
    w_,h_=W//q,H//q;Q=np.diag([1/q,1/q,1.]);sd=1080/v.w;im=None
    for n,((lx,ty,R,w,hh),lv,lo) in enumerate(MP):
        if n and sd<lo:continue
        if n==1 and v.lon>108 or n==2 and v.lon<68:continue
        k=0
        while k<2 and R/2**(k+1)>=v.S/q*.95:k+=1
        r=R/2**k;a=cv2.warpPerspective(lv[k],Q@v.M@np.array([[1/r,0,lx],[0,1/r,ty],[0,0,1]]),(w_,h_),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        g8=max(1,W//270);e=0. if n==0 else .04;pq=v.px(np.array([[lx+w/R*x,ty+hh/R*y] for x,y in((e,e),(1-e,e),(1-e,1-e),(e,1-e))]))
        if n==0:
            m=np.zeros((h_,w_),np.uint8);cv2.fillPoly(m,[np.round(pq/q*16).astype(np.int32)],255,cv2.LINE_AA,4);m=m.astype(np.float32)/255;bg=BLUE if q==1 else cv2.resize(BLUE,(w_,h_));im=cv2.blendLinear(a,bg,m,1-m) if m.min()<1 else a;continue
        m=np.zeros((H//g8,W//g8),np.uint8);cv2.fillPoly(m,[np.round(pq/g8).astype(np.int32)],255);z=min(max(3,int(w/R*.07*v.S/g8))|1,121);m=cv2.resize(cv2.blur(m,(z,z)),(w_,h_)).astype(np.float32)*(cl((sd-lo)/(lo*.35))/255);im=cv2.blendLinear(a,im,m,1-m)
    return im
def cam_ground(F,t):
    a,b=View(F.cam(t)),View(F.cam(t-1/FPS));v=np.hypot(*(np.array(a.p(a.lon,a.lat))-b.p(a.lon,a.lat)))+abs(math.log(a.w/b.w))*900
    return a,(smear(lambda u,q:ground2(View(F.cam(u)),q),t,int(cl(v/22,4,11))) if v>16 else ground2(a))
def fills(im,px,items,edge=.9,lw=2.6):
    """tint countries. items: (rings,(r,g,b),alpha,white 0..1)"""
    items=[i for i in items if i[2]>.01]
    if not items:return im
    c=np.zeros((H,W,3),np.uint8);m=np.zeros((H,W),np.uint8);e=np.zeros((H,W),np.uint8)
    for R,col,al,wh in items:
        P=[p for p in (np.round(px(r)*16).astype(np.int32) for r in R) if np.ptp(p[:,0])>16 or np.ptp(p[:,1])>16];k=[int(255*(x*(1-wh)+wh)) for x in col[::-1]];cv2.fillPoly(c,P,k,cv2.LINE_AA,4);cv2.fillPoly(m,P,int(255*al),cv2.LINE_AA,4);cv2.polylines(e,P,True,int(255*edge*min(1,al*1.4)),max(1,round(lw*U)),cv2.LINE_AA,4)
    c=cv2.dilate(c,np.ones((3,3),np.uint8));y=cv2.cvtColor(im,6);y=cv2.convertScaleAbs(y,alpha=.62,beta=105);tex=cv2.multiply(c,cv2.merge([y]*3),scale=1/255*1.12);f=m.astype(np.float32)/255;im=cv2.blendLinear(tex,im,f,1-f);return cv2.add(im,cv2.merge([cv2.convertScaleAbs(e,alpha=.75)]*3))
def soft_poly(px,P,blur):
    m=np.zeros((H//4,W//4),np.uint8);cv2.fillPoly(m,[np.round(px(np.array(P,float))/4).astype(np.int32)],255);return cv2.resize(cv2.GaussianBlur(m,(0,0),max(blur*U/4,1)),(W,H)).astype(np.float32)/255
def tint(im,m,bgr,a):
    m=m*a;y=cv2.convertScaleAbs(cv2.cvtColor(im,6),alpha=.75,beta=70);return cv2.blendLinear(cv2.merge([cv2.convertScaleAbs(y,alpha=x/190) for x in bgr]),im,m,1-m)
LL=lambda P:[(x,-merc(y)) for x,y in P]
def drop_caps(im,v,t,t0):
    for i,n in enumerate(('Antarctica','Russia','Canada','Greenland','Norway','Sweden','Finland','Iceland','Estonia','Latvia','Poland','Ukraine','Turkey','Argentina')):
        x=cl((t-t0-h(i)*.16)/.34)
        if x<=0:continue
        b=x*x if x<1 else 1.;q=t-t0-h(i)*.16-.34;b-=.03*exp(-q*9)*abs(sin(q*22)) if q>0 else 0;x0,y0,r=CAP[n+'_g'];a=cv2.warpPerspective(CAP[n],v.M@np.array([[1/r,0,x0],[0,1/r,y0-120*(1-b)],[0,0,1]]),(W,H),flags=cv2.INTER_AREA if v.S<r*.6 else cv2.INTER_LINEAR);al=a[...,3]
        if not al.any():continue
        sh=cv2.GaussianBlur(cv2.resize(al,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),4*U+.5);sh=np.roll(np.roll(sh,int(4*U),1),int(5*U),0);sh=255-cv2.convertScaleAbs(cv2.resize(sh,(W,H)),alpha=.42*x);im=cv2.multiply(im,cv2.merge([sh]*3),scale=1/255);im=cv2.add(cv2.multiply(im,cv2.merge([255-al]*3),scale=1/255),a[...,:3])
    return im
# ---------- globe
_N=cv2.resize(NOISE,(W,W),interpolation=cv2.INTER_CUBIC);_N=np.vstack([_N,_N])[:H]
def _sky():
    a=np.array([54,40,8],np.float32)*(1-_yy)+np.array([44,14,20],np.float32)*_yy;a=np.repeat(a,W,1);a+=np.clip(_N-.45,0,1)[...,None]*np.array([70,60,20],np.float32);b=np.clip(a,0,255).astype(np.uint8);r=np.random.default_rng(5)
    for i in range(330):s=r.random();cv2.circle(b,(int(r.random()*W*16),int(r.random()*H*16)),int((.7+1.7*s*s*s)*16*U),tuple(int(90+165*s) for _ in 'abc'),-1,cv2.LINE_AA,4)
    return b.astype(np.float32)
SKY=_sky();CY=.42
def gtex():
    if 'g' not in X._G:
        a=cv2.imread(MD._f('bmng.jpg')).astype(np.float32);et=cv2.cvtColor(cv2.imread(MD._f('etopo1.jpg')),6).astype(np.float32);sea=np.clip((a[...,0]-a[...,2]-2)/16,0,1)[...,None]*(a.max(2)<130)[...,None];s=np.array([112,70,18],np.float32)*(.55+.75*et[...,None]/160);X._G['g']=np.clip(a*1.28*(1-sea)+s*sea+4,0,255).astype(np.uint8)
    return X._G['g']
def globe2(lon,lat,R,q=1):
    tx=gtex();w_,h_=W//q,H//q;r=R*U/q;y,x=np.mgrid[0:h_,0:w_].astype(np.float32);x=(x-w_/2)/r;y=(h_*CY-y)/r;r2=x*x+y*y;z=np.sqrt(np.clip(1-r2,0,1));la,lo=math.radians(lat),math.radians(lon);Y=y*cos(la)+z*sin(la);Z=-y*sin(la)+z*cos(la);LO=np.arctan2(x,Z)+lo;LA=np.arcsin(np.clip(Y,-1,1));hh,ww=tx.shape[:2]
    c=cv2.remap(tx,((LO/tau+.5)%1*ww).astype(np.float32),((.5-LA/pi)*hh).astype(np.float32),cv2.INTER_CUBIC if q==1 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP).astype(np.float32);l=np.clip(x*-.35+y*.35+z*.87,0,1)[...,None];rim=np.clip(1-z,0,1)[...,None]**3
    c=c*(l*1.15+.12)+rim*np.array([235,190,60],np.float32)*(l*.9+.15);n=np.sqrt(r2);a=np.clip((1-n)*r+.5,0,1)[...,None];bg=SKY if q==1 else cv2.resize(SKY,(w_,h_));halo=np.clip(1-(n-1)/.30,0,1)[...,None]**2.6*(n[...,None]>=.985);bg=bg+halo*np.array([215,190,60],np.float32)*.8;return np.clip(c*a+bg*(1-a),0,255).astype(np.uint8)
def gpx(G):
    lon,lat,R=G;b,o=math.radians(lat),math.radians(lon)
    def f(a):
        a=np.asarray(a,float);la=2*np.arctan(np.exp(np.radians(-a[:,1])))-pi/2;lo=np.radians(a[:,0])-o;x=np.cos(la)*np.sin(lo);y=np.sin(la)*cos(b)-np.cos(la)*sin(b)*np.cos(lo);z=np.sin(la)*sin(b)+np.cos(la)*cos(b)*np.cos(lo);n=np.maximum(np.hypot(x,y),1e-6);k=np.where(z<0,1/n,1.);return np.c_[W/2+x*k*R*U,H*CY-y*k*R*U]
    return f
def gp(G,lon,lat):
    p=gpx(G)(np.array([[lon,-merc(lat)]]))[0];b,a,o=math.radians(G[1]),math.radians(lat),math.radians(lon-G[0]);return p[0]/U,p[1]/U,sin(a)*sin(b)+cos(a)*cos(b)*cos(o)>0
RING=lambda la:np.array([(x,-merc(la)) for x in np.linspace(0,360,181)])
ease=lambda t,a,b:1-(1-cl((t-a)/(b-a)))**3
def gcam(t):
    lon=-30+320*ease(t,4.95,7.6)-360;lat=8.+6*ss(t,5,7);R=math.exp(math.log(1150)*(1-ease(t,4.95,5.7))+math.log(300)*ease(t,4.95,5.7));R+=70*ss(t,6.6,8.2)
    k=snap(t,8.25,9.15,2.4);lat+=(-60-lat)*k;R+=(545-R)*k;lon-=9*k*ss(t,9,11.2);k=ss(t,10.1,10.7);R-=95*k
    k=snap(t,11.05,12.1,2.4);lat+=(50-lat)*k;R+=(285-R)*k;lon+=(-95-lon)*k;k=snap(t,12.15,13.35,2.2);lat+=(68-lat)*k;R+=(530-R)*k;lon+=(-32-lon)*k;lon+=9*ss(t,13.2,14.9);k=ss(t,14.62,14.98)**2;R*=1+2.2*k;lat-=20*k;return lon,lat,R
# ---------- flat camera
F1=Film([(-1,-1,24,47,46,0,0),(.72,1.35,-10,45,92,0,.03),(1.35,1.95,-42,45,172,0,0),(4.85,5.25,-32,30,420,0,.05)],hits=[(2.86,22)])
F3=Film([(-1,-1,-30,20,330,0,0),(14.8,15.35,-43,53,215,.08,0),(17.85,18.9,-52,69,152,.08,.03),(20.35,20.85,-32,38,178,.05,0),(25.75,26.35,2,62,96,.05,.02),(26.75,28.55,128,40,82,.05,.02),(28.72,29.25,137.5,37.6,27,0,0),(29.95,30.6,138.9,39.9,14.5,0,-.02),(34.45,35.0,140.2,40.7,8.6,0,.03),(36.2,37.0,140.80,40.80,1.12,.12,-.03),(38.75,39.15,140.76,40.83,.75,.12,-.03)],hits=[(29.0,18),(35.0,14),(37.05,14)])
F9=Film([(-1,-1,140.76,40.86,.62,.05,0),(43.45,44.35,140.83,40.70,.98,.10,.05)],hits=[(44.4,14)])
F11=Film([(-1,-1,139.2,38.4,6,0,0),(50.75,51.15,138.3,38.6,17,0,0),(51.2,51.7,136.5,38.4,24,0,0),(52.3,53.4,118,52,64,.08,.03),(55.2,56.1,133,44,50,.08,-.02),(56.9,57.8,135.6,39.8,18.5,0,-.03),(61.0,61.6,138.6,38.8,15,.10,.03),(64.4,65.1,138.4,38.9,18,.05,-.02),(67.9,68.8,131,43,52,.05,0)],hits=[(51.0,18),(68.85,20)])
# ---------- drawing helpers
def face(g,x,y,s,t,mood,i):
    """round shiny eyes, blush and a small mouth. mood: smile / wow / grumpy"""
    if s<3:return
    bl=1-cl(1-abs((t*1.0+h(i)*2.3)%2.1-.1)/.09);lx=2.6*sin(t*1.3+i)
    with g.at(x,y,s/50,.03*sin(t*2.2+i)):
        for d in(-1,1):
            with g.at(d*27,0):
                g.c.save();g.c.scale(1,max(.08,bl)*(1.12 if mood=='wow' else .62 if mood=='grumpy' else 1));g.circ(0,0,21);g.ink((1,1,1),(.08,.08,.12),4);g.circ(lx,1 if mood!='wow' else -6,14);g.ink((.12,.13,.22),None);g.circ(lx-5,-5 if mood!='wow' else -12,5);g.ink((1,1,1),None);g.c.restore()
                if mood=='grumpy':g.poly([(-d*20,-9),(d*22,-24)],0);g.ink(None,(.08,.08,.12),8)
            g.circ(d*50,20,9);g.ink((1,.45,.5),None,a=.45)
        c=g.c;c.new_path();c.set_line_cap(1)
        if mood=='wow':c.save();c.translate(0,38);c.scale(.8,1.1);c.arc(0,0,11,0,tau);c.restore();g.ink((.45,.08,.12),(.08,.08,.12),4)
        elif mood=='smile':c.arc(0,20,17,.15*pi,.85*pi);g.ink(None,(.08,.08,.12),6)
        else:c.arc(0,46,15,1.15*pi,1.85*pi);g.ink(None,(.08,.08,.12),6)
def pops(g,txt,x,y,z,T,t0,col=(1,1,1),glow=None,f='Montserrat',gap=.035,al=.5,a=1,lw=.0,r=0,rad=1):
    """letters jump in one after another"""
    w=g.width(txt,z,f)
    with g.at(x-w*al,y,1,r):
        if glow and rad:
            q=cl((T-t0)/.25)*a;G=C.RadialGradient(w/2,-z*.35,1,w/2,-z*.35,w*.72);G.add_color_stop_rgba(0,*glow,.75*q);G.add_color_stop_rgba(.5,*glow,.32*q);G.add_color_stop_rgba(1,*glow,0);c=g.c;c.save();c.translate(0,-z*.35);c.scale(1,min(1,2.1*z/w+.25));c.translate(0,z*.35);c.set_source(G);c.arc(w/2,-z*.35,w*.72,0,tau);c.fill();c.restore()
        u=0
        for i,ch in enumerate(txt):
            c_=col[i] if isinstance(col,list) else col;e=g.width(txt[:i+1],z,f);q=pop(T,t0+i*gap,.3)
            if q>0:
                with g.at((u+e)/2,-z*.36*q+z*.6*(1-min(q,1)),q):
                    if glow:
                        g.c.select_font_face(f,0,1);g.c.set_font_size(z);W1=g.c.text_extents(ch)[4]
                        for k,o in((.24,.12),(.13,.28)):g.c.move_to(-W1/2,z*.36);g.c.text_path(ch);g.c.set_source_rgba(*glow,o*a);g.c.set_line_width(z*k);g.c.stroke()
                    g.text(ch,0,z*.36,z,f,c_,z*lw,a,.35)
            u=e
def arrow(g,P,k,lw=6,a=1,col=(1,1,1)):
    if k<=0:return
    B=lambda u:tuple((1-u)**2*P[0][i]+2*u*(1-u)*P[1][i]+u*u*P[2][i] for i in(0,1));Q=[B(k*i/20) for i in range(21)];g.c.set_line_cap(1);g.poly(Q,0);g.ink(None,(0,0,0),lw+4,.3*a);g.poly(Q,0);g.ink(None,col,lw,a);an=math.atan2(Q[-1][1]-Q[-3][1],Q[-1][0]-Q[-3][0]);x,y=Q[-1]
    g.poly([(x+cos(an+d)*lw*4,y+sin(an+d)*lw*4) for d in(2.6,)]+[(x,y)]+[(x+cos(an-2.6)*lw*4,y+sin(an-2.6)*lw*4)],0);g.ink(None,col,lw,a)
def flake(g,x,y,s,r=0,a=1,col=(1,1,1)):
    with g.at(x,y,s,r):
        g.c.set_line_cap(1)
        for i in range(6):
            with g.at(0,0,1,i*pi/3):g.poly([(0,0),(0,-20)],0);g.ink(None,col,4,a);g.poly([(-6,-19),(0,-12),(6,-19)],0);g.ink(None,col,3.4,a)
def cloud(g,x,y,s,t,i=0,sn=True):
    with g.at(x+3*sin(t*2+i),y,s):
        for col,dy in(((.72,.82,.94),4),((1,1,1),0)):
            for a,b,r in((-26,0,17),(-6,-14,23),(20,-6,19),(34,4,13),(-38,6,12)):g.circ(a,b+dy,r);g.ink(col,None)
            g.rr(-48,-4+dy,94,22,11);g.ink(col,None)
        if sn:
            for j in range(5):k=(t*.7+j*.37+h(i,j)*.4)%1;flake(g,-32+j*16,26+34*k,.30,t*2+j,sin(pi*k)**.5)
def snowtag(g,x,y,m,ft,T,t0,tx,ty,i,q=1,s=1.):
    k=pop(T,t0,.4)*q
    if k<=.01:return
    e=ss(T,t0+.1,t0+.4)*q;x2,y2=x+(tx-x)*e,y+(ty-y)*e;g.poly([(x,y+16),(x2,y2)],0);g.ink(None,(1,1,1),3,.7*q);g.circ(x2,y2,6);g.ink((1,1,1),(.1,.3,.6),3,q)
    with g.at(x,y,k*s):cloud(g,-58,-18,.72,T,i);w=g.text(m,0,0,42,col=YEL,lw=3.5,al=0);g.text(ft,w/2,29,22,lw=2.6)
def badge(g,x,y,r,col,kind,t,q=1):
    if q<=.01:return
    with g.at(x,y,q*r/100):
        G=C.RadialGradient(0,0,60,0,0,190);G.add_color_stop_rgba(0,*col,.75);G.add_color_stop_rgba(1,*col,0);g.c.set_source(G);g.c.arc(0,0,190,0,tau);g.c.fill();g.circ(0,0,100);G=C.LinearGradient(0,-100,0,100);G.add_color_stop_rgba(0,*(min(1,c*1.1+.08) for c in col),.92);G.add_color_stop_rgba(1,*(c*.55 for c in col),.92);g.c.set_source(G);g.c.fill_preserve();g.ink(None,(1,1,1),6)
        if kind=='snow':cloud(g,2,-14,1.15,t)
        elif kind=='drop':
            c=g.c
            for s,cc in((1.,(1,1,1)),):c.new_path();c.move_to(0,-62);c.curve_to(14,-30,42,-6,42,22);c.arc(0,22,42,0,pi);c.curve_to(-42,-6,-14,-30,0,-62);g.ink(cc,None)
            c.arc(0,20,28,.55*pi,.95*pi);g.ink(None,(.45,.75,1),7)
        else:
            g.rr(-17,-68,34,100,17);g.ink((1,1,1),None);g.circ(0,42,29);g.ink((1,1,1),None);g.circ(0,42,20);g.ink((.12,.5,1),None);lv=8*sin(t*3);g.rr(-8,-8+lv,16,52-lv,7);g.ink((.12,.5,1),None)
            for i in range(4):g.poly([(26,-58+i*20),(44 if i%2==0 else 37,-58+i*20)],0);g.ink(None,(1,1,1),6)
def snowfall(g,t,n=70,a=1,wind=60,seed=0,big=4,speed=420):
    for i in range(n+big):
        z=.35+.65*h(i,seed+1) if i<n else 1.8+1.6*h(i,seed+1);y=(h(i,seed+2)*2050+t*speed*z)%2050-60;x=(h(i,seed+3)*1200+t*wind*z*2+22*sin(t*1.6+i))%1200-60;r=(2+4.6*z) if i<n else 13*z
        if i<n:g.circ(x,y,r);g.ink((1,1,1),None,a=a*(.35+.5*z))
        else:G=C.RadialGradient(x,y,0,x,y,r);G.add_color_stop_rgba(0,1,1,1,.42*a);G.add_color_stop_rgba(1,1,1,1,0);g.c.set_source(G);g.c.arc(x,y,r,0,tau);g.c.fill()
def gust(g,px,t,t0,t1,path,n=26,sp=4.5,seed=0,sz=1.):
    """wind ribbons that run along a lon/lat path"""
    P=np.array(LL(path));d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];d/=d[-1];nn=np.r_[P[1:]-P[:-1],[P[-1]-P[-2]]];nn/=np.hypot(*nn.T)[:,None]
    for i in range(n):
        b=t0+h(i,seed)*(t1-t0-.9);k=(t-b)/(1.1+.5*h(i,seed+1))
        if not 0<k<1.25:continue
        off=(h(i,seed+2)-.5)*2*sp;u=np.linspace(max(0,k-.24),min(1,k),16)
        if u[-1]-u[0]<.01:continue
        c=np.c_[np.interp(u,d,P[:,0]),np.interp(u,d,P[:,1])];N=np.c_[np.interp(u,d,-nn[:,1]),np.interp(u,d,nn[:,0])];wv=np.sin(u*11+i)*sp*.10;Q=px(c+N*(off+wv)[:,None])/U;a=.92*min(1,k*6)*min(1,(1.25-k)*5);T=np.gradient(Q,axis=0);T/=np.hypot(*T.T)[:,None]+1e-6;w=np.sin(np.linspace(0,pi,16))**.8*7*sz
        L=Q+np.c_[-T[:,1],T[:,0]]*w[:,None];M=Q-np.c_[-T[:,1],T[:,0]]*w[:,None];g.poly([*map(tuple,L),*map(tuple,M[::-1])]);g.ink((1,1,1),None,a=a)
        if i%3==0:
            x,y=Q[-1];an=math.atan2(T[-1][1],T[-1][0]);s=1 if i%2 else -1;g.c.new_path();[g.c.line_to(x+cos(an)*0+sum(0 for _ in())+26*sz*(sin(th)*cos(an)+s*(1-cos(th))*sin(an))*(1-th/9),y+26*sz*(sin(th)*sin(an)-s*(1-cos(th))*cos(an))*(1-th/9)) for th in np.linspace(0,4.9,18)];g.c.set_line_cap(1);g.ink(None,(1,1,1),5*sz,a)
def lab(g,px,lon,lat,txt,z,q,dx=0,dy=0,sub=None):
    x,y=px(np.array([[lon,-merc(lat)]]))[0]/U;g.tag(x+dx,y+dy,txt,z,q,(.05,.07,.12),sub=sub)
def dark(im,k):return cv2.convertScaleAbs(im,alpha=1-k) if k>0 else im
def soft(im,k):
    if k<=0:return im
    b=cv2.resize(cv2.GaussianBlur(cv2.resize(im,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),3.4*U+.4),(W,H),interpolation=cv2.INTER_CUBIC);return cv2.addWeighted(im,1-k,b,k,0)
from scenes import *
import scenes;scenes.bind(globals())
LBL=dict(USA=(-100,40,0,0),Canada=(-108,57,0,0),Greenland=(-41,72,0,0),Iceland=(-19,64.8,-20,46),Norway=(9,61.5,-46,44),Sweden=(15.5,63,42,-34),Finland=(26,63,52,20),Russia=(60,61,0,0))
GLB=dict(USA=(-150,66),Canada=(-105,63),Greenland=(-41,73),Iceland=(-18.5,64.5),Norway=(8.5,60.5),Sweden=(16.5,65.5),Finland=(27.5,67.5),Russia=(85,68))
DAT=[('USA','2.3 m','(7.6 ft)',-121,77,-146,67.5),('Canada','5.5 m','(18.2 ft)',-100,82.6,-92,72),('Greenland','3 m','(9.8 ft)',-52,84.6,-41,78),('Iceland','1.3 m','(4.3 ft)',-56,56.5,-19,65),('Norway','3.7 m','(12.1 ft)',-22,46,13,66),('Sweden','3.3 m','(10.7 ft)',-22,76.5,18.5,67.6),('Finland','1.9 m','(6.2 ft)',8,82,26.5,68),('Russia','1.8 m','(5.9 ft)',14,71.5,44,67)]
ARC8=list(LBL)
def f_open(t):
    v,im=cam_ground(F1,t);E=[];FC=[]
    pl=dict(Estonia=(.0,None),Poland=(.02,(19.5,52,1.6)),Turkey=(.05,(35,39,2.2)),Latvia=(.06,None),Ukraine=(.10,(31.5,49,2.0)),Sweden=(.12,(15.5,62.5,1.5)),Norway=(.30,(9.5,61.3,1.1)),Finland=(.36,(26.5,64,1.4)),Iceland=(.7,(-18.7,65,1.2)),Greenland=(.95,(-42,71.5,4.6)),Russia=(1.0,(62,61,3.6)),Canada=(1.15,(-101,57.5,4.4)),Argentina=(1.3,(-65.5,-37,2.8)),Antarctica=(1.5,(18,-77.5,5.2)))
    for n,(a,f) in pl.items():
        E.append((CT[n],rgb(PAL[n]),(.78 if n!='Antarctica' else .25)*cl((t-a)/.12),1-ss(t,a+.10,a+.5)))
    im=fills(im,v.px,E);im=drop_caps(im,v,t,2.42);im=grade(im,1.12,1.06,-4);im=soft(im,.0);b,sf,g=pen(cv2.multiply(im,VIG,scale=1/255))
    mood='smile' if t<2.3 else 'wow' if t<2.85 else 'grumpy'
    for i,(n,(a,f)) in enumerate(pl.items()):
        if f:x,y=v.p(f[0],f[1]);k=1080/v.w;s=cl(f[2]*k*1.35,17,120);jig=(1+.16*exp(-(t-2.85)*8)*sin((t-2.85)*40)) if t>2.85 else 1;y+=(.25*s if t>2.85 else 0);face(g,x,y+(s*(1.0 if n=='Greenland' else .35)*ss(t,2.45,2.8) if n in('Canada','Greenland') else 0),s*pop(t,a+.2,.4)*jig,t,mood,i)
    q=1-ss(t,4.85,5.05)
    if q>0:pops(g,'most SNOW?',540,985,118,t,1.95,(1,1,1),ICE,a=q)
    for i in range(70):  # powder thrown up by the landing
        p=t-2.78-h(i)*.18
        if 0<p<.8:x,y=v.p(*[(-100,60),(-42,72),(20,62),(60,64),(-65,-31),(30,-73)][i%6]);an=h(i,1)*tau;d=260*h(i,2)*(1-exp(-5*p));g.circ(x+cos(an)*d*1.5,y+sin(an)*d*.6+190*p*p,3+7*h(i,3)*(1-p));g.ink((1,1,1),None,a=.8*(1-p/.8))
    snowfall(g,t,60,cl((t-.6)*2),30,1,3);sf.flush();return b
def f_globe(t):
    k=abs(gcam(t)[2]-gcam(t-1/FPS)[2])+abs(gcam(t)[0]-gcam(t-1/FPS)[0])*4+abs(gcam(t)[1]-gcam(t-1/FPS)[1])*5;im=smear(lambda u,q:globe2(*gcam(u),q),t,int(cl(k/5,4,9))) if k>13 else globe2(*gcam(t));G=gcam(t);px=gpx(G);cx=lambda la:gp(G,G[0],la)
    if t>8.7 and t<12:
        a=ss(t,8.75,9.2)*(1-ss(t,11.3,11.7));im=fills(im,px,[(CT['Antarctica'],(.88,.96,1),.86*a,0)],0)
    if t>11.5:
        a=1-ss(t,14.75,14.95);im=fills(im,px,[(CT[n],rgb(PAL[n]),.80*a*cl((t-12.0-i*.11)/.1),1-ss(t,12.1+i*.11,12.55+i*.11)) for i,n in enumerate(ARC8)])
    caps=[(66.56,6.25,8.75),(-66.56,7.05,8.75)] if t<9 else [(-66.56,8.7,11.7),(66.56,11.6,15)]
    for la,a,z in caps:
        q=ss(t,a,a+.3)*(1-ss(t,z-.3,z))
        if q<=0:continue
        pts=px(RING(la));m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.round(cv2.convexHull(pts.astype(np.float32))[:,0]*16).astype(np.int32)],255,cv2.LINE_AA,4);edge=t<8.8;s=cv2.resize(cv2.GaussianBlur(cv2.resize(m,(W//4,H//4)),(0,0),6*U+1),(W,H));col=(235,225,30) if edge else (190,120,40)
        im=cv2.add(im,cv2.merge([cv2.convertScaleAbs(cv2.max(s,m) if edge else m,alpha=c/255*q*(1. if edge else .38)) for c in col]))
    b,sf,g=pen(cv2.multiply(im,VIG,scale=1/255))
    if t>8.7:
        la=-66.56 if t<11.6 else 66.56;q=(ss(t,8.9,9.3)*(1-ss(t,11.35,11.7))) if t<11.7 else ss(t,11.75,12.2)*(1-ss(t,14.8,15));o=math.radians(G[0]);bb=math.radians(G[1]);la_=math.radians(la);seg=[]
        for x in np.linspace(0,360,181):
            X_,Y_,ok=gp(G,x,la);seg.append((X_,Y_) if ok else None)
        for A,B in zip(seg,seg[1:]):
            if A and B:g.poly([A,B],0);g.ink(None,(1,1,1),5,q)
    for la,a,txt,dy,sx in((66.56,6.3,'Arctic Circle',-150,1),(-66.56,7.05,'Antarctic Circle',165,-1)):
        q=1-ss(t,8.25,8.45)
        if t>a and q>0:x,y,_=gp(G,G[0],la);n=len(txt.split()[0]);pops(g,txt,560,y+dy,62,t,a,[YEL]*n+[(1,1,1)]*20,a=q,lw=.03);arrow(g,[(600,y+dy+(26 if sx>0 else -62)),(590,y+dy*.45),(548,y+(-14 if sx>0 else 14))],ss(t,a+.25,a+.6)*q,6,q)
    if 9.2<t<11.75:
        x,y,_=gp(G,0,-89.5);z=G[2]/545;q=vis(t,9.25,11.7);g.tag(x,y,'Antarctica',44*z,q,(.05,.07,.12))
        if t>10.55:
            k=pop(t,10.55,.35)*(1-ss(t,11.4,11.7))
            with g.at(x,y,k*z*1.25):
                GG=C.RadialGradient(0,0,70,0,0,240);GG.add_color_stop_rgba(0,1,.05,.2,.75);GG.add_color_stop_rgba(1,1,.05,.2,0);g.c.set_source(GG);g.c.arc(0,0,240,0,tau);g.c.fill();g.circ(0,0,112);g.ink(None,(1,.12,.25),30);g.circ(0,0,112);g.ink(None,(1,1,1),18);g.poly([(-78,-78),(78,78)],0);g.ink(None,(1,.12,.25),30);g.poly([(-78,-78),(78,78)],0);g.ink(None,(1,1,1),18)
    if t>12.1:
        for i,n in enumerate(ARC8):
            x,y,ok=gp(G,*GLB[n]);d=dict(Iceland=(-75,52),Norway=(20,92),Sweden=(66,14),Finland=(84,-34)).get(n,(0,0));ok and g.tag(x+d[0]*G[2]/530,y+d[1]*G[2]/530,n,30+14*cl((G[2]-300)/230),vis(t,12.15+i*.11,14.95,.3),(.05,.07,.12))
        n=min(8,int((t-12.15)/.11)+1);q=1-ss(t,14.6,14.8);q>0 and g.slam(str(n),540,190,230,t,12.15,14.8,YEL)
    if 11.9<t<14.8 and 0:pass
    sf.flush();return b
def arctic(im,g,v,q):
    a,b=v.p(-185,66.56),v.p(195,66.56);c,d=v.p(195,84),v.p(-185,84);g.poly([a,b,c,d]);g.ink((.8,1,1),None,a=.20*q);g.poly([a,b],0);g.ink(None,(1,1,1),5,.9*q)
def f_flat(t):
    v,im=cam_ground(F3,t);on=1-ss(t,20.35,20.6)
    if on>0:im=fills(im,v.px,[(CT[n],rgb(PAL[n]),.70*on,0) for n in ARC8],lw=2.2)
    sb=ss(t,20.45,20.8)*(1-ss(t,25.75,26.1));im=soft(im,sb)
    if t>28.85:
        a=1-ss(t,36.35,36.85);w=1-ss(t,29.0,29.45);A=[(JP,rgb('f0a01e'),.80*a,w)];p=1-ss(t,34.4,34.7)
        if t>30.05 and p>0:A+=[(PF[n],rgb(c),.88*p*cl((t-30.1-i*.09)/.1),1-ss(t,30.2+i*.09,30.75+i*.09)) for i,(n,c) in enumerate((('Hokkaido','ff8a1f'),('Aomori','a8d62c'),('Akita','f6cf2b'),('Yamagata','59b8c9'),('Niigata','f2542d')))]
        im=fills(im,v.px,A)
    if t>36.7:
        a=ss(t,37.0,37.5);z=v.M@np.array([[2/MP[4][0][2],0,MP[4][0][0]],[0,2/MP[4][0][2],MP[4][0][1]],[0,0,1]]);u=cv2.warpPerspective(URB,z,(W,H));m=v.p(140.745,40.82);yy,xx=np.mgrid[0:H//8,0:W//8].astype(np.float32);d=np.hypot(xx*8/U-m[0],(yy*8/U-m[1])*1.35)*v.w/1080;u=cv2.multiply(u,cv2.resize((np.clip(1.6-d/.10,0,1)*255).astype(np.uint8),(W,H)),scale=1/255);s1=cv2.resize(cv2.GaussianBlur(cv2.resize(u,(W//8,H//8),interpolation=cv2.INTER_AREA),(0,0),8*U+1),(W,H));s2=cv2.resize(cv2.GaussianBlur(cv2.resize(u,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),2.5*U+.5),(W,H));pu=.9+.1*sin(t*5);im=dark(im,.22*a);im=cv2.add(im,cv2.merge([cv2.convertScaleAbs(cv2.add(cv2.addWeighted(s1,1.2,s2,.75,0),cv2.convertScaleAbs(u,alpha=.35)),alpha=k*a*pu) for k in(1.,.86,.42)]))
    im=grade(im,1.12,1.06,-4);b,sf,g=pen(cv2.multiply(im,VIG,scale=1/255));aq=1-ss(t,28.4,28.8);aq>0 and arctic(im,g,v,aq*(1-.4*sb))
    if t<20.7:
        for i,n in enumerate(ARC8):lo,la,dx,dy=LBL[n];lab(g,v.px,lo,la,n,24,vis(t,15.0+i*.03,20.5),dx,dy)
        gr=178/v.w
        for i,(n,m,ft,lo,la,tx,ty) in enumerate(DAT):x,y=v.p(lo,min(la,83.9));y-=max(0,la-83.9)*30;hid=1-ss(t,17.75,18.0)*(1-ss(y,330,420));snowtag(g,x+30,y,m,ft,t,15.45+i*.13,*v.p(tx,ty),i,(1-ss(t,20.3,20.5))*hid,1.28*(215/178*gr)**.4)
        if t>17.85:
            n=int(182*ss(t,17.95,19.3));q=1-ss(t,20.35,20.6);k=pop(t,17.85,.45)*q
            with g.at(540,235,k,-.02):w1=g.width(f'{min(n,180)}+',150,'Montserrat');w2=g.width(' days',92,'Montserrat');g.text(f'{min(n,180)}+',-(w1+w2)/2,50,150,col=YEL,lw=7,al=0);g.text(' days',-(w1+w2)/2+w1,50,92,lw=6,al=0)
    if 20.4<t<26.4:
        o=ss(t,25.75,26.3);Z=1+1.9*o;e2=snap(t,23.55,24.1,2.4);e1=snap(t,21.6,22.15,2.4);q=1-ss(t,26.05,26.35);cx,cy=540,890
        P=lambda x,y=0:(cx+(x-0)*Z,cy+y*Z+o*300)
        r=(230*(1-ss(t,20.55,21.0))+118);a=pop(t,20.45,.4)*q;x3=255*e1+95*e2;badge(g,*P(x3),(r-20*e2-0*e1)*Z,(.86,.12,.22),'snow',t,a)
        if t>21.6:badge(g,*P(-255*e1*(1-e2)+0*e2,0),(118-20*e2)*Z,(.10,.45,.95),'temp',t,pop(t,21.6,.4)*q)
        if t>21.85:
            nq=pop(t,21.85,.35)*q
            with g.at(*P(172*e2),nq*Z*(1-.18*e2)):
                for y in(-18,18):g.rr(-40,y-10,80,20,4);g.ink((1,1,1),None)
                s=1-ss(t,23.6,23.8);s>0 and (g.poly([(26,-52),(-26,52)],0),g.ink(None,(.95,.08,.12),24,s))
        if t>23.55:
            badge(g,*P(-600+255*e2),98*Z,(.72,.72,.10),'drop',t,pop(t,23.6,.4)*q)
            with g.at(*P(-172),pop(t,23.85,.35)*q*Z):g.rr(-36,-10,72,20,4);g.ink((1,1,1),None);g.rr(-10,-36,20,72,4);g.ink((1,1,1),None)
    if 26.7<t<29.1:
        A=np.array(LL([(8,66.5),(22,52),(45,43),(75,40),(105,39),(125,38.6),(137.0,38.0)]));u=np.linspace(0,1,120);k0=np.linspace(0,1,7);C1=np.c_[np.interp(u,k0,A[:,0]),np.interp(u,k0,A[:,1])];ker=np.ones(17)/17;C1=np.c_[[np.convolve(np.pad(C1[:,j],8,'edge'),ker,'valid') for j in(0,1)]].T;k=ss(t,26.8,28.6);ta=ss(t,28.5,29.0);u1=np.linspace(ta*k,max(k,.02),60);Q=v.px(np.c_[np.interp(u1,u,C1[:,0]),np.interp(u1,u,C1[:,1])])/U
        if ta<.97:
            tt=np.gradient(Q,axis=0);tt/=np.hypot(*tt.T)[:,None]+1e-6;nn=np.c_[-tt[:,1],tt[:,0]];w=np.linspace(4,17,60)[:,None];e=Q[-1]
            for dx,col,al in((8,(0,0,0),.35),(0,(1,1,1),1)):g.poly([tuple(p+[0,dx]) for p in np.r_[Q+nn*w,(Q-nn*w)[::-1]]]);g.ink(col,None,a=al);g.poly([tuple(e+[0,dx]+nn[-1]*44-tt[-1]*6),tuple(e+[0,dx]+tt[-1]*78),tuple(e+[0,dx]-nn[-1]*44-tt[-1]*6)]);g.ink(col,None,a=al)
    if 29<t<30.6:lab(g,v.px,137.6,36.9,'Japan',62,vis(t,29.05,30.35),0,0)
    if 30.1<t<34.8:
        for i,(n,lo,la,ax,ay) in enumerate((('Hokkaido',143.2,43.5,60,-190),('Aomori',141.2,40.75,175,20),('Akita',140.6,39.75,190,20),('Yamagata',140.2,38.5,200,20),('Niigata',139.2,37.5,170,90))):
            x,y=v.p(lo,la);q=vis(t,30.3+i*.09,34.55);g.poly([(x,y),(x+(ax-60)*q,y+(ay-12)*q)],0);g.ink(None,(1,1,1),3,.8*min(q,1));g.circ(x,y,6*q);g.ink((1,1,1),None);g.text(n,x+ax-60,y+ay,42*q+.1,lw=4,al=0 if i else .3)
        x,y=v.p(139.9,38.3);snowtag(g,250,y-90,'5 m','(16.4 ft)',t,31.35,x,y,1,1-ss(t,34.4,34.6),1.7);x,y=v.p(140.85,40.66);snowtag(g,300,y-190,'17 m','(55 ft)',t,32.2,x,y,2,1-ss(t,34.4,34.6),1.7)
    if 34.6<t<37.1:
        x,y=v.p(140.745,40.822);q=1-ss(t,36.85,37.05);g.pulse(x,y,t,34.95,2,150,(1,.15,.15),36.95);g.circ(x,y,15);g.ink((1,1,1),(.95,.1,.15),9,q);g.text('Aomori',x+20,y-60,72*pop(t,34.9,.35)*q+.1,lw=6)
    if t>36.4:snowfall(g,t,60,ss(t,36.4,37),40,2,4)
    if t>37.0:x,y=v.p(140.75,40.91);k=min(1.35,1.02/v.w)**.8;pops(g,'the SNOWIEST',x,y-60*k,92*k,t,37.05,(1,1,1),ICE,r=-.04);pops(g,'city',x+150*k,y+36*k,92*k,t,37.6,(1,1,1),ICE,r=-.04,rad=0);x1,y1=v.p(140.75,40.835);arrow(g,[(x+30*k,y+20*k),(x-20*k,y+50*k),(x1,y1-12)],ss(t,37.75,38.1),7)
    sf.flush();return b
def f_1996(t):
    v,im=cam_ground(F9,t);im=grade(im,1.1,1.04,-3);b,sf,g=pen(cv2.multiply(im,VIG,scale=1/255));x,y=v.p(140.76,40.895);q=1-ss(t,43.9,44.2);pops(g,'1996',x,y,150*min(1.1,.62/v.w+.05),t,42.72,(1,1,1),(.5,.7,1),f='DejaVu Serif',r=-.05,a=q)
    if t>44.1:
        x,y=v.p(140.885,40.655);k=pop(t,44.35,.45)
        for i in range(2):p=cl((t-44.35-i*.18)/.8);0<p<1 and (g.circ(x,y,40+190*p),g.ink(None,(1,1,1),40*(1-p)+2,1-p))
        with g.at(x,y,k*1.5):
            g.poly([(-92,42),(-52,-22),(-34,-2),(4,-66),(44,-8),(58,-26),(96,42)]);g.ink((.10,.52,.50),(1,1,1),5);g.poly([(4,-66),(44,-8),(58,-26),(96,42),(30,42)]);g.ink((.05,.38,.40),None);g.poly([(4,-66),(-20,-26),(-6,-32),(4,-18),(16,-32),(28,-28)]);g.ink((1,1,1),None);g.poly([(-52,-22),(-68,4),(-56,0),(-46,8),(-38,-6)]);g.ink((1,1,1),None)
        if t>45.0:
            L=560*pop(t,45.1,.55);an=-.55*(1-ss(t,45.1,45.5))*cos(9*(t-45.1))*exp(-2*(t-45.1))+.0;bx,by=x-110,y+40
            with g.at(bx,by,1,-.10+an):
                g.rr(-52+8,-L+10,104,L,10);g.ink((0,0,0),None,a=.4);g.rr(-52,-L,104,L,10);g.ink((1,.80,.06),(.35,.24,0),4);sn=cl((t-45.4)/.9);g.rr(-52,-L*sn*.985,34,L*sn*.985,6);g.ink((.93,.98,1),None,a=.95)
                for i in range(1,25):
                    yy=-L*i/25;g.poly([(52,yy),(52-(44 if i%6==0 else 22),yy)],0);g.ink(None,(.2,.14,0),4 if i%6==0 else 2.6);i%6==0 and L>300 and g.text(str(i),-8,yy+11,30,col=(.2,.14,0),sh=0)
            n=24*ss(t,45.4,46.15);q=pop(t,45.4,.4);xx,yy=x+20,y-430;w=g.text(f'{n:.0f}',xx,yy,112*q+.1,col=YEL,lw=7,al=0);g.text('meters',xx+w+16,yy,62*q+.1,lw=5,al=0);g.text('(78 feet)',xx+4,yy+66,52*pop(t,45.75,.35)+.1,lw=5,al=0)
        t>46.2 and snowfall(g,t,50,ss(t,46.2,47),30,5,2)
    sf.flush();return b
SEA=[(129.6,35.4),(129.8,37.3),(128.4,39),(130.1,41.6),(132.3,42.9),(135.4,43.9),(138,46),(140.4,48.2),(141.6,46.6),(141.2,43.6),(139.7,42.4),(139.8,40.6),(139.4,38.8),(137.6,37.5),(136.3,36.4),(134,35.7),(132.3,35.3),(130.8,34.4)]
WP=[(96,66),(108,60),(120,53),(130,46),(138,40.5),(143,37)];q_=np.random.default_rng(4);DR=[(132.2+6.8*q_.random(),37.6+5.2*q_.random()) for _ in range(20)];SPN=[(141.0,41.2),(140.9,40.7),(140.75,40.3),(140.7,39.9),(140.65,39.5),(140.5,39.0),(140.3,38.6),(140.0,38.2),(139.7,37.8),(139.4,37.4),(139.0,37.1),(138.6,36.9),(138.2,36.8),(137.8,36.6),(137.5,36.4),(140.4,40.0),(140.2,39.2),(139.8,38.4),(139.0,37.4),(138.3,36.4)]
DR=[(132.6+i%5*1.45+q_.random()*.7-.25*(i//5),42.1-(i//5)*1.35+q_.random()*.6) for i in range(20)];SPN=[(a-.25+.7*q_.random(),b-.15+.4*q_.random()) for a,b in SPN]
def f_geo(t):
    v,im=cam_ground(F11,t);px=v.px;ja=(.80*(1-ss(t,57,57.6))) if t<62 else .85*ss(t,67.9,68.3)
    if t<57.7 or t>67.9:im=fills(im,px,[(JP,rgb('f0a01e'),ja,(1-ss(t,68,68.6)) if t>67 else 0)])
    if 53.2<t<56.6:
        m=soft_poly(px,LL([(60,82),(60,58),(95,56),(125,60),(150,66),(150,82)]),110);im=tint(im,m,(255,190,90),.55*ss(t,53.3,53.9)*(1-ss(t,55.6,56.5)))
    sa=ss(t,57.3,58.2)*(1-ss(t,61.1,61.7))
    if sa>0:m=soft_poly(px,LL(SEA),26);im=tint(im,m,(96,40,225),sa*(.80+.05*sin(t*3)))
    ma=ss(t,61.1,61.6)*(1-ss(t,65.6,66.4))
    if ma>0:
        x0,y0,r=CAP['mt_g'];rise=16*U*pop(t,61.2,.5);M=v.M@np.array([[1/r,0,x0],[0,1/r,y0],[0,0,1]]);m=cv2.warpPerspective(CAP['mt'],M,(W,H));m=cv2.GaussianBlur(m,(0,0),.8*U+.3);m=cv2.convertScaleAbs(cv2.subtract(m,70),alpha=2.4);up=np.roll(m,-int(rise),0);side=m.copy();st=max(1,int(2*U))
        for i in range(0,int(rise),st):side=cv2.max(side,np.roll(m,-i,0))
        k=side.astype(np.float32)/255*ma;im=cv2.blendLinear(np.full_like(im,0)+np.array([12,24,110],np.uint8),im,k,1-k);ed=cv2.Sobel(cv2.GaussianBlur(up,(0,0),3*U+.5),5,1,1,ksize=3);y=cv2.convertScaleAbs(np.roll(cv2.cvtColor(im,6),0),alpha=.4,beta=150);lum=cv2.convertScaleAbs(cv2.cvtColor(ground2(v,2),6),alpha=1.25,beta=70);lum=np.roll(cv2.resize(lum,(W,H)),-int(rise),0);k=up.astype(np.float32)/255*ma;im=cv2.blendLinear(cv2.merge([cv2.convertScaleAbs(lum,alpha=c) for c in(.10,.36,1.25)]),im,k,1-k)
        sc=ss(t,64.6,65.6)
        if sc>0:k=up.astype(np.float32)/255*sc*.9*ma;im=cv2.blendLinear(np.full_like(im,250),im,k,1-k)
    wh=ss(t,65.4,67.0)*(1-ss(t,68.2,69.2)*.5)
    if wh>0:x0,y0,r=CAP['mt_g'];m=cv2.warpPerspective(CAP['mt'],v.M@np.array([[1/r,0,x0],[0,1/r,y0],[0,0,1]]),(W,H));k=cv2.GaussianBlur(m,(0,0),1.5*U+.5).astype(np.float32)/255*.92*wh;im=cv2.blendLinear(np.full_like(im,248),im,k,1-k)
    im=grade(im,1.12,1.06,-4)
    if t>65.6:im=clouds(im,t,al=.34*ss(t,65.6,66.8),v=90)
    b,sf,g=pen(cv2.multiply(im,VIG,scale=1/255))
    if 51.35<t<53.5:x,y=v.p(135.2,39.1);pops(g,'Geography',x+90,y,128*min(1.05,24/v.w+.08),t,51.45,(1,1,1),ICE,r=-.02,a=1-ss(t,53.0,53.3))
    if 53.0<t<57.6:
        x,y=v.p(104,62.5);lab(g,px,108,58,'SIBERIA',56,vis(t,54.75,56.0))
        x,y=v.p(100,71);q=vis(t,53.55,55.3);badge(g,cl(x+110,150,930),max(y,330),84,(.10,.45,.95),'temp',t,q)
        gust(g,px,t,52.95,57.9,WP,46,13,0,1.1)
    if 56.6<t<61.6:gust(g,px,t,56.6,61.9,[(128,45.5),(132,42.8),(136,40.3),(140.5,37.8)],34,3.8,7,1.3)
    if 58.3<t<61.2:
        x,y=v.p(134.6,40.3);q=1-ss(t,59.5,59.8) if t>59.5 else 1;q*=ss(t,58.35,58.7)
        if q>0:g.text('Sea of Japan',x,y,64,a=q,lw=2);g.text('(East Sea)',x,y+58,44,a=q,lw=2)
        for i in range(7):p=(t*.8+h(i))%1;xx,yy=v.p(131.5+i*1.0,37.6+3*h(i,2));g.c.set_line_cap(1);g.poly([(xx+12*sin(j*.9+t*5),yy-60*p-j*9) for j in range(8)],0);g.ink(None,(1,.75,.7),5,.5*sin(pi*p)*sa)
    if t>59.6 and t<67.6:
        for i in range(20):
            a=DR[i];c=SPN[i];west=(c[0]-1.1,c[1]+.35);q=pop(t,59.65+i*.045,.35);k1=ss(t,61.0+h(i)*.4,62.3+h(i)*.3);k2=ss(t,62.75+h(i,1)*.25,63.75+h(i,1)*.25);bx,by=v.p(*a);wx,wy=v.p(*west);cx,cy=v.p(*c);x=bx+(wx-bx)*k1+(cx-wx)*k2;y=by+(wy-by)*k1+(cy-wy)*k2-46*sin(pi*k2)-18*k2+7*sin(t*3+i);f=ss(t,63.75+h(i,2)*.2,64.25+h(i,2)*.2);s=(.75+.6*h(i,3))*q
            if t>66:p=t-66-h(i)*.7;(p>0) and (y:=y+260*p*p);s*=1-ss(t,66.6,67.4)
            if f<1:
                with g.at(x,y,s*(1-f),.25*sin(t*2+i)):c_=g.c;c_.new_path();c_.move_to(0,-34);c_.curve_to(8,-14,23,-2,23,13);c_.arc(0,13,23,0,pi);c_.curve_to(-23,-2,-8,-14,0,-34);g.ink((.22,.66,1),(1,1,1),3);g.circ(-8,14,5);g.ink((1,1,1),None,a=.8)
            if f>0:flake(g,x,y,s*f*1.45,t*1.2+i,1,(.15,.45,.85));flake(g,x,y,s*f*1.3,t*1.2+i)
        if 62.7<t<64.3:
            for i in range(4):x,y=v.p(140.1-i*.55,40.5-i*1.05);k=(t*1.3+i*.2)%1;q=vis(t,62.75,64.2);g.poly([(x-70,y+30-60*k),(x-46,y-60*k),(x-22,y+30-60*k)],0);g.ink(None,(1,1,1),10,(1-k)*q)
    if t>63.6:snowfall(g,t,int(40+110*ss(t,65.5,67)),ss(t,65.3,66.6)*.95,60,8,8,520)
    if t>68.4:
        x,y=v.p(143,52.5);pops(g,'the SNOWIEST',560,y-20,108,t,68.5,(1,1,1),ICE,r=.02);pops(g,'country',700,y+88,108,t,69.2,(1,1,1),ICE,r=.02,rad=0);x1,y1=v.p(141.8,44.6);arrow(g,[(520,y+70),(x1-70,y+130),(x1-4,y1-20)],ss(t,69.3,69.75),8)
    sf.flush();return b
def raw(t):
    if t<4.98:return f_open(t)
    if t<14.92:
        b=f_globe(t)
        if t<5.22:k=ss(t,4.98,5.22);b=cv2.addWeighted(f_open(t),1-k,b,k,0)
        return b
    if t<39.13:
        b=f_flat(t)
        if t<15.12:k=ss(t,14.92,15.12);b=cv2.addWeighted(f_globe(t),1-k,b,k,0)
        return b
    if t<42.42:return f_city(t)
    if t<47.98:
        b=f_1996(t)
        if t<42.75:
            k=ss(t,42.42,42.75);a=f_city(t);x0=int(W*(1.25-1.5*k));m=np.clip((np.arange(W)[None]-x0+np.linspace(-.12,.12,H)[:,None]*W)/(W*.12),0,1).astype(np.float32);b=cv2.blendLinear(b,a,m,1-m)
        return b
    if t<50.82:return f_tower(t)
    return f_geo(t)
FL=[2.86,10.55,47.98,50.82,39.13]
def frame(tv):
    t=warp(tv);b=raw(t);f=max([.55*(1-(t-a)/.16) for a in FL if 0<=t-a<.16] or [0]);b=np.ascontiguousarray(b);sf=C.ImageSurface.create_for_data(memoryview(b).cast('B'),C.FORMAT_ARGB32,W,H,W*4);c=C.Context(sf);c.scale(U,U);c.set_line_join(1);tv<DUR-.25 and captions(Pen(c),tv,CH,1400);sf.flush();return finish(b,f,.10 if 39.13<t<42.5 or 47.98<=t<50.82 else .5)
if __name__=='__main__':film_cli(frame,DUR)
