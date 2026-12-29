"""Snow caps for countries and the mountain mask, made once from the borders."""
import mapdata as MD,numpy as np,cv2,json,os
from mapdata import merc
from shapely.geometry import shape,box
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely import make_valid
def ctry(name,simp=.04,key='ADMIN',clip=None):
    g=unary_union([make_valid(shape(f['geometry'])) for f in MD.feats('ne_10m_admin_0_countries') if f['properties'].get(key)==name])
    g=unary_union([translate(g.intersection(box(-180,-90,-169,90)),360 if name=='Russia' else 0),g.intersection(box(-169,-90,180,90))])
    if clip:g=g.intersection(box(*clip))
    return [r for r in MD.rings(g.simplify(simp)) if len(r)>3]
def pref(n,simp=.004):
    g=unary_union([make_valid(shape(f['geometry'])) for f in MD.feats('ne_10m_admin_1_states_provinces') if f['properties']['admin']=='Japan' and f['properties']['name']==n]);return [r for r in MD.rings(g.simplify(simp)) if len(r)>3]
CAPS={'Canada':(59,4.2),'Greenland':(71.5,4.5),'Russia':(66,3.6),'Norway':(65,1.5),'Sweden':(63.5,1.4),'Finland':(66.5,1.3),'Iceland':(64.9,.9),'Ukraine':(49.6,1.0),'Poland':(53,.9),'Turkey':(39.8,.8),'Argentina':(-31,1.6),'Antarctica':(-74.5,3.8),'Estonia':(58.9,.5),'Latvia':(57,.5)}
def noise(h,w,c,rng):return cv2.resize(rng.standard_normal((int(h/c)+3,int(w/c)+3)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
def cap(name,cut,inf,R,seed):
    P=ctry(name,.05);A=np.concatenate(P);pad=inf*1.8+1;x0,x1=A[:,0].min()-pad,A[:,0].max()+pad;y0=A[:,1].min()-pad;y1=min(-merc(cut)+pad+2,A[:,1].max()+pad);rng=np.random.default_rng(seed)
    if name=='Antarctica':y1=A[:,1].max()+2
    w,h=int((x1-x0)*R),int((y1-y0)*R);m=np.zeros((h,w),np.uint8)
    for p in P:cv2.fillPoly(m,[np.round((p-[x0,y0])*R*16).astype(np.int32)],255,cv2.LINE_AA,4)
    m=m.astype(np.float32)/255;xx=np.arange(w)/R;cy=(-merc(cut)-y0)*R+R*inf*(.55*np.sin(xx/inf*.9+seed)+.35*np.sin(xx/inf*2.3+seed*2))
    m*=np.clip((cy[None]-np.arange(h)[:,None])/max(R*.4,1),0,1) if name!='Antarctica' else np.clip((cy[None]-np.arange(h)[:,None])/R/2,0,1)
    s=max(inf*R*.55,1.);b=cv2.GaussianBlur(m,(0,0),s);b=np.clip(b*1.55,0,1);n=noise(h,w,max(inf*R*1.1,3),rng)*.5+noise(h,w,max(inf*R*.45,2),rng)*.28;f=b+n*.10*b
    a=np.clip((f-.30)*s*.9+.5,0,1);H=np.sqrt(np.clip((f-.26)/.74,0,1))*inf*1.5+n*inf*.13+noise(h,w,3,rng)*inf*.004;gy=cv2.Sobel(H,5,0,1,ksize=3)*R/8;gx=cv2.Sobel(H,5,1,0,ksize=3)*R/8
    l=(gx*.45+gy*.75+.75)/np.sqrt(gx*gx+gy*gy+1);l=np.clip(l,0,1.1)[...,None];c=np.array([214,176,146],np.float32)*(1-l)+np.array([255,252,248],np.float32)*l;c=np.clip(c*1.03,0,255)
    return np.dstack([c*a[...,None],a*255]).astype(np.uint8),x0,y0
def build(T,MS):
    p=f'{MD.WORK}/maps/caps{T}.npz'
    if os.path.exists(p):return
    o={}
    for i,(n,(c,f)) in enumerate(CAPS.items()):
        R=(12 if n in('Russia','Antarctica','Canada') else 26)*MS*1.4;im,x,y=cap(n,c,f,R,i+1);o[n]=im;o[n+'_g']=np.array([x,y,R])
    R=60*MS;L0,L1,A0,A1=128,147,30,46.5;top=merc(A1);W=int((L1-L0)*R);H=int((top-merc(A0))*R);et=cv2.imread(MD._f('etopo1.jpg'));s=et.shape[1]/360;lat=np.degrees(2*np.arctan(np.exp(np.radians(top-(np.arange(H)+.5)/R)))-np.pi/2);lon=L0+(np.arange(W)+.5)/R
    c=cv2.remap(cv2.GaussianBlur(et,(0,0),1.1),np.tile(((lon+180)*s-.5).astype(np.float32),(H,1)),np.repeat(((90-lat)*s-.5).astype(np.float32)[:,None],W,1),cv2.INTER_CUBIC).astype(np.float32);rng=np.random.default_rng(8)
    n=sum(noise(H,W,max(.5*R/2**i,2),rng)*.6**i for i in range(5));m=np.clip((c[...,2]-c[...,1]-1+n*9)/10,0,1)*np.clip((c[...,2]-c[...,0]-20)/15,0,1);j=np.zeros((H,W),np.uint8)
    for r in ctry('Japan',.01,clip=(128,30,147,46)):cv2.fillPoly(j,[np.round((r-[L0,-top])*R).astype(np.int32)],255)
    o['mt']=(m*j).astype(np.uint8);o['mt_g']=np.array([L0,-top,R]);np.savez(p,**o)
