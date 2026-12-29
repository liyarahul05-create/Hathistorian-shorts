"""Why are there two Irelands? every frame is a pure function of t"""
from art import *;import maps as M,mapfx as X
_bl=cv2.blendLinear
def BL(a,b,m,n):return _bl(np.ascontiguousarray(a),np.ascontiguousarray(b),np.asarray(m,np.float32),np.asarray(n,np.float32))
FPS=int(os.environ.get('FPS','60'));RATE=float(os.environ.get('RATE','1.08'));DUR=94.0/RATE;G=M.build_all()
use_maps(*M.SAT);SATM=list(X.MAPS);X.MAPS.clear();use_maps(*M.OLD);OLDM=list(X.MAPS)
FR='Libre Franklin ExtraBold';CO='Cormorant SC';RB='Roboto Medium';YE=(1,1,.05)
RED=(200,16,28);ORA=(178,92,18);GRN=(14,142,20);LIME=(52,226,20);IVO=(240,228,205)
T0,T1=12.36,51.35    # old map between these
# ---------------------------------------------------------------- camera: (start,end,lon,lat,width_deg,tilt,roll)
CAM=[(-1,-1,-22,50,76,0,0),(0,1.55,-7.4,52.6,25,.10,0),(1.95,3.0,-7.3,53.1,13.5,.22,.04),(3.4,4.2,-7.0,53.3,9.6,.28,.05),(4.75,5.6,-6.9,53.75,8.2,.26,-.02),(6.2,6.9,-6.4,54.15,6.6,.26,-.04),(7.1,8.2,-7.0,53.7,14,.18,.0),(8.7,9.4,-7.1,53.9,11,.16,.02),(11.0,12.4,-6.5,53.0,27,.05,0),
(12.42,13.6,-6.8,53.0,21,.10,0),(14.95,15.9,-3.4,51.6,31,.12,.02),(16.2,16.9,-6.6,53.3,12.5,.24,-.05),(18.0,18.5,-7.0,53.4,11.0,.24,-.04),(20.95,22.2,-6.9,52.9,22,.12,.02),(23.95,25.0,-3.8,54.2,34,.06,0),(25.5,26.4,-7.3,53.5,14.5,.22,.02),(27.0,27.6,-7.4,53.6,12.6,.24,-.03),(29.45,30.3,-7.7,53.3,8.3,.26,.02),(31.5,32.1,-7.7,53.1,10.4,.24,.02),(32.95,34.0,-7.0,53.0,22,.10,0),(34.3,35.6,-7.5,53.2,12.5,.22,-.02),(35.9,36.6,-7.6,53.3,10.8,.24,.02),(37.7,38.3,-7.0,53.05,6.2,.28,-.03),(39.05,39.95,-2.2,52.7,9.8,.22,.03),(40.35,40.95,-2.6,52.8,12.5,.18,.02),(41.0,41.75,-7.2,53.0,9.6,.24,-.02),(42.65,43.35,-6.7,53.0,6.6,.28,.02),(45.4,46.7,-4.6,53.1,20,.10,0),(48.6,49.5,-6.2,53.4,13.8,.20,.02),(50.3,50.9,-4.4,53.2,16.5,.16,.02),
(51.36,52.2,-4.2,53.6,27,.05,0),(54.65,55.6,-2.6,53.5,13.5,.18,.02),(59.1,60.3,-4.0,53.4,24,.06,0),(63.2,64.3,-5.9,54.0,14.8,.18,.02),(64.7,65.3,-6.2,54.0,14.0,.18,-.01),(68.75,69.7,-6.9,54.1,8.0,.27,.02),(70.6,71.6,-7.2,53.6,8.0,.27,-.02),(73.8,75.0,-6.6,53.7,17,.10,0),(75.05,75.1,-6.0,53.7,20,.08,0),(76.95,77.8,-6.8,53.5,13.5,.18,.02),(79.35,79.9,-7.3,53.3,9.8,.24,-.02),(80.85,81.25,-7.6,53.25,6.9,.26,.02),(81.65,82.2,-6.75,54.05,7.4,.27,-.03),(83.35,84.4,-5.8,53.9,16,.14,.02),(85.8,86.7,-6.9,53.6,14,.18,-.02),(87.6,88.5,-7.2,53.5,9.4,.24,.02),(89.7,90.7,-4.9,53.5,15.6,.14,0),(91.3,92.0,-7.0,53.6,11.5,.2,.02)]
HITS=[(5.42,8),(9.54,6),(12.36,10),(26.39,16),(28.72,18),(38.95,30),(50.62,16),(52.08,10),(52.95,10),(75.02,22),(77.9,24),(81.15,20),(92.95,20)]
E5=lambda x:x*x*x*(x*(x*6-15)+10)
def cam(t):
    v=None
    for i,(a,b,lo,la,w,ti,r) in enumerate(CAM):
        if v is None:v=(lo,la,w,ti,r);l=b;continue
        if t<a:break
        k=E5(cl((t-a)/(b-a)));w0=v[2]*(1-.016*(a-l) if l>0 else 1);w2=math.exp(math.log(w0)*(1-k)+math.log(w)*k);kp=(w2-w0)/(w-w0) if max(w/w0,w0/w)>2 else k
        v=(v[0]+(lo-v[0])*kp,imerc(merc(v[1])+(merc(la)-merc(v[1]))*kp),w2,v[3]*(1-k)+ti*k,v[4]*(1-k)+r*k);l=b
    q=max(0,t-l) if l>0 else 0;sx=sy=0
    for a,m in HITS:
        d=t-a
        if 0<=d<.45:e=m*(1-d/.45)**2;sx+=e*sin(d*80);sy+=e*cos(d*67)
    return v[0],v[1],v[2]*(1-.016*q),v[3],v[4]+.006*sin(t*.9),sx*U,sy*U
# ---------------------------------------------------------------- territories
def terr(im,v,R,col,rev=None,flash=0,hatch=0,out=IVO,ow=3.2,al=.9,t=0,a=1,inner=.5,sh=1):
    """rev=(lon,lat,k 0..1, radius deg) grows from a point"""
    if a<=.01 or(rev and rev[2]<=0):return im
    P=[v.px(r) for r in R];x0=max(0,int(min(p[:,0].min() for p in P))-30);y0=max(0,int(min(p[:,1].min() for p in P))-30);x1=min(W,int(max(p[:,0].max() for p in P))+40);y1=min(H,int(max(p[:,1].max() for p in P))+40)
    if x1<=x0+4 or y1<=y0+4:return im
    w,hh=x1-x0,y1-y0;I=[np.round((p-[x0,y0])*16).astype(np.int32) for p in P];m=np.zeros((hh,w),np.uint8);cv2.fillPoly(m,I,255,cv2.LINE_AA,4);roi=im[y0:y1,x0:x1]
    k=np.float32(a) if not rev or rev[2]>=1 else None
    if k is None:
        ox,oy=v.p(rev[0],rev[1]);q=4;yy,xx=np.mgrid[0:hh//q+1,0:w//q+1].astype(np.float32);d=np.hypot((xx*q+x0)/U-ox,(yy*q+y0)/U-oy)/(rev[3]*1080/v.w);n=cv2.resize(NOISE,(w//q+1,hh//q+1));k=cv2.resize(np.clip((rev[2]*1.25-d-(n-.5)*.22)*22,0,1),(w,hh))*np.float32(a)
    s=8;ms=cv2.resize(m,(max(1,w//s),max(1,hh//s)),interpolation=cv2.INTER_AREA);bl=cv2.GaussianBlur(ms,(0,0),max(.8,10*U/s))
    if sh:
        S=cv2.resize(bl,(w,hh));S=cv2.warpAffine(S,np.float32([[1,0,7*U],[0,1,8*U]]),(w,hh),borderMode=cv2.BORDER_REPLICATE).astype(np.float32)/255*.5*k*sh;roi=BL(np.zeros_like(roi),roi,S.astype(np.float32),(1-S).astype(np.float32))
    y=cv2.cvtColor(roi,6).astype(np.float32);y=np.clip(.80+(y-cv2.blur(y,(max(3,int(60*U)|1),)*2))/210,.5,1.25)
    e=cv2.resize(bl,(w,hh)).astype(np.float32)/255;y*=(1-inner*.55)+inner*.55*np.clip((e-.45)*2.0,0,1);y*=1.16
    if hatch:
        ax,ay=v.px(np.array([[-8.,-merc(53.)]]))[0];pr=max(7*U,.17*W/v.w);yy,xx=np.ogrid[0:hh,0:w];z=(((xx+x0-ax)+(yy+y0-ay)*.38)%pr)/pr;y*=1-hatch*np.clip((.5-np.abs(z-.5)-.24)*pr*.8,0,1).astype(np.float32)
    c=cv2.merge([np.clip(y*u*(1-flash)+(u*.35+165)*flash,0,255).astype(np.uint8) for u in col[::-1]])
    f=m.astype(np.float32)/255*al*k;roi=BL(c,roi,f,1-f)
    if out is not None:
        o=np.zeros((hh,w),np.uint8);lw=max(1,int(round(ow*U)));cv2.polylines(o,I,True,255,lw,cv2.LINE_AA,4);o=o.astype(np.float32)/255*.92*k*min(1,ow*U/lw+.15);roi=BL(np.full_like(roi,out[::-1]),roi,o,1-o)
    im[y0:y1,x0:x1]=roi;return im
def line(im,v,L,k,col,lw,glow=0,back=0):
    """polyline drawn 0..k"""
    if k<=0:return im
    P=v.px(np.c_[L[:,0],-merc_a(L[:,1])]);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=max(2,int(np.searchsorted(d,d[-1]*k)));Q=[np.round(P[:n]*16).astype(np.int32)]
    if glow:
        e=np.zeros((H//4,W//4),np.uint8);cv2.polylines(e,[q//4 for q in Q],False,255,max(2,int(glow*U/4)),cv2.LINE_AA,4);e=cv2.resize(cv2.GaussianBlur(e,(0,0),glow*U/9+1),(W,H));im=cv2.add(im,cv2.merge([cv2.convertScaleAbs(e,alpha=c/255*1.5) for c in back[::-1]]))
    cv2.polylines(im,Q,False,col[::-1],max(1,int(lw*U)),cv2.LINE_AA,4);return im
merc_a=lambda a:np.degrees(np.log(np.tan(pi/4+np.radians(a)/2)))
K=[('ULI',(224,178,26),(-5.95,54.55),'ULIDIA',1.35),('MUM',(204,118,20),(-9.0,52.2),'MUMHAIN',0),('NUI',(34,142,128),(-7.5,54.85),'NORTHERN|UÍ NÉILL',0),('LEI',(190,30,44),(-6.75,52.85),'LEINSTER',.95),('AIR',(140,26,150),(-6.75,54.2),'AIRGÍALLA',.7),('BRE',(52,72,102),(-7.75,54.1),'BRÉIFNE',.5),('SUI',(50,178,50),(-7.35,53.5),'SOUTHERN|UÍ NÉILL',0),('CON',(190,66,34),(-8.95,53.75),'CONNACHT',0),('OSR',(98,196,50),(-7.4,52.8),'OSRAIGE',1.25)]
K0=34.55
FL=[(-8.3,54.85),(-7.1,54.75),(-9.2,53.85),(-7.9,53.55),(-8.7,52.75),(-7.2,52.75),(-9.5,52.05),(-6.5,53.6)]
SP=[(-7.6,56.0,0),(-10.9,53.5,1),(-5.0,53.1,2),(-8.3,51.1,3)]
def bez(P,k):
    P=np.array(P,float)
    while len(P)>1:P=P[:-1]*(1-k)+P[1:]*k
    return P[0]
RT=[[(6,60.5),(-1,62.5),(-6,59.5),(-7.6,56.0)],[(6,60.5),(-3,63),(-13,58.5),(-10.9,53.5)],[(6,60.5),(-9,62),(-6.5,54.6),(-5.0,53.1)],[(6,60.5),(-9,62.5),(-1.5,54),(-8.3,51.1)]]
def shipk(i,t):
    """0 far .. 1 at Ireland"""
    d=i*.07;return cl(ss(t,24.75+d,26.2+d)-ss(t,27.1+d,27.62+d)+ss(t,27.72+d,28.4+d),0,1)
W_=json.load(open(MD.WORK+'/caps.json'))
def say(g,x,y,words,t,out,z=58,r=0):
    """yellow words popping letter by letter on the spoken word"""
    if t<words[0][1]-.05 or t>out:return
    a=1-ss(t,out-.18,out);tot=g.width(' '.join(w for w,_ in words),z,FR);u=x-tot/2
    for w,at in words:
        ww=g.width(w,z,FR);uu=u
        for i,ch in enumerate(w):
            q=pop(t,at-.05+i*.022,.26);cw=g.width(ch,z,FR)
            if q>0:
                with g.at(uu+cw/2,y+4*sin(t*4+uu*.01),q,r):g.text(ch,0,0,z,FR,YE,0,a,.6)
            uu+=cw
        u+=ww+g.width(' x',z,FR)-g.width('x',z,FR)
def label(g,x,y,s,z,q,r=0,f=FR,col=(.96,.93,.88),sh=.45,a=1):
    if q<=.01 or z*q<3:return
    L=s.split('|')
    with g.at(x,y,q,r):
        for i,l in enumerate(L):g.text(l,0,z*.36+(i-(len(L)-1)/2)*z*.95,z,f,col,0,a,sh)
def caption(g,t):
    for a,b,s,it in W_:
        if a-.08<=t<b-.08:
            q=ss(t,a-.08,a+.03)*(1-ss(t,b-.13,b-.08));c=g.c;z=47;c.save();c.select_font_face(RB,1 if it else 0,0);c.set_font_size(z);w=c.text_extents(s)[4]
            for dx,dy,al,lw in((2,4,.35,9),(1,3,.55,3)):c.move_to(540-w/2+dx,1367+dy);c.text_path(s);c.set_source_rgba(0,0,0,al*q);c.set_line_width(lw);c.stroke_preserve();c.fill()
            c.move_to(540-w/2,1367);c.text_path(s);c.set_source_rgba(1,1,1,q);c.fill();c.restore()
def dot(g,x,y,q,t,t0):
    if q<=0:return
    d=t-t0
    if 0<d<.8:g.circ(x,y,12+d*110);g.ink(None,(1,1,.2),5,1-d/.8)
    g.circ(x,y,13*q);g.ink((1,1,.05),(.35,.3,0),3)
def city(g,v,lo,la,s,t,t0,t1,dx=58,dy=-52):
    q=vis(t,t0,t1)
    if q<=0:return
    x,y=v.p(lo,la);k=ss(t,t0+.05,t0+.35)*(1-ss(t,t1-.2,t1));g.poly([(x,y),(x+dx*.7*k,y+dy*k),(x+(dx+150)*k,y+dy*k)],0);g.ink(None,(1,1,1),2.5,.8)
    if k>.5:g.text(s,x+dx*.8,y+dy-10,52,FR,(.95,.95,.92),0,k,.5,0)
    dot(g,x,y,q,t,t0)
# ---------------------------------------------------------------- film strip rewind
def strip(im,t):
    k=E5(cl((t-11.75)/.45))*(1-E5(cl((t-12.95)/.5)))
    if k<=0:return im
    q=2;w,hh=W//q,H//q;s=cv2.resize(im,(w,hh),interpolation=cv2.INTER_AREA);z=1-.26*k;fw,fh=int(w*z),int(hh*z);f=cv2.resize(s,(fw,fh),interpolation=cv2.INTER_AREA);gap=int(hh*.05);per=fh+gap
    sp=E5(cl((t-12.0)/1.0));off=(sp*4*per);vel=30*sp*(1-sp)*4*per/30/1.0
    o=np.zeros((hh,w,3),np.uint8)+np.array([14,4,10],np.uint8);x0=(w-fw)//2;base=(hh-fh)//2
    for i in range(-2,4):
        y=int(base+((off)%per)+i*per)
        a,b=max(0,y),min(hh,y+fh)
        if b>a:o[a:b,x0:x0+fw]=f[a-y:b-y]
    hs=int(hh*.092);hw=int(w*.062)
    for i in range(-2,14):
        y=int((off*1.0)%hs+i*hs)
        for x in(int(w*.015),w-hw-int(w*.015)):cv2.rectangle(o,(x,y),(x+hw,y+int(hs*.5)),(235,230,240),-1)
    b=int(cl(vel/hh*170,0,hh*.10))
    if b>3:o=cv2.blur(o,(1,b|1))
    yy,xx=np.mgrid[0:hh//8+1,0:w//8+1].astype(np.float32);n=cv2.resize(NOISE,(w//8+1,hh//8+1));L=np.clip(.35+n*.9+.4*np.sin(yy/hh*8*5+t*11),0,1.4)*sin(pi*cl((t-11.75)/1.6));T=cv2.merge([L*150,L*38,L*118]);T=cv2.resize(np.clip(T,0,255).astype(np.uint8),(w,hh));o=cv2.add(cv2.convertScaleAbs(o,alpha=1-.25*k),T)
    o=cv2.resize(o,(W,H),interpolation=cv2.INTER_LINEAR);e=min(1,k*6);return cv2.addWeighted(o,e,im,1-e,0)
RISE=[(-4.2,57.3),(-3.6,56.2),(-2.4,55.1),(-2.0,53.9),(-1.6,53.0),(-1.0,52.3),(-3.4,52.4),(-.6,51.6),(-2.6,51.3),(.6,52.4),(-3.9,55.4),(-1.9,57.3)]
def scene(t):
    v=View(cam(t));old=T0<=t<T1;X.MAPS[:]=OLDM if old else SATM;im=ground(v);PP=1080/v.w;fl=lambda a:max(0,1-abs(t-a-.06)/.28)*.75
    isl,ni,gb,en=G['island'],G['ni'],G['gb'],G['en'];gfx=[]
    # ---------- fills
    if t<T0:
        im=terr(im,v,isl,ORA,(-7.8,53.4,ss(t,.35,.95),3.2),fl(.75)*1.0,ow=2.7,t=t)
        im=terr(im,v,ni,GRN,(-6.7,54.6,ss(t,5.08,5.6),1.6),fl(5.5),t=t,al=.94)
        if t>8.75:im=line(im,v,G['border'],ss(t,8.85,9.7),(255,240,20),5+1.5*max(0,sin(t*7)),7,(90,82,0))
    elif old:
        ek=1-ss(t,21.6,22.3)
        if 15<t<22.4:
            im=terr(im,v,G['celt'],RED,(12,48.5,ss(t,15.0,15.7),20),hatch=.22*ss(t,16.4,16.8),a=ek,out=None);im=terr(im,v,gb,RED,(.8,51.2,ss(t,15.55,16.25),8.5),hatch=.3*ss(t,16.4,16.8),a=ek,ow=2.2)
        if 15<t<24.8:im=terr(im,v,isl,(190,18,34),(-5.6,53.6,ss(t,16.0,16.6),4.5),fl(23.5)*.8,hatch=.32,ow=2.2,a=1-ss(t,24.2,24.75))
        if 31.7<t<47.9:im=terr(im,v,G['norse'],(48,112,170),None,fl(31.95)*.8,inner=.15,out=(225,225,215),ow=1.8,a=ss(t,31.8,32.1))
        if K0<t<48.1:
            for i,(k,c,(lo,la),_,_) in enumerate(K):im=terr(im,v,G[k],c,(lo,la,ss(t,K0+i*.12,K0+i*.12+.4),2.6),fl(K0+.25+i*.12)*.8,out=(225,220,200),ow=1.8,sh=.6)
        if 39<t:
            im=terr(im,v,en,(204,16,30),(-1.2,52.5,ss(t,39.0,39.8),5),out=(20,8,8),ow=3.4)
            im=terr(im,v,isl,(178,16,32),(-6.7,52.9,ss(t,46.75,47.9),4.2),hatch=.36,out=(24,8,8),ow=2.8)
    else:
        W1=(245,225,220)
        if t<75.02:
            im=terr(im,v,gb,RED,ow=3,out=W1);im=terr(im,v,isl,(186,14,28),hatch=.34,out=(110,8,14),ow=2.4)
            if t>63.3:im=terr(im,v,G['ulster'],LIME,(-6.4,54.6,ss(t,63.35,64.5),2.5),fl(64.1)*.8,hatch=.10,out=(120,14,16),ow=2.6)
            if t>73.2:im=line(im,v,BU,ss(t,73.25,74.35),(255,240,190),5+2*sin(t*23),19+5*sin(t*17),(230,80,10))
        else:
            im=terr(im,v,gb,RED,ow=3,out=W1);k=ss(t,77.86,78.35)
            if k<1:im=terr(im,v,isl,RED,ow=2.6,out=(120,10,16))
            if k>0:im=terr(im,v,isl,ORA,(-7.9,53.3,k,3.6),fl(78.1),ow=2.7)
            g1=ss(t,81.75,82.1)*(1-ss(t,85.45,85.8))
            if g1>0:im=terr(im,v,ni,GRN,None,fl(81.9)*.7,a=g1,al=.96,ow=2.6)
            if t>86.4:im=line(im,v,G['border'],ss(t,86.5,87.25),IVO,3.4)
            if t>89.0:im=terr(im,v,ni,RED,(-6.7,54.6,ss(t,89.05,89.55),1.7),fl(89.4),out=W1,ow=2.6)
    if old:im=cv2.convertScaleAbs(im,alpha=1.0)
    # dark spotlight on "go wrong"
    dk=ss(t,74.0,74.75)*(t<75.02)
    if dk>0:
        x,y=v.p(-7,54);yy,xx=np.mgrid[0:H//8+1,0:W//8+1].astype(np.float32);d=np.hypot(xx*8/U-x,yy*8/U-y);f=cv2.resize(np.clip(1-(d-150)/520,0,1)**1.3*.95,(W,H));f=(1-dk)+dk*f;im=BL(im,np.zeros_like(im),f.astype(np.float32),(1-f).astype(np.float32))
    im=strip(im,t);b,sf,g=pen(im);at=lambda lo,la:v.p(lo,la)
    def spr(fn,lo,la,deg,q=1,r=0,dy=0):
        if q>.01:
            x,y=at(lo,la)
            with g.at(x,y+dy,deg*PP/200*q,r):fn()
    # ---------- modern intro
    if t<T0:
        q=1-ss(t,3.3,3.7);x,y=at(-10.3,55.6);z=.125*1080/11*min(1,PP/52)
        if t>.5 and q>0:
            s=PP/60
            label(g,x-60*s,y-110*s,'Island',100*s,pop(t,.62)*q,.07);label(g,x+0*s,y-52*s,'of',54*s,pop(t,.85)*q,.07);label(g,x+70*s,y+14*s,'Ireland',100*s,pop(t,1.05)*q,.07);k=ss(t,.95,1.25);g.poly([(x+120*s,y+62*s),(x+(120+50*k)*s,y+(62+72*k)*s)],0);g.ink(None,(1,1,1),4*s,.9*q)
        if t>2.5 and t<11.95:x,y=at(-7.9,53.15);label(g,x,y,'Ireland',.92*PP,pop(t,2.6,.45),.42-.24*ss(t,4.8,5.8))
        e=min(1,1-ss(t,7.0,7.6));city(g,v,-6.26,53.35,'Dublin',t,3.7,7.5);city(g,v,-5.93,54.6,'Belfast',t,6.58,7.55)
        if 5.2<t<11.95:x,y=at(-6.75,54.62);label(g,x,y,'Northern|Ireland',.47*PP,pop(t,5.3,.4),.12)
        if 9.2<t<11.2:
            A=[(-8.25,54.5,-.8,9.25),(-7.45,54.05,-2.3,9.62),(-6.9,53.95,pi,9.98),(-6.2,54.05,2.5,10.34)];i=max(j for j,a in enumerate(A) if t>=a[3]) if t>=9.25 else -1
            if i>=0:
                lo,la,r,a=A[i];x,y=at(lo,la);n=11*sin(t*15);q=pop(t,a,.22)*(1-ss(t,11.0,11.2))
                with g.at(x,y,q*PP/98*.95,r):g.c.translate(0,-22+n);arrow(g)
    # ---------- stone age, celts
    if 13<t<24.9 and old:
        x0=-7.9
        q=vis(t,14.05,21.95);sl=ss(t,21.2,21.8);spr(lambda:caveman(g,t,.75*vis(t,17.5,20.9,.2)*0+.25*max(0,sin(t*6))*(t<15)),-7.9-1.0*ss(t,15.6,16.2)+.95*sl,52.75,2.75+1.1*(1-ss(t,16.2,16.9)),q*(1-ss(t,21.5,21.85)))
        k=ss(t,15.25,16.45);p=bez([(9,49),(2,50.5),(-2,52.6),(-6.75,52.75)],k);hop=-abs(sin(k*pi*6))*16*(k<1);up=vis(t,16.7,18.0,.25)
        sz=2.75+1.1*(1-ss(t,16.2,16.9))+.5*ss(t,22.0,22.8);spr(lambda:celt(g,t,up,talk(t,16.75,17.95)),p[0]-.75*sl-.25*sl,p[1],sz*(1+.18*max(0,1-abs(t-21.75)/.2)),vis(t,15.2,24.6),0,hop)
        x,y=at(-7.3,55.0);up>0 and say(g,x,y-20,[('Why',16.8),('not',16.98),('stay',17.2),('here?',17.55)],t,18.05,66)
        cq=vis(t,18.05,21.7,.35)
        if cq>0:
            op=ss(t,18.45,18.62);spr(lambda:chest(g,t,op),-7.6,51.85,1.9,cq*(1+.1*max(0,1-abs(t-18.6)/.15)))
            for i,(kd,a) in enumerate((('lang',18.6),('harp',19.37),('home',20.42))):
                q=pop(t,a,.4)
                if q>0:
                    e=ss(t,a,a+.35);k=ss(t,21.0+i*.12,21.5+i*.12);lo=-7.5+(i-1)*1.55;la=55.35+(.35 if i==1 else 0);lo=(-7.5+(lo+7.5)*e)*(1-k)-7.6*k;la=(52.4+(la-52.4)*e)*(1-k)+53.1*k;spr(lambda:badge(g,kd),lo,la,1.9,q*(1-.95*k),0,5*sin(t*3+i))
        if 22.3<t<24.8:
            x,y=at(-12.2,54.9);q=vis(t,22.45,24.7);label(g,x,y,'Gaelic Irish',1.35*PP,q,-.30);k=ss(t,22.8,23.2);x1,y1=at(-10.7,54.25);x2,y2=at(-9.8,53.95);c=g.c;c.new_path();c.move_to(x1,y1);c.line_to(x1+(x2-x1)*k,y1+(y2-y1)*k);g.ink(None,(.95,.92,.86),5,q>0)
            if k>.95 and t<24.55:g.poly([(x2-24,y2-1),(x2,y2),(x2-12,y2-21)],0);g.ink(None,(.95,.92,.86),5)
    # ---------- vikings
    if 24.5<t<34.2 and old:
        for i,(lo,la,_) in enumerate(SP):
            k=shipk(i,t)
            if k>0.001 and t<31.9:
                go=(27.1+i*.07<t<27.72+i*.07);p=bez(RT[i],k);tr=[bez(RT[i],k*j/24) for j in range(25)];vis_=.0<k<.999
                if vis_:g.poly([at(*z) for z in tr],0);g.c.set_line_cap(1);g.ink(None,(1,1,1),3,.6);g.c.set_line_cap(0)
                s=1.5+.8*ss(t,24.9,25.6)*(1-ss(t,25.7,26.4))+.5*ss(t,29.6,30.3);spr(lambda:ship(g,t,i,-1 if go else 1),p[0],p[1],s,min(1,k*12)*(1-ss(t,31.55,31.85)))
        for a,e in((26.4,27.15),(28.72,29.55)):
            if a-.1<t<e+.4:
                for i,(lo,la) in enumerate(FL):spr(lambda:flame(g,t,i),lo,la,1.35*(1+.25*h(i,9)),pop(t,a+i*.035,.25)*(1-ss(t,e+i*.03,e+.3)))
        up=vis(t,30.5,31.6,.25);spr(lambda:viking(g,t,up,talk(t,30.55,31.5)),-7.9,52.35,2.9,vis(t,29.95,31.85));x,y=at(-7.85,54.62);up>0 and say(g,x,y-10,[('Why',30.58),('not',30.74),('stay',30.95),('here?',31.27)],t,31.72,72)
        for i,(lo,la,s,al,dx,dy) in enumerate(((-6.2,53.35,'DUBLIN',0,20,4),(-6.45,52.33,'WEXFORD',0,24,16),(-7.1,52.2,'WATERFORD',.4,30,70),(-8.47,51.88,'CORK',.6,-10,72),(-8.62,52.65,'LIMERICK',1,-24,-26))):
            q=vis(t,32.0+i*.15,33.95)
            if q>0:x,y=at(lo,la);z=.42*PP;m=z/44;g.circ(x,y,7*q);g.ink((.05,.06,.1),None);g.text(s,x+dx*m,y+dy*m,z*min(q,1.1),CO,(.05,.06,.10),0,min(1,q),0,al)
    # ---------- kingdoms
    if K0<t<48 and old:
        o=1-ss(t,46.7,47.1)
        for i,(k,c,(lo,la),s,r) in enumerate(K):
            q=pop(t,K0+.2+i*.12,.35)*o
            if q>0:x,y=at(lo,la);label(g,x,y,s,(.27 if '|' in s else .28 if len(s)>7 else .30)*PP,q,r+v_roll(v),CO,(.06,.05,.05),0)
        PR=[(-7.35,55.0),(-8.6,53.75),(-7.55,53.55),(-8.95,52.2),(-6.65,53.05),(-6.3,54.5)]
        for i,(lo,la) in enumerate(PR):
            for j,s in enumerate((1,-1)):
                keep=(i==4 and j==1);a=35.95+i*.10+j*.05;q=pop(t,a,.28)*(1 if keep else 1-ss(t,37.72+i*.03,38.0+i*.03))
                if keep:q*=(t<38.0)*1
                spr(lambda:knight(g,t,j==0,s,i*1.7+j*2.2),lo-s*.42,la+.04*sin(i),1.5,q)
        # the king who gets kicked out
        if 37.95<t<46.0:
            k=ss(t,38.95,39.85);p=bez([(-6.65+.42,53.05),(-4.8,56.4),(-3.05,52.75)],k);s=1.5+.3*ss(t,38,38.4);q=1*(1-ss(t,45.2,45.6))
            back=E5(cl((t-41.05)/.75));p=p*(1-back)+np.array([-8.0,52.55])*back;hop=-abs(sin(back*pi*4))*20*(0<back<1)
            spr(lambda:knight(g,t,0,-1,0,0 if t>38.9 else .4,cr=ss(t,38.25,38.35)>0),p[0],p[1]+.1,s*(1+.25*max(0,1-abs(t-38.4)/.16)),q,k*tau*2,hop)
            if 38.45<t<39.5:
                r=ss(t,38.75,38.96);x,y=at(-7.9+.95*r,52.95);
                with g.at(x,y,PP/200*1.5*vis(t,38.5,39.45,.2),.9-1.15*r+.4*ss(t,39.0,39.3)):boot(g)
            if 38.95<t<39.4:
                x,y=at(-6.3,53.05);z=(t-38.95)/.45
                for i in range(9):a=i*tau/9;g.poly([(x+cos(a)*(50+90*z),y+sin(a)*(50+90*z)),(x+cos(a)*(80+150*z),y+sin(a)*(80+150*z))],0);g.ink(None,(1,1,.4),8*(1-z)+1)
            hq=vis(t,40.65,41.05,.25);x,y=at(-3.05,53.55)
            if hq>0:label(g,x,y-10,'HELP!',.62*PP,hq,-.08,FR,YE)
        if 39.4<t<46.0:
            back=E5(cl((t-41.05)/.75));p=np.array([-1.3,52.2])*(1-back)+np.array([-6.6,52.05])*back;hop=-abs(sin(back*pi*4))*26*(0<back<1);up=max(vis(t,43.6,46.2,.25),.0);q=vis(t,39.7,45.95,.4)
            if t>45.2:hop-=abs(sin((t-45.2)*9))*18*(t<45.7)
            spr(lambda:king(g,t,up,talk(t,43.62,44.8),-1 if t<41 else 0),p[0],p[1],2.6-.2*back,q,0,hop);x,y=at(-6.7,54.75)
            say(g,x,y-20,[('Why',43.64),('not',43.86),('stay',44.08),('here?',44.49)],t,45.1,72)
            if 42.25<t<42.85:x,y=at(-7.35,54.0);label(g,x,y,'✓',0,0);q=vis(t,42.3,42.85,.25);sgn(g,x,y,q)
    # ---------- angry Ireland throws an egg
    if 48.6<t<51.4 and old:
        q=pop(t,48.98,.35);x,y=at(-8.05,53.35);tr=.0
        if q>0:
            th=ss(t,49.7,50.05)-ss(t,50.2,50.34)
            for s in(-1,1):ax,ay=at(-8.05+s*1.75,53.1);arm_map(g,ax,ay,s,t,th if s<0 else 0,PP/62*q)
            with g.at(x,y,q*PP/62*.80):face(g,t,'angry',(.55 if t>49.5 else 0,.1))
            ax,ay=at(-8.05-1.75,53.1);hx,hy=hand(ax,ay,-1,t,th,PP/62)
            if 49.75<t<50.26:
                with g.at(hx,hy,PP/62*1.3*pop(t,49.75,.2)):egg(g)
            elif 50.26<=t<50.62:
                k=(t-50.26)/.36;a=v.p(-9.9,54.6);e=at(-1.0,52.6)
                with g.at(a[0]+(e[0]-a[0])*k,a[1]+(e[1]-a[1])*k-230*sin(k*pi),PP/62*1.3,k*14):egg(g)
        if t>=50.62:spr(lambda:splat(g,1),-1.0,52.6,2.8,pop(t,50.62,.22))
    # ---------- satellite again: rebellions
    if T1<=t<75.02:
        fs=[(-8.9,52.5,-.5,52.08),(-7.2,52.3,.45,52.42),(-8.0,52.9,-.05,52.95),(-9.1,53.4,-.65,53.2),(-6.7,53.2,.6,53.45),(-8.2,53.7,-.2,53.8)]
        for i,(lo,la,r,a) in enumerate(fs):
            if t>a-.05:spr(lambda:fist(g,SK[i]),lo,la,4.2,vis(t,a,55.0+i*.04,.3),r+.09*sin(t*13+i),0)
        if 52.05<t<53.2:x,y=at(-8,53);z=(t-52.08)/1.0;0<z<1 and (g.circ(x,y,60+z*330),g.ink(None,(1,1,1),9*(1-z),.7*(1-z)))
        q=vis(t,54.75,60.1,.4)
        if q>0:
            th=55.1<t<56.2;spr(lambda:king(g,t,.85*vis(t,58.0,59.9,.3)+(.35 if th else 0),talk(t,56.33,57.95)+talk(t,58.16,59.15),-1.0 if t<57.9 else 0),-1.6,51.8,3.4,q)
            if 55.0<t<56.3:
                x,y=at(-1.3,55.9)
                for i in range(3):q2=vis(t,55.15+i*.28,56.3,.25);g.circ(x-40+i*42,y-6*sin(t*6+i),13*q2);q2>0 and g.ink((1,1,1),(.1,.1,.1),4)
            spr(lambda:bulb(g),-1.6,56.0,2.1,vis(t,58.86,59.95,.35))
        if 60.2<t<64.9:
            for i,(lo,la) in enumerate(RISE):
                a=60.75+i*.10;k=ss(t,a+.75,a+2.5);p=np.array([lo,la])*(1-k)+np.array([-6.7+(h(i)-.5)*1.3,54.45+(h(i,2)-.5)*.6])*k;spr(lambda:person(g),p[0],p[1],3.0-.9*k,pop(t,a,.3)*(1-ss(t,a+2.45,a+2.75)),.10*sin(t*14+i)*(0<k<1),-abs(sin(t*12+i))*9*(0<k<1))
        for i,(kd,a,lo,la) in enumerate((('land',65.17,-10.3,56.1),('crown',65.70,-7.5,56.65),('gift',66.42,-4.7,56.1))):
            q=vis(t,a,69.05,.4)
            if q>0:e=ss(t,a,a+.4);spr(lambda:icon(g,kd),-6.9+(lo+6.9)*e,54.6+(la-54.6)*e,2.9,q*(1+.35*max(0,1-(t-a)/.5)*(t>a)),0,6*sin(t*2.6+i))
        spr(lambda:cross(g,(.86,.58,.12),(.06,.05,.05)),-6.95,54.65,1.15,pop(t,69.88,.4),.05*sin(t*2)+.5*max(0,1-(t-69.88)/.35))
        spr(lambda:cross(g,(.04,.03,.03),(.93,.64,.15)),-8.0,52.95,1.3,pop(t,72.72,.4),.05*sin(t*2+1)-.5*max(0,1-(t-72.72)/.35))
        if 73.2<t<75.02:
            for i in range(26):
                a=73.4+h(i)*1.2;z=(t-a)/.7
                if 0<z<1:p=BU[int(h(i,3)*(len(BU)-1))];x,y=at(*p);g.circ(x+40*(h(i,5)-.5)*z,y-130*z,5*(1-z));g.ink((1,.75,.3),None)
    # ---------- independence
    if t>=75.02:
        q=pop(t,75.2,.35);z=ss(t,77.05,77.7)
        if t<77.75 and q>0:
            x,y=540,640-820*z**1.6
            with g.at(x,y,q*(1+.9*z),-.03*z):g.text('Irish War of Independence',0,0,63,FR,sh=.6);w=g.width('(1919 – 1921)',63,FR);k=pop(t,75.85,.35);k>0 and (g.text('(',-w/2,72,63,FR,al=0),g.text('1919',-w/2+22,72,63,FR,YE,al=0),g.text('–',0,72,63,FR),g.text('1921',w/2-22,72,63,FR,YE,al=1),g.text(')',w/2,72,63,FR,al=1))
        if 77.88<t<78.9:x,y=at(-7.9,53.3);g.shards(x,y,t,77.88,26,((1,.25,.2),(1,.7,.3),(1,1,1)))
        # Ireland's face
        def mouth(a,b,s=16):return (.25+.75*abs(sin(t*s))) if a<t<b else 0
        if 79.4<t<86.0:
            md='angry' if t<83.0 else 'worry';tk=mouth(79.74,80.7)+mouth(80.85,81.6);x,y=at(-8.0,53.2)
            with g.at(x,y,vis(t,79.45,85.75,.35)*PP/98*1.05*(1+.12*max(0,1-abs(t-81.15)/.2)),-.03):face(g,t,md,(.55,.05) if t<82.2 else (.6,-.65),tk)
            x,y=at(-6.75,54.62)
            with g.at(x,y,vis(t,81.85,85.7,.35)*PP/98*.68,-.16):face(g,t,'worry' if t<82.5 else 'calm',(-.5,.5) if t<83.4 else (.6,.1),mouth(81.87,82.4)+mouth(82.6,83.35),r=28,d=34)
        if 83.6<t<86.1:
            for i in range(7):spr(lambda:person(g),-7.75+i*.42,55.25+.12*(i%2),1.3,vis(t,84.0+i*.07,85.85,.3),0,-abs(sin(t*9+i))*5)
            k=ss(t,84.8,85.3);A=[at(*bez([(-5.5,54.8),(-4.2,56.6),(-2.6,54.4)],j/20*k)) for j in range(21)];o=1-ss(t,85.65,85.9)
            if k>0:g.c.set_dash([18,12],-t*90);g.poly(A,0);g.ink(None,(1,1,1),6,o);g.c.set_dash([]);spr(lambda:heart(g),-2.6,54.2,2.6,vis(t,85.25,85.9,.3)*(1+.1*sin(t*16)))
        if t>87.4:
            a=1-ss(t,91.35,91.55);x,y=at(-8.0,53.2);label(g,x,y,'Ireland',.88*PP,pop(t,87.55,.45)*a,.05)
            x,y=at(-6.72,54.62);label(g,x,y,'Northern|Ireland',.43*PP,pop(t,89.2,.4),.08);x,y=at(-1.5,52.6);label(g,x,y,'United|Kingdom',1.05*PP,pop(t,90.62,.4),-.10)
        if t>91.4:
            q=pop(t,91.55,.35);x,y=at(-8.0,53.25);th=ss(t,91.95,92.3)-ss(t,92.5,92.62)
            for s in(-1,1):ax,ay=at(-8.0+s*1.5,53.0);arm_map(g,ax,ay,s,t,th if s<0 else 0,PP/68*q)
            with g.at(x,y,q*PP/68*.82):face(g,t,'angry' if t<93.05 else 'smirk',(.5,-.6))
            ax,ay=at(-9.5,53.0);hx,hy=hand(ax,ay,-1,t,th,PP/68)
            if 91.9<t<92.56:
                with g.at(hx,hy,PP/62*pop(t,91.9,.2)):egg(g)
            elif 92.56<=t<92.95:
                k=(t-92.56)/.39;a=at(-9.6,54.5);e=at(-6.6,54.65)
                with g.at(a[0]+(e[0]-a[0])*k,a[1]+(e[1]-a[1])*k-200*sin(k*pi),PP/62*1.3,k*14):egg(g)
            if t>=92.95:spr(lambda:splat(g,1,3),-6.6,54.65,1.5,pop(t,92.95,.22))
    sf.flush();im=b[...,:3]
    # wipe old -> satellite handled in frame(); flash
    f=max([1-(t-a)/.22 for a in(75.02,) if 0<=t-a<.22] or [0])
    if f>0:im=cv2.addWeighted(im,1-.8*f,np.full_like(im,255),.8*f,0)
    return np.ascontiguousarray(im)
def v_roll(v):return math.atan2(v.A[1,0],v.A[0,0])
def hand(x,y,s,t,up,k):a=1.2-2.6*up+.10*sin(t*9+s);return x+s*cos(a)*78*k,y+sin(a)*78*k
def arm_map(g,x,y,s,t,up,k):
    X_,Y=hand(x,y,s,t,up,k);c=g.c;c.set_line_cap(1);c.new_path();c.move_to(x,y);m=(x+X_)/2+s*14*k;c.curve_to(m,(y+Y)/2-10*k,m,(y+Y)/2-10*k,X_,Y);g.ink(None,(.04,.03,.03),6*k);c.set_line_cap(0)
def sgn(g,x,y,q):
    if q>0:
        with g.at(x,y,q):g.circ(0,0,52);g.ink((.1,.7,.25),(1,1,1),7);g.poly([(-24,2),(-6,20),(26,-18)],0);g.c.set_line_cap(1);g.ink(None,(1,1,1),12);g.c.set_line_cap(0)
def ulster_line():
    from shapely.geometry import LineString,MultiPolygon,Polygon
    I=[r for r in G['ulster']];r=max(I,key=len);isl=max(G['island'],key=len);from shapely import make_valid;b=Polygon(isl).buffer(0).boundary;P=[tuple(p) for p in r]
    from shapely.geometry import Point
    f=[b.distance(Point(p))>.03 for p in P];n=len(P);best=(0,0);i=0
    while i<n:
        if f[i]:
            j=i
            while j-i<n and f[j%n]:j+=1
            if j-i>best[1]-best[0]:best=(i,j)
            i=j
        else:i+=1
    a=np.array([P[k%n] for k in range(*best)]);a[:,1]=[imerc(-y) for y in a[:,1]];a=a[::-1] if a[0,0]<a[-1,0] else a;return a
BU=ulster_line()
WA,WB=51.05,51.65
def shot(t):
    if WA<t<WB:   # soft black wipe between the two worlds
        k=(t-WA)/(WB-WA);a=scene(min(t,T1-1e-3));b=scene(max(t,T1+1e-3));x=np.linspace(0,1,W,dtype=np.float32);e=1.35*k;w=np.clip((e-x)/.02-0,0,1);d=np.clip(np.abs(x-(e-.17))/.17,0,1);m=np.where(x<e-.17,1,0).astype(np.float32);m=np.repeat(m[None],H,0);d=np.repeat(d[None].astype(np.float32),H,0);return cv2.multiply(BL(b,a,m,1-m),cv2.merge([(d*255).astype(np.uint8)]*3),scale=1/255)
    return scene(t)
def frame(t):
    a,b=cam(t),cam(t-1/60);sp=(math.hypot(a[0]-b[0],(a[1]-b[1])*1.6)/a[2]+abs(math.log(a[2]/b[2]))*.45)*1080   # px per 1/60 s
    n=1 if sp<9 or WA<t<WB else int(cl(sp/5,2,5))
    if n==1:im=shot(t)
    else:
        acc=np.zeros((H,W,3),np.uint16)
        for i in range(n):acc+=shot(t-i/n*.55/60)
        im=(acc//n).astype(np.uint8)
    im=cv2.multiply(im,VIG2,scale=1/255);b,sf,g=pen(im);caption(g,t);f=ss(t,93.75,94.0)*0;sf.flush();return b
VIG2=cv2.addWeighted(VIG,.55,np.full_like(VIG,255),.45,0)
if __name__=='__main__':
    if sys.argv[1]=='s':
        for x in map(float,sys.argv[2:]):cv2.imwrite(f'{MD.WORK}/st/{x:06.2f}.jpg',frame(x)[...,:3],[1,92])
    else:
        a,b,o=int(sys.argv[2]),min(int(sys.argv[3]),round(DUR*FPS)),sys.argv[4];p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr0 -s {W}x{H} -r {FPS} -i - -vf format=yuv420p -c:v libx264 -preset {os.environ.get("PRESET","veryfast")} -crf {os.environ.get("CRF","18")} -g {FPS*2} -threads {os.environ.get("XT","1")} {o}.tmp.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(a,b):p.stdin.write(frame(i/FPS*RATE).tobytes())
        p.stdin.close();p.wait()==0 and os.rename(o+'.tmp.mp4',o)
