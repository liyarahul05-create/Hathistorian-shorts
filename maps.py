"""Builds every map once. MS scales pixels per degree with the output size."""
import mapdata as MD,numpy as np,cv2,json,os,cairocffi as C
from mapdata import merc,polys
from shapely.geometry import box
from shapely.ops import unary_union
HQ=int(os.environ.get('HQ','480'));MS={480:.5,1080:.8,2160:1.}[HQ];T=f'_{HQ}'
def aom():
    p=f'{MD.WORK}/maps/aom{T}'
    if os.path.exists(p+'.json'):return
    L0,L1,A0,A1=139.55,142.25,39.9,41.75;R=1500*MS;top=merc(A1);W=int((L1-L0)*R);H=int((top-merc(A0))*R);print('map aom',W,H,flush=True)
    lat=np.degrees(2*np.arctan(np.exp(np.radians(top-(np.arange(H)+.5)/R)))-np.pi/2)[:,None].astype(np.float32);lon=(L0+(np.arange(W)+.5)/R)[None].astype(np.float32)
    s=C.ImageSurface(C.FORMAT_A8,W,H);c=C.Context(s);c.set_fill_rule(C.FILL_RULE_EVEN_ODD)
    for r in MD.rings(unary_union(MD._coast((L0-.2,A0-.2,L1+.2,A1+.2)))):q=(r-[L0,-top])*R;c.move_to(*q[0]);[c.line_to(*z) for z in q[1:]];c.close_path()
    c.fill()
    # Lake Towada (double-lobed caldera) and Lake Ogawara
    c.set_operator(C.OPERATOR_CLEAR)
    for P in ([(140.80,40.485),(140.835,40.512),(140.885,40.515),(140.925,40.495),(140.945,40.462),(140.925,40.425),(140.895,40.44),(140.868,40.41),(140.83,40.425),(140.80,40.45)],[(141.30,40.86),(141.35,40.83),(141.36,40.76),(141.33,40.73),(141.31,40.78),(141.29,40.82)]):
        Q=[((x-L0)*R,(top-merc(y))*R) for x,y in P];n=len(Q);c.move_to((Q[-1][0]+Q[0][0])/2,(Q[-1][1]+Q[0][1])/2)
        for i in range(n):a,b=Q[i],Q[(i+1)%n];m=((a[0]+b[0])/2,(a[1]+b[1])/2);c.curve_to(*a,*a,*m)
        c.fill()
    s.flush();M=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W].astype(np.float32)/255
    rng=np.random.default_rng(11)
    def nz(deg,o,g=.5,ridge=False):
        z=np.zeros((H,W),np.float32);a=1.
        for i in range(o):
            k=max(deg/2**i*R,1.5);n=cv2.resize(rng.standard_normal((int((A1-A0)*1.4*2**i/deg)+4,int((L1-L0)*2**i/deg)+4)).astype(np.float32),None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)[:H,:W]
            if n.shape!=(H,W):n=cv2.resize(n,(W,H))
            z+=a*((1-2*np.minimum(np.abs(n),1)) if ridge else n);a*=g
        return z
    def pk(x,y,h,sx,sy=None):sy=sy or sx;return h*np.exp(-((lon-x)*.76/sx)**2/2-((lat-y)/sy)**2/2)
    base=pk(140.303,40.655,1.25,.045)+pk(140.303,40.655,.35,.10)+pk(140.88,40.655,1.15,.085,.075)+pk(140.90,40.55,.7,.17,.12)+pk(140.87,40.46,.45,.16,.1)+pk(140.12,40.50,.95,.17,.13)+pk(140.45,40.36,.6,.25,.12)+pk(140.56,40.98,.5,.055,.17)+pk(140.90,40.92,.4,.06,.05)+pk(140.95,41.35,.6,.12,.12)+pk(141.12,41.31,.6,.07,.06)+pk(140.95,40.15,.8,.25,.15)+pk(141.45,40.15,.55,.25,.2)+pk(140.3,41.55,.6,.2,.12)+pk(140.35,40.1,.3,.2,.15)
    base=np.clip(base,0,1.6);wx=nz(.10,3)*.0045*R;wy=nz(.10,3)*.0045*R;rd=nz(.085,8,.56,True)
    gx,gy=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));rd=cv2.remap(rd,gx+wx,gy+wy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT);del gx,gy,wx,wy
    hill=np.clip((base-.10)*3,0,1);z=base*1.0+rd*.105*hill*(.5+.6*np.clip(base,0,1));g=R/1500
    dx=cv2.Sobel(z,5,1,0,ksize=3);dy=cv2.Sobel(z,5,0,1,ksize=3);sh=np.clip((dx+dy)*-1*8.5*g**1.0*R/750/ g,-1.1,1.1);del dx,dy
    n1=nz(.05,6,.6);n2=nz(.008,3,.7);f=np.array([34,80,52],np.float32);hi=np.array([36,88,74],np.float32);pl=np.array([62,126,104],np.float32)
    e=np.clip(base*.9+n1*.05,0,1)[...,None];land=f*(1-e)+hi*e;k=(1-hill)[...,None];fld=np.clip(.75+n1*.16+n2*.10,.3,1.2)[...,None];land=land*(1-k*.72)+pl*fld*k*.72
    land*=np.clip(1+sh*.62+n1*.05+n2*.05,.25,2.1)[...,None]
    def town(x,y,sx,sy,w,am=1.):
        d=np.sqrt(((lon-x)*.76/sx)**2+((lat-y)/sy)**2)+n1*.16;return np.clip((1.05-d)*w,0,1)*am
    U_=np.maximum.reduce([town(140.742,40.822,.062,.030,4),town(140.80,40.836,.045,.016,4),town(140.68,40.835,.022,.028,4),town(140.725,40.79,.03,.022,3,.8),town(140.47,40.60,.035,.03,3,.9),town(141.49,40.51,.045,.04,3,.9),town(141.21,40.61,.02,.02,3,.7),town(140.10,40.21,.02,.02,3,.7),town(140.48,40.80,.013,.013,3,.6)])
    s2=8*g;rs=np.random.default_rng(3);bl=cv2.resize(rs.random((int(H/(3.2*g))+2,int(W/(3.2*g))+2)).astype(np.float32),(W,H),interpolation=cv2.INTER_NEAREST)
    urb=np.array([122,132,146],np.float32)*(.62+.62*bl)[...,None];rr=((np.arange(W)[None]*.96+np.arange(H)[:,None]*.28)%(34*g)<2.4*g)|((np.arange(H)[:,None]*.96-np.arange(W)[None]*.28)%(28*g)<2.2*g);urb=np.where(rr[...,None],urb*.35+np.array([170,176,182],np.float32)*.6,urb)
    k=(U_*(.62+.38*np.clip(n2+.6,0,1)))[...,None];land=land*(1-k)+urb*k
    nr=cv2.GaussianBlur(cv2.resize(M,(W//8,H//8),interpolation=cv2.INTER_AREA),(0,0),.012*R/8);nr=cv2.resize(nr,(W,H))[...,None]
    sea=np.array([48,32,16],np.float32)*(1+n1*.03)[...,None]+np.array([34,30,6],np.float32)*np.clip(nr*1.5,0,1);edge=np.clip(1-np.abs(M-.5)*2,0,1)[...,None]
    im=np.clip(land*M[...,None]+sea*(1-M[...,None])+edge*28,0,255).astype(np.uint8)
    for i in(0,1,2):np.save(f'{p}{i}.npy',im if i==0 else cv2.resize(im,None,fx=.5**i,fy=.5**i,interpolation=cv2.INTER_AREA))
    np.save(p+'_u.npy',cv2.resize((U_*255).astype(np.uint8),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
    json.dump([L0,-top,R,W,H],open(p+'.json','w'))
if __name__=='__main__':
    MD.build('world'+T,-185,195,-82,84,18*MS)
    MD.build('eur'+T,-62,102,2,83,38*MS)
    MD.build('asia'+T,60,178,-14,80,42*MS)
    MD.build('jp'+T,121,153,25,53,130*MS,fine=True)
    aom()
    # Japan mountain mask from the colour-coded elevation picture
    import film_data;film_data.build(T,MS)
