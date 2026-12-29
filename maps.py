"""geometry + base maps"""
import json,os,cv2,numpy as np,cairocffi as C,pickle
import mapdata as MD
from shapely.geometry import shape,box,Polygon,Point,LineString,MultiLineString
from shapely.ops import unary_union,linemerge
from shapely import make_valid
D=MD.DATA
def build_old(name,L0,L1,A0,A1,R,seed=5):
    p=f'{MD.WORK}/maps/{name}'
    if os.path.exists(p+'.json'):return
    top=MD.merc(A1);H=int((top-MD.merc(A0))*R);W=int((L1-L0)*R);print('old',name,W,H,flush=True)
    rng=np.random.default_rng(seed);y=np.arange(H);lat=np.degrees(2*np.arctan(np.exp(np.radians(top-(y+.5)/R)))-np.pi/2);lon=L0+(np.arange(W)+.5)/R
    def noise(c0,n,g=.55,ax=1):
        o=np.zeros((H,W),np.float32);a=1
        for i in range(n):
            c=max(c0/2**i,1.5);o+=a*cv2.resize(rng.standard_normal((int(H/c)+3,int(W/c/ax)+3)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC);a*=g
        return o/o.std()
    s=C.ImageSurface(C.FORMAT_A8,W,H);c=C.Context(s);c.set_fill_rule(C.FILL_RULE_EVEN_ODD);bb=box(L0-.5,A0-.5,L1+.5,A1+.5)
    G=[make_valid(shape(f['geometry'])).intersection(bb) for f in MD.feats('ne_10m_land')]
    for r in MD.rings(unary_union([g for g in G if not g.is_empty])):
        q=(r-[L0,-top])*R;c.move_to(*q[0]);[c.line_to(*z) for z in q[1:]];c.close_path()
    c.fill();s.flush();M=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W].astype(np.float32)/255
    sr=cv2.cvtColor(cv2.imread(MD._f('shadedrelief.jpg')),6);k=sr.shape[1]/360
    sr=cv2.remap(sr,np.tile((((lon+180)%360)*k-.5).astype(np.float32),(H,1)),np.repeat(((90-lat)*k-.5).astype(np.float32)[:,None],W,1),cv2.INTER_CUBIC).astype(np.float32)
    q=max(1,int(R/12));bl=lambda a,s:cv2.resize(cv2.GaussianBlur(cv2.resize(a,(W//q+1,H//q+1),interpolation=cv2.INTER_AREA),(0,0),max(s/q,.6)),(W,H))
    hp=sr-bl(sr,R*.35);amp=np.clip(bl(np.abs(hp),R*.25)/9,.12,1.5)
    e=np.zeros((H,W),np.float32)
    for i,c0 in enumerate((R*.34,R*.17,R*.085,R*.045)):
        if c0>1.6:e+=(1-np.abs(noise(c0,1)))*c0*(.9 if i<2 else .7)
    hs=cv2.GaussianBlur(cv2.Sobel(e,5,1,0,ksize=3)+cv2.Sobel(e,5,0,1,ksize=3),(0,0),max(.7,R/150));hs=np.clip(hs/hs.std(),-2.5,2.5)*amp*.075
    pn=noise(R*3,7);pn2=noise(R*.25,4,ax=3)
    land=np.array([124,146,176],np.float32)*(1+hs+hp/420+pn*.022+pn2*.012)[...,None]
    sea=np.array([128,131,103],np.float32)*(1+pn*.022+pn2*.02)[...,None]
    sh=np.roll(bl(M,R*.05),(int(R*.04),int(R*.04)),(0,1));sea*=(1-.30*sh)[...,None]
    g=np.zeros((H,W),np.uint8);lw=max(1,int(R/45))
    for a in range(int(L0)//4*4,int(L1)+4,4):cv2.line(g,(int((a-L0)*R),0),(int((a-L0)*R),H),255,lw,cv2.LINE_AA)
    for a in range(int(A0)//3*3,int(A1)+3,3):Y=int((top-MD.merc(a))*R);cv2.line(g,(0,Y),(W,Y),255,lw,cv2.LINE_AA)
    gg=(g/255*np.clip(.5+pn2*.35,.1,1)*.17)[...,None];sea=sea*(1-gg)+np.array([190,200,190],np.float32)*gg
    im=np.clip(land*M[...,None]+sea*(1-M[...,None]),0,255).astype(np.uint8)
    for i in(0,1,2):np.save(f'{p}{i}.npy',im if i==0 else cv2.resize(im,None,fx=.5**i,fy=.5**i,interpolation=cv2.INTER_AREA))
    json.dump([L0,-top,R,W,H],open(p+'.json','w'))
def geo():
    f=MD.WORK+'/maps/geo.pkl'
    if os.path.exists(f):return pickle.load(open(f,'rb'))
    U={}
    for x in json.load(open(D+'units.geojson'))['features']:
        n=x['properties']['NAME_LONG'] if 'NAME_LONG' in x['properties'] else x['properties']['name_long'];U[n]=make_valid(shape(x['geometry']))
    ie=U['Ireland'];ni=U['Northern Ireland'];en=U['England'];sc=U['Scotland'];wa=U['Wales'];isl=unary_union([ie,ni]).buffer(.0005,join_style=2)
    gb=unary_union([en,sc,wa]).buffer(.0005,join_style=2);o={}
    cl=lambda g,t=0:MD.rings(g.simplify(t) if t else g)
    o['island']=cl(isl);o['ie']=cl(ie);o['ni']=cl(ni);o['en']=cl(en);o['gb']=cl(gb)
    b=ie.boundary.intersection(ni.buffer(.004));b=linemerge([l for l in getattr(b,'geoms',[b]) if l.geom_type=='LineString']) if b.geom_type!='LineString' else b
    b=max(getattr(b,'geoms',[b]),key=lambda l:l.length);o['border']=np.array(b.coords)[:,:2]
    K={k:[] for k in('NUI','ULI','AIR','BRE','CON','SUI','LEI','OSR','MUM','DUB')};ul=[ni];names=[]
    m={'Donegal':'NUI','Louth':'AIR','Monaghan':'AIR','Cavan':'BRE','Leitrim':'BRE','Longford':'SUI','Mayo':'CON','Galway':'CON','Roscommon':'CON','Sligo':'CON','Meath':'SUI','Westmeath':'SUI','Offaly':'SUI','Kildare':'LEI','Carlow':'LEI','Wicklow':'LEI','Wexford':'LEI','Laoi':'OSR','Kilkenny':'OSR','Clare':'MUM','Limerick':'MUM','Kerry':'MUM','Cork':'MUM','Tipperary':'MUM','Waterford':'MUM','Dublin':'DUB','Fingal':'DUB','Rathdown':'DUB'}
    for x in MD.feats('ne_10m_admin_1_states_provinces'):
        pr=x['properties'];g=make_valid(shape(x['geometry']));n=pr['name'] or ''
        if pr['iso_a2']=='IE':
            k=next((v for a,v in m.items() if a in n),None)
            if not k:k='DUB' if g.centroid.x>-6.6 else 'MUM';names.append(n)
            K[k].append(g)
            if any(a in n for a in('Donegal','Monaghan','Cavan')):ul.append(g)
        elif pr['iso_a2']=='GB' and g.representative_point().within(ni.buffer(.02)):
            q=g.centroid;k='ULI' if q.x>-6.42 and not(q.y<54.42 and q.x<-6.3) else 'AIR' if q.y<54.5 else 'NUI';K[k].append(g)
    print('unmapped',names,{k:len(v) for k,v in K.items()})
    blob=[Point(x,y).buffer(r) for x,y,r in((-8.62,52.65,.14),(-8.45,51.87,.2),(-7.08,52.22,.17),(-6.45,52.33,.15))]
    norse=unary_union(K['DUB']+[p.intersection(isl) for p in blob]);o['norse']=cl(norse)
    for k,v in K.items():
        if k!='DUB':o[k]=cl(unary_union(v).buffer(.004,join_style=2).difference(norse))
    o['ulster']=cl(unary_union(ul).buffer(.004,join_style=2).intersection(isl))
    land=unary_union([make_valid(shape(f['geometry'])).intersection(box(-15,34,32,60)) for f in MD.feats('ne_10m_land')])
    def sm(P):return Polygon(P).buffer(1.2).buffer(-1.8).buffer(.6)
    celt=[sm([(-6,49.5),(2,51.8),(7,52),(12,51.2),(17,50.5),(20,48.5),(21,46),(17,44.8),(13,46.3),(9,45),(8,44),(4,43),(0,42.8),(-1.5,43.6),(-1,46),(-5,47)]),sm([(-9.7,43.8),(-5,43.7),(-3,42.3),(-1.6,41),(-2.5,39.6),(-5.5,38),(-9.8,37.2)])]
    o['celt']=cl(unary_union(celt).intersection(land),.02);pickle.dump(o,open(f,'wb'));return o
SAT=['s_wide','s_mid','s_close'];OLD=['o_wide','o_mid','o_close']
SPEC=[(-80,48,-42,79,10),(-32,24,34,69,40),(-14,4.5,48.5,61.6,190)]
def teal(n):
    for i in(0,1,2):
        f=f'{MD.WORK}/maps/{n}{i}.npy';a=np.load(f).astype(np.float32);b,g,r=a[...,0],a[...,1],a[...,2];w=np.clip((b-r-22)/30,0,1)
        o=np.stack([b*(1-w)+w*b*.80,g*(1-w)+w*(g*1.0+2),r*(1-w)+w*(r+b*.13)],-1);np.save(f,np.clip(o,0,255).astype(np.uint8))
def build_all():
    for n,s in zip(SAT,SPEC):
        if not os.path.exists(f'{MD.WORK}/maps/{n}.json'):MD.build(n,*s);teal(n)
    for n,s in zip(OLD,SPEC):build_old(n,*s)
    return geo()
if __name__=='__main__':
    g=build_all();print({k:sum(len(r) for r in v) if isinstance(v,list) else len(v) for k,v in g.items()})
    for n in SAT+OLD:
        a=np.load(f'{MD.WORK}/maps/{n}2.npy');cv2.imwrite(f'{MD.WORK}/maps/{n}.jpg',cv2.resize(a,(500,int(500*a.shape[0]/a.shape[1])),interpolation=cv2.INTER_AREA)[:620])
