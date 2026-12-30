import json,math,io,pickle,numpy as np,cairosvg,cv2,sys
from shapely.geometry import shape,Polygon,box
from shapely.ops import unary_union,transform
from shapely import make_valid,contains_xy
D='../work/data/';F=json.load(open(D+'ne_10m_admin_0_countries.geojson'))['features']
ctry=json.load(open('countries.json'))
def geom(name):return unary_union([make_valid(shape(f['geometry'])) for f in F if f['properties']['ADMIN']==name])
def laea(lon0,lat0):
    a,b=math.radians(lat0),math.radians(lon0)
    def f(x,y,z=None):
        x=np.radians(np.asarray(x));y=np.radians(np.asarray(y));k=np.sqrt(2/np.maximum(1+math.sin(a)*np.sin(y)+math.cos(a)*np.cos(y)*np.cos(x-b),1e-6))*6371.0
        return k*np.cos(y)*np.sin(x-b),-k*(math.cos(a)*np.sin(y)-math.sin(a)*np.cos(y)*np.cos(x-b))
    return f
def local(name,lon0,lat0,clip=None):
    g=geom(name)
    if clip:g=g.intersection(box(*clip))
    return transform(laea(lon0,lat0),g)
def hexr(A):return math.sqrt(2*A/(3*math.sqrt(3)))
def cells(g,A,n):
    """n hexagons (area A km2, pointy top) that best cover shape g; returns (n,2) km centres"""
    r=hexr(A);w=r*math.sqrt(3);x0,y0,x1,y1=g.bounds;P=[]
    for j in range(int((y1-y0)/(1.5*r))+3):
        for i in range(int((x1-x0)/w)+3):P.append((x0-w+(i+.5*(j%2))*w,y0-r+j*1.5*r))
    P=np.array(P);cov=np.zeros(len(P));q=[(0,0)]+[(r*.3*math.cos(a),r*.3*math.sin(a)) for a in np.arange(6)*math.pi/3]+[(r*.7*math.cos(a+.5),r*.7*math.sin(a+.5)) for a in np.arange(6)*math.pi/3]+[(r*.85*math.cos(a),r*.85*math.sin(a)) for a in np.arange(6)*math.pi/3]
    for dx,dy in q:cov+=contains_xy(g,P[:,0]+dx,P[:,1]+dy)
    d=np.hypot(*(P-P.mean(0)).T);o=np.argsort(-(cov+1e-6*-d),kind='stable')[:n];return P[np.sort(o)]
def nbrs(P,A):
    from scipy.spatial import cKDTree
    t=cKDTree(P);return [[j for j in l if j!=i] for i,l in enumerate(t.query_ball_point(P,hexr(A)*math.sqrt(3)*1.05))]
def fill(P,A,counts,ang=0.,isle=False):
    """contiguous blobs, swept across the shape; label per cell, -1 empty"""
    N=nbrs(P,A);lab=np.full(len(P),-1);u=P@np.array([math.cos(ang),math.sin(ang)]);sc=np.ptp(P,0).max()
    skip=-1
    if isle:
        seen=set();comps=[]
        for i in range(len(P)):
            if i in seen:continue
            st=[i];seen.add(i);c_=[]
            while st:
                a=st.pop();c_.append(a)
                for j in N[a]:
                    if j not in seen:seen.add(j);st.append(j)
            comps.append(c_)
        comps.sort(key=len);tz=comps[-2];skip=int(np.argmin([abs(c-len(tz)) for c in counts]));print('isle',len(tz),counts[skip],[len(c) for c in comps]);lab[tz]=skip
        for c_ in comps[:-2]:lab[c_]=skip
    free=lambda i:sum(lab[j]<0 for j in N[i])
    for k,c in enumerate(counts):
        if k==skip:continue
        em=np.where(lab<0)[0]
        if len(em)==0:break
        fr=[i for i in em if any(lab[j]>=0 for j in N[i])] or em
        s=min(fr,key=lambda i:u[i]+free(i)*hexr(A)*1.2);cx=P[s].copy();lab[s]=k;fs=set(j for j in N[s] if lab[j]<0);m=1;R=math.sqrt(c*A/math.pi)
        while m<c:
            if not fs:
                em=np.where(lab<0)[0]
                if len(em)==0:break
                fs={em[np.argmin(np.hypot(*(P[em]-cx/1).T))]}
            i=min(fs,key=lambda i:np.hypot(*(P[i]-cx))/R+.35*(u[i]-cx@np.array([math.cos(ang),math.sin(ang)]))/R+.22*free(i));fs.discard(i);lab[i]=k;m+=1;cx+=(P[i]-cx)/m;fs|={j for j in N[i] if lab[j]<0}
    return lab
_f={}
def flag(cc,w=640):
    if (cc,w) not in _f:
        b=cairosvg.svg2png(url=f'{D}flags/{cc.lower()}.svg',output_width=w,output_height=w*3//4);im=cv2.imdecode(np.frombuffer(b,np.uint8),cv2.IMREAD_UNCHANGED);_f[cc,w]=im[:,:,:3] if im.shape[2]>=3 else im
    return _f[cc,w]
def hexpoly(p,r,k=1.0):a=np.arange(6)*math.pi/3+math.pi/6;return np.c_[p[0]+r*k*np.cos(a),p[1]+r*k*np.sin(a)]
def raster(P,A,lab,flags,px,orig,size,line=(255,255,255)):
    """BGR image + label map of the flag-filled regions. px = pixels per km"""
    r=hexr(A);L=np.full(size[::-1],-1,np.int16);tmp=L.copy()
    for i,p in enumerate(P):cv2.fillPoly(tmp,[np.round((hexpoly(p,r,1.02)-orig)*px*16).astype(np.int32)],int(lab[i]),cv2.LINE_8,4)
    im=np.full((*size[::-1],3),245,np.uint8)
    for k in np.unique(lab[lab>=0]):
        m=tmp==k;ys,xs=np.where(m)
        if len(ys)==0:continue
        x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;w,h=x1-x0,y1-y0;s=max(w/4,h/3);fw,fh=int(4*s)+1,int(3*s)+1
        if fw>w*1.7:fw=int(w*1.7)
        if fh>h*1.7:fh=int(h*1.7)
        fw=max(fw,w);fh=max(fh,h);f=cv2.resize(flag(flags[k]),(fw,fh),interpolation=cv2.INTER_AREA)[(fh-h)//2:(fh-h)//2+h,(fw-w)//2:(fw-w)//2+w];im[y0:y1,x0:x1][m[y0:y1,x0:x1]]=f[m[y0:y1,x0:x1]]
    e=(cv2.dilate(tmp.astype(np.float32),np.ones((2,2)))!=cv2.erode(tmp.astype(np.float32),np.ones((2,2))));im[e&(tmp>=0)]=line
    return im,tmp
def edges(P,A):
    """outline of a union of hexagons as closed km paths"""
    r=hexr(A);g=unary_union([Polygon(hexpoly(p,r,1.004)) for p in P]).buffer(0);o=[]
    for q in (g.geoms if hasattr(g,'geoms') else [g]):o.append(np.array(q.exterior.coords));o+= [np.array(i.coords) for i in q.interiors if Polygon(i).area>A*.3]
    return o
if __name__=='__main__':
    pa={'Bahamas':'The Bahamas'};ar={x['name']['common']:x['area'] for x in ctry};O={}
    AU=ar['Australia'];g=local('Australia',134,-27,(110,-45,155,-9));P=cells(g,10000,round(AU/1e4));c=(P.min(0)+P.max(0))/2;P=P-c;P1=cells(g,1000,round(AU/1e3))-c
    O['AU']=dict(P=P,out=edges(P,1e4));O['AU1']=dict(P=P1,out=edges(P1,1e3))
    S=[('US','United States','United States of America',-98,42,(-179.9,18,-60,72),1e4),('IN','India','India',80,22,None,1e4),('AR','Argentina','Argentina',-64,-38,None,1e4),('MN','Mongolia','Mongolia',103,46,None,1e4),('GB','United Kingdom','United Kingdom',-3,55,None,2e3),('GA','Gabon','Gabon',11.7,-.8,None,2e3),('BN','Brunei','Brunei',114.6,4.5,None,200),('GL','Greenland','Greenland',-42,72,None,1e4)]
    for cc,nm,ad,lo,la,cl,A in S:
        a=ar[nm];Q=cells(local(ad,lo,la,cl),A,round(a/A));lb=np.zeros(len(Q),int)
        if cc=='US':
            N=nbrs(Q,A);seen=set();cs=[]
            for a0 in range(len(Q)):
                if a0 in seen:continue
                st=[a0];seen.add(a0);c_=[]
                while st:
                    u=st.pop();c_.append(u)
                    for v in N[u]:
                        if v not in seen:seen.add(v);st.append(v)
                cs.append(c_)
            cs.sort(key=len);ct,ak=np.array(cs[-1]),np.array(cs[-2]);print('US',[len(c) for c in cs]);r=hexr(A);w=r*math.sqrt(3);m0=Q[ct].min(0);K=Q[ak];d=[m0[0]+200-K[:,0].min(),m0[1]-330-K[:,1].max()];Q=np.vstack([Q[ct],K+[round(d[0]/w)*w,round(d[1]/(3*r))*3*r]]);lb=np.r_[np.zeros(len(ct),int),np.ones(len(ak),int)]
        ctr=(Q.min(0)+Q.max(0))/2;Q=Q-ctr;O['face_'+cc]=Q[lb==0].mean(0);O[cc]=dict(P=Q,A=A,out=edges(Q,A),area=a)
        z=np.ptp(Q,0)+4*hexr(A);px=min(.30 if A>=1e4 else 1.0,900/z.max()) if cc!='BN' else 5;im,L=raster(Q,A,lb,[cc]*3,px,-z/2,(int(z[0]*px),int(z[1]*px)));O[cc].update(px=px,im=im,m=L>=0)
    px=.30;z=np.ptp(P,0)+500;sz=(int(z[0]*px),int(z[1]*px));O['px']=px;O['org']=-z/2
    n3=[round(ar[x]/1e4) for x in('India','Argentina','Mongolia')];l=fill(P,1e4,n3,.35);O['three']=(l,*raster(P,1e4,l,['IN','AR','MN'],px,-z/2,sz));print(n3,[(l==k).sum() for k in range(-1,3)])
    A=2e3;P2=cells(g,A,round(AU/A))-c;l=fill(P2,A,[round(ar['United Kingdom']/A)]*31,.2);O['uk']=(l,*raster(P2,A,l,['GB']*31,px,-z/2,sz))
    C=sorted((x['area'],x['name']['common'],x['cca2']) for x in ctry if x.get('unMember') or x['cca2'] in('VA','PS'));C=C[:120];cum=np.cumsum([a for a,_,_ in C])/AU*100;O['cum']=cum;O['order']=C
    l=fill(P1,1e3,[max(1,round(a/1e3)) for a,_,_ in C[:119]],.5,True);print('empty',(l<0).sum(),'gabon',round(C[119][0]/1e3),cum[117:120])
    O['fin']=(l,*raster(P1,1e3,l,[x[2] for x in C],px,-z/2,sz,(70,50,40)));O['gap']=P1[l<0].mean(0);O['gapP']=P1[l<0]
    O['cent']=np.array([P1[l==k].mean(0) for k in range(119)])
    # mercator world for the size trick
    W=json.load(open(D+'ne_10m_land.geojson'))['features'];wl=unary_union([make_valid(shape(f['geometry'])) for f in W]).simplify(.35);O['world']=[np.array(q.exterior.coords)[:,:2] for q in wl.geoms if q.area>1.2]
    for nm,ad in(('gl','Greenland'),('au','Australia')):
        q=geom(ad).intersection(box(-180,-45,180,84)).simplify(.12);O['m_'+nm]=[np.array(p.exterior.coords)[:,:2] for p in (q.geoms if hasattr(q,'geoms') else [q]) if p.area>.5]
    pickle.dump(O,open('geo.pkl','wb'))
    b=lambda i:cv2.resize(i,(700,int(700*i.shape[0]/i.shape[1])));cv2.imwrite('g1.jpg',np.vstack([np.hstack([b(O['three'][1]),b(O['uk'][1])]),np.hstack([b(O['fin'][1]),b(O['fin'][1])*0+120])]))
