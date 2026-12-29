"""satellite base maps from Esri World Imagery tiles (credit: Esri, Maxar, Earthstar Geographics)"""
import os,sys,json,math,cv2,numpy as np,urllib.request,time
from concurrent.futures import ThreadPoolExecutor
import mapdata as MD
SP={'s_wide':(-80,48,-42,79,4),'s_mid':(-32,24,34,69,6),'s_close':(-14,4.5,48.5,61.6,9)}
T=MD.DATA+'tiles/';os.makedirs(T,exist_ok=True)
def get(z,x,y):
    f=f'{T}{z}_{y}_{x}.jpg'
    for k in range(5):
        try:
            if not os.path.exists(f):
                d=urllib.request.urlopen(f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',timeout=30).read();open(f,'wb').write(d)
            im=cv2.imread(f)
            if im is not None:return x,y,im
            os.remove(f)
        except Exception as e:err=e
        time.sleep(1+k)
    raise SystemExit(f'tile {z}/{y}/{x}: {err}')
for n,(L0,L1,A0,A1,z) in SP.items():
    R=256*2**z/360;x0,x1=int((L0+180)/360*2**z),int(math.ceil((L1+180)/360*2**z));m=lambda a:(180-MD.merc(a))/360*2**z;y0,y1=int(m(A1)),int(math.ceil(m(A0)))
    im=np.zeros(((y1-y0)*256,(x1-x0)*256,3),np.uint8)
    with ThreadPoolExecutor(12) as p:
        for x,y,t in p.map(lambda q:get(z,*q),[(x,y) for x in range(x0,x1) for y in range(y0,y1)]):im[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=t
    if n=='s_close':   # high zoom tiles have flat dark sea: keep their land, take the sea floor from the mid map
        import cairocffi as C
        from shapely.geometry import shape,box
        from shapely import make_valid
        from shapely.ops import unary_union
        H,W=im.shape[:2];g=json.load(open(f'{MD.WORK}/maps/s_mid.json'));mid=np.load(f'{MD.WORK}/maps/s_mid0.npy');X0=x0/2**z*360-180;Y0=y0/2**z*360-180;k=g[2]/R
        sea=cv2.warpAffine(mid,np.float32([[k,0,(X0-g[0])*g[2]],[0,k,(Y0-g[1])*g[2]]]),(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
        s=C.ImageSurface(C.FORMAT_A8,W,H);c=C.Context(s);c.set_fill_rule(C.FILL_RULE_EVEN_ODD)
        for r in MD.rings(unary_union([make_valid(shape(f['geometry'])).intersection(box(L0-2,A0-2,L1+2,A1+2)) for f in MD.feats('ne_10m_land')])):
            q=(r-[X0,Y0])*R;c.move_to(*q[0]);[c.line_to(*p_) for p_ in q[1:]];c.close_path()
        c.fill();s.flush();m=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W].copy();m=cv2.GaussianBlur(m,(0,0),1.6).astype(np.float32)/255;im=cv2.blendLinear(im,sea,m,1-m)
    for i in(0,1,2):np.save(f'{MD.WORK}/maps/{n}{i}.npy',im if i==0 else cv2.resize(im,None,fx=.5**i,fy=.5**i,interpolation=cv2.INTER_AREA))
    json.dump([x0/2**z*360-180,y0/2**z*360-180,R,im.shape[1],im.shape[0]],open(f'{MD.WORK}/maps/{n}.json','w'));print(n,im.shape,flush=True)
