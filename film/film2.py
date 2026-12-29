import pickle,math,sys,os,subprocess,json,wave,hashlib,cv2,numpy as np,cairocffi as C
from math import sin,cos,pi,exp
from parse import load
cv2.setNumThreads(1);W,H,FPS=1280,720,30;Q=float(os.environ.get('Q','1.5'));PW,PH=int(W*Q),int(H*Q);tau=2*pi;G=pickle.load(open('geo2.pkl','rb'));SPR,REG,CONT,FIN=G['spr'],G['reg'],G['cont'],G['fin']
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
def ss(t,a,b):x=cl((t-a)/(b-a));return x*x*(3-2*x)
def out(t,a,b):x=cl((t-a)/(b-a));return 1-(1-x)**3
def pop(t,a,d=.38):x=cl((t-a)/d);return 0. if x<=0 else 1+2.7*(x-1)**3+1.7*(x-1)**2
def vis(t,a,b,d=.35):return pop(t,a,d)*(1-ss(t,b-.16,b))
def h(i,k=0):x=sin(i*127.1+k*311.7)*43758.5453;return x-math.floor(x)
mix=lambda a,b,k:a+(b-a)*k
# ---------------- timeline
def vox():
    if not os.path.isdir('v'):return json.load(open('vox.json'))
    o={}
    for S in load():
        for l in S['lines']:w=wave.open('v/'+hashlib.md5((l['who']+l['text']).encode()).hexdigest()[:10]+'.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;n=int(sr/FPS);o[l['id']]=(len(x)/sr,[round(min(1,float(np.sqrt(np.mean(x[k:k+n]**2)))*5),3) for k in range(0,len(x),n)])
    return o
VOX=vox()
SC=load();T={};D={};WHO={};SAY={};ENV={};VF={};CUES=[];HITS=[];STOP=[];t=.10
GAP=float(os.environ.get('GAP','.503'))
def cue(t,n,g=.5,p=0,d=None):CUES.append((t,n,g,p,d) if d else (t,n,g,p))
for S in SC:
    S['a']=max(0,t-.30);S['ev']={}
    for l in S['lines']:
        i=l['id'];VF[i]='v/'+hashlib.md5((l['who']+l['text']).encode()).hexdigest()[:10]+'.wav';D[i],ENV[i]=VOX[i]
        T[i]=t;WHO[i]=l['who'];SAY[i]=l['text'];l['t']=t;l['e']=t+D[i];g=GAP
        for q in l['tags']:
            S['ev'].setdefault(q[1:] if q[0]=='+' else q,(l['t'],l['e']))
            if q[0]=='!':g=max(g,.95)
            if q[0]=='^':g=max(g,1.25-D[i])
            if q[0]=='~':g+=float(q[1:])
        l['g']=g;t+=D[i]+g
    S['b']=t;t+=.42
for A,B in zip(SC,SC[1:]):A['b']=B['a']
SC[-1]['b']=DUR=math.ceil((t+.2)*FPS)/FPS
LN=[l for S in SC for l in S['lines']]
def cur(t):
    for l in LN:
        if l['t']<=t<l['e']:return l
def talk(who,t):
    l=cur(t)
    if l and l['who']==who:e=ENV[l['id']];return e[min(int((t-l['t'])*FPS),len(e)-1)]
    return 0.
def word(l,w):s=l['text'];return l['t']+(l['e']-l['t'])*max(0,s.lower().find(w.lower()))/len(s)
def E(i):return T[i]+D[i]
exec(open('kitbody.py').read().replace('for i in T:','for i in _near(t):'))
_ts=np.array([l['t'] for l in LN])
def _near(t):k=int(np.searchsorted(_ts,t+.03))-1;return [LN[j]['id'] for j in range(max(0,k-1),min(len(LN),k+1))][::-1]
S0=.150;BL=(.16,.42,.72);GR=(.18,.52,.30);RD=(.74,.31,.24);NV=(.13,.17,.38);PU=(.42,.27,.62);TE=(.08,.50,.54);OR=(.80,.45,.14);PK=(.70,.27,.45);SEA=(.07,.36,.60)
def mixc(a,b,k):return tuple(mix(x,y,k) for x,y in zip(a,b))
# ---------------- cached pictures
def img(S,g,x0,y0,k,al=1):
    c=g.c;m=c.get_matrix().as_tuple()
    if (abs(m[0])+abs(m[1]))*k<.004:return
    c.save();c.translate(x0,y0);c.scale(k,k);c.set_source_surface(S,0,0);c.get_source().set_filter(C.FILTER_GOOD);c.paint_with_alpha(al) if al<1 else c.paint();c.restore()
_CS={}
def contsurf(k,hexes=True,col=(.99,.97,.90)):
    key=(k,hexes)
    if key not in _CS:
        o=CONT[k];P_=o['P'];z=np.ptp(P_,0);px=(S0*2.4) if k=='AU' else 1250/max(z);r=geo.hexr(o['A']);sz=z*px+80*px/(S0*1.0 if k=='AU' else px)+120;s=C.ImageSurface(C.FORMAT_ARGB32,int(sz[0]),int(sz[1]));c=C.Context(s);g=P(c);u=px/(S0 if k=='AU' else CSC[k]);c.translate(sz[0]/2,sz[1]/2);c.scale(px,px);c.set_line_join(1)
        off=-(P_.min(0)+P_.max(0))/2;c.translate(*off)
        with g.at(10*u/px,14*u/px):path(c,o['out']);c.set_source_rgba(0,0,0,.24);c.set_line_width(14*u/px);c.stroke_preserve();c.fill()
        path(c,o['out']);c.set_source_rgb(*INK);c.set_line_width(16*u/px);c.stroke_preserve();c.set_source_rgb(1,1,1);c.set_line_width(9*u/px);c.stroke_preserve();c.set_source_rgb(*col);c.fill()
        if hexes:
            for p in P_:path(c,[geo.hexpoly(p,r)])if 0 else [c.move_to(*geo.hexpoly(p,r)[0])]+[c.line_to(*q) for q in geo.hexpoly(p,r)[1:]]+[c.close_path()]
            c.set_source_rgb(.76,.70,.56);c.set_line_width(1.5*u/px);c.stroke()
        _CS[key]=(s,px,sz/2,off)
    return _CS[key]
CSC={'AU':S0}
for k in('WA','QL','NS','TA','RF'):z=np.ptp(CONT[k]['P'],0);CSC[k]=min(500/z[1],560/z[0])
def container(g,k,hexes=True):  # call in km space origin, scale already applied
    s,px,h2,off=contsurf(k,hexes);img(s,g,-h2[0]/px-off[0],-h2[1]/px-off[1],1/px)
_RS={}
def regsurf(k,i):
    if (k,i) not in _RS:r=REG[k];_RS[k,i]=surf(r['im'],r['L']==i)
    return _RS[k,i][0]
def paintreg(g,k,i,al=1):r=REG[k];img(regsurf(k,i),g,*r['org'],1/r['px'],al)
_RC={}
def paintcount(g,k,n):
    """first n regions of a fill, newest ones flash white"""
    n=int(n)
    if _RC.get('k')!=(k,n):
        r=FINR if k=='fin' else REG[k];L=r['L'];m=(L>=0)&(L<n);b=r['im'].copy();N=r['n']
        if n<N:new=(L==n-1)|(L==n-2);b[new]=(b[new]*.45+140).astype(np.uint8)
        _RC.update(k=(k,n),s=surf(b,m))
    r=FINR if k=='fin' else REG[k];img(_RC['s'][0],g,*r['org'],1/r['px'])
FINR=dict(im=FIN['fin'][1],L=FIN['fin'][2],px=FIN['px'],org=FIN['org'],cent=FIN['cent'],ccs=[x[2] for x in FIN['order']],cum=FIN['cum'],n=119)
for r in REG.values():r['n']=len(r['ccs'])
def _tidy(r):
    # tiny offshore islets have no outline of their own, so they are not painted
    L=r['L'];n,lab,st,_=cv2.connectedComponentsWithStats((L>=0).astype(np.uint8),connectivity=8)
    for i in range(1,n):
        if st[i,4]<9000*r['px']**2:L[lab==i]=-1
_tidy(FINR);_tidy(REG['EU']);_tidy(REG['IS'])
_SS={}
def spsurf(cc):
    """sticker with shadow and outline, baked once"""
    if cc not in _SS:
        o=SPR[cc];z=np.array([o['w'],o['h']]);disp=min(.16,430/z.max()) if o['area']>9e5 else 190/z.max();px=disp*2.3;u=2.3;sz=z*px+90;s=C.ImageSurface(C.FORMAT_ARGB32,int(sz[0]),int(sz[1]));c=C.Context(s);g=P(c);c.translate(sz[0]/2,sz[1]/2);c.scale(px,px);c.set_line_join(1)
        with g.at(8*u/px,11*u/px):path(c,o['out']);c.set_source_rgba(0,0,0,.22);c.set_line_width(12*u/px);c.stroke_preserve();c.fill()
        path(c,o['out']);c.set_source_rgb(*INK);c.set_line_width(13*u/px);c.stroke_preserve();c.set_source_rgb(1,1,1);c.set_line_width(7*u/px);c.stroke_preserve();c.fill()
        S_,_a=surf(o['im'],o['m']);q=1/o['px'];c.scale(q,q);c.set_source_surface(S_,-S_.get_width()/2,-S_.get_height()/2);c.paint();_SS[cc]=(s,px,sz/2,disp)
    return _SS[cc]
def sticker(g,cc,x,y,sc,rot=0,sy=1):
    s,px,h2,_=spsurf(cc);m=g.c.get_matrix().as_tuple()
    if (abs(m[0])+abs(m[1]))*sc/px<.004 or abs(sy)<.01:return
    with g.at(x,y,sc/px,rot,sc/px*sy):g.c.set_source_surface(s,-h2[0],-h2[1]);g.c.get_source().set_filter(C.FILTER_GOOD);g.c.paint()
# ---------------- hats and props
def shades(g,x,y,s):
    for d in(-1,1):g.rr(x+d*s*1.12-s*1.0,y-s*.75,s*2.0,s*1.5,s*.5);g.ink((.08,.08,.12),INK,s*.15);g.poly([(x+d*s*1.12-s*.5,y-s*.4),(x+d*s*1.12-s*.1,y-s*.4),(x+d*s*1.12-s*.5,y+s*.2)]);g.ink((1,1,1),None,a=.35)
def hat(g,cc,x,y,s,t):
    c=g.c
    with g.at(x,y-s*1.95,s/30):
        if cc=='US':c.new_path();c.arc(0,0,56,pi,0);c.close_path();g.ink((.80,.16,.20),INK,5);g.rr(-104,-10,110,17,8);g.ink((.16,.27,.62),INK,5)
        elif cc=='GB':g.rr(-70,-6,140,15,7);g.ink((.12,.12,.16),INK,4);c.new_path();c.arc(0,-4,46,pi,0);c.close_path();g.ink((.17,.17,.22),INK,4)
        elif cc=='FR':g.circ(6,-14,66,24);g.ink((.16,.22,.50),INK,5);g.circ(8,-42,6);g.ink((.16,.22,.50),INK,4)
        elif cc in('KZ','RU','MN'):g.rr(-62,-26,124,38,17);g.ink((.72,.52,.34),INK,5);c.new_path();c.arc(0,-24,48,pi,0);c.close_path();g.ink({'KZ':(.10,.55,.68),'RU':(.45,.32,.22),'MN':(.75,.18,.2)}[cc],INK,5)
        elif cc in('CA','GL'):c.new_path();c.arc(0,-2,54,pi,0);c.close_path();g.ink((.85,.2,.22),INK,5);g.rr(-62,-12,124,24,11);g.ink((1,1,1),INK,5);g.circ(0,-60,14);g.ink((1,1,1),INK,4)
        elif cc=='TX':pass
        elif cc=='CN':pass
    if cc=='TX':bushhat(g,x,y-s*1.6,s/24,t,0,False)
    if cc in('DZ','IT'):shades(g,x,y,s)
    if cc=='IR':
        for d in(-1,1):g.circ(x+d*s*1.12,y,s*1.15);g.ink(None,(.95,.75,.2),s*.2)
def suitcase(g,x,y,k,t):
    with g.at(x,y,k,.06*sin(t*3)):g.rr(-14,-34,28,20,7);g.ink(None,INK,6);g.rr(-34,-22,68,48,9);g.ink((.62,.36,.18),INK,5);g.rr(-34,-4,68,7,2);g.ink((.42,.23,.10),None);g.rr(-6,-6,12,12,3);g.ink((.98,.8,.25),INK,3)
def umbrella(g,x,y,k,t):
    c=g.c
    with g.at(x,y,k,.08*sin(t*5)):
        g.poly([(0,10),(0,-58)],0);g.ink(None,INK,6);c.new_path();c.arc(0,-58,66,pi,0);[c.curve_to(66-44*j-8,-72,66-44*j-36,-72,22-44*j,-58) for j in range(3)];c.close_path();g.ink((.93,.25,.28),INK,5)
def rain(g,t,q,x0=0,x1=1280):
    for j in range(80):x=x0+h(j)*(x1-x0);y=((h(j,1)*760+t*640)%760)-30;g.poly([(x,y),(x-3,y+18)],0);g.ink(None,(.75,.88,1),3,a=.7*q)
def timer(g,t,a,n,x=1090,y=250):
    """big countdown n..1"""
    if not a<=t<a+n:return
    k=int(t-a);u=(t-a)-k;g.circ(x,y,92);g.ink((1,1,1),INK,8);c=g.c;c.new_path();c.move_to(x,y);c.arc(x,y,80,-pi/2,-pi/2+tau*(1-(t-a)/n));c.close_path();g.ink((1,.80,.22),None);g.gold(str(n-k),x,y,110,1+.35*exp(-9*u))
def smile(cc):return 'ok'
# ---------------- pre-scan: visitors, guests, counters, sounds
def prep(S):
    ev=S['ev'];S['vis']=[];S['land']={};S['stamp']=[];S['kk']=[(S['a'],0)];op={}
    for li,l in enumerate(S['lines']):
        for q in l['tags']:
            k,v=q[0],q[1:]
            if k=='>':
                if v in op:continue
                op[v]=dict(cc=v,a=l['t']-.05,b=1e9,bonk=None);S['vis'].append(op[v]);cue(l['t'],'001-whoosh-fast' if v!='GA' else '153-footsteps',.3,.4,.5)
            elif k=='<' and v in op:op.pop(v)['b']=l['e']-.02
            elif k=='!':
                b=l['e']+.34;op[v]['bonk']=b;op[v]['try']=l['e']-.02;HITS.append((b,20));STOP.append(b);cue(b,'098-bonk',.7);cue(b+.02,'boom-hit-medium',.45);cue(b+.12,'087-boing',.35,.3)
            elif k=='^':
                s0=l['t'];d=max(l['e']+.05,l['t']+1.1);fr=None
                if v in op:fr=op.pop(v);fr['b']=l['t']+.02;fr['cut']=True
                S['land'][v]=(s0,d,fr is not None);HITS.append((d,7));cue(s0+.3,'card-fan-1',.4,-.3);cue(d,'chips-stack-1',.5);cue(d+.04,'104-coin',.3)
            elif k=='*':S['stamp'].append((l['t']+.12,v,S['lines'][li+1]['t'] if li+1<len(S['lines']) else S['b']));cue(l['t']+.1,'045-wrong',.3)
            elif k=='#':
                n=int(v);p=S['kk'][-1][1];S['kk']+=[(l['t'],p),(max(l['e']-.15,l['t']+.6) if n-p<6 else l['t']+min(1.5,l['e']-l['t']),n)];a,b=S['kk'][-2][0],S['kk'][-1][0];m=min(n-p,14)
                for j in range(m):cue(a+(b-a)*(j+1)/m,'053-click' if j%2 else '052-pop',.22,(j%5-2)/4)
            elif k=='+':
                if v=='card':cue(l['t'],'029-stamp',.4)
                elif v=='full':cue(l['t'],'181-party-popper',.5);cue(l['t']+.05,'celebration-applause-small',.28,0,1.4);HITS.append((l['t'],9))
                elif v.startswith('timer'):
                    n=int(v[5:]);S['timer']=(l['e']-.02 if n==5 else l['e']-.3,n);a=S['timer'][0]
                    for j in range(n):cue(a+j,'072-tick',.5)
                    cue(a+n,'036-ding',.4);STOP.append((a,a+n))
for S in SC:prep(S)
def kcount(S,t):
    v=0
    for (a,p),(b,q) in zip(S['kk'],S['kk'][1:]):
        if t>=a:v=p+(q-p)*ss(t,a,b) if b>a else q
    return v
TITLE={'r1':'ROUND 1: ONE BY ONE','r2a':'ROUND 2: COPIES','r3':'ROUND 3: ALL OF EUROPE','r4':'ROUND 4: ONLY ISLANDS','r5':'ROUND 5: ROOMMATES','r6':'ROUND 6: HOW WIDE?','r7a':'ROUND 7: ONE STATE','r9':'ROUND 9: PEOPLE','fin':'FINAL ROUND: SMALLEST FIRST'}
COL={'r1':GR,'r2a':PU,'r2b':OR,'r2c':PK,'r2d':TE,'r2e':RD,'r2f':BL,'r3':BL,'r4':TE,'r5':RD,'r6':PU,'r7a':OR,'r7b':PK,'r7c':GR,'r7d':BL,'r7e':SEA,'r8':NV,'r9':GR,'fin':NV,'ans':BL,'end':GR}
def card(g,S,t):
    if 'card' in S['ev']:a,b=S['ev']['card'];g.tag(TITLE[S['id']],640,150,54,vis(t,a-.05,b+.15),-.03+.01*sin(t*6))
def visitors(g,S,t,cx,cy,sc,pos,draw=True,x0=1010,y0=380):
    """returns list of (cc,x,y,scale,rot,face) for guests standing beside the map"""
    o=[]
    for v in S['vis']:
        a,b=v['a'],v['b'];cc=v['cc']
        if not a<=t<b+.45:continue
        if v.get('cut') and t>=b:continue
        big=cc in SPR and SPR[cc]['area']>9e5;x=mix(1640,x0,out(t,a,a+.5));y=y0+6*sin(t*4);r=0;s=sc if big else (spsurf(cc)[3]*.95 if cc in SPR else 0);bk=v['bonk'];st='ok'
        if cc=='IR' or cc=='GB' and 0:s=sc
        if bk and t>=v['try']:
            q=cl((t-v['try'])/(bk-v['try']));tx=cx+(150 if not big else 330*sc/S0 +190*(SPR[cc]['w']*sc/640));x=mix(x0,min(tx,x0-120),q*q);y=y0-90*sin(pi*q);st='smug'
            if t>=bk:w=t-bk;q=out(w,0,.55);x=mix(min(tx,x0-120),x0,q);y=y0-190*sin(pi*cl(w/.55));r=.4*sin(pi*cl(w/.55));st='shock' if w<.6 else 'sad'
        if t>b:x=mix(x0,1700,ss(t,b,b+.42))
        o.append((cc,x,y,s,r,st))
    return o
def drawvis(g,V,t):
    for cc,x,y,s,r,st in V:
        if cc in SPR:
            f=SPR[cc]['face']*s;fs=cl(min(SPR[cc]['w'],SPR[cc]['h'])*s*.105,13,30)
            with g.at(x,y,1,r):
                sticker(g,cc,0,0,s,0,1+.04*talk(cc,t));face(g,f[0],f[1],fs,t,st,talk(cc,t),(-.8,0),len(cc)+ord(cc[1]));hat(g,cc,f[0],f[1],fs,t)
                if cc=='GA':suitcase(g,92,62,.9,t)
        else:
            with g.at(x,y,1,r):ball(g,cc,0,0,78,t,ord(cc[0]),st,talk(cc,t),(-.8,0));hat(g,cc,0,-8,21,t)
def bigk(S,t):
    """how much the map must move over for a big guest: (0..1, scale)"""
    k=0;s=1
    for v in S['vis']:
        if v['cc'] in SPR and SPR[v['cc']]['area']>9e5:
            u=ss(t,v['a']-.1,v['a']+.4)*(1-ss(t,v['b'],v['b']+.45));
            if u>k:k=u;s=min(1,580/(SPR[v['cc']]['w']*S0))
        else:
            u=.55*ss(t,v['a']-.1,v['a']+.4)*(1-ss(t,v['b'],v['b']+.45))
            if u>k:k=u;s=1
    return k,s
class cam:
    """punch in on whoever has a joke"""
    def __init__(s,g,S,t,pos,z=None):
        s.g=g;Z=1;fx,fy=640,360
        for j,l in enumerate(S['lines']):
            if l['who'] in pos and l['who']!='N' and not any(q[0] in '^!#+>' for q in l['tags']) and (int(l['id'][-2:])%5 in(0,2,3)) and l['t']-.15<t<l['e']+.35:
                k=ss(t,l['t']-.12,l['t']+.14)*(1-ss(t,l['e']+.05,l['e']+.32));Z=1+.42*k;fx,fy=pos[l['who']]
        if z:Z,fx,fy=z
        s.a=(Z,cl(fx,640-640*(1-1/Z)-0,640+640*(1-1/Z)) if 0 else fx,fy)
    def __enter__(s):
        Z,x,y=s.a;k=(Z-1)/max(Z,1);ox=(640-x)*min(1,(Z-1)*2.0)*.8;oy=(350-y)*min(1,(Z-1)*2.0)*.8;s.g.c.save();s.g.c.translate(x+ox,y+oy);s.g.c.scale(Z,Z);s.g.c.translate(-x,-y)
    def __exit__(s,*a):s.g.c.restore()
def notes(g,t,a,x,y):
    for j in range(5):
        q=((t-a)*.6+j/5)%1;X=x+60*sin(j*2+q*5);Y=y-150*q
        with g.at(X,Y,1.1):g.circ(-6,10,8,6);g.ink((1,.88,.3),INK,3);g.poly([(1,10),(1,-16),(13,-10)],0);g.ink(None,INK,4)
def bob(t):return 5*sin(t*3)
def fly(g,src,cells_,t,t0,t1,sx,sy,sc,scA,A,lift=150):
    o=SPR[src];Q=o['P'];a=np.argsort(Q[:,0]+Q[:,1]*.35);b=np.argsort(cells_[:,0]+cells_[:,1]*.35);n=min(len(a),len(b),340);ia=np.linspace(0,len(a)-1,n).astype(int);ib=np.linspace(0,len(b)-1,n).astype(int);c=g.c;R=geo.hexr(A)*scA*math.sqrt(len(b)/n)
    for i in range(n):
        q=Q[a[ia[i]]];p=cells_[b[ib[i]]];d=.42*i/n+.10*h(i);k=ss(t,t0+d*(t1-t0),t0+(d+.45)*(t1-t0));x=mix(sx+q[0]*sc,p[0]*scA,k);y=mix(sy+q[1]*sc,p[1]*scA,k)-sin(pi*k)*lift*(.6+.6*h(i,1));r=R*(1+.25*sin(pi*k));w=sin(pi*k)*4*(h(i,2)-.5)
        c.new_path();[c.line_to(x+r*cos(w+e),y+r*sin(w+e)) for e in np.arange(6)*pi/3+pi/6];c.close_path();c.set_source_rgb(*o['col'][a[ia[i]]]);c.fill()
SHAPE={'QL':'QUEENSLAND','WA':'WESTERN AUSTRALIA','NS':'NEW SOUTH WALES','TA':'TASMANIA','RF':'GREAT BARRIER REEF'}
def sc_fit(g,S,t):
    ev=S['ev'];k=S['arg'][:2];sid=S['id'];RK=sid if sid in REG else None;R=REG[RK];au=k=='AU';sc=CSC[k];full=ev.get('full',(1e9,))[0]
    bk,bs=bigk(S,t);cx=mix(640 if au else 560,345 if au else 420,bk);sc=sc*mix(1,bs,bk);cy=385+bob(t)*.4;bg(g,t,COL[sid],rays=ss(t,full,full+.2)*.9)
    if k=='RF':
        for i in range(26):
            q=(t*.18+h(i))%1;g.circ(h(i,1)*1280,740-780*q,4+9*h(i,2));g.ink(None,(1,1,1),2.5,a=.5)
    CC=R['ccs'];L=S['land'];done=[t>=L[c][1] if c in L else False for c in CC];n=sum(done);V=visitors(g,S,t,cx,cy,sc,None);pos={v[0]:(v[1],v[2]) for v in V};off={}
    for i,c in enumerate(CC):
        p=R['cent'][i]*sc;dy=60*(c=='IN')+62*(c=='SA')+50*(c=='AR')+44*(c in('MX','IR','TR','LK'))*(k!='AU') ;fs=cl(math.sqrt((R['lab']==i).sum()*R['A'])*sc*.115,11,30);off[c]=(p[0],p[1]+dy,fs)
        if done[i]:pos[c]=(cx+p[0],cy+p[1]+dy)
    free=R['P'][(R['lab']>=n)|(R['lab']<0)] if n<len(CC) else R['P'];fp=free[np.argmin(np.hypot(*(free-free.mean(0)).T))]*sc if n and n<len(CC) else (np.array([-20,5]) if au else CONT[k]['P'][np.argmin(np.hypot(*(CONT[k]['P']-CONT[k]['P'].mean(0)).T))]*sc);
    if au or k=='TA':pos['AU' if au else 'TA']=(cx+fp[0],cy+fp[1])
    a=S['a'];wob=1+.02*sum(exp(-7*(t-L[c][1]))*cos((t-L[c][1])*26) for c in L if t>L[c][1]);bonk=max([t-v['bonk'] for v in S['vis'] if v['bonk'] and t>v['bonk']] or [9e9],key=lambda q:-q);bonk=min([t-v['bonk'] for v in S['vis'] if v['bonk'] and t>v['bonk']] or [99]);p=20*exp(-7*bonk)*sin(bonk*30)
    with cam(g,S,t,pos):
        with g.at(cx-abs(p)*.5,cy+p,wob):
            with g.at(0,0,sc):
                container(g,k)
                for i in range(len(CC)):
                    if done[i]:paintreg(g,RK,i)
            me='TA' if k=='TA' else 'AU'
            if (n<len(CC) and not(k=='WA' and n)) or (au or me=='TA') and talk(me,t)>0:
                if n>=len(CC):fp=np.array([0,-20 if au else -95])
                face(g,fp[0],fp[1],28 if n==0 else 22,t,'angry' if bonk<1.2 else 'ok',talk(me,t) if (au or me=='TA') else 0,(.8*bk,0),2)
            if au:bushhat(g,-20*sc/S0,-196*sc/S0,1.4*sc/S0,t,-.07-(.25*sin(bonk*18)*exp(-4*bonk) if bonk<3 else 0))
            for i,c in enumerate(CC):
                if done[i]:x,y,fs=off[c];face(g,x,y,fs,t,'ok',talk(c,t),(.4*sin(t+i),0),i+6);hat(g,c,x,y,fs,t)
                elif c in L and t>=L[c][0]:
                    s0,d,fr=L[c];kk=c if au else f'{c}@{k}';sg=1 if (fr or i%2) else -1;sx=sg*(500 if au else 470);w0=s0+.32;x=mix(sg*1000,sx,out(t,s0,s0+.3)) if not fr else sx
                    if t<w0:sticker(g,c,x,-20,sc);face(g,x+SPR[c]['face'][0]*sc,-20+SPR[c]['face'][1]*sc,20,t,'ok',0,(-sg*.7,0),i+6)
                    else:fly(g,kk if kk in SPR else c,R['P'][R['lab']==i],t,w0,d,sx,-20,sc,sc,R['A'])
            ld=[(L[c][1],R['cent'][i]*sc) for i,c in enumerate(CC) if c in L and t>=L[c][1]]
            if ld:q,pp=max(ld,key=lambda z:z[0]);stars(g,*pp,t,q,9,150)
            if 'snack' in ev and ev['snack'][0]<t<ev['snack'][1]+3:
                for j in range(3):
                    with g.at(-330+j*62,150-20*abs(sin(t*6+j)),pop(t,ev['snack'][0]+.1*j)):g.poly([(0,-24),(26,18),(-26,18)]);g.ink((.93,.66,.26),INK,5)
            for e in('ball','ball2'):
                if e in ev and ev[e][0]<t<ev[e][1]+2.2:
                    u=t-ev[e][0];x=340+40*sin(u*2) if e=='ball' else mix(60,900,out(u,0,.9));y=70-90*abs(sin(u*5)) if e=='ball' else -60*sin(u*2)
                    with g.at(x,y,1,u*5):g.circ(0,0,26);g.ink((1,1,1),INK,5);g.poly([(cos(j*tau/5)*11,sin(j*tau/5)*11) for j in range(5)]);g.ink(INK,None);[(g.poly([(cos(j*tau/5)*11,sin(j*tau/5)*11),(cos(j*tau/5)*25,sin(j*tau/5)*25)],0),g.ink(None,INK,3)) for j in range(5)]
        if not au:
            for l in S['lines']:
                if l['who']=='AU' and l['t']-.2<t<l['e']+.35:q=vis(t,l['t']-.2,l['e']+.35);ball(g,'AU',210,330,80*q,t,2,'ok',talk('AU',t),(.8,0));bushhat(g,210,275,.95*q,t,-.07)
        for v in S['vis']:
            if v['bonk']:stars(g,mix(cx,1010,.45),350,t,v['bonk'],11,200)
        drawvis(g,V,t)
    if 'door' in ev:
        da=ev['door'][0];db=S['timer'][0]+S['timer'][1]+.05
        for j,(c,nme) in enumerate((('DZ','ALGERIA'),('CD','DR CONGO'),('SA','SAUDI ARABIA'))):
            q=vis(t,da+.05+.55*j,db);
            if q>0:ball(g,c,1130,190+j*165,52*q,t,j,'hey',0,(-.8,0));g.tag(nme,1130,265+j*165,25,q)
    pc=0
    for i,c in enumerate(CC):
        if c in L:pc=mix(pc,R['cum'][i],out(t,L[c][1]-.1,L[c][1]+.35))
    lb=f'{n} COUNTR'+('Y' if n==1 else 'IES');tx=None;sh=0
    for v in S['vis']:
        if v['bonk'] and v['bonk']<=t<v['b']:
            w=t-v['bonk'];pc=pc+SPR[v['cc']]['area']/CONT[k]['area']*100*out(w,0,.4);sh=8*sin(t*60)*(w<.5);tx=f'{pc:.0f}%' if pc>101 else f'{pc:.1f}%'
    hud(g,vis(t,a+.5,1e9),lb,pc,sh,tx)
    if not au:g.tag(SHAPE[k],1010,150,40,vis(t,ev['card'][1]+.2 if 'card' in ev else a+.35,1e9),-.02)
    for a_,s_,b_ in S['stamp']:
        if len(s_)<7:g.gold(s_,640,600,112,vis(t,a_,b_),-.05,((1,.75,.6),(.95,.25,.18)))
        else:g.tag(s_,640,590,46,vis(t,a_,b_),-.03,(.97,.42,.36))
    if full<1e8:g.gold('FULL!',1105,310,120,vis(t,full,full+3.2),.09+.03*sin(t*8));confetti(g,t,full)
    if 'timer' in S:timer(g,t,*S['timer'],x=150,y=230)
    card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def sc_copies(g,S,t):
    cc,n_=S['arg'].split()[:2];N=int(n_);R=REG[cc];ev=S['ev'];tw=ev['two'];al=ev['all'][0]+.05;t1=tw[0];t2=mix(tw[0],tw[1],.55 if cc!='GB' else .5);bg(g,t,COL[S['id']]);um=ev.get('umb')
    n=0 if t<t1 else 1 if t<t2 else 2 if t<tw[1] else min(N,2+int((N-2)*cl((t-tw[1])/(al+.25-tw[1]))**1.3+1e-6));cx,cy=520,378+bob(t)*.4;lv=1-ss(t,t2,t2+.45);cen=R['cent']*S0;pos={'AU':(cx,cy),cc:(cx+cen[N//2][0],cy+cen[N//2][1]) if lv<.5 else (1010,400)};pc=min(n/N,1)*R['cum'][-1]
    with cam(g,S,t,pos):
        with g.at(cx,cy,1+.03*exp(-6*max(0,t-al))*(t>al)):
            with g.at(0,0,S0):container(g,'AU');paintcount(g,cc,n) if n else None
            tk=talk(cc,t);ka=talk('AU',t)
            if n==0 or ka>0 or (cur(t) or {}).get('who')=='AU':face(g,0,0,30,t,'ok',ka,(.8*lv,0),2)
            else:
                for i in range(n):face(g,cen[i][0],cen[i][1],(10 if N>15 else 15),t,'ok' if t<al else ('hey','ok','smug','hey')[i%4],tk if (t>tw[1] or i<2) else 0,(.5*sin(t*2+i),0),i)
            bushhat(g,-20,-196,1.4,t,-.07)
        if um and t>um[0]-.1:umbrella(g,590,430,1.7*pop(t,um[0]),t);rain(g,t,pop(t,um[0]),130,900)
        if lv>0:
            a=[v['a'] for v in S['vis']][0];x=mix(1600,1030,out(t,a,a+.5))+430*(1-lv);o=SPR[cc];s=min(330/o['h'],380/o['w']);f=o['face']*s
            if t>a:sticker(g,cc,x,400+6*sin(t*4),s);face(g,x+f[0],400+f[1],24,t,'ok',tk,(-.7,0),4);hat(g,cc,x+f[0],400+f[1],24,t)
    if n>0:q=ss(t,t2,t2+.5);g.gold(f'x{n}',mix(1190,1080,q),mix(180,290,q),mix(100,190,q),1+.06*(n<N)*sin(t*40),-.04)
    if t>al+.3:g.tag(f'{R["cum"][-1]:.0f}% full',1080,430,38,pop(t,al+.3),.03);confetti(g,t,al,60)
    hud(g,vis(t,t1-.1,1e9),f'{dict(GB="UK",TX="TEXAS",JP="JAPAN",NZ="N. ZEALAND",DE="GERMANY",GA="GABON")[cc]} COPIES',pc);card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def sc_fill(g,S,t):
    k=S['arg'][:2];R=REG[k];ev=S['ev'];full=ev['full'][0];n=int(round(kcount(S,t)));pc=float(np.interp(kcount(S,t),np.arange(0,len(R['ccs'])+1),np.r_[0,R['cum']]));bg(g,t,COL[S['id']],rays=ss(t,full,full+.2)*(1-ss(t,full+2.5,full+3)));bk,bs=bigk(S,t);cx=mix(640,330,bk);cy=385+bob(t)*.4;sc=S0*mix(1,bs,bk);V=visitors(g,S,t,cx,cy,sc,None,x0=1000);pos={v[0]:(v[1],v[2]) for v in V};cen=R['cent']*sc
    for i,c in enumerate(R['ccs']):
        if i<n:pos[c]=(cx+cen[i][0],cy+cen[i][1])
    pre=[c for c in(('FR','IT','DE') if k=='EU' else ('JP',)) if n==0 and t>ev['timer3'][1]]
    for j,c in enumerate(pre):pos[c]=(1100,210+j*150)
    ap=np.array([-60,0])*sc/S0 if n<4 else np.array([20,0]);pos['AU']=(cx+ap[0],cy+ap[1]);z=None
    if 'vatican' in ev:
        q=ss(t,ev['vatican'][0]-.1,ev['vatican'][0]+.4)*(1-ss(t,ev['vatican2'][1]+1.9,ev['vatican2'][1]+2.4));i=R['ccs'].index('VA')
        if q>0:z=(exp(q*math.log(9)),*pos['VA'])
    with cam(g,S,t,pos,z):
        with g.at(cx,cy):
            with g.at(0,0,sc):container(g,'AU');paintcount(g,k,n) if n else None
            l=cur(t);who=l['who'] if l else None;ka=talk('AU',t)
            if (z is None or z[0]<1.3):face(g,ap[0],ap[1],28*sc/S0,t,'hey' if n else 'ok',ka,(.7*sin(t*1.3),0),2)
            bushhat(g,-20*sc/S0,-196*sc/S0,1.4*sc/S0,t,-.07)
            for i,c in enumerate(R['ccs'][:n]):
                if c!='VA' and any(q['who']==c and q['t']-.25<t<q['e']+.3 for q in S['lines']):face(g,cen[i][0],cen[i][1],cl(math.sqrt((R['lab']==i).sum()*R['A'])*sc*.16,11,24),t,'ok',talk(c,t),(.3,0),i);hat(g,c,cen[i][0],cen[i][1],cl(math.sqrt((R['lab']==i).sum()*R['A'])*sc*.16,11,24),t)
            if z and z[0]>1.05:i=R['ccs'].index('VA');ball(g,'VA',cen[i][0],cen[i][1],7.5,t,1,'hey',talk('VA',t),(0,0))
        if 'music' in ev and ev['music'][0]<t<ev['music'][1]+2.6:notes(g,t,ev['music'][0],*pos.get('CU',(640,300)))
        drawvis(g,V,t)
        for v in S['vis']:
            if v['bonk']:stars(g,600,350,t,v['bonk'],11,200)
        for j,c in enumerate(pre):q=pop(t,ev['timer3'][1]+.1*j);ball(g,c,1100,210+j*150,62*q,t,j,'ok',talk(c,t),(-.8,0));q>.5 and hat(g,c,1100,204+j*150,17,t)
    if 'land' in ev:
        LL=['KZ','TD','NE','ML','ET','BO','MN','ZM','AF','CF','SS','BW','PY','ZW','UZ','TM','LA','UG','BY','KG','NP','TJ','HU','AT','CZ','RS','CH','BT','SK','MW','AZ','BF','AM','MD','MK','LS','SZ','RW','BI','LI','LU','AD','SM','VA'];a=ev['land'][0];e=[l for l in S['lines'] if l['who']=='GA'][0]['t']-.2
        for j,c in enumerate(LL):
            q=vis(t,a+.3+j*.05,e,.3);x=60+(j%22)*55.5;y=(118 if j<22 else 612)+8*sin(t*5+j)
            if q>0:ball(g,c,x,y,25*q,t,j,'hey',talk(c,t),(0,.5 if j<22 else -.5))
    stp=S['stamp'];p2=pc
    for a_,s_,b_ in stp:g.gold(s_,640,560 if k=='EU' else 380,130,vis(t,a_,b_+1.4),-.05,((1,.75,.6),(.95,.25,.18)))
    hud(g,vis(t,S['a']+.5,1e9),f'{n} '+('COUNTRIES' if k=='EU' else 'ISLANDS'),pc)
    g.gold('THEY FIT!' if k=='IS' else 'IT FITS!',1060,300,92,vis(t,full,full+2.6),.06);confetti(g,t,full)
    if 'timer' in S:timer(g,t,*S['timer'],x=165,y=240)
    if n>0:g.gold(str(n),165,250,120,vis(t,S['kk'][1][0],S['vis'][0]['a'] if S['vis'] else 1e9))
    card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def sc_hook(g,S,t):
    ev=S['ev'];a=ev['area'][0];st=ev['stay'][0];gu=ev['guess'][0];su=ev['sub'][0];bg(g,t,mixc(mixc(BL,TE,ss(t,a-.1,a+.4)),GR,ss(t,st-.2,st+.2)),rays=.7*(1-ss(t,a-.2,a+.3))+.7*ss(t,su,su+.3))
    for i,cc in enumerate(['JP','FR','EG','MX','KE','IT','PE','NO','TH','GH','CU','NZ','PL','VN']):
        u=(t+.55-i*.10);x=60+i*90;y=-60+780*u*u
        if y>250+80*h(i):v=u-math.sqrt((310+80*h(i))/780);x+=(1 if i>6 else -1)*v*360;y=250+80*h(i)-620*v+950*v*v
        if -50<y<780 and t<a:ball(g,cc,x,y,34,t,i,'shock')
    k=ss(t,a-.05,a+.45);k2=ss(t,st-.2,st+.3);cx=mix(mix(640,470,k),600,k2);cy=mix(408,375,k)+bob(t);sc=mix(.134,S0*.93,k);hx,hy=ev['hex'];V=visitors(g,S,t,cx,cy,.105,None,x0=1040,y0=400);pos={v[0]:(v[1],v[2]) for v in V};fits=mix(word(S['lines'][6],'stays')-.7,0,0);b=word(S['lines'][7],'bounces');q=ss(t,gu+.1,gu+.4)*(1-ss(t,ev['guess'][1]+.35,ev['guess'][1]+.6));pos['AU']=(cx,cy+(100*k2))
    with cam(g,S,t,pos):
        with g.at(cx,cy,(1+.05*exp(-4*t)*sin(t*20))*(1-.1*q)):
            with g.at(0,0,sc):container(g,'AU',t>hx+1.2) if t<hx or t>hx+1.2 else (container(g,'AU',False),[ (path(g.c,[geo.hexpoly(p,62)]),g.c.set_source_rgba(1,.8,.25,.7*max(0,1-abs(w-.4)*2)),g.c.fill_preserve(),g.c.set_source_rgba(.76,.70,.56,cl(w)),g.c.set_line_width(10),g.c.stroke()) for p in CONT['AU']['P'] for w in [(t-hx)/1.2*1.8-(p[0]+2000)/4000] if w>0])
            if t>st:
                u=out(t,fits-.3,fits+.3);
                with g.at(mix(-700,-130,u),mix(-200,20,u)-160*sin(pi*u)):sticker(g,'GB',0,0,.24);face(g,SPR['GB']['face'][0]*.24,SPR['GB']['face'][1]*.24,13,t,'ok',0,(0,0),4)
            face(g,10*k2,-20+110*k2,mix(35,26,k2),t,'smug' if t<a else 'ok',talk('AU',t),(.5*sin(t*1.6),-.2*k2),2);bushhat(g,-6,-180,1.45,t,-.07)
        if st<t<V[0][1]+9 if 0 else (st<t):
            t2=S['lines'][7]['t']+.1
            if t2<t<b+1.2:
                u=cl((t-t2)/(b-t2));v=max(0,t-b);x=mix(1500,cx+260,u)+v*900;y=mix(120,330,u)-120*sin(pi*u)-500*v+500*v*v
                with g.at(x,y,1,v*5):sticker(g,'BR',0,0,.12);face(g,0,-10,24,t,'shock' if v>0 else 'smug',0,(-.5,0),5)
        drawvis(g,V,t)
    if t<a:g.gold('HOW MANY?',640,72,100,pop(t,.02)*(1-ss(t,a-.2,a)),-.03+.02*sin(t*6))
    else:
        w=word(S['lines'][3],'seven');e=st-.15;g.tag('AUSTRALIA',985,170,46,vis(t,a+.1,e),-.03);g.gold(f'{7.7*out(t,w,w+1.0):.1f}M',985,300,150,vis(t,w,e));g.text('square kilometers',985,402,36,'Lilita One',(1,1,1),5,a=ss(t,w+.7,w+.9)*(1-ss(t,e-.2,e)));g.tag('= 769 hexagons',985,480,38,vis(t,hx+.6,e),.02,(1,1,1))
        sp=ev['spider'];sq=vis(t,sp[0]-.3,1e9)
        if sp[0]-.35<t<st:spider(g,745,mix(-60,215,out(t,sp[0]-.35,sp[0]+.35))+6*sin(t*5),1.05,t)
        g.tag('FITS = STAYS',250,130,40,vis(t,fits,gu),-.05,(.35,.85,.45));g.tag('TOO BIG = BOUNCES',1010,130,40,vis(t,b-.1,gu),.05,(.97,.42,.36));stars(g,870,330,t,b,9,170)
        ge=ev['guess'][1]+.5;nn=str(int(h(int(t*18))*195)) if t<ev['guess'][1]-.4 else '???';g.gold(nn,600,370,230,vis(t,gu+.2,ge),.02*sin(t*9));g.gold('GUESS NOW!',640,110,90,vis(t,gu,ge),-.03)
        g.tag('SUBSCRIBE',1040,330,60,vis(t,su+.1,1e9),-.04+.03*sin(t*7),(.92,.2,.2),(1,1,1));guide(g,t,120,560,.95,(.6,-.3))
def house(g,x,y,s,col,roof,who,t,mood='ok',look=(0,0)):
    with g.at(x,y,s):g.rr(-38,-40,76,74,8);g.ink(col,INK,5);g.poly([(-50,-34),(0,-82),(50,-34)]);g.ink(roof,INK,5);face(g,0,-14,11,t,mood,talk(who,t),look,ord(who[1]))
def clock(g,x,y,r,hh,mm,k):
    if k<=.01:return
    with g.at(x,y,k):
        g.circ(0,0,r);g.ink((1,1,1),INK,6)
        for i in range(12):a=i*tau/12;g.poly([(cos(a)*r*.80,sin(a)*r*.80),(cos(a)*r*.92,sin(a)*r*.92)],0);g.ink(None,INK,3)
        for a,l,w in(((hh+mm/60)/12*tau-pi/2,.5,7),(mm/60*tau-pi/2,.76,5)):g.poly([(0,0),(cos(a)*r*l,sin(a)*r*l)],0);g.c.set_line_cap(1);g.ink(None,INK,w)
_lf=geo.laea(134,-27);_c0=None
def aupt(lo,la):
    global _c0
    if _c0 is None:s=geo.transform(_lf,geo.geom('Australia').intersection(geo.box(110,-45,155,-9)));P_=geo.cells(s,10000,769);_c0=(P_.min(0)+P_.max(0))/2
    x,y=_lf(lo,la);return np.array([float(x),float(y)])-_c0
PTS=None
def sc_wide(g,S,t):
    global PTS
    if PTS is None:PTS={k:aupt(*v) for k,v in dict(PE=(115.86,-31.95),SY=(151.2,-33.87),JK=(106.85,-6.2),EU=(128.88,-31.68)).items()}
    ev=S['ev'];bg(g,t,COL['r6']);ja=ev['jak'][0];jk=ss(t,ja-.1,ja+.5)*(1-ss(t,ev['clock'][0]-.4,ev['clock'][0]));cx=mix(640,760,jk);cy=mix(385,430,jk);sc=mix(S0,.125,jk);pp={k:(cx+v[0]*sc,cy+v[1]*sc) for k,v in PTS.items()};pos=dict(pp);pos['AU']=(cx,cy)
    with cam(g,S,t,{k:v for k,v in pos.items() if k!='JK'}):
        with g.at(cx,cy,sc):container(g,'AU')
        with g.at(cx,cy):face(g,0,-50*sc/S0,26,t,'ok',0,(.6*sin(t),.5),2);bushhat(g,-20*sc/S0,-196*sc/S0,1.4*sc/S0,t,-.07)
        a=ev['pins'][0];l=S['lines'][1];kp=pop(t,a+.1);ks=pop(t,word(l,'sydney'))
        la=ev['line'][0];k=ss(t,la,la+1.1)*(1-ss(t,ja-.2,ja));Pq,Sq=pp['PE'],pp['SY']
        def seg(A,B,k,col):
            if k<=0:return
            for w,cc in((13,INK),(7,col)):g.poly([A,(mix(A[0],B[0],k),mix(A[1],B[1],k))],0);g.c.set_line_cap(1);g.ink(None,cc,w)
        seg((Pq[0]+34,Pq[1]+6),(Sq[0]-34,Sq[1]+6),k,(1,.82,.2));seg((Pq[0]+10,Pq[1]-60),(Sq[0]-40,Sq[1]-20),jk,(.95,.35,.3));seg((Pq[0],Pq[1]-60),(pp['JK'][0]+20,pp['JK'][1]+30),ss(t,ja+.3,ja+1.2)*jk,(.35,.9,.5))
        if jk>0:q=pop(t,ja+.3)*jk;ball(g,'ID',*pp['JK'],44*q,t,3,'ok',0,(.5,.5));g.tag('JAKARTA',pp['JK'][0]+130,pp['JK'][1]-6,28,q)
        house(g,Pq[0],Pq[1],kp,(1,.80,.35),(.85,.30,.22),'PE',t,'ok',(.8,0));house(g,Sq[0],Sq[1],ks,(.75,.90,1),(.20,.40,.75),'SY',t,'ok',(-.8,0));g.tag('PERTH',Pq[0]-20,Pq[1]+62,26,kp);g.tag('SYDNEY',Sq[0]+20,Sq[1]+62,26,ks)
        ca=ev['clock'][0];su=S['lines'][11]['t'];clock(g,Pq[0]-10,Pq[1]-160,48,6,0,pop(t,ca+.1));clock(g,Sq[0]+20,Sq[1]-170,48,mix(8,9,ss(t,su,su+.5)*(1-ss(t,S['lines'][13]['t']-.3,S['lines'][13]['t']))),0,pop(t,ca+.3))
        e=ev['eucla'][0];w=word(S['lines'][13],'eucla');q=pop(t,w-.1);x,y=pp['EU']
        if q>0:house(g,x,y,.8*q,(.70,.90,.55),(.45,.32,.22),'EU',t,'smug',(0,.2));g.tag('EUCLA',x,y+52,24,q);clock(g,x,y+122,42,6,45,pop(t,e+1.6 if e+1.6>w else w+.3))
    g.tag('3,300 km',640,600,50,vis(t,la+.8,ja-.1),-.02);g.tag('ABOUT 3,000 km',215,250,38,vis(t,ja+1.0,ev['clock'][0]-.3),.02,(.35,.9,.5));g.tag('+2 HOURS',1080,120,40,vis(t,ca+.8,su+.1),.03);g.tag('+3 IN SUMMER',1080,120,40,vis(t,su+.2,S['lines'][12]['e']),.03,(1,.6,.2));card(g,S,t);guide(g,t,120,585,.85,(.7,-.3))
def moonface(g,x,y,R_,t,mood='ok'):
    g.circ(x+8,y+12,R_);g.ink((0,0,0),None,a=.3);g.circ(x,y,R_);g.ink((.86,.87,.90),INK,9)
    for a,b,r in((-.55,-.45,.17),(.5,-.55,.12),(.62,.25,.19),(-.35,.62,.14),(.15,.72,.09),(-.72,.12,.09),(.05,-.75,.08)):g.circ(x+a*R_,y+b*R_,r*R_);g.ink((.74,.75,.80),(.62,.63,.70),4)
    face(g,x,y-10,28,t,mood,talk('MO',t),(-.6,0),7)
def sc_moon(g,S,t):
    ev=S['ev'];bg(g,t,NV,grid=0);c=g.c
    for i in range(90):g.circ(h(i)*1280,h(i,1)*700,1+2*h(i,2));g.ink((1,1,.9),None,a=.4+.5*abs(sin(t*1.5+i)))
    m=ev['moon'][0];un=ev['unroll'][0];S_=.125;k=ss(t,m-.1,m+.4);cx=mix(640,335,k);cy=370+bob(t);u=ss(t,un+.9,un+1.7);R_=3475/2*S_;mx=mix(1700,925,out(t,m,m+.6));gone=ss(t,un+.6,un+1.1)*(1-ss(t,ev['unroll'][1]+.1,ev['unroll'][1]+.5));pos={'AU':(cx,cy),'MO':(mx,cy)};nt=vis(t,ev['say'][0]+.2,m-.1)
    with cam(g,S,t,pos):
        with g.at(cx,cy):
            with g.at(0,0,S_):container(g,'AU',False)
            face(g,0,-10,30,t,'smug' if t>ev['true'][0] else 'ok',talk('AU',t),(.8*k,0),2);bushhat(g,-16,-164,1.2,t,-.07)
        moonface(g,mx,cy,R_*(1-gone)+.1,t,'ok') if gone<.99 else None
    if gone>0:
        for j in range(5):
            q=pop(t,un+1.0+j*.18)*gone
            with g.at(735+(j%3)*175+(88 if j>2 else 0),255+(j//3)*200,q):
                with g.at(0,0,.040):container(g,'AU',False);path(c,CONT['AU']['out']);c.set_source_rgba(.62,.64,.72,.75 if j<4 else .55);c.fill()
                g.text(str(j+1),0,14,46,'Lilita One',(1,1,1),5)
        g.tag('4.9 x AUSTRALIA',900,560,44,vis(t,un+2.0,ev['unroll'][1]+.3),-.02)
    if nt>0:
        with g.at(980,240,nt,.04):g.rr(-230,-90,460,180,24);g.ink((1,1,1),INK,6);g.text('"Australia is wider',0,-14,38,'Lilita One',INK);g.text('than the Moon"',0,38,38,'Lilita One',INK)
    def rule(x0,x1,y,k,lab,col):
        if k<=0:return
        xm=(x0+x1)/2;w=(x1-x0)/2*k
        for ww,cc in((14,INK),(7,col)):g.poly([(xm-w,y),(xm+w,y)],0);g.c.set_line_cap(1);g.ink(None,cc,ww);[(g.poly([(xm+d*w,y-16),(xm+d*w,y+16)],0),g.ink(None,cc,ww)) for d in(-1,1)]
        g.tag(lab,xm,y+4,36,cl(k*1.2-.2),0)
    f=1-ss(t,un-.1,un+.2);a=ev['mline'];b=ev['aline'];rule(mx-R_,mx+R_,628-20,out(t,a[0]+.2,a[0]+1.0)*f,'3,475 km',(.8,.85,1));wA=np.ptp(CONT['AU']['P'][:,0])*S_/2;rule(cx-wA,cx+wA,608,out(t,b[0]+.1,b[0]+.9)*f,'almost 4,000 km',(1,.82,.2))
    tr=ev['true'][0];g.gold('TRUE!',640,110,130,vis(t,tr,tr+3.0),-.04+.02*sin(t*8),((.7,1,.6),(.2,.75,.35)));confetti(g,t,tr);g.tag('ROUND 8: THE MOON',640,120,52,vis(t,m-.05,ev['moon'][1]+.3),-.03)
    timer(g,t,*S['timer'],x=640,y=330);guide(g,t,110,585,.85,(.7,-.4))
PP=CONT['AU']['P'][np.random.default_rng(4).permutation(769)]
def sc_people(g,S,t):
    ev=S['ev'];sh=ev['sheep'];pk=ev['pack'];co=ev['count'];ni=ev['nine'];bg(g,t,COL['r9'],rays=ss(t,ni[0],ni[0]+.2));V=visitors(g,S,t,560,385,S0,None,x0=1080,y0=430);pos={v[0]:(v[1],v[2]) for v in V};cx,cy=560,385+bob(t)*.4;p=ss(t,co[0]+.3,ni[0]-.05);n=0 if t<ev['now'][0]+.3 else int(28*out(t,ev['now'][0]+.3,ev['now'][0]+1.6));s=int(79*out(t,sh[0]+.3,sh[0]+1.6))*(t<pk[0]);n=int(max(n,28+260*ss(t,pk[0]+.2,pk[0]+1.3)*(1) if t>pk[0] else n));n=int(mix(n,769,p));pos['AU']=(cx,cy);pos['BD']=(1080,300);pos['SH']=(1075,300)
    with cam(g,S,t,pos):
        with g.at(cx,cy):
            with g.at(0,0,S0):container(g,'AU')
            for i in range(n):x,y=PP[i]*S0;y-=3*abs(sin(t*6+i));g.circ(x,y+3,6.5);g.ink([(.95,.45,.35),(.35,.6,.95),(.98,.78,.25),(.55,.4,.85),(.3,.75,.5)][i%5],INK,1.6);g.circ(x,y-6,4.6);g.ink([(.98,.82,.68),(.72,.5,.34),(.45,.3,.2)][i%3],INK,1.6)
            for i in range(s):x,y=PP[300+i]*S0;y-=2*abs(sin(t*4+i));g.circ(x,y,9,7);g.ink((1,1,1),INK,2);g.circ(x+8,y-3,4);g.ink((.2,.2,.24),None)
            face(g,0,-5,30,t,'shock' if p>.5 else 'ok',talk('AU',t),(.4*sin(t*2),0),2);bushhat(g,-20,-196,1.4,t,-.07)
        if sh[0]+.3<t<pk[0]:
            with g.at(1075,320,pop(t,sh[0]+.3)):
                for i in range(9):a=i*tau/9;g.circ(cos(a)*62,sin(a)*46,34);g.ink((1,1,1),INK,5)
                g.circ(0,0,74,58);g.ink((1,1,1),None);g.circ(0,-6,46,42);g.ink((.25,.25,.30),INK,4);face(g,0,-14,14,t,'ok',talk('SH',t),(-.5,0),4);g.tag('79 MILLION',0,140,40,1)
        if t>pk[0]+.2:q=pop(t,pk[0]+.2)*(1-ss(t,min([v['a'] for v in S['vis']])-.3,min([v['a'] for v in S['vis']])));ball(g,'BD',1080,300 if t<co[0] else 470,76*q,t,5,'ok',talk('BD',t),(-.8,0))
        drawvis(g,V,t)
    g.tag('28 MILLION PEOPLE',1070,180,34,vis(t,ev['now'][0]+.5,pk[0]),-.02)
    if t>co[0]:g.gold(f'{mix(.03,9.1,p):.1f}B' if p<1 else '9 BILLION',1050,240,100 if p<1 else 84,vis(t,co[0]+.2,min(v['a'] for v in S['vis'])),-.03);g.tag('everyone alive: 8.2 billion',1050,340,28,vis(t,ni[1]+.3,min(v['a'] for v in S['vis'])),.02)
    confetti(g,t,ni[0]);card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def bus(g,bx,by,j0,t):
    with g.at(bx,by):
        g.rr(-150,-74,300,104,18);g.ink((1,.78,.14),INK,6);g.rr(-150,-6,300,12,2);g.ink((.94,.52,.10),INK,3)
        for i in range(5):g.rr(-138+i*56,-62,48,46,8);g.ink((.75,.92,1),INK,4);ball(g,FIN['order'][(j0+i*5)%119][2],-114+i*56,-38,17,t,i,'ok',0,(.7,0))
        for x in(-90,90):g.circ(x,32,24);g.ink((.16,.17,.24),INK,5);g.circ(x,32,9);g.ink((.85,.87,.9),INK,3)
_gs=None
def gapsurf():
    global _gs
    if _gs is None:
        P_=np.vstack([FIN['gapP'],G['cont']['AU']['P'][:0]]);z=np.ptp(P_,0)+400;o=(P_.min(0)+P_.max(0))/2-z/2;im,L=geo.raster(P_,1e3,np.zeros(len(P_),int),['GA'],.5,o,(int(z[0]*.5),int(z[1]*.5)));_gs=(*surf(im,L>=0),o)
    return _gs
def sc_final(g,S,t):
    ev=S['ev'];k=kcount(S,t);n=int(round(k));pc=float(np.interp(k,np.arange(0,120),np.r_[0,FIN['cum'][:119]]));ga=ev['gap'][0];tr=ev['try'];bo=S['bo'];sw=ev['swap'];inn=ev['in'][0];ra=ev['rain'][0];bg(g,t,NV,rays=ss(t,inn,inn+.2)*(1-ss(t,ra-.4,ra)))
    z=ss(t,ga+.2,ga+.8)*(1-ss(t,ra-.45,ra+.1));gp=FIN['gap']*S0;Z=1.5;sc=mix(1,Z,z);cx=mix(640,560-gp[0]*Z,z);cy=mix(385,370-gp[1]*Z,z)+bob(t)*.3*(1-z);cen=FIN['cent']*S0;pos={'AU':(cx+20,cy)}
    cc=FINR['ccs']
    for l in S['lines']:
        if l['who'] in cc[:n]:i=cc.index(l['who']);pos[l['who']]=(cx+cen[i][0]*sc,cy+cen[i][1]*sc)
    hx,hy=cx+gp[0]*sc,cy+gp[1]*sc;V=visitors(g,dict(vis=[v for v in S['vis'] if v['a']<ga]),t,cx,cy,S0,None,x0=1090,y0=400);pos.update({v[0]:(v[1],v[2]) for v in V});wait=S['vis'][0]['b']+.4;late=t>ga-.1;br=ev['brunei'];pos['GA']=(1130,200) if not late else (hx+330,330);pos['BN']=pos.get('BN',(0,0)) if t<br[1] else (hx+250,560);oz=(Z,) 
    with (cam(g,S,t,pos) if t<ga or (t>br[1] and t<ev['out'][0]) else cam(g,S,t,{})):
        with g.at(cx,cy,sc):
            with g.at(0,0,S0):container(g,'AU');paintcount(g,'fin',n) if n else None
            if t>S['inT']:s_,_,o=gapsurf();img(s_,g,o[0]*S0,o[1]*S0,S0/.5)
            fk=1-z;m='ok' if k<60 else 'hey' if k<112 else 'shock'
            if fk>.1:face(g,20,0,28*fk,t,m,talk('AU',t),(-.7 if k<60 else .5*sin(t*4),0),2)
            bushhat(g,-20,-196,1.4,t,-.07)
            if k>100 and fk>.5:
                for j in range(4):
                    q=(t*1.1+j/4)%1
                    with g.at(20+(-1)**j*(60+j*9),-40+90*q,1.1*(1-q)):g.c.new_path();g.c.move_to(0,-12);g.c.curve_to(10,2,8,10,0,10);g.c.curve_to(-8,10,-10,2,0,-12);g.ink((.5,.82,1),INK,2.5)
            for l in S['lines']:
                w=l['who']
                if w in cc[:n] and w not in('BN',) and l['t']-.25<t<l['e']+.3 and t<ra:i=cc.index(w);face(g,*cen[i],cl(math.sqrt(FIN['order'][i][0])*S0*.17,8,16),t,'ok',talk(w,t),(.3,0),i)
            if z>.3 and t<S['inT']:
                for j in range(2):q=(t*1.2+j/2)%1;g.circ(gp[0],gp[1],20+70*q);g.ink(None,(1,.85,.2),6*(1-q)+1,a=1-q)
        if t<ra-.2 and cur(t) and cur(t)['who']=='BN' and t<br[1]-.2:face(g,*pos['BN'],10,t,'ok',talk('BN',t))
        # the last guest: waits in the corner, tries, bounces, gets in
        o=SPR['GA'];s=S0*Z
        if wait<t<S['ge']:q=pop(t,wait);ball(g,'GA',1175,470+4*sin(t*3),46*q,t,8,'sad' if int(t/4)%2 else 'ok',0,(-.7,-.2));suitcase(g,1235,515,.75*q,t);g.tag('No. 120',1175,545,24,q)
        if S['ge']<=t<S['inT']:
            u=out(t,S['ge'],S['ge']+.5);X,Y,r=mix(1175,hx+330,u),mix(470,330,u),0;st='ok'
            if t>S['tryT']:
                q=cl((t-S['tryT'])/(bo-S['tryT']));X=mix(hx+330,hx+18,q*q);Y=mix(330,hy,q)-90*sin(pi*q)
                if t>bo:w=t-bo;q=out(w,0,.55);X=mix(hx+18,hx+330,q);Y=mix(hy,330,q)-160*sin(pi*cl(w/.55));r=.9*sin(pi*cl(w/.55));st='shock' if w<.7 else 'sad'
            if t>S['swT']:q=cl((t-S['swT'])/(S['inT']-S['swT']));X=mix(hx+330,hx,q*q);Y=mix(330,hy,q)-120*sin(pi*q);r=tau*q;st='hey'
            with g.at(X,Y,1,r):sticker(g,'GA',0,0,s*mix(1.25,1,cl((t-S['swT'])*2)));f=o['face']*s;face(g,f[0],f[1],16,t,st,talk('GA',t),(-.7,0),8);t<S['swT'] and suitcase(g,92,55,.85,t)
        if t>=S['inT']:face(g,hx,hy-4*sc,15*sc/1.5+3,t,'hey',talk('GA',t),(0,-.2),8)
        stars(g,hx,hy,t,bo,9,130);stars(g,hx,hy,t,S['inT'],11,190)
        if t>br[1]+.1:  # Brunei outside
            q=pop(t,br[1]+.1);bx,by=(mix(hx+250,1080,ss(t,ra-.4,ra)),mix(560,440,ss(t,ra-.4,ra)));o2=ss(t,ev['out'][0],ev['out'][1]);bx-=(1-o2)*120*(t<ra);r_=t>ra-.1
            sticker(g,'BN',bx,by+3*sin(t*6),q*1.35*spsurf('BN')[3]*.62);face(g,bx-12,by-4,12*q,t,'sad' if r_ else 'ok',talk('BN',t),(-.6,-.3),3)
            if r_:rain(g,t,ss(t,ra,ra+.4),900,1270);umbrella(g,bx,by-30,1.5*pop(t,ev['umb'][0]+.5),t) if t>ev['umb'][0]+.3 else None
            if t>ev['umb'][0]-.1:ball(g,'GB',mix(1400,1200,out(t,ev['umb'][0]-.1,ev['umb'][0]+.4)),470,46,t,4,'ok',talk('GB',t),(-.8,0));hat(g,'GB',mix(1400,1200,out(t,ev['umb'][0]-.1,ev['umb'][0]+.4)),464,12.5,t)
        for j,(a_,b_) in enumerate(S['buses']):
            q=(t-a_-.1)/3.4
            if 0<q<1:bus(g,mix(-330,1610,q),590+3*sin(t*26),j*30+4,t)
        drawvis(g,V,t)
    f=S['kk'][1][0]
    if t>f and z<.5 and t<ra:g.gold(str(n),165,250,130,pop(t,f));g.tag('countries',165,345,30,pop(t,f+.05),.02)
    over=t>=bo and t<S['swT'];pp=FIN['cum'][119] if over else 99.99 if t>=S['inT'] else pc;hud(g,vis(t,S['a']+.4,1e9),f'{120 if over else 119 if t>S["inT"] else n} COUNTRIES',pp,8*sin(t*60)*(0<t-bo<.6),f'{pp:.2f}%' if over or t>=S['inT'] else f'{pp:.1f}%' if k>118.5 else None)
    if t>=bo:g.gold('100.07%',250,300,96,vis(t,bo+.1,br[0]),-.05,((1,.75,.6),(.95,.25,.18)));g.tag('OVER BY ONE BRUNEI',270,300,34,vis(t,br[0],ev['out'][0]),-.03,(.97,.42,.36))
    g.gold('99.99%',260,280,110,vis(t,inn,ra-.3),-.04,((.7,1,.6),(.2,.75,.35)));confetti(g,t,inn);card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def sc_answer(g,S,t):
    ev=S['ev'];a=word(S['lines'][0],'one hundred');six=ev['six'][0];bg(g,t,BL,rays=1);pos={'AU':(900,385)}
    with cam(g,S,t,pos):
        with g.at(900,385+bob(t),.93*pop(t,S['a']+.1,.3)):
            with g.at(0,0,S0*.95):container(g,'AU');paintcount(g,'fin',119);s_,_,o=gapsurf();img(s_,g,*o,2)
            face(g,10,0,34,t,'hey',talk('AU',t),(-.5,0),2);bushhat(g,-10,-186,1.4,t,-.07)
    g.gold(str(int(119*out(t,a,a+.8))),330,230,230,pop(t,a));g.tag('COUNTRIES',330,375,52,pop(t,a+.5),-.03)
    for i in range(10):
        on=i<6 and t>six+.12*i;k=pop(t,six-.25+.03*i)*(1+.3*exp(-8*(t-six-.12*i))*on);x=190+(i%5)*72;y=470+(i//5)*76
        with g.at(x,y,k):g.circ(0,0,29);g.ink((.25,.70,.95) if on else (.35,.40,.50),INK,5);on and (g.poly([(-16,-10),(-2,-17),(3,-4),(-8,6)]),g.ink((.35,.80,.40),None),g.poly([(6,2),(17,-3),(14,13),(5,13)]),g.ink((.35,.80,.40),None))
    confetti(g,t,a+.1);g.text('by area, smallest first',334,628,24,'Montserrat',(1,1,1),4,a=ss(t,a+.8,a+1.1))
MS=5.0
def merc(la):return np.degrees(np.log(np.tan(pi/4+np.radians(np.clip(la,-78,84))/2)))
def m_xy(ll):return np.c_[(ll[:,0]-10)*MS,-(merc(ll[:,1])-35)*MS]
WL=[m_xy(r) for r in G['world']]
def moved(R,lo0,la0,lo1,la1,k):la=mix(la0,la1,k);lo=mix(lo0,lo1,k);return [m_xy(np.c_[lo+(r[:,0]-lo0)*np.cos(np.radians(r[:,1]))/np.cos(np.radians(np.clip(la+(r[:,1]-la0),-80,83.6))),la+(r[:,1]-la0)]) for r in R]
def sc_map(g,S,t):
    ev=S['ev'];c=g.c;bg(g,t,(.20,.50,.74),grid=0);dn=word(S['lines'][1],'come');sm=ev['small'][0];nn=ev['north'];k=ss(t,dn-.3,sm-.1);aw=ss(t,dn,sm+.05);nk=ss(t,nn[0]+.2,nn[1]+.9);z=exp(mix(mix(math.log(.63),math.log(1.42),aw),math.log(1.30),nk));e=(1/exp(mix(math.log(.63),math.log(1.42),aw))-1/.63)/(1/1.42-1/.63);cm=(mix(mix(-170,-430,e),-40,nk),mix(mix(70,-205,e),130,nk));sx=lambda x,y:(640+z*(x+cm[0]),350+z*(y+cm[1]))
    Aq=moved(G['m_au'],134,-26,14,50,nk);Gq=moved(G['m_gl'],-41,73,88,-26,k);bb=lambda R:(lambda A:(A[:,0].min(),A[:,1].min(),A[:,0].max(),A[:,1].max()))(np.vstack(R));a0,a1,a2,a3=bb(Aq);ax,ay=(a0+a2)/2,(a1+a3)/2;x0,y0,x1,y1=bb(Gq);gx,gy=(x0+x1)/2,(y0+y1)/2;gs=x1-x0;q=(a2-a0)/205;pos={'AU':sx(ax,ay),'FR':(300,470)}
    with cam(g,S,t,{'AU':pos['AU']} if nk>.95 or nk<.05 else {}):
        with g.at(640,350,z):
            c.translate(*cm);path(c,WL);g.ink((.55,.76,.50),(.36,.56,.36),1.5);y=float(m_xy(np.array([[0,0]]))[0,1]);c.set_dash([14,10]);g.poly([(-900,y),(900,y)],0);g.ink(None,(1,1,1),2.5,a=.7);c.set_dash([])
            for R_,cc in((Gq,'GL'),(Aq,None)):
                path(c,R_);c.set_source_rgb(*INK);c.set_line_width(9);c.set_line_join(1);c.stroke_preserve();c.set_source_rgb(1,1,1);c.set_line_width(5);c.stroke_preserve();c.set_source_rgba(1,.80,.22,mix(1,.88,nk)) if cc is None else c.set_source_rgb(.97,.97,.98);c.fill()
                if cc:
                    c.save();path(c,R_);c.clip();c.rectangle(x0,gy,x1-x0,y1-gy);c.set_source_rgb(.84,.16,.20);c.fill();rr=gs*.24;px=x0+gs*.42;g.circ(px,gy,rr);g.ink((.97,.97,.98),None);c.save();c.rectangle(x0,y0,gs,gy-y0);c.clip();g.circ(px,gy,rr);g.ink((.84,.16,.20),None);c.restore();c.restore()
            face(g,ax,ay-6*q,15*q,t,'hey' if nk>.5 else 'ok',talk('AU',t),(-.6*(1-nk),0),2);bushhat(g,ax,ay-66*q,.62*q,t,-.07);face(g,gx,gy-gs*.05,gs*.085+1.5,t,'smug' if t<dn else 'shock' if t<ev['hat'][0] else 'ok',talk('GL',t),(.6,.3),9)
            if t>ev['hat'][0]:u=out(t,ev['hat'][0]+.1,ev['hat'][0]+.55);ta=(ax,ay-66) if nk<.01 else (gx,0);bushhat(g,mix(gx+140,gx,u),gy-gs*.62-60*sin(pi*u),.34,t,.1)
            if t>ev['lis'][0]+.6:
                for (lo,la,nme),d in(((-9.1,38.7,'LISBON'),0),((37.6,55.75,'MOSCOW'),.5)):p=m_xy(np.array([[lo,la]]))[0];u=pop(t,ev['lis'][0]+.7+d);g.circ(*p,8*u);g.ink((.95,.25,.25),(1,1,1),3);g.tag(nme,p[0]+(-50 if d==0 else 60),p[1]+26,19,u)
        l=[l for l in S['lines'] if l['who']=='FR'][0]
        if t>l['t']-.2:ball(g,'FR',150,300,70*vis(t,l['t']-.2,l['e']+.5),t,4,'angry',talk('FR',t),(.8,.2))
    no=nn[0];g.tag('MAP SIZE',930,90,44,vis(t,S['a']+.4,dn),-.03,(.97,.42,.36));g.tag('TRUE SIZE',210,100,44,vis(t,sm-.1,no),-.03,(.35,.85,.45));g.tag('Greenland is 3.5x smaller',905,120,40,vis(t,S['lines'][4]['t']+.2,no),.02);g.tag('SAME LAND, MORE STRETCH',905,100,40,vis(t,nn[1]+1.0,ev['lis'][0]),.02,(.97,.42,.36));guide(g,t,120,560,.95,(.7,-.4))
def sc_end(g,S,t):
    a=S['lines'][0]['t'];ca=ev=S['ev']['ca'];bg(g,t,GR,rays=.8);k=ss(t,ca[0]-.2,ca[0]+.3);cx=mix(640,350,k);sc=mix(.86,.62,k);pos={'AU':(cx,390),'NZ':(1095,280),'CA':(930,400),'GA':(1150,560)};nx=S['lines'][-2]['t'];q0=pop(t,a)*(1-k)
    g.gold('YOUR GUESS?',640,105,116,q0,-.02+.015*sin(t*5))
    with g.at(cx,400+bob(t),sc*pop(t,S['a']+.1,.3)):
        with g.at(0,0,S0):container(g,'AU');paintcount(g,'fin',119);s_,_,o=gapsurf();img(s_,g,*o,2)
        face(g,10,0,36,t,'hey' if k<.5 else 'shock',talk('AU',t),(.6*sin(t*2)*(1-k)+.8*k,-.1),2);bushhat(g,-20,-196,1.4,t,-.07)
    for i,cc in enumerate(['US','IN','AR','MN','NZ','GB','GL','BN']):
        s=-1 if i<4 else 1;x=640+s*(345+(i%4%2)*110)+s*700*k;y=280+(i%4)*92-26*abs(sin(t*5+i*.8));q=pop(t,a+.10+.05*i)
        if q>0 and k<1:
            with g.at(x,y,q):ball(g,cc,0,0,42,t,i,'hey' if i%3 else 'smug',talk(cc,t),(-s*.6,0))
    g.tag('comment your number',640,622,36,vis(t,a+.7,ca[0]),0,(1,1,1))
    if k>0:
        x=mix(1800,900,out(t,ca[0]-.2,ca[0]+.5));s=.105;f=SPR['CA']['face']*s;sticker(g,'CA',x,390+6*sin(t*4),s,0,1+.05*talk('CA',t));face(g,x+f[0],390+f[1]-10,30,t,'hey',talk('CA',t),(-.7,0),5);hat(g,'CA',x+f[0],380+f[1],30,t);g.gold('NEXT TIME',640,110,110,pop(t,nx),-.03)
        u=out(t,S['lines'][-1]['t']-.2,S['lines'][-1]['t']+.3);y=mix(860,600,u);ball(g,'GA',640,y,56,t,8,'hey',talk('GA',t),(0,-.6));suitcase(g,725,y+30,.9,t)
KIND=dict(hook=sc_hook,fit=sc_fit,copies=sc_copies,fill=sc_fill,wide=sc_wide,moon=sc_moon,people=sc_people,final=sc_final,answer=sc_answer,map=sc_map,end=sc_end)
# final-round clock and extra sounds
for S in SC:
    ev=S['ev'];q=lambda k:ev[k][0]
    if S['kind']=='hook':cue(.03,'appear-burst',.5);[cue(.35+i*.22,'087-boing',.2,(-.5,.5)[i%2],.35) for i in range(4)];cue(q('area'),'data-countup-short',.35,.2,.9);cue(q('hex')+.1,'data-bar-grow',.3);cue(q('spider')-.3,'091-slide-whistle',.35,.1,.7);cue(word(S['lines'][6],'stays'),'041-correct',.35,-.3);b=word(S['lines'][7],'bounces');cue(b,'098-bonk',.6,.3);HITS.append((b,14));cue(q('guess'),'110-counter',.3,0,1.6);cue(ev['guess'][1]-.4,'boom-hit-soft',.4);cue(q('sub')+.1,'036-ding',.35)
    if S['kind']=='copies':
        a=q('two');b=ev['two'][1];al=q('all')+.05;cue(a,'052-pop',.5);cue(mix(*ev['two'],.5),'049-pop',.5);[cue(b+(al+.25-b)*i/12,'049-pop' if i%2 else '050-pop',.3,(i%5-2)/4) for i in range(12)];cue(al+.2,'181-party-popper',.45);HITS.append((al+.2,10));'umb' in ev and (cue(q('umb'),'cloth1',.5),cue(q('umb'),'160-water-pour',.18,0,1.8))
    if S['id']=='r3':cue(q('vatican')-.1,'001-whoosh-fast',.4);cue(q('vatican')+.3,'036-ding',.3)
    if 'music' in ev:cue(q('music')+.1,'chime-1',.3)
    if S['id']=='r1':cue(q('snack')+.1,'050-pop',.35,-.2)
    for k in('ball','ball2'):
        if k in ev:cue(q(k),'087-boing',.3,.3,.4)
    if S['kind']=='wide':cue(q('pins')+.1,'051-pop',.4,-.4);cue(word(S['lines'][1],'sydney'),'052-pop',.4,.4);cue(q('line'),'mechanical-ratchet-light',.35,0,1.0);cue(q('jak')+.3,'airplane-1',.2,-.3,1.6);cue(q('clock')+.1,'clock_tick-1',.4,0,1.5);cue(q('eucla')+1.2,'051-pop',.4)
    if S['kind']=='moon':cue(q('moon'),'143-sparkle',.4,.3);cue(q('mline')+.2,'mechanical-ratchet-light',.3,.3,.8);cue(q('aline')+.1,'mechanical-ratchet-light',.3,-.3,.8);cue(q('true'),'191-victory',.35,0,1.4);[cue(q('unroll')+1.0+j*.18,'052-pop',.35,.3) for j in range(5)]
    if S['kind']=='people':cue(q('now')+.3,'110-counter',.25,0,1.2);cue(q('pack')+.2,'153-footsteps',.4,0,1.1);cue(q('count')+.2,'data-countup-long',.35,0,2.2);cue(q('nine'),'181-party-popper',.5);HITS.append((q('nine'),10))
    if S['kind']=='final':
        S['buses']=[(l['t'],l['e']) for l in S['lines'] if '+bus' in l['tags']];S['ge']=[l for l in S['lines'] if l['who']=='GA'][2]['t']-.3;S['tryT']=ev['try'][1]+.05;S['bo']=ev['try'][1]+.55;S['swT']=ev['swap'][1]+.1;S['inT']=ev['swap'][1]+.75
        for v in S['vis']:
            if v['a']>ev['gap'][0]:v['a']=1e9
        for a,b in S['buses']:cue(a+.2,'bicycle_horn-1',.3,-.5,.6)
        HITS+=[(S['bo'],22),(S['inT'],14)];STOP.append(S['bo']);cue(q('gap')+.2,'riser-1s-strong',.25,0,.6);cue(S['bo'],'099-bonk',.75);cue(S['bo']+.02,'boom-hit-medium',.5);cue(S['bo']+.12,'045-wrong',.35);cue(ev['brunei'][1]+.1,'051-pop',.45);cue(S['swT'],'whoosh-fast-hard',.4);cue(S['inT'],'chips-stack-1',.6);cue(S['inT']+.05,'191-victory',.45,0,1.8);cue(S['inT']+.2,'celebration-applause-big',.3,0,2.5);cue(q('rain'),'146-thunder',.3,.3,2);cue(q('rain')+.2,'160-water-pour',.2,.3,3);cue(q('umb')+.5,'cloth1',.5)
    if S['kind']=='answer':a=word(S['lines'][0],'one hundred');cue(a,'191-victory',.4,0,1.6);cue(a+.1,'181-party-popper',.5);[cue(q('six')+.12*i,'036-ding',.22,(i%5-2)/4,.4) for i in range(6)]
    if S['kind']=='map':cue(q('small')-1.2,'092-slide-whistle',.35,0,.9);cue(q('hat')+.5,'cloth2',.5);cue(q('north')+.3,'113-rise-tone',.35,0,1.2);cue(q('lis')+.7,'051-pop',.4,-.3);cue(q('lis')+1.2,'052-pop',.4,.3)
    if S['kind']=='end':cue(q('q'),'068-level-up',.35,0,1.2);cue(q('ca')-.2,'whoosh-fast-hard',.4);cue(S['lines'][-2]['t'],'029-stamp',.4)
    if S is not SC[0]:cue(S['a']-.1,'001-whoosh-fast',.38)
def frame(t):
    sf=C.ImageSurface(C.FORMAT_RGB24,PW,PH);c=C.Context(sf);c.scale(Q,Q);g=P(c);sx=sy=0
    for a,m in HITS:
        q=t-a
        if 0<=q<.4:e=m*(1-q/.4)**2;sx+=e*sin(q*88);sy+=e*cos(q*75)
    S=[s for s in SC if s['a']<=t][-1];c.set_source_rgb(*[v*.8 for v in COL.get(S['id'],BL)]);c.paint();c.save();c.translate(sx,sy);KIND[S['kind']](g,S,t)
    for s in SC[1:]:
        q=(t-s['a']+.14)/.30
        if 0<q<1:
            x=mix(-1500,1500,q);g.poly([(x-560,-20),(x+720,-20),(x+560,740),(x-720,740)]);g.ink((1,.80,.16),INK,10);[(g.poly([(x+o,-20),(x+o+36,-20),(x+o-124,740),(x+o-160,740)]),g.ink((1,.90,.45),None)) for o in(-300,-40,220,480)]
    c.restore();caption(g,t);sf.flush();return np.frombuffer(sf.get_data(),np.uint8).reshape(PH,PW,4).copy()
if __name__=='__main__':
    if sys.argv[1]=='i':
        print(round(DUR,2),round(DUR/60,2),'min')
        for S in SC:print(S['id'],round(S['a'],1),round(S['b'],1),{k:round(v[0],1) for k,v in S['ev'].items()})
    elif sys.argv[1]=='s':
        for x in map(float,sys.argv[3:]):cv2.imwrite(f'{sys.argv[2]}/{x:07.2f}.png',frame(x)[...,:3])
    elif sys.argv[1]=='c':
        import traceback
        for x in np.arange(float(sys.argv[2]),DUR,2.4):
            try:frame(float(x))
            except Exception as e:print(round(float(x),2),repr(e)[:90],traceback.extract_tb(e.__traceback__)[-2].line[:90] if 1 else '')
    else:
        a,b,o=int(sys.argv[2]),min(int(sys.argv[3]),round(DUR*FPS)),sys.argv[4]
        if os.path.exists(o):sys.exit()
        p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr0 -s {PW}x{PH} -r {FPS} -i - -vf format=yuv420p -c:v libx264 -preset medium -crf 19 -g 60 -threads 2 -f h264 {o}.tmp'.split(),stdin=subprocess.PIPE)
        for i in range(a,b):p.stdin.write(frame(i/FPS).tobytes())
        p.stdin.close();p.wait()==0 and os.rename(o+'.tmp',o)
