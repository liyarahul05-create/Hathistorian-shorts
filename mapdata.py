"""Builds satellite-style maps in Web-Mercator degrees (x = lon 0..360, y = -merc(lat)) and loads borders."""
import json,os,glob,gc,cv2,numpy as np,cairocffi as C
from shapely.geometry import shape,box,Polygon
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely import make_valid
WORK=os.environ.get('MAPWORK','.');DATA=WORK+'/data/'
_f=lambda n:(glob.glob(DATA+'**/'+n,recursive=True) or [None])[0]
merc=lambda a:np.degrees(np.log(np.tan(np.pi/4+np.radians(a)/2)))
_J={}
def feats(n):
    if n not in _J:_J[n]=json.load(open(DATA+n+'.geojson'))['features']
    return _J[n]
def polys(g):return [g] if g.geom_type=='Polygon' else [q for p in getattr(g,'geoms',[]) for q in polys(p)]
def wrap(g):e=g.intersection(box(0,-90,180,90));w=translate(g.intersection(box(-180,-90,-1e-9,90)),360);return unary_union([e,w])
def rings(g):
    o=[]
    for p in polys(g):
        for r in [p.exterior,*p.interiors]:a=np.array(r.coords)[:,:2];o.append(np.c_[a[:,0],-merc(np.clip(a[:,1],-82,84.5))])
    return o
def country(name,simp=.02,clip=None,key='ADMIN'):
    """rings of a country; clip=(lon0,lat0,lon1,lat1) in 0..360 longitudes"""
    g=wrap(unary_union([make_valid(shape(f['geometry'])) for f in feats('ne_10m_admin_0_countries') if f['properties'].get(key)==name]))
    if clip:g=g.intersection(box(*clip))
    return [r for r in rings(g.simplify(simp)) if len(r)>4]
def _coast(bb):
    m,d=_f('gshhsmeta_f.dat'),_f('gshhs_f.dat');out=[]
    if not m:return None
    fh=open(d,'rb')
    for l in open(m):
        q=l.split();ty,n,s,nn,off,nb=int(q[0]),int(q[2]),float(q[3]),float(q[4]),int(q[5]),int(q[6])
        if ty!=1 or n<4 or nn<bb[1] or s>bb[3]:continue
        fh.seek(off);a=np.frombuffer(fh.read(nb),'<f4').reshape(-1,2).astype(float);x=a[:,0]
        for k in(-360,0,360):
            if x.max()+k<bb[0] or x.min()+k>bb[2] or np.ptp(x)>300:continue
            out.append(make_valid(Polygon(np.c_[x+k,a[:,1]])).intersection(box(*bb)))
    return out
def build(name,L0,L1,A0,A1,R,fine=False,seed=5):
    """R = pixels per degree. fine=True uses full-resolution coastlines. Cached in WORK/maps."""
    p=f'{WORK}/maps/{name}'
    if os.path.exists(p+'.json'):return
    top=merc(A1);H=int((top-merc(A0))*R);W=int((L1-L0)*R);print('map',name,W,H,flush=True);y=np.arange(H);lat=np.degrees(2*np.arctan(np.exp(np.radians(top-(y+.5)/R)))-np.pi/2);lon=L0+(np.arange(W)+.5)/R;rng=np.random.default_rng(seed);k=max(R/84,.25)
    def samp(n,g=0):
        i=cv2.imread(_f(n+'.jpg'));s=i.shape[1]/360;i=cv2.cvtColor(i,6) if g else i;return cv2.remap(i,np.tile((((lon+180)%360)*s-.5).astype(np.float32),(H,1)),np.repeat(((90-lat)*s-.5).astype(np.float32)[:,None],W,1),cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP)
    def blur(g,s):q=max(1,int(s/4));return cv2.GaussianBlur(g,(0,0),s) if q<2 else cv2.resize(cv2.GaussianBlur(cv2.resize(g,None,fx=1/q,fy=1/q,interpolation=cv2.INTER_AREA),(0,0),s/q),(W,H),interpolation=cv2.INTER_LINEAR)
    hp=lambda g,s:g.astype(np.float32)-blur(g.astype(np.float32),s)
    def noise(c0,n,g=.52):
        o=np.zeros((H,W),np.float32);a=1
        for i in range(n):c=max(c0/2**i,1.5);o+=a*cv2.resize(rng.standard_normal((int(H/c)+3,int(W/c)+3)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC);a*=g
        return o
    bb=(L0-.5,A0-.5,L1+.5,A1+.5);G=_coast(bb) if fine else None
    if not G:
        G=[]
        for f in feats('ne_10m_land'):
            g=wrap(make_valid(shape(f['geometry'])))
            for s in(-360,0):
                q=translate(g,s).intersection(box(*bb))
                if not q.is_empty:G.append(q)
    s=C.ImageSurface(C.FORMAT_A8,W,H);c=C.Context(s);c.set_fill_rule(C.FILL_RULE_EVEN_ODD)
    for r in rings(unary_union(G)):q=(r-[L0,-top])*R;c.move_to(*q[0]);[c.line_to(*p_) for p_ in q[1:]];c.close_path()
    c.fill();s.flush();M=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W].copy();LM=M.astype(np.float32)/255
    bm=samp('bmng').astype(np.float32);et=cv2.GaussianBlur(hp(samp('etopo1',1),max(30*k,3)),(0,0),max(3*k,.8));sr=hp(samp('shadedrelief',1),max(40*k,3));amp=np.clip(blur(np.abs(sr),max(26*k,3))/13,0,1.6);el=noise(max(40*k,4),6);hs=cv2.Sobel(el,5,1,0,ksize=3)+cv2.Sobel(el,5,0,1,ksize=3);hs/=hs.std()+1e-6;hs=np.clip(hs,-2.4,2.4)*(amp+.25)*.07;del el
    b=cv2.GaussianBlur(bm,(0,0),max(1.2,R/15*.35));white=np.clip((b.min(2)-150)/60,0,1)[...,None];land=(b*1.22+np.array([16,24,24],np.float32))*np.clip(1+sr/130+hs+noise(max(24*k,3),4)*.022,.35,1.8)[...,None];land=land*(1-white*.25)+np.array([250,245,238],np.float32)*white*.25;del sr,amp,hs;gc.collect()
    wet=np.clip((b[...,0]-b[...,2]-4)/14,0,1)[...,None]*(1-white);land=land*(1-wet)+np.array([74,112,104],np.float32)*(1+noise(max(9*k,3),4)[...,None]*.10)*wet  # islands too small for the photo texture
    d=np.clip((cv2.GaussianBlur(bm[...,0],(0,0),2.4)-25)/100,0,1)[...,None];near=blur(cv2.dilate(LM,np.ones((5,5))),max(11*k,2))[...,None];d=np.maximum(d,np.clip(near*1.7,0,1)*.9)
    sea=np.array([78,42,10],np.float32)*(1-d)+np.array([146,112,28],np.float32)*d;sea*=np.clip(1+et/190*(1-near[...,0]*.6)+noise(max(24*k,3),4)*.012,.5,1.6)[...,None]
    img=np.clip(land*LM[...,None]+sea*(1-LM[...,None]),0,255).astype(np.uint8)
    for i in(0,1,2):np.save(f'{p}{i}.npy',img if i==0 else cv2.resize(img,None,fx=.5**i,fy=.5**i,interpolation=cv2.INTER_AREA))
    json.dump([L0,-top,R,W,H],open(p+'.json','w'))
