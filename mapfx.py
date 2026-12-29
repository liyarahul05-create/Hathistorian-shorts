"""map-story engine: every value is a pure function of t, so frames render in any order and on any number of processes."""
import os,sys,json,math,subprocess,cv2,numpy as np,cairocffi as C
from math import sin,cos,pi,exp
import mapdata as MD
WORK=MD.WORK;HQ=int(os.environ.get('HQ','1080'));W,H={480:(480,854),720:(720,1280),1080:(1080,1920),2160:(2160,3840)}[HQ];U=W/1080;FPS=int(os.environ.get('FPS','30'));tau=2*pi;cv2.setNumThreads(1);INK=(.06,.07,.10)
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
def ss(t,a,b):x=cl((t-a)/(b-a));return x*x*(3-2*x)
def snap(t,a,b,p=3.6):  # slow, violent middle, soft landing: the camera ease
    x=cl((t-a)/(b-a));return .5*(2*x)**p if x<.5 else 1-.5*(2-2*x)**p
def pop(t,a,d=.38):  # overshoot in
    x=cl((t-a)/d);return 0. if x<=0 else 1+2.4*(x-1)**3+1.4*(x-1)**2
def vis(t,a,b,d=.38):return pop(t,a,d)*(1-ss(t,b-.18,b))
def h(i,k=0):x=sin(i*127.1+k*311.7)*43758.5453;return x-math.floor(x)
merc=lambda a:math.degrees(math.log(math.tan(pi/4+math.radians(a)/2)));imerc=lambda m:math.degrees(2*math.atan(math.exp(math.radians(m)))-pi/2)
MAPS=[]
def use_maps(*names):
    """coarse to fine; a finer map fades in when the camera is close enough"""
    for i,n in enumerate(names):g=json.load(open(f'{WORK}/maps/{n}.json'));MAPS.append((g,[np.load(f'{WORK}/maps/{n}{k}.npy',mmap_mode='r') for k in(0,1,2)]))
class Film:
    """cam keys: (t0,t1,lon,lat,width_deg,tilt,roll). hits: (time,strength) shake + zoom punch"""
    def __init__(s,cam,hits=()):s.cam_=cam;s.hits=hits
    def cam(s,t):
        v=None;l=0
        for a,b,lo,la,w,ti,r in s.cam_:
            if v is None:v=(lo,la,w,ti,r);l=b;continue
            if t<a:break
            k=snap(t,a,b) if b-a<1.3 else ss(t,a,b);w2=math.exp(math.log(v[2])*(1-k)+math.log(w)*k);kp=(w2-v[2])/(w-v[2]) if max(w/v[2],v[2]/w)>2.2 else k
            v=(v[0]+(lo-v[0])*kp,imerc(merc(v[1])+(merc(la)-merc(v[1]))*kp),w2,v[3]*(1-k)+ti*k,v[4]*(1-k)+r*k);l=b
        q=max(0,t-l);push=1-.15*(1-exp(-q*.7));orb=.07*(1-exp(-q*.5))*(-1 if v[4]>0 else 1);sx=sy=0;z=1
        for a,m in s.hits:
            q=t-a
            if 0<=q<.42:e=m*(1-q/.42)**2;sx+=e*sin(q*92);sy+=e*cos(q*78);z*=1-(.07*(1-q/.35)**2 if q<.35 and m>=26 else 0)
        return v[0],v[1],v[2]*push*z,v[3]+.02*sin(t*.8),v[4]+orb+.008*sin(t*1.3),sx*U,sy*U
class View:
    F=2025.*U
    def __init__(s,c):
        lo,la,w,ti,r,sx,sy=c;s.w=w;s.lon,s.lat=lo,la;s.S=S=W/w;cx,cy=lo,-merc(la);co,si=cos(r)*S,sin(r)*S;s.A=np.array([[co,-si,-co*cx+si*cy],[si,co,-si*cx-co*cy],[0,0,1.]]);s.ct,s.st=cos(ti),sin(ti)/s.F;s.T=(W*.5+sx,H*.40+sy)
        s.M=np.array([[1,0,s.T[0]],[0,1,s.T[1]],[0,0,1.]])@np.array([[1,0,0],[0,s.ct,0],[0,-s.st,1.]])@s.A
    def px(s,a):
        x=np.asarray(a,float)@s.A[:2,:2].T+s.A[:2,2];L=8000*U;x[:,0]=np.clip(x[:,0],-L,L);x[:,1]=np.clip(x[:,1],-13000*U,1900*U);d=1-x[:,1]*s.st;return np.c_[x[:,0]/d+s.T[0],x[:,1]*s.ct/d+s.T[1]]
    def p(s,lon,lat):q=s.px([[lon,-merc(lat)]])[0];return q[0]/U,q[1]/U
def ground(v,q=1):
    im=None;w_,h_=W//q,H//q;Q=np.diag([1/q,1/q,1.]);S=v.S/q;g8=max(1,round(W/270))
    for n,((lx,ty,R,w,hh),lv) in enumerate(MAPS):
        lo=0 if n==0 else MAPS[n-1][0][2]*1.15*max(1,U/1.4)/1
        if v.S<lo:break
        k=0
        while k<2 and R/2**(k+1)>=S*.95:k+=1
        r=R/2**k;M=Q@v.M@np.array([[1/r,0,lx],[0,1/r,ty],[0,0,1]]);a=cv2.warpPerspective(lv[k],M,(w_,h_),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        if im is None:im=a;continue
        e=.05;pq=v.px(np.array([[lx+w/R*x,ty+hh/R*y] for x,y in((e,e),(1-e,e),(1-e,1-e),(e,1-e))]));m=np.zeros((H//g8,W//g8),np.uint8);cv2.fillPoly(m,[np.round(pq/g8).astype(np.int32)],255);z=min(max(3,int(w/R*.08*v.S/g8))|1,151);m=cv2.resize(cv2.blur(m,(z,z)),(w_,h_)).astype(np.float32)*(cl((v.S-lo)/(lo*.35))/255);im=cv2.blendLinear(a,im,m,1-m)
    return im
_gx,_gy=np.meshgrid(np.linspace(-1,1,W//4,dtype=np.float32),np.linspace(-1,1,H//4,dtype=np.float32));VIG=cv2.resize(cv2.merge([np.clip(255*(1.03-.42*(_gx**2*.6+_gy**2)**1.2),0,255).astype(np.uint8)]*3),(W,H))
_r=np.random.default_rng(3);_n=np.zeros((512,512),np.float32)
for _k in range(2,8):_n+=cv2.resize(np.pad(_r.standard_normal((2**_k,2**_k)).astype(np.float32),((0,1),(0,1)),'wrap'),(512,512),interpolation=cv2.INTER_CUBIC)/1.7**_k
NOISE=(_n-_n.min())/np.ptp(_n);CLOUD=(np.clip((_n-.1)*1.6,0,1)*255).astype(np.uint8)
def clouds(im,t,dx=0,dy=0,sc=1.6,al=.25,v=30):
    q=8;k=sc*W/q/270;M=np.array([[k,0,(dx*U/q+t*v*U/2)%(512*k)-512*k],[0,k,(dy*U/q)%(512*k)-512*k]]);c=cv2.convertScaleAbs(cv2.warpAffine(CLOUD,M,(W//q+1,H//q+1),borderMode=cv2.BORDER_WRAP),alpha=al);return cv2.add(im,cv2.merge([cv2.resize(c,(W,H),interpolation=cv2.INTER_CUBIC)]*3))
def grade(im,sat=1.18,con=1.10,lift=-8):y=cv2.cvtColor(cv2.cvtColor(im,6),8);return cv2.addWeighted(im,sat*con,y,(1-sat)*con,lift)
def mono(im,k,tint=(.72,.92,1.06)):  # history look
    if k<=0:return im
    y=cv2.cvtColor(im,6);return cv2.addWeighted(im,1-k,cv2.merge([cv2.convertScaleAbs(y,alpha=a) for a in tint]),k,0)
def ink(v,t,t0,dur,origin,seed=0):
    """organic wipe: colour spreads like ink from a lon/lat"""
    k=cl((t-t0)/dur)
    if k>=1:return None
    ox,oy=v.p(*origin);y,x=np.mgrid[0:H//4,0:W//4].astype(np.float32);d=np.hypot(x*4/U-ox,y*4/U-oy)/1500;n=cv2.resize(np.roll(NOISE,seed*97,0),(W//4,H//4));e=(1-(1-k)**2.2)*1.55-d-(n-.5)*.42;return cv2.resize(np.clip(e*14,0,1).astype(np.float32),(W,H))
def slab(im,v,R,col,t=0,lift=0,al=.62,mask=None,hatch=.12,glow=1.,edge=(255,255,255)):
    """a country rises out of the map as a 3D block: shadow, side walls, tinted relief, hatching, neon rim. lift in design px"""
    P=[np.round(v.px(r)*16).astype(np.int32) for r in R];up=int(lift*U);m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,P,255,cv2.LINE_AA,4)
    if not m.any():return im
    k=1. if mask is None else mask
    if up>1:
        sh=cv2.blur(cv2.resize(m,(W//4,H//4)),(int(up*.35)|1,)*2);sh=cv2.resize(np.roll(np.roll(sh,int(up*.10),1),int(up*.14),0),(W,H)).astype(np.float32)/255*.62*(k if mask is None else 1);im=cv2.blendLinear(np.zeros_like(im),im,sh,1-sh)
        wall=np.zeros((H,W),np.uint8);st=max(1,up//14)
        for i in range(0,up,st):cv2.fillPoly(wall,[q-[0,i*16] for q in P],int(70+110*i/up),cv2.LINE_AA,4)
        w=(wall>0).astype(np.float32);w=w if mask is None else w*mask;c=cv2.merge([cv2.convertScaleAbs(wall,alpha=x/255*.72) for x in col]);im=cv2.blendLinear(c,im,w,1-w);top=np.zeros((H,W),np.uint8);P=[q-[0,up*16] for q in P];cv2.fillPoly(top,P,255,cv2.LINE_AA,4)
    else:top=m
    f=top.astype(np.float32)/255*(al if up<=1 else max(al,.86));f=f if mask is None else f*mask;y=cv2.cvtColor(im,6) if up<=1 else np.full((H,W),118,np.uint8)
    if up>1:y=cv2.addWeighted(cv2.warpAffine(cv2.cvtColor(ground(v),6),np.float32([[1,0,0],[0,1,-up]]),(W,H)),.75,y,.45,0)
    tex=cv2.merge([cv2.add(cv2.convertScaleAbs(y,alpha=c/255*.95),int(c*.36)) for c in col])
    if hatch:
        yy,xx=np.ogrid[0:H,0:W];z=((xx+yy+int(t*36*U))%max(6,int(26*U))<max(2,int(9*U))).astype(np.uint8)*int(255*hatch);tex=cv2.add(tex,cv2.merge([z]*3))
    im=cv2.blendLinear(tex,im,f,1-f)
    if glow:
        e=np.zeros((H,W),np.uint8);cv2.polylines(e,P,True,255,max(1,round(3.2*U)),cv2.LINE_AA,4)
        if mask is not None:e=(e*mask).astype(np.uint8)
        g=cv2.resize(cv2.GaussianBlur(cv2.resize(e,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),4*U+1),(W,H));im=cv2.add(im,cv2.merge([cv2.convertScaleAbs(g,alpha=c/255*2.1*glow) for c in col]));im=cv2.add(im,cv2.merge([cv2.convertScaleAbs(e,alpha=c/255*glow) for c in edge]))
    return im
_G={}
def globe(lon,lat,R,t=0,sun=(-.45,.35,.82),cy=.42,stars=True,q=1):
    """photo globe from space. R px radius (design). Matches the flat map when R=180/pi*width_px_per_deg/cos(lat)"""
    if 'tx' not in _G:_G['tx']=cv2.imread(MD._f('bmng.jpg'))
    tx=_G['tx'];w_,h_=W//q,H//q;r=R*U/q;y,x=np.mgrid[0:h_,0:w_].astype(np.float32);x=(x-w_/2)/r;y=(h_*cy-y)/r;r2=x*x+y*y;z=np.sqrt(np.clip(1-r2,0,1));la,lo=math.radians(lat),math.radians(lon);Y=y*cos(la)+z*sin(la);Z=-y*sin(la)+z*cos(la);LO=np.arctan2(x,Z)+lo;LA=np.arcsin(np.clip(Y,-1,1));hh,ww=tx.shape[:2]
    c=cv2.remap(tx,((LO/tau+.5)%1*ww).astype(np.float32),((.5-LA/pi)*hh).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP).astype(np.float32);l=np.clip(x*sun[0]+y*sun[1]+z*sun[2],0,1)[...,None];rim=np.clip(1-z,0,1)[...,None]**3
    c=np.where(c[...,:1]>c[...,2:]*1.25,c*np.array([1.25,1.35,1.0],np.float32)+np.array([22,12,0],np.float32),c*1.25);c=c*(l*1.25+.06)+rim*np.array([255,170,80],np.float32)*(l*.9+.1);n=np.sqrt(r2);a=np.clip((1-n)*r*.5+.5,0,1)[...,None];bg=np.zeros((h_,w_,3),np.float32)+np.array([20,8,6],np.float32)
    if stars:
        s=np.random.default_rng(5);n_=420;bg[(s.random(n_)*h_).astype(int),(s.random(n_)*w_).astype(int)]=(s.random((n_,1))**2*230+25)
    halo=np.clip(1-(n-1)/.16,0,1)[...,None]**2.4*(n[...,None]>=.99)*np.clip(x*sun[0]+y*sun[1]+.65,0,1)[...,None];bg+=halo*np.array([255,165,75],np.float32)*.85;return np.clip(c*a+bg*(1-a),0,255).astype(np.uint8)
def globe_R(v_w,lat):return 180/pi*(1080/v_w)/cos(math.radians(lat))
def smear(fn,t,n=9,shutter=.8,q=None):
    q=q or max(2,round(W/540));acc=None
    for k in range(n):a=fn(t-(1-k/(n-1))*shutter/FPS,q).astype(np.uint16);acc=a if acc is None else acc+a
    return cv2.resize((acc//n).astype(np.uint8),(W,H),interpolation=cv2.INTER_CUBIC)
def camera_ground(film,t):
    a,b=View(film.cam(t)),View(film.cam(t-1/FPS));v=np.hypot(*(np.array(a.p(a.lon,a.lat))-b.p(a.lon,a.lat)))+abs(math.log(a.w/b.w))*900
    return a,(smear(lambda u,q:ground(View(film.cam(u)),q),t,int(cl(v/22,4,13))) if v>16 else ground(a))
# ------------------------------------------------ vector layer
class Pen:
    def __init__(s,c):s.c=c
    class _at:
        def __init__(s,c,x,y,k,r):s.a=(c,x,y,k,r)
        def __enter__(s):c,x,y,k,r=s.a;c.save();c.translate(x,y);c.rotate(r);k=k if abs(k)>1e-3 else 1e-3;c.scale(k,k)
        def __exit__(s,*a):s.a[0].restore()
    def at(s,x,y,k=1,r=0):return Pen._at(s.c,x,y,k,r)
    def ink(s,fill=None,line=INK,lw=5,a=1):
        c=s.c
        if fill is not None:c.set_source_rgba(*fill,a);(c.fill_preserve if line else c.fill)()
        if line:c.set_source_rgba(*line,a);c.set_line_width(lw);c.stroke()
        c.new_path()
    def poly(s,P,close=True):s.c.new_path();[s.c.line_to(*p) for p in P];close and s.c.close_path()
    def circ(s,x,y,r):s.c.new_path();s.c.arc(x,y,max(r,.01),0,tau)
    def rr(s,x,y,w,hh,r):c=s.c;c.new_path();c.arc(x+w-r,y+r,r,-pi/2,0);c.arc(x+w-r,y+hh-r,r,0,pi/2);c.arc(x+r,y+hh-r,r,pi/2,pi);c.arc(x+r,y+r,r,pi,1.5*pi);c.close_path()
    def width(s,t,z,f):s.c.select_font_face(f,0,1);s.c.set_font_size(z);return s.c.text_extents(t)[4]
    def text(s,t,x,y,z,f='Montserrat',col=(1,1,1),lw=0,a=1,sh=.45,al=.5):
        c=s.c;w=s.width(t,z,f);x0=x-w*al
        if sh:c.move_to(x0+z*.03,y+z*.07);c.text_path(t);c.set_source_rgba(0,0,0,sh*a);c.set_line_width(lw+z*.04);c.stroke_preserve();c.fill()
        c.move_to(x0,y);c.text_path(t)
        if lw:c.set_line_join(1);c.set_source_rgba(*INK,a);c.set_line_width(lw*2);c.stroke_preserve()
        c.set_source_rgba(*col,a);c.fill();return w
    def glowtext(s,t,x,y,z,col,f='Anton',a=1,g=(1,.4,.1)):
        c=s.c;w=s.width(t,z,f);c.set_line_join(1)
        for k,q in((.34,.10),(.20,.16),(.10,.30)):c.move_to(x-w/2,y);c.text_path(t);c.set_source_rgba(*g,q*a);c.set_line_width(z*k);c.stroke()
        s.text(t,x,y,z,f,col,z*.035,a)
    def slam(s,t,x,y,z,T,a,b,col=(1,.87,.2),r=0,f='Anton',g=None):
        """headline that falls onto the screen on the spoken word"""
        if not a<=T<b:return
        w=s.width(t,z,f);z=min(z,z*2*min(x-34,1046-x)/max(w,1));q=(1+1.3*(1-ss(T,a,a+.17)))*(1-ss(T,b-.16,b))+.001
        with s.at(x,y,q,r):(s.glowtext(t,0,z*.36,z,col,f,cl((T-a)/.07),g) if g else s.text(t,0,z*.36,z,f,col,z*.065,cl((T-a)/.07)))
    def curve(s,t,P,z,f='Anton',col=(1,1,1),a=1,T=9,t0=0,gap=.03,sp=1.06,lw=.05):
        """letters set along a polyline (design px), dropping in one by one: country and sea names"""
        P=np.array(P,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];W_=[s.width(c,z,f)*sp for c in t];tot=sum(W_);k=min(1,d[-1]/max(tot,1));z*=k;W_=[w*k for w in W_];u=(d[-1]-tot*k)/2
        for i,ch in enumerate(t):
            m=u+W_[i]/2;x,y=np.interp(m,d,P[:,0]),np.interp(m,d,P[:,1]);x2,y2=np.interp(m+4,d,P[:,0]),np.interp(m+4,d,P[:,1]);x1,y1=np.interp(m-4,d,P[:,0]),np.interp(m-4,d,P[:,1]);q=pop(T,t0+i*gap,.35);u+=W_[i]
            if q>0:
                with s.at(x,y,q,math.atan2(y2-y1,x2-x1)):s.text(ch,0,z*.36,z,f,col,z*lw,a)
    def pulse(s,x,y,t,t0,n=3,R=260,col=(1,.25,.2),out=99):
        a=1-ss(t,out-.2,out)
        for i in range(n):
            k=((t-t0)*1.1-i/n)
            if k>0:k%=1;s.circ(x,y,20+R*k**.7);s.ink(None,col,14*(1-k)+2,(1-k)*a)
    def route(s,P,k,col=(1,.85,.3),lw=8,t=0,comet=True,dash=None):
        P=np.array(P,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];L=d[-1]*k;Q=[tuple(p) for p,e in zip(P,d) if e<=L]+[(np.interp(L,d,P[:,0]),np.interp(L,d,P[:,1]))]
        if len(Q)<2:return Q[-1],0
        c=s.c;c.set_line_join(1);c.set_line_cap(1)
        for w,a in((lw*4.5,.14),(lw*2.3,.28)):s.poly(Q,0);s.ink(None,col,w,a)
        if dash:c.set_dash(dash,-t*110)
        s.poly(Q,0);s.ink(None,(1,1,1),lw);c.set_dash([]);x,y=Q[-1];c.set_line_cap(0)
        if comet:g=C.RadialGradient(x,y,1,x,y,lw*7);g.add_color_stop_rgba(0,1,1,1,1);g.add_color_stop_rgba(.25,*col,.7);g.add_color_stop_rgba(1,*col,0);c.set_source(g);c.arc(x,y,lw*7,0,tau);c.fill()
        return Q[-1],math.atan2(Q[-1][1]-Q[-2][1],Q[-1][0]-Q[-2][0])
    def tag(s,x,y,t_,z=40,q=1,bg=(.05,.06,.10),fg=(1,1,1),r=0,sub=None):
        if q<=.01:return
        with s.at(x,y,q,r):w=max(s.width(t_,z,'Montserrat'),s.width(sub,z*.5,'Montserrat') if sub else 0)+z*1.0;hh=z*(1.55+(.62 if sub else 0));s.rr(-w/2+3,-hh/2+8,w,hh,z*.32);s.ink((0,0,0),None,a=.45);s.rr(-w/2,-hh/2,w,hh,z*.32);s.ink(bg,(1,1,1),3);s.text(t_,0,z*(.36 if not sub else .06),z,col=fg,sh=0);sub and s.text(sub,0,z*.72,z*.48,col=tuple(.75*v+.1 for v in fg),sh=0)
    def photo(s,x,y,surf,cap,q=1,r=-.06,w=420):
        """taped print; surf = cairo surface"""
        if q<=.01:return
        with s.at(x,y,q,r):k=w/surf.get_width();hh=surf.get_height()*k;s.rr(-w/2-12,-hh/2-8,w+48,hh+104,4);s.ink((0,0,0),None,a=.4);s.rr(-w/2-24,-hh/2-24,w+48,hh+104,4);s.ink((.96,.94,.89),None);s.c.save();s.c.translate(-w/2,-hh/2);s.c.scale(k,k);s.c.set_source_surface(surf);s.c.paint();s.c.restore();s.text(cap,0,hh/2+52,36,col=(.12,.11,.1),sh=0);s.poly([(-70,-hh/2-52),(74,-hh/2-44),(70,-hh/2-4),(-74,-hh/2-10)]);s.ink((.93,.86,.62),None,a=.85)
    def bars(s,x,y,w,rows,T,t0,q=1):
        """rows: (label, value 0..1, text, colour)"""
        if q<=.01:return
        with s.at(x,y,q):
            hh=70+150*len(rows);s.rr(-w/2,0,w,hh,30);s.ink((.04,.05,.09),(1,1,1),4,.93)
            for i,(l,v,tx,c_) in enumerate(rows):Y=58+i*150;k=1-(1-cl((T-t0-i*.25)/.7))**3;s.text(l,-w/2+40,Y+22,38,al=0,sh=0);s.rr(-w/2+40,Y+42,w-80,48,12);s.ink((.16,.18,.24),None);bw=max(26,(w-80)*v*k);s.rr(-w/2+40,Y+42,bw,48,12);g=C.LinearGradient(-w/2+40,0,-w/2+40+bw,0);g.add_color_stop_rgb(0,*(u*.6 for u in c_));g.add_color_stop_rgb(1,*c_);s.c.set_source(g);s.c.fill();k>.05 and s.text(tx,w/2-40,Y+22,46,'Anton',c_,al=1,sh=0)
    def shards(s,x,y,t,t0,n=26,cols=((1,1,1),(1,.8,.3)),v=1):
        p=t-t0
        if not 0<p<1.1:return
        for i in range(n):
            a=h(i)*tau;d=(1-exp(-3.4*p))/3.4*(500+1100*h(i,1))*v
            with s.at(x+cos(a)*d,y+sin(a)*d+800*p*p,1-.5*p,p*12*(h(i,2)-.5)+i):z=14+28*h(i,3);s.poly([(-z,-z*.6),(z*.8,-z),(z,z*.5),(-z*.3,z)]);s.ink(cols[i%len(cols)],None,a=cl(1.6-p*1.5))
def pen(im):
    b=cv2.cvtColor(im,cv2.COLOR_BGR2BGRA);b=np.ascontiguousarray(b);sf=C.ImageSurface.create_for_data(memoryview(b).cast('B'),C.FORMAT_ARGB32,W,H,W*4);c=C.Context(sf);c.scale(U,U);c.set_line_join(1);return b,sf,Pen(c)
def captions(g,t,CH,y=1420):
    """CH: [(start,[(word,time),...])...]; the spoken word turns yellow and bounces"""
    i=max([-1]+[k for k,(a,_) in enumerate(CH) if a-.04<=t])
    if i<0:return
    t0,ws=CH[i];z=66;w=[g.width(x,z,'Montserrat') for x,_ in ws];tot=sum(w)+26*(len(w)-1);k=min(1,960/tot);x=-tot/2
    with g.at(540,y,k*(.82+.18*pop(t,t0-.04,.16))):
        for j,(s_,a) in enumerate(ws):
            on=t>=a-.03 and(j+1==len(ws) or t<ws[j+1][1]-.03)
            with g.at(x+w[j]/2,0,1+.09*max(0,1-(t-a)/.18)*on):g.text(s_,0,0,z,col=(1,.86,.15) if on else (1,1,1),lw=8,sh=0)
            x+=w[j]+26
def finish(b,flash=0,bloom=.7):
    if bloom:lo=cv2.GaussianBlur(cv2.subtract(cv2.resize(b,(W//6,H//6),interpolation=cv2.INTER_AREA),(172,172,172,0)),(0,0),5*W/480);b=cv2.add(b,cv2.convertScaleAbs(cv2.resize(lo,(W,H)),alpha=bloom))
    if flash>0:b=cv2.addWeighted(b,1-.65*flash,np.full_like(b,255),.65*flash,0)
    return b
def split(a,b,k,lean=.16,line=8):
    """diagonal split: b slides over the right side. k 0..1"""
    x0=W*(1.25-.75*k);P=np.array([[x0+lean*W*.5,0],[W+9,0],[W+9,H],[x0-lean*W*.5,H]]);m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.round(P*16).astype(np.int32)],255,cv2.LINE_AA,4);w=m.astype(np.float32)/255;o=cv2.blendLinear(b,a,w,1-w);cv2.line(o,tuple(int(v*16) for v in P[0]),tuple(int(v*16) for v in P[3]),(255,255,255),max(2,int(line*U)),cv2.LINE_AA,4);return o
def film_cli(frame,dur):
    """python x.py s t1 t2 ..  -> stills in WORK/st ; python x.py r A B out.mp4 -> frames A..B"""
    if sys.argv[1]=='s':
        os.makedirs(WORK+'/st',exist_ok=True)
        for t in map(float,sys.argv[2:]):cv2.imwrite(f'{WORK}/st/{t:06.2f}.jpg',frame(t)[...,:3],[1,93])
    else:
        a,b,o=int(sys.argv[2]),min(int(sys.argv[3]),int(dur*FPS)),sys.argv[4];p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr0 -s {W}x{H} -r {FPS} -i - -vf format=yuv420p -c:v libx264 -preset faster -crf 20 -maxrate 50M -bufsize 100M -g 60 -threads 1 {o}.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(a,b):p.stdin.write(frame(i/FPS).tobytes())
        p.stdin.close();p.wait()==0 and os.rename(o+'.tmp.mp4',o)
def globe_pt(lon,lat,c_lon,c_lat,R,cy=.42):
    """lon/lat -> design px on globe() and whether it faces the camera"""
    a,b,o=math.radians(lat),math.radians(c_lat),math.radians(lon-c_lon);x=cos(a)*sin(o);y=sin(a)*cos(b)-cos(a)*sin(b)*cos(o);z=sin(a)*sin(b)+cos(a)*cos(b)*cos(o);return 540+x*R,1920*cy-y*R,z>-.02
def great(P,n=40):
    """dense great-circle path through lon/lat stops"""
    v=lambda p:np.array([cos(math.radians(p[1]))*cos(math.radians(p[0])),cos(math.radians(p[1]))*sin(math.radians(p[0])),sin(math.radians(p[1]))]);o=[]
    for a,b in zip(P,P[1:]):
        A,B=v(a),v(b);w=math.acos(cl(float(A@B),-1,1))
        for i in range(n):k=i/n;q=(sin((1-k)*w)*A+sin(k*w)*B)/max(sin(w),1e-6);o.append((math.degrees(math.atan2(q[1],q[0])),math.degrees(math.asin(q[2]))))
    return o+[P[-1]]
