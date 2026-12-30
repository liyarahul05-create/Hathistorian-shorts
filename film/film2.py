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
        for l in S['lines']:
            if not os.path.exists('v/'+hashlib.md5((l['who']+l['text']).encode()).hexdigest()[:10]+'.wav'):d=.25+.36*len(l['text'].split());o[l['id']]=(d,[.4]*int(d*FPS+1));print('NO VOICE',l['id']) if os.environ.get('STRICT') else None;continue
            w=wave.open('v/'+hashlib.md5((l['who']+l['text']).encode()).hexdigest()[:10]+'.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768;n=int(sr/FPS);o[l['id']]=(len(x)/sr,[round(min(1,float(np.sqrt(np.mean(x[k:k+n]**2)))*5),3) for k in range(0,len(x),n)])
    return o
VOX=vox()
SC=load();T={};D={};WHO={};SAY={};ENV={};VF={};CUES=[];HITS=[];STOP=[];t=.10
GAP=float(os.environ.get('GAP','0.36172'))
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
if abs(DUR-540)<.5:SC[-1]['b']=DUR=540.0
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
S0=.112;HF=(-18,-38);HX,HY,HS=-46,-200,.92;BL=(.16,.42,.72);GR=(.18,.52,.30);RD=(.74,.31,.24);NV=(.13,.17,.38);PU=(.42,.27,.62);TE=(.08,.50,.54);OR=(.80,.45,.14);PK=(.70,.27,.45);SEA=(.07,.36,.60)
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
        o=CONT[k];P_=o['P'];z=np.ptp(P_,0);px=(S0*2.4) if k=='BR' else 1250/max(z);r=geo.hexr(o['A']);sz=z*px+80*px/(S0*1.0 if k=='BR' else px)+120;s=C.ImageSurface(C.FORMAT_ARGB32,int(sz[0]),int(sz[1]));c=C.Context(s);g=P(c);u=px/(S0 if k=='BR' else CSC[k]);c.translate(sz[0]/2,sz[1]/2);c.scale(px,px);c.set_line_join(1)
        off=-(P_.min(0)+P_.max(0))/2;c.translate(*off)
        with g.at(10*u/px,14*u/px):path(c,o['out']);c.set_source_rgba(0,0,0,.24);c.set_line_width(14*u/px);c.stroke_preserve();c.fill()
        path(c,o['out']);c.set_source_rgb(*INK);c.set_line_width(16*u/px);c.stroke_preserve();c.set_source_rgb(1,1,1);c.set_line_width(9*u/px);c.stroke_preserve();c.set_source_rgb(*((1,.90,.42) if k in('BR','MJ') else col));c.fill()
        if hexes:
            for p in P_:path(c,[geo.hexpoly(p,r)])if 0 else [c.move_to(*geo.hexpoly(p,r)[0])]+[c.line_to(*q) for q in geo.hexpoly(p,r)[1:]]+[c.close_path()]
            c.set_source_rgb(*((.80,.70,.30) if k in('BR','MJ') else (.76,.70,.56)));c.set_line_width(1.5*u/px);c.stroke()
        _CS[key]=(s,px,sz/2,off)
    return _CS[key]
CSC={'BR':S0,'CA':S0}
for k in('MJ','BF'):z=np.ptp(CONT[k]['P'],0);CSC[k]=min(500/z[1],560/z[0])
def container(g,k,hexes=True):  # call in km space origin, scale already applied
    s,px,h2,off=contsurf(k,hexes);img(s,g,-h2[0]/px-off[0],-h2[1]/px-off[1],1/px)
_RS={}
def regsurf(k,i):
    if (k,i) not in _RS:r=REG[k];_RS[k,i]=surf(r['im'],r['L']==i)
    return _RS[k,i][0]
def paintreg(g,k,i,al=1):r=REG[k];img(regsurf(k,i),g,*r['org'],1/r['px'],al)
_RC={}
def paintcount(g,k,n,ex=()):
    """first n regions of a fill, newest ones flash white"""
    n=int(n)
    if _RC.get('k')!=(k,n,ex):
        r=FINR if k=='fin' else REG[k];L=r['L'];m=(L>=0)&(L<n)&~np.isin(L,ex);b=r['im'].copy();N=r['n']
        if n<N:new=(L==n-1)|(L==n-2);b[new]=(b[new]*.45+140).astype(np.uint8)
        _RC.update(k=(k,n,ex),s=surf(b,m))
    r=FINR if k=='fin' else REG[k];img(_RC['s'][0],g,*r['org'],1/r['px'])
FINR=dict(im=FIN['fin'][1],L=FIN['fin'][2],px=FIN['px'],org=FIN['org'],cent=FIN['cent'],ccs=[x[2] for x in FIN['order']],cum=FIN['cum'],n=122)
for r in REG.values():r['n']=len(r['ccs'])
def _tidy(r):
    # tiny offshore islets have no outline of their own, so they are not painted
    L=r['L'];n,lab,st,_=cv2.connectedComponentsWithStats((L>=0).astype(np.uint8),connectivity=8)
    for i in range(1,n):
        if st[i,4]<9000*r['px']**2:L[lab==i]=-1
_tidy(FINR);[_tidy(REG[q]) for q in('S','M','CM','CSA','SA')]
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
def toque(g,x,y,s,t,r=0):
    c=g.c
    with g.at(x,y,s,r):
        c.new_path();c.move_to(-54,0);c.curve_to(-58,-74,-22,-88,0,-88);c.curve_to(22,-88,58,-74,54,0);c.close_path();g.ink((.86,.16,.19),INK,5);c.save();c.new_path();c.move_to(-54,0);c.curve_to(-58,-74,-22,-88,0,-88);c.curve_to(22,-88,58,-74,54,0);c.close_path();c.clip();g.rr(-60,-50,120,14,0);g.ink((1,1,1),None);c.restore()
        g.rr(-64,-15,128,28,12);g.ink((1,1,1),INK,5);[(g.poly([(i,-9),(i,7)],0),g.ink(None,(.78,.80,.86),3)) for i in range(-48,49,16)];w=4*sin(t*4)
        for i in range(8):a=i*tau/8;g.circ(w+cos(a)*12,-98+sin(a)*12,9);g.ink((1,1,1),INK,4)
        g.circ(w,-98,15);g.ink((1,1,1),None)
def goose(g,x,y,s,t,tk=0,flip=1):
    c=g.c
    with g.at(x,y,s):
        c.save();c.scale(flip,1);w=sin(t*9)
        for d in(-1,1):g.poly([(d*12,26),(d*12+6*w*d,54),(d*12-12+6*w*d,56)],0);g.ink(None,(.20,.18,.18),6)
        c.new_path();c.move_to(56,-6);c.curve_to(30,-34,-20,-34,-40,-6);c.curve_to(-44,30,20,42,40,20);c.close_path();g.ink((.62,.50,.38),INK,5);c.new_path();c.move_to(34,-6);c.curve_to(10,-20,-14,-14,-18,4);c.curve_to(-4,20,20,16,34,-6);g.ink((.47,.36,.27),INK,4);g.circ(-34,8,13,15);g.ink((.93,.88,.80),None)
        c.new_path();c.move_to(-26,0);c.curve_to(-22,-40,-34,-50,-32,-74);c.set_line_cap(1);g.ink(None,INK,26);c.new_path();c.move_to(-26,0);c.curve_to(-22,-40,-34,-50,-32,-74);g.ink(None,(.13,.13,.16),17);g.circ(-36,-80,22,19);g.ink((.13,.13,.16),INK,4);g.circ(-30,-70,10,8);g.ink((1,1,1),None)
        o=10*tk;g.poly([(-54,-86),(-84,-80-o*.5),(-56,-76)]);g.ink((.25,.24,.27),INK,3);g.poly([(-54,-76),(-80,-72+o),(-52,-70)]);g.ink((.25,.24,.27),INK,3)
        for q in(-44,-28):g.circ(q,-88,8);g.ink((1,1,1),INK,2);g.circ(q-2,-87,4);g.ink(INK,None)
        g.poly([(-54,-101),(-40,-95)],0);g.ink(None,INK,5);g.poly([(-34,-95),(-20,-101)],0);g.ink(None,INK,5);c.restore()
def chair(g,x,y,k):
    with g.at(x,y,k):
        for a,b in(((-24,34),(20,-4)),((24,34),(-20,-4)),((-22,-2),(-30,-52))):g.poly([a,b],0);g.ink(None,INK,9);g.poly([a,b],0);g.ink(None,(.85,.87,.92),4)
        g.rr(-28,-8,54,11,4);g.ink((.93,.35,.25),INK,4);g.rr(-40,-56,16,34,4);g.ink((.93,.35,.25),INK,4)
def flame(g,x,y,k,t):
    for j,(r,col) in enumerate(((1,(.96,.35,.12)),(.62,(1,.80,.22)))):
        c=g.c
        with g.at(x,y,k*r):w=10*sin(t*13+j);c.new_path();c.move_to(-46,0);c.curve_to(-60,-50,-24,-60,-26+w,-104);c.curve_to(-6,-80,0,-70,6+w,-130);c.curve_to(20,-84,34,-80,36+w,-98);c.curve_to(40,-60,60,-40,46,0);c.close_path();g.ink(col,INK if j==0 else None,5)
def shades(g,x,y,s):
    for d in(-1,1):g.rr(x+d*s*1.12-s*1.0,y-s*.75,s*2.0,s*1.5,s*.5);g.ink((.08,.08,.12),INK,s*.15);g.poly([(x+d*s*1.12-s*.5,y-s*.4),(x+d*s*1.12-s*.1,y-s*.4),(x+d*s*1.12-s*.5,y+s*.2)]);g.ink((1,1,1),None,a=.35)
def hat(g,cc,x,y,s,t):
    c=g.c
    with g.at(x,y-s*1.95,s/30):
        if cc=='US':c.new_path();c.arc(0,0,56,pi,0);c.close_path();g.ink((.80,.16,.20),INK,5);g.rr(-104,-10,110,17,8);g.ink((.16,.27,.62),INK,5)
        elif cc=='GB':g.rr(-70,-6,140,15,7);g.ink((.12,.12,.16),INK,4);c.new_path();c.arc(0,-4,46,pi,0);c.close_path();g.ink((.17,.17,.22),INK,4)
        elif cc=='FR':g.circ(6,-14,66,24);g.ink((.16,.22,.50),INK,5);g.circ(8,-42,6);g.ink((.16,.22,.50),INK,4)
        elif cc in('KZ','RU','MN'):g.rr(-62,-26,124,38,17);g.ink((.72,.52,.34),INK,5);c.new_path();c.arc(0,-24,48,pi,0);c.close_path();g.ink({'KZ':(.10,.55,.68),'RU':(.45,.32,.22),'MN':(.75,.18,.2)}[cc],INK,5)
        elif cc=='GL':c.new_path();c.arc(0,-2,54,pi,0);c.close_path();g.ink((.85,.2,.22),INK,5);g.rr(-62,-12,124,24,11);g.ink((1,1,1),INK,5);g.circ(0,-60,14);g.ink((1,1,1),INK,4)
        elif cc=='TX':pass
        elif cc=='CN':pass
    if cc=='TX':bushhat(g,x,y-s*1.6,s/24,t,0,False)
    if cc in('DZ','IT'):shades(g,x,y,s)
    if cc in('NO','SM'):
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
    ev=S['ev'];S['vis']=[];S['timers']=[];S['land']={};S['stamp']=[];S['kk']=[(S['a'],0)];op={}
    for li,l in enumerate(S['lines']):
        for q in l['tags']:
            k,v=q[0],q[1:]
            if k=='>':
                if v in op:continue
                op[v]=dict(cc=v,a=l['t']-.05,b=1e9,bonk=None);S['vis'].append(op[v]);cue(l['t'],'001-whoosh-fast' if v!='NO' else '153-footsteps',.3,.4,.5)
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
                    n=int(v[5:]);S.setdefault('timers',[]).append((l['e']-.2,n));a=l['e']-.2
                    for j in range(n):cue(a+j,'072-tick',.5)
                    cue(a+n,'036-ding',.4);STOP.append((a,a+n))
for S in SC:prep(S)
def kcount(S,t):
    v=0
    for (a,p),(b,q) in zip(S['kk'],S['kk'][1:]):
        if t>=a:v=p+(q-p)*ss(t,a,b) if b>a else q
    return v
TITLE=dict(r1='ROUND 1: HOLD THE USA',r2='ROUND 2: NEIGHBOURS',r3='ROUND 3: ALL OF SOUTH AMERICA',r4='ROUND 4: THE FAKE FACT',r5='ROUND 5: PEOPLE',r6='ROUND 6: BIGGER ISLAND',r7='ROUND 7: WATER',r8='ROUND 8: THE LETTER GAME',fin='THE FINAL: SMALLEST FIRST')
COL=dict(tease=NV,rule=PU,r1=GR,r1b=TE,r2=SEA,r3=OR,r4=SEA,r5=PU,r5b=RD,r6=SEA,r7=TE,r8=PK,map=(.20,.50,.74),fin=NV,ans=BL,end=GR)
def card(g,S,t):
    if 'card' in S['ev']:a,b=S['ev']['card'];g.tag(TITLE[S['id']],640,150,54,vis(t,a-.05,b+.15),-.03+.01*sin(t*6))
def visitors(g,S,t,cx,cy,sc,pos,draw=True,x0=1010,y0=380):
    """returns list of (cc,x,y,scale,rot,face) for guests standing beside the map"""
    o=[]
    for v in S['vis']:
        a,b=v['a'],v['b'];cc=v['cc']
        if not a<=t<b+.45:continue
        if v.get('cut') and t>=b:continue
        prov=S.get('kind')=='fit' and S['arg'][:2]!='BR' and v['bonk'];big=cc in SPR and (SPR[cc]['area']>9e5 or prov);x=mix(1640,x0,out(t,a,a+.5));y=y0+6*sin(t*4);r=0;s=sc if big else (spsurf(cc)[3]*.95 if cc in SPR else 0);bk=v['bonk'];st='ok'
        if big:s=min(s,540/SPR[cc]['w'],470/SPR[cc]['h'])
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
                if cc=='NO':chair(g,96,78,.95)
        else:
            with g.at(x,y,1,r):ball(g,cc,0,0,78,t,ord(cc[0]),st,talk(cc,t),(-.8,0));hat(g,cc,0,-8,21,t)
def bigk(S,t):
    """how much the map must move over for a big guest: (0..1, scale)"""
    k=0;s=1
    for v in S['vis']:
        if v['cc'] in SPR and (SPR[v['cc']]['area']>9e5 or (S['kind']=='fit' and S['arg'][:2]!='BR' and v['bonk'])):
            u=ss(t,v['a']-.1,v['a']+.4)*(1-ss(t,v['b'],v['b']+.45));
            if u>k:k=u;B=CSC[S['arg'][:2]] if S['kind']=='fit' else S0;s=min(1,540/(SPR[v['cc']]['w']*B),470/(SPR[v['cc']]['h']*B))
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
# little country people: a flag for a head, a national hat and kit, and slapstick
GLV=(1,1,1);WD=(.45,.28,.16)
KIT=dict(BR=((1,.86,.10),(.10,.55,.28),(.12,.30,.75)),CA=((1,1,1),(1,1,1),(.86,.14,.18)),US=((.16,.27,.62),(.95,.95,.97),(.55,.42,.30)),AR=((.45,.72,.93),(1,1,1),(.12,.13,.22)),FR=((.97,.97,.99),(.14,.20,.48),(.14,.20,.48)),GB=((.82,.14,.18),(1,.85,.3),(.12,.12,.18)),MX=((.05,.47,.29),(1,1,1),(.93,.93,.90)),DE=((.60,.42,.26),(.96,.96,.92),(.60,.42,.26)),IT=((1,1,1),(.85,.85,.88),(.15,.40,.75)),JP=((.98,.98,1),(.80,.12,.18),(.16,.22,.46)),AU=((1,.80,.12),(.05,.42,.25),(.05,.42,.25)),ES=((.80,.10,.14),(1,.80,.15),(.12,.18,.42)),PT=((.72,.08,.14),(.05,.42,.22),(.05,.42,.22)),CH=((.88,.10,.12),(1,1,1),(1,1,1)),NO=((.78,.10,.16),(.10,.16,.42),(.95,.95,.95)),IN=((1,.60,.20),(1,1,1),(.10,.35,.70)),EC=((1,.84,.10),(.10,.20,.60),(.12,.22,.62)),CL=((.83,.12,.16),(1,1,1),(.10,.22,.58)),PE=((1,1,1),(.85,.12,.18),(1,1,1)),CO=((1,.82,.12),(.12,.25,.60),(.12,.25,.60)),EG=((.80,.12,.16),(1,1,1),(1,1,1)),KE=((.72,.10,.12),(.10,.10,.12),(.10,.42,.22)),ZA=((1,.75,.12),(.05,.42,.30),(.05,.42,.30)),NG=((.05,.52,.32),(1,1,1),(1,1,1)),KR=((.88,.18,.26),(1,1,1),(.12,.18,.40)),SE=((1,.82,.10),(.10,.38,.65),(.10,.38,.65)),GR=((1,1,1),(.15,.40,.72),(.15,.40,.72)),VN=((.86,.13,.16),(1,.85,.15),(.86,.13,.16)),LU=((.88,.20,.26),(1,1,1),(.15,.62,.85)),MU=((.86,.16,.22),(1,.82,.15),(.12,.18,.48)),BT=((1,.75,.15),(.95,.42,.14),(.95,.42,.14)),DZ=((.05,.45,.28),(1,1,1),(1,1,1)),CN=((.86,.12,.14),(1,.85,.15),(.86,.12,.14)),UY=((.48,.75,.93),(1,1,1),(.12,.12,.16)),GH=((.98,.80,.15),(.80,.12,.15),(.05,.42,.25)),IS=((.10,.32,.62),(.85,.12,.18),(.10,.32,.62)),NZ=((.10,.10,.12),(1,1,1),(.10,.10,.12)),DK=((.80,.10,.16),(1,1,1),(1,1,1)))
def legs_(c,g,x,y,a,L,w,col,end,boot=0):
    X,Y=x+L*sin(a),y+L*cos(a);c.set_line_cap(1);g.poly([(x,y),(X,Y)],0);g.ink(None,INK,w+6);g.poly([(x,y),(X,Y)],0);g.ink(None,col,w);c.set_line_cap(0)
    if boot:
        with g.at(X,Y,1,-a*.9):g.rr(-9,-7,29,15,7);g.ink(end,INK,3.5)
    else:g.circ(X,Y,w*.72);g.ink(end,INK,3.5)
    return X,Y
def feathers(g,x,y,s,t,r=0):
    c=g.c
    with g.at(x,y,s,r):
        for i in(0,6,1,5,2,4,3):
            a=(i-3)*.33+.05*sin(t*5+i)
            with g.at(0,-4,1,a):c.new_path();c.move_to(-9,0);c.curve_to(-24,-50,-16,-92,0,-(108-6*abs(i-3)));c.curve_to(16,-92,24,-50,9,0);c.close_path();g.ink([(.10,.62,.32),(1,.82,.12),(.15,.42,.85),(.95,.28,.40)][i%4],INK,4);g.circ(0,-74+4*abs(i-3),7);g.ink((1,1,1),None,a=.85)
        c.new_path();c.move_to(-54,8);c.curve_to(-30,-14,30,-14,54,8);c.line_to(50,22);c.curve_to(28,4,-28,4,-50,22);c.close_path();g.ink((1,.78,.15),INK,4)
        for i in(-1,0,1):g.circ(i*26,2+4*abs(i),6);g.ink([(.9,.2,.3),(.2,.75,.95)][i%2],INK,2.5)
def toonhat(g,cc,t):
    """drawn with the top of the head at (0,0), head about 64 wide"""
    c=g.c
    def dome(w,h_,col,lw=4):c.new_path();c.move_to(-w,2);c.curve_to(-w,-h_*1.3,w,-h_*1.3,w,2);c.close_path();g.ink(col,INK,lw)
    if cc=='BR':feathers(g,0,2,.52,t)
    elif cc=='CA':toque(g,0,8,.56,t)
    elif cc in('US','TX'):g.circ(0,2,50,10);g.ink((.66,.46,.28),INK,4);c.new_path();c.move_to(-26,0);c.curve_to(-28,-40,-14,-36,0,-28);c.curve_to(14,-36,28,-40,26,0);c.close_path();g.ink((.72,.52,.32),INK,4);g.rr(-26,-9,52,8,2);g.ink((.80,.15,.2),INK,2.5)
    elif cc=='MX':
        g.circ(0,4,62,14);g.ink((.93,.72,.30),INK,4);g.circ(0,2,50,8);g.ink(None,(.82,.15,.2),4);c.new_path();c.move_to(-22,2);c.curve_to(-16,-52,16,-52,22,2);c.close_path();g.ink((.96,.78,.36),INK,4);g.rr(-21,-9,42,8,2);g.ink((.05,.47,.29),INK,2.5)
    elif cc=='GB':c.new_path();c.move_to(-29,10);c.curve_to(-40,-62,40,-62,29,10);c.close_path();g.ink((.10,.10,.13),INK,4);g.poly([(-29,8),(-24,40)],0);g.ink(None,(1,.80,.25),3)
    elif cc=='FR':g.circ(5,-4,37,13);g.ink((.16,.20,.46),INK,4);g.circ(6,-19,4);g.ink((.16,.20,.46),INK,3)
    elif cc in('AU',):bushhat(g,0,2,.62,t,0,True)
    elif cc=='JP':g.rr(-33,6,66,10,3);g.ink((1,1,1),INK,3);g.circ(0,11,4);g.ink((.80,.1,.16),None);g.poly([(-32,10),(-48,2),(-46,16)]);g.ink((1,1,1),INK,3)
    elif cc in('DE','CH'):dome(26,30,(.20,.42,.25) if cc=='DE' else (.86,.12,.14));g.circ(0,2,36,7);g.ink((.16,.34,.20) if cc=='DE' else (.70,.08,.10),INK,4);c.new_path();c.move_to(18,0);c.curve_to(22,-30,36,-36,40,-46);c.curve_to(40,-26,30,-8,18,0);g.ink((1,1,1),INK,3)
    elif cc=='IT':
        for x_ in(-18,18,0):g.circ(x_,-26-(x_==0)*8,18);g.ink((1,1,1),INK,4)
        g.rr(-24,-20,48,24,4);g.ink((1,1,1),INK,4)
    elif cc in('NO','DK'):
        for d in(-1,1):c.new_path();c.move_to(d*24,-6);c.curve_to(d*48,-8,d*46,-30,d*38,-42);c.curve_to(d*36,-26,d*30,-22,d*18,-20);c.close_path();g.ink((.97,.93,.82),INK,3.5)
        dome(28,28,(.62,.66,.72));g.rr(-32,-4,64,9,4);g.ink((.80,.65,.25),INK,3)
    elif cc=='IN':dome(33,30,(1,.55,.15));[(c.new_path(),c.move_to(-30,-2-j*7),c.curve_to(-8,-16-j*7,10,-14-j*5,31,-2-j*5),g.ink(None,(.80,.38,.08),3)) for j in range(3)];g.circ(0,-20,5);g.ink((.2,.75,.6),INK,2.5)
    elif cc in('EC','CL','CO','UY'):
        bc={'EC':(.10,.10,.14),'CL':(.75,.10,.15),'CO':(.20,.12,.08),'UY':(.25,.35,.6)}[cc];g.circ(0,2,46,10);g.ink((.96,.90,.72),INK,4);dome(25,26,(.97,.92,.76));g.rr(-26,-8,52,9,2);g.ink(bc,INK,2.5)
    elif cc=='PE':
        dome(31,34,(.85,.20,.25));g.poly([(-31,-4),(-20,-14),(-9,-4),(2,-14),(13,-4),(24,-14),(31,-6)],0);g.ink(None,(1,.85,.25),5);[(g.rr(d*33-7,-2,14,30,6),g.ink((.85,.20,.25),INK,3)) for d in(-1,1)];g.circ(0,-36,7);g.ink((1,.85,.25),INK,3)
    elif cc=='EG':c.new_path();c.move_to(-26,-6);c.curve_to(-14,-22,14,-22,26,-6);c.line_to(42,40);c.line_to(28,40);c.line_to(26,8);c.curve_to(10,-2,-10,-2,-26,8);c.line_to(-28,40);c.line_to(-42,40);c.close_path();g.ink((1,.80,.22),INK,4);[(g.poly([(d*30,10+j*10),(d*38,12+j*10)],0),g.ink(None,(.12,.28,.62),4)) for d in(-1,1) for j in range(3)]
    elif cc=='ES':g.circ(0,-6,30,12);g.ink((.10,.10,.14),INK,4);[(g.circ(d*30,-8,9),g.ink((.10,.10,.14),INK,4)) for d in(-1,1)]
    elif cc in('VN',):g.poly([(-46,8),(0,-34),(46,8)]);g.ink((.94,.84,.58),INK,4)
    elif cc=='KR':g.circ(0,4,48,9);g.ink((.12,.12,.15),INK,4);g.rr(-18,-30,36,34,5);g.ink((.16,.16,.20),INK,4)
    elif cc=='GR':[(g.circ(d*(12+i*8),2+i*5-6,8,5),g.ink((.35,.68,.32),INK,2.5)) for d in(-1,1) for i in range(3)]
    elif cc=='ZA':dome(31,30,(1,.80,.12));g.rr(-36,-3,72,8,4);g.ink((1,.80,.12),INK,3.5);g.rr(-7,-26,14,24,3);g.ink((.05,.48,.30),INK,2.5)
    elif cc in('NG','GH','KE'):g.rr(-27,-22,54,28,7);g.ink({'NG':(.10,.55,.35),'GH':(.98,.75,.15),'KE':(.78,.12,.14)}[cc],INK,4);[(g.poly([(-20+j*13,-4),(-14+j*13,-15),(-8+j*13,-4)],0),g.ink(None,(1,1,1),3)) for j in range(3)]
    elif cc=='SE':dome(30,28,(.10,.38,.65));g.rr(-32,-5,64,9,4);g.ink((1,.82,.10),INK,3)
    else:
        k=KIT.get(cc,KIT['AR']);dome(30,28,k[0]);g.rr(2,-6,44,9,5);g.ink(k[1],INK,3.5)
def toon(g,cc,x,y,s,t,f=1,al=.12,ar=-.12,ll=.0,lr=.0,rot=0,mood='ok',sq=1,hr=0,tk=0,face_=1,item=None,ky=None,look=None):
    """feet at (x,y). al/ar = back/front arm, ll/lr = legs; 0 hangs down, + swings the way it looks"""
    if s<.02:return
    c=g.c;k=KIT.get(cc,KIT['AR']);b=t*1.
    with g.at(x,y,1,rot):
        with g.at(0,0,s*f*(2-sq if sq<1 else 1),0,s*sq):
            legs_(c,g,-7,-34,ll,27,10,(.93,.74,.58) if 0 else (1,1,1),(.13,.13,.18),1);legs_(c,g,-14,-72,al,34,9,k[0],GLV)
            legs_(c,g,7,-34,lr,27,10,(1,1,1),(.13,.13,.18),1)
            g.rr(-21,-52,42,24,8);g.ink(k[2],INK,4);g.rr(-23,-82,46,40,12);g.ink(k[0],INK,4)
            if cc in('AR','FR','UY','GR','SE'):[(g.poly([(-19,-73+j*10),(19,-73+j*10)],0) if cc=='FR' else g.poly([(-12+j*12,-79),(-12+j*12,-45)],0),g.ink(None,k[1],5)) for j in range(3)]
            else:g.rr(-23,-58,46,7,2);g.ink(k[1],None);g.poly([(-9,-82),(0,-72),(9,-82)]);g.ink(k[1],INK,2.5)
            if cc=='CA':g.poly([(a*1.15,-62+b_*1.15) for a,b_ in((0,-15),(3,-9),(7,-11),(6,-3),(12,-6),(11,-1),(14,1),(8,6),(8,9),(1,8),(1,14),(-1,14),(-1,8),(-8,9),(-8,6),(-14,1),(-11,-1),(-12,-6),(-6,-3),(-7,-11),(-3,-9))]);g.ink((.88,.12,.16),None)
            with g.at(0,-82,1,hr*1.0):
                with g.at(0,-26,f,0,1):
                    ball(g,cc,0,0,33,t,ord(cc[0])+ord(cc[1]),mood,tk,look or (.65*f,0))
                    if cc in('FR','DE','IN','MX') :
                        for d in(-1,1):c.new_path();c.move_to(0,9);c.curve_to(d*8,4,d*16,8,d*20,2);c.curve_to(d*17,16,d*6,16,0,12);c.close_path();g.ink((.18,.12,.10),None)
                with g.at(0,-55,1):toonhat(g,cc,t)
            X,Y=legs_(c,g,14,-72,ar,34,9,k[0],GLV)
            if item:
                with g.at(X,Y,1,pi-ar if item!='pie' else 0):ITEM[item](g,t)
def i_slipper(g,t):g.rr(-10,-52,22,56,11);g.ink((.20,.62,.90),INK,4);g.poly([(-9,-30),(1,-42),(11,-30)],0);g.ink(None,(1,.85,.2),6)
def i_hammer(g,t):g.poly([(0,8),(0,-66)],0);g.ink(None,INK,12);g.poly([(0,8),(0,-66)],0);g.ink(None,(.80,.58,.34),6);g.rr(-34,-94,68,36,8);g.ink((.92,.24,.26),INK,4);[(g.rr(d*34-5,-97,10,42,4),g.ink((1,.85,.25),INK,3)) for d in(-1,1)]
def i_pie(g,t):g.poly([(-26,-4),(26,-4),(18,10),(-18,10)]);g.ink((.80,.55,.28),INK,3.5);[(g.circ(j*14,-10,11),g.ink((1,1,1),INK,3)) for j in(-1,1,0)];g.circ(0,-21,5);g.ink((.9,.15,.2),INK,2.5)
def i_flag(g,t):g.poly([(0,8),(0,-70)],0);g.ink(None,INK,5)
ITEM=dict(slipper=i_slipper,hammer=i_hammer,pie=i_pie)
def football(g,x,y,r,a):
    with g.at(x,y,r/26,a):g.circ(0,0,26);g.ink((1,1,1),INK,5);g.poly([(cos(j*tau/5)*11,sin(j*tau/5)*11) for j in range(5)]);g.ink(INK,None);[(g.poly([(cos(j*tau/5)*11,sin(j*tau/5)*11),(cos(j*tau/5)*25,sin(j*tau/5)*25)],0),g.ink(None,INK,3)) for j in range(5)]
def burst(g,x,y,word,u,k=1,col=(1,.86,.18)):
    if not 0<=u<.62:return
    q=pop(u,0,.16)*(1-ss(u,.46,.62))*k
    if q<=.02:return
    with g.at(x,y,q,-.10):
        w=max(58,len(word)*17+26);g.poly([(cos(j*pi/11)*(w if j%2==0 else w*.74),sin(j*pi/11)*(56 if j%2==0 else 38)) for j in range(22)]);g.ink(col,INK,5);g.text(word,0,13,37,'Lilita One',(.90,.14,.16))
def dizzy(g,x,y,t,s=1):
    for j in range(4):a=t*7+j*tau/4;xx,yy=x+cos(a)*34*s,y+sin(a)*10*s;g.poly([(xx+cos(q*pi/5-pi/2)*(9 if q%2==0 else 4)*s,yy+sin(q*pi/5-pi/2)*(9 if q%2==0 else 4)*s) for q in range(10)]);g.ink((1,.88,.25),INK,2)
wk=lambda t:.75*sin(t*19)
hop=lambda u,D:230*(1-out(u,0,.20))+240*ss(u,D-.20,D)   # they jump up from under the picture and drop out again
def k_slap(g,A,B,u,x,y,t,s,D,f):
    h_=.62;ax=mix(-150,-30,ss(u,.05,.48));w=ss(u,.42,.56);z=ss(u,h_-.05,h_+.03);p=max(0,u-h_);arm=mix(mix(.3,-2.4,w),1.75,z);yy=y+hop(u,D)
    sp=4.6*exp(-3.0*p)*(p>0);bx=62+26*out(p,0,.3);toon(g,B,x+f*bx*s,yy,s,t,-f,rot=f*.30*sin(min(p*7,pi))*(p>0),mood='ok' if p==0 else 'shock',hr=sp*sin(p*22)*.35,al=.2 if p==0 else 2.4,ar=.1 if p==0 else 1.9);toon(g,A,x+f*ax*s,yy,s,t,f,al=.2-wk(t)*(u<.45),ar=arm,ll=wk(t)*(u<.45),lr=-wk(t)*(u<.45),mood='angry' if p==0 else 'smug',rot=f*.12*z)
    p>.1 and dizzy(g,x+f*bx*s,yy-150*s,t,s)
def k_kick(g,A,B,u,x,y,t,s,D,f):
    h_=.60;ax=mix(-190,-34,ss(u,.02,.46));w=ss(u,.40,.52);z=ss(u,h_-.05,h_+.02);p=max(0,u-h_);leg=mix(mix(0,-1.15,w),1.55,z)*(1-ss(p,.35,.55));yy=y+hop(u,D)
    if p<.95:toon(g,B,x+f*(62+760*p)*s,yy-(620*p-700*p*p)*s if p else yy,s,t,-f if p==0 else f,rot=f*p*15,mood='ok' if p==0 else 'shock',al=.2+(p>0)*2.2,ar=.1+(p>0)*2.0,ll=.6*(p>0),lr=-.6*(p>0))
    v=ss(p,.4,.55);toon(g,A,x+f*ax*s,yy-abs(sin(t*9))*14*v,s,t,f,al=mix(.3-wk(t)*(u<.45),2.7,v),ar=mix(-.6+wk(t)*(u<.45),2.5,v),ll=wk(t)*(u<.45),lr=leg if u>.42 else -wk(t),mood='angry' if p==0 else 'hey',rot=-f*.22*z*(1-v))
def k_chase(g,A,B,u,x,y,t,s,D,f):
    q=u/D;X=mix(-330,330,q);h_=.95;p=u-h_;bx=X+95;yy=y-abs(sin(t*14))*9;toon(g,B,x+f*bx*s,yy,s,t,f,al=2.5+.4*sin(t*20),ar=2.5-.4*sin(t*20),ll=1.0*sin(t*22),lr=-1.0*sin(t*22),mood='shock',look=(-f*.8,0),rot=f*.12);toon(g,A,x+f*(X-45)*s,yy,s,t,f,al=.4*sin(t*20),ar=(2.7+.35*sin(t*16)) if p<-.12 or p>.18 else 1.5,item='slipper',ll=-1.0*sin(t*22),lr=1.0*sin(t*22),mood='angry',rot=f*.18)
def k_domino(g,A,B,u,x,y,t,s,D,f,more=()):
    h_=.52;p=u-h_;yy=y+hop(u,D);C_=(B,*more)[:3]
    for j in(2,1,0):
        if j<len(C_):q=cl((p-.13*j)/.22);toon(g,C_[j],x+f*(8+66*j)*s,yy,s*.9,t,f,rot=f*(1.42*q*q-(.12*sin(cl((p-.13*j-.22)/.2)*pi))),mood='ok' if q==0 else 'shock',al=.2+2*q,ar=.1+2.2*q)
    ax=mix(-190,-66,ss(u,.02,.42));z=ss(u,.42,h_);toon(g,A,x+f*ax*s,yy,s*.9,t,f,al=mix(-wk(t)*(u<.42),1.6,z),ar=mix(wk(t)*(u<.42),1.5,z),ll=wk(t)*(u<.42),lr=-wk(t)*(u<.42),mood='smug',rot=f*.2*z*(1-ss(p,.3,.5)))
def k_ball(g,A,B,u,x,y,t,s,D,f):
    k0=.38;h_=.62;p=u-h_;yy=y+hop(u,D);z=ss(u,k0-.06,k0+.04)*(1-ss(u,k0+.25,k0+.4));fall=cl(p/.28)
    toon(g,A,x-f*120*s,yy,s,t,f,lr=mix(-1.0*ss(u,.15,.3),1.6,z) if u<.8 else 0,ar=.3 if p<.3 else 2.6,al=-.4 if p<.3 else 2.5,mood='ok' if p<.2 else 'hey',rot=-f*.15*z);toon(g,B,x+f*(105+30*fall)*s,yy,s,t,-f,rot=f*1.45*fall*fall,mood='ok' if p<0 else 'shock',al=.2+2*fall,ar=2.0*fall)
    if u<h_:q=cl((u-k0)/(h_-k0));football(g,x+f*mix(-88,85,q)*s,yy-mix(12,108,q**.7)*s,17*s,u*14)
    else:football(g,x+f*(85-170*p)*s,yy-(108+230*p-620*p*p)*s if p<.62 else yy-14*s,17*s,-u*12)
def k_banana(g,A,B,u,x,y,t,s,D,f):
    h0=.55;h_=1.0;p=u-h0;yy=y+hop(u,D);q=cl(p/(h_-h0));X=mix(-190,-20,cl(u/h0));land=u>=h_
    toon(g,B,x+f*135*s,yy-abs(sin(t*13))*8*land,s,t,-f,ar=1.5 if land else .1,al=.2,mood='hey' if land else 'ok',tk=.6*abs(sin(t*18))*land)
    if p<0:g.c.new_path();b_=(x-f*10*s,yy-4*s)
    else:b_=(x+f*(10+300*p)*s,yy-(4+500*p-520*p*p)*s)
    with g.at(*b_,s,u*9*(p>0)):[(g.c.new_path(),g.c.move_to(0,-12),g.c.curve_to(a*.4,-10,a,-4,a*1.15,6),g.c.curve_to(a*.6,2,a*.2,0,0,-12),g.ink((1,.86,.2),INK,3)) for a in(-22,22,-8,9)]
    if p<0:toon(g,A,x+f*X*s,yy,s,t,f,al=-wk(t),ar=wk(t),ll=wk(t),lr=-wk(t),mood='smug',look=(0,-.7))
    else:toon(g,A,x+f*mix(-20,-8,q)*s,yy-(125*sin(pi*q)+(16 if land else 0))*s,s,t,f,rot=-f*mix(0,1.5,q),mood='shock',al=2.6,ar=2.3,ll=1.1*(1-land*.6),lr=1.5*(1-land*.6))
def splat(g,x,y,s,t):
    for j in range(8):a=j*tau/8+.2;g.circ(x+cos(a)*22*s,y+sin(a)*20*s,(12+4*h(j))*s);g.ink((1,.98,.94),INK,3)
    g.circ(x,y,25*s);g.ink((1,.98,.94),None);[(g.circ(x+d*9*s,y-4*s,5*s),g.ink(INK,None)) for d in(-1,1)];g.circ(x,y-26*s,5*s);g.ink((.9,.15,.2),INK,2)
def k_pie(g,A,B,u,x,y,t,s,D,f):
    k0=.42;h_=.66;p=u-h_;yy=y+hop(u,D);z=ss(u,k0-.08,k0+.05);bx=x+f*100*s;toon(g,B,bx,yy,s,t,-f,rot=f*.25*sin(min(max(p,0)*6,pi)),mood='ok' if p<0 else 'shock',al=.2+(p>0)*1.4,ar=(p>0)*1.4+.1);toon(g,A,x-f*110*s,yy,s,t,f,ar=mix(mix(.8,2.9,ss(u,.1,.32)),1.4,z) if p<.25 else 2.6,al=.2 if p<.25 else 2.5,item='pie' if u<k0 else None,mood='smug' if p<0 else 'hey')
    if k0<=u<h_:
        q=(u-k0)/(h_-k0)
        with g.at(x+f*mix(-70,70,q)*s,yy-(105+30*sin(pi*q))*s,s,f*1.3*q):i_pie(g,t)
    if p>=0:r=f*.25*sin(min(p*6,pi));splat(g,bx+sin(r)*108*s,yy-cos(r)*106*s,s*(1.15+.3*exp(-12*p)),t)
def k_hammer(g,A,B,u,x,y,t,s,D,f):
    h_=.62;p=u-h_;yy=y+hop(u,D);z=ss(u,h_-.10,h_);sq=1 if p<0 else mix(.28,1,ss(p,.45,.60))+.12*sin(max(p-.5,0)*30)*exp(-6*max(p-.5,0))*(p>.5);bx=x+f*52*s;toon(g,B,bx,yy,s,t,-f,mood='ok' if p<0 else 'shock',sq=sq,al=.2+(p>0)*1.2,ar=.1+(p>0)*1.2);toon(g,A,x+f*mix(-150,-46,ss(u,.02,.36))*s,yy,s,t,f,item='hammer',ar=mix(mix(1.8,3.3,ss(u,.25,.45)),1.45,z) if p<.4 else 2.6,al=.3,ll=wk(t)*(u<.36),lr=-wk(t)*(u<.36),mood='angry' if p<0 else 'smug',rot=f*.15*z)
    p>.1 and dizzy(g,bx,yy-(150*sq+10)*s,t,s)
def k_bump(g,A,B,u,x,y,t,s,D,f):
    h_=.55;p=u-h_;yy=y
    for d,cc in((-1,A),(1,B)):
        if p<0:toon(g,cc,x+d*mix(330,38,cl(u/h_))*s,yy,s,t,-d,al=wk(t),ar=-wk(t),ll=wk(t),lr=-wk(t),mood='hey',rot=-d*.15)
        else:q=cl(p/.4);toon(g,cc,x+d*mix(38,120,out(p,0,.4))*s,yy-70*sin(pi*q)*s+260*ss(u,D-.2,D),s,t,-d,rot=d*1.45*q,mood='shock',al=2.4,ar=2.2,ll=.7,lr=1.1)
def k_stomp(g,A,B,u,x,y,t,s,D,f):
    h_=.55;p=u-h_;yy=y+hop(u,D);sq=1 if p<0 else 1-.5*exp(-4*p)*abs(cos(p*14));toon(g,B,x,yy,s,t,-f,sq=sq,mood='ok' if p<0 else 'angry',al=.3+(p>0)*.9,ar=.2+(p>0)*.9);top=yy-150*sq*s;Y=mix(-160,top,cl(u/h_)**2) if p<0 else top-abs(sin(p*9))*24*exp(-p)*s;toon(g,A,x,Y,s*.86,t,f,al=2.5+.3*sin(t*12),ar=2.4-.3*sin(t*12),ll=.35,lr=-.35,mood='hey')
def k_tug(g,A,B,u,x,y,t,s,D,f):
    h_=.90;p=u-h_;yy=y+hop(u,D);w=10*sin(t*17)*(p<0);a,b=x+f*(-105+w)*s,x+f*(105+w)*s
    if p<0:
        g.poly([(a+f*34*s,yy-66*s),(b-f*34*s,yy-66*s)],0);g.ink(None,INK,9);g.poly([(a+f*34*s,yy-66*s),(b-f*34*s,yy-66*s)],0);g.ink(None,(.85,.68,.42),5);g.poly([(x+f*w*s-7,yy-60*s),(x+f*w*s+7,yy-60*s),(x+f*w*s,yy-34*s)]);g.ink((.9,.2,.2),INK,3)
        toon(g,A,a,yy,s,t,f,al=1.5,ar=1.45,ll=.5,lr=.7,rot=-f*.28,mood='angry');toon(g,B,b,yy,s,t,-f,al=1.5,ar=1.45,ll=.5,lr=.7,rot=f*.28,mood='angry')
    else:toon(g,A,a,yy,s,t,f,al=.3,ar=2.6+.3*sin(t*15),mood='hey',tk=.5*abs(sin(t*16)));toon(g,B,b+f*(70+330*p)*s,yy-(40+140*sin(min(p*4,pi)))*s,s,t,-f,rot=f*p*9,mood='shock',al=2.6,ar=2.5,ll=.9,lr=1.3)
def k_samba(g,A,B,u,x,y,t,s,D,f):
    yy=y+hop(u,D)
    for j,cc in enumerate((A,B)):q=t*8+j*pi;toon(g,cc,x+(-1 if j==0 else 1)*62*s+14*sin(q/2),yy-abs(sin(q))*16*s,s,t,(1,-1)[int(t*4+j)%2],al=2.4+.7*sin(q),ar=2.4-.7*sin(q),ll=.5*sin(q),lr=-.5*sin(q),mood='hey',rot=.12*sin(q))
    g.gold('',0,0,10,0);notes(g,t,0,x,y-130*s)
# name: length, function, [(time, sound, loudness, word)]
SK=dict(slap=(1.55,k_slap,[(.62,'slap-1',.8,'SLAP!')]),kick=(1.55,k_kick,[(.60,'025-punch',.55,'KICK!')]),chase=(1.75,k_chase,[(.95,'slap-1',.6,'SMACK!')]),domino=(1.6,k_domino,[(.52,'026-punch',.4,'PUSH!'),(.78,'chips-collide-1',.4,'')]),ball=(1.6,k_ball,[(.38,'027-punch',.35,''),(.62,'098-bonk',.5,'BONK!')]),banana=(1.7,k_banana,[(.55,'092-slide-whistle',.22,''),(1.0,'impactPunch_heavy_000',.45,'OUCH!')]),pie=(1.65,k_pie,[(.66,'chop_food-1',.7,'SPLAT!')]),hammer=(1.65,k_hammer,[(.62,'099-bonk',.55,'BAM!')]),bump=(1.5,k_bump,[(.55,'028-punch',.55,'BUMP!')]),stomp=(1.5,k_stomp,[(.55,'087-boing',.4,'BOING!')]),tug=(1.7,k_tug,[(.90,'whip-1',.5,'SNAP!')]),samba=(1.6,k_samba,[]))
def skit(g,k,t):
    a=k['a'];u=t-a;D,fn,H_=SK[k['k']]
    if not 0<=u<D:return
    x,y,s,f=k['x'],k['y'],k['s'],k['f'];kw=dict(more=k['more']) if k['k']=='domino' else {};fn(g,k['A'],k['B'],u,x,y,t,s,D,f,**kw)
    for q in H_:
        if q[3]:burst(g,x+f*20*s,y-172*s,q[3],u-q[0],s*.95)
# ---------------- Brazil gets arms and legs, Canada gets a long slapping arm
def hosthat(g,x,y,s,t,r=0):feathers(g,x,y,s*1.05,t,-.10+r*.3)
def biglimb(g,P_,w,col,end,er):
    c=g.c;c.set_line_join(1);c.set_line_cap(1)
    for ww,cc_ in((w+10,INK),(w,col)):c.new_path();c.move_to(*P_[0]);c.curve_to(*P_[1],*P_[1],*P_[2]);c.set_source_rgb(*cc_);c.set_line_width(ww);c.stroke()
    c.set_line_cap(0)
    with g.at(P_[2][0],P_[2][1],er/22,math.atan2(P_[2][1]-P_[1][1],P_[2][0]-P_[1][0])):[ (g.rr(8,-17+j*12,22,11,5),g.ink(end,INK,4)) for j in range(3)];g.circ(0,0,20);g.ink(end,INK,5);g.rr(-8,-29,20,13,6);g.ink(end,INK,4)
def slaps(S):return [w for w in S.get('slapT',())]
def limbs(g,S,t,k=1):
    """arms behind the map; busy, never still"""
    with g.at(0,0,k):
        up=max([1-ss(t,q+1.3,q+1.7) if t>q-.1 else 0 for q in S.get('ouch',())] or [0]);tk=talk('BR',t);w=sin(t*5.2);v=(1.0 if tk>.05 else .45)
        for d in(-1,1):
            sx,sy=(118,84) if d>0 else (-92,62);hx_=sx+d*(128+10*w*v);hy_=sy+42*sin(t*(9 if tk>.05 else 3.1)+d)*v-(150*up)-20;biglimb(g,[(sx-d*40,sy),(sx+d*80,sy+44),(hx_,hy_)],19,(1,.84,.14),GLV,23)
def kickleg(g,S,t,cx,cy,k):
    for v in S['vis']:
        q=v['bonk']
        if q and q-.42<t<q+.55:
            z=ss(t,q-.10,q+.02)*(1-ss(t,q+.22,q+.5));w=ss(t,q-.40,q-.14)*(1-ss(t,q-.10,q));X=mix(120-70*w,390,z);Y=mix(215-10*w,70,z)
            with g.at(cx,cy,k):
                c=g.c;c.set_line_cap(1)
                for ww,cc_ in((38,INK),(27,(1,1,1))):c.new_path();c.move_to(70,120);c.curve_to(110,mix(200,150,z),X-40,Y+20,X,Y);c.set_source_rgb(*cc_);c.set_line_width(ww);c.stroke()
                c.set_line_cap(0)
                with g.at(X,Y,1.5,-1.0*z+.1):g.rr(-16,-14,62,30,14);g.ink((.12,.55,.30),INK,5);[(g.rr(-8+j*16,14,8,9,2),g.ink((1,1,1),INK,3)) for j in range(3)]
            burst(g,cx+430*k,cy-20,'KICK!',t-q,1.7)
def rivalarm(g,S,t,x,y,tx,ty):
    """Canada's arm, from (x,y) to the host's cheek"""
    for q in S.get('slapT',()):
        if q-.62<t<q+.7:
            w=ss(t,q-.60,q-.25)*(1-ss(t,q-.09,q));z=ss(t,q-.09,q+.01)*(1-ss(t,q+.25,q+.6));e=max(ss(t,q-.6,q-.35)*(1-ss(t,q+.35,q+.68)),0);X=mix(mix(x-60*e,x+30,w),tx+40,z);Y=mix(mix(y,y-190,w),ty,z)
            biglimb(g,[(x,y),((x+X)/2,max(y,Y)+30*(1-w)-60*w),(X,Y)],24,(.86,.14,.18),GLV,mix(26,52,e));burst(g,tx+60,ty-185,'SLAP!',t-q,1.6)
def knock(S,t):
    """the shake of the map after a slap: turn, shift"""
    r=x=0
    for q in S.get('ouch',()):
        p=t-q
        if 0<p<1.2:r-=.30*exp(-4*p)*cos(p*17);x-=52*exp(-4.5*p)*cos(p*12)
    return r,x
def duo(S,t):
    q=[S['ev'][k][0] for k in('canfit','canm') if k in S['ev']];return ss(t,q[0]-.2,q[0]+.4) if q else 0
def canada(g,x,y,k,t,mood='ok',look=(-.7,0),paint=None,n=99,fp=(-95,62),reach=0):
    """Canada as a big map with a toque; k=1 is the same scale as Brazil"""
    if k<=.02:return
    with g.at(x,y,k):
        w=sin(t*4)
        for d in(-1,1):biglimb(g,[(d*190,70),(d*235,110),(d*(262+8*w),70+30*sin(t*3.4+d)-reach*60)],19,(.86,.14,.18),GLV,22)
        with g.at(0,0,S0):container(g,'CA');paint and paintcount(g,paint,n)
        face(g,*fp,29,t,mood,talk('CA',t),look,3);toque(g,-20,-222,.92,t,.08)
def canflag(g,x,y,sc,t,mood='ok',look=(-.7,0),r=0):
    f=SPR['CA']['face']
    with g.at(x,y,sc,r):sticker(g,'CA',0,0,S0);fx,fy=f[0]*S0+35,f[1]*S0+20;face(g,fx,fy,31,t,mood,talk('CA',t),look,3);toque(g,-40,-190,1.0,t,.08)
def brazil(g,x,y,k,t,mood='ok',look=(.6,0),paint=None,n=0,S=None,r=0,arms=1):
    with g.at(x,y,k,r):
        arms and limbs(g,S or {},t);
        with g.at(0,0,S0):container(g,'BR');paint and n and paintcount(g,paint,n)
        face(g,HF[0],HF[1],31,t,mood,talk('BR',t),look,2);hosthat(g,HX,HY,HS,t)
def duodraw(g,S,t,k):
    if k>.01:k_='CSA' if 'canfit' in S['ev'] else 'CM';a=S['ev'].get('canfit',S['ev'].get('canm'))[0];N=REG[k_]['n'];canada(g,mix(1700,895,k),395,.80,t,'hey',(-.7,0),k_,int(N*ss(t,a+.2,a+1.1)))
def fitextra(g,S,t):
    ev=S['ev']
    if S['id']=='r1':
        b=S['vis'][0]['a'];q=out(t,S['a']+.9,S['a']+1.3)*(1-ss(t,b-.1,b+.2))
        if q>.01:
            with g.at(mix(1600,1060,q),370,.62):canada(g,0,0,1,t,'hey',(-.7,0),'CUS',1);g.tag('CANADA: 94% FULL',0,285,42,1,.03)
    if 'baf' in ev and t>ev['baf'][0]-.2:
        a=word(S['lines'][10],'mine');q=out(t,a-.1,a+.35);k=.36
        g.c.set_source_rgba(.05,.27,.46,.93*q);g.c.rectangle(-60,76,1400,720);g.c.fill()
        with g.at(mix(1900,800,q),370+4*sin(t*4)):
            with g.at(0,0,k):container(g,'BF',False)
            face(g,0,0,34,t,'smug',talk('CA',t),(-.7,0),3);toque(g,-60,-165,1.1,t,.1)
        with g.at(270,400+4*sin(t*5),q):
            with g.at(0,0,k):container(g,'MJ',False)
            face(g,0,0,13,t,'shock' ,talk('BR',t),(.8,0),2);feathers(g,0,-34,.55,t)
        g.tag('BAFFIN ISLAND: 507,451 km2',820,610,34,q,-.02);g.tag('MARAJO: 40,100 km2',270,490,28,q,.03);g.gold('x12',500,240,130,pop(t,word(S['lines'][10],'twelve')),-.06)
    if 'isl' in ev and t<ev['isl'][1]+.35:
        q=1-ss(t,ev['isl'][1]+.1,ev['isl'][1]+.35);z=exp(math.log(3.4)*ss(t,ev['isl'][0]+.9,ev['isl'][1]))
        if q>.02:
            g.c.save();g.c.push_group();bg(g,t,SEA);m=(524*S0,-1468*S0)
            with g.at(640,390,z):
                u=ss(z,1,3.4);g.c.translate(-m[0]*u,-m[1]*u);brazil(g,0,0,1,t,S=S,look=(.8,-.6))
                for j in range(2):p=(t*1.2+j/2)%1;g.circ(*m,8+26*p);g.ink(None,(.95,.2,.2),5*(1-p)+1,a=1-p)
            g.tag('MARAJO ISLAND',930,240,46,pop(t,ev['isl'][0]+.3),-.03);g.c.pop_group_to_source();g.c.paint_with_alpha(q);g.c.restore()
def popup(g,S,t,known,x=1120,f=-1):
    """a speaker who has no place in the picture jumps up as a little person"""
    for l in S['lines']:
        w=l['who']
        if w!='N' and w not in known and l['t']-.22<t<l['e']+.35:q=out(t,l['t']-.22,l['t']+.02)*(1-ss(t,l['e']+.12,l['e']+.35));toon(g,w,x,645+300*(1-q),1.8,t,f,al=.5+.5*sin(t*7),ar=1.4+.7*sin(t*9),tk=talk(w,t),rot=.05*sin(t*8),ll=.12,lr=-.12,mood='sad' if w=='EC' and S['id']!='end' else 'ok')
def fly(g,src,cells_,t,t0,t1,sx,sy,sc,scA,A,lift=150):
    o=SPR[src];Q=o['P'];a=np.argsort(Q[:,0]+Q[:,1]*.35);b=np.argsort(cells_[:,0]+cells_[:,1]*.35);n=min(len(a),len(b),340);ia=np.linspace(0,len(a)-1,n).astype(int);ib=np.linspace(0,len(b)-1,n).astype(int);c=g.c;R=geo.hexr(A)*scA*math.sqrt(len(b)/n)
    for i in range(n):
        q=Q[a[ia[i]]];p=cells_[b[ib[i]]];d=.42*i/n+.10*h(i);k=ss(t,t0+d*(t1-t0),t0+(d+.45)*(t1-t0));x=mix(sx+q[0]*sc,p[0]*scA,k);y=mix(sy+q[1]*sc,p[1]*scA,k)-sin(pi*k)*lift*(.6+.6*h(i,1));r=R*(1+.25*sin(pi*k));w=sin(pi*k)*4*(h(i,2)-.5)
        c.new_path();[c.line_to(x+r*cos(w+e),y+r*sin(w+e)) for e in np.arange(6)*pi/3+pi/6];c.close_path();c.set_source_rgb(*o['col'][a[ia[i]]]);c.fill()
SHAPE={'MJ':'MARAJO ISLAND'}
def sc_fit(g,S,t):
    ev=S['ev'];k=S['arg'][:2];sid=S['id'];RK=sid if sid in REG else None;R=REG[RK];au=k=='BR';sc=CSC[k];full=ev.get('full',(1e9,))[0]
    bk,bs=bigk(S,t);cx=mix(640 if au else 560,345 if au else 420,bk);sc=sc*mix(1,bs,bk);cy=385+bob(t)*.4;bg(g,t,COL[sid],rays=ss(t,full,full+.2)*.9)
    if k=='LS':
        for i in range(26):
            q=(t*.18+h(i))%1;g.circ(h(i,1)*1280,740-780*q,4+9*h(i,2));g.ink(None,(1,1,1),2.5,a=.5)
    CC=R['ccs'];L=S['land'];done=[t>=L[c][1] if c in L else False for c in CC];n=sum(done);V=visitors(g,S,t,cx,cy,sc,None);pos={v[0]:(v[1],v[2]) for v in V};off={}
    for i,c in enumerate(CC):
        p=R['cent'][i]*sc;dy=60*(c=='IN')+62*(c=='SA')+50*(c=='AR')+44*(c in('MX','IR','TR','LK'))*(k!='BR') ;fs=cl(math.sqrt((R['lab']==i).sum()*R['A'])*sc*.115,11,30);off[c]=(p[0],p[1]+dy,fs)
        if done[i]:pos[c]=(cx+p[0],cy+p[1]+dy)
    free=R['P'][(R['lab']>=n)|(R['lab']<0)] if n<len(CC) else R['P'];fp=free[np.argmin(np.hypot(*(free-free.mean(0)).T))]*sc if n and n<len(CC) else (np.array(HF,float) if au else CONT[k]['P'][np.argmin(np.hypot(*(CONT[k]['P']-CONT[k]['P'].mean(0)).T))]*sc);
    if au:pos['BR']=(cx+fp[0],cy+fp[1])
    pos.setdefault('BR',(210,330));a=S['a'];wob=1+.02*sum(exp(-7*(t-L[c][1]))*cos((t-L[c][1])*26) for c in L if t>L[c][1]);bonk=max([t-v['bonk'] for v in S['vis'] if v['bonk'] and t>v['bonk']] or [9e9],key=lambda q:-q);bonk=min([t-v['bonk'] for v in S['vis'] if v['bonk'] and t>v['bonk']] or [99]);p=20*exp(-7*bonk)*sin(bonk*30)
    with cam(g,S,t,pos):
        with g.at(cx-abs(p)*.5,cy+p,wob):
            with g.at(0,0,sc):
                k=='BR' and limbs(g,S,t,1/S0);container(g,k)
                for i in range(len(CC)):
                    if done[i]:paintreg(g,RK,i)
            me='BR'
            if n<len(CC) or au and talk(me,t)>0:
                if n>=len(CC):fp=np.array(HF,float)
                face(g,fp[0],fp[1],28 if n==0 else 22,t,'angry' if bonk<1.2 else 'ok',talk(me,t) if au else 0,(.8*bk,0),2)
            if au:hosthat(g,HX*sc/S0,HY*sc/S0,HS*sc/S0,t,.10-(.25*sin(bonk*18)*exp(-4*bonk) if bonk<3 else 0))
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
                if l['who']=='BR' and l['t']-.2<t<l['e']+.35:q=vis(t,l['t']-.2,l['e']+.35);toon(g,'BR',330,640,1.75*q,t,1,tk=talk('BR',t),ar=1.2+.5*sin(t*9),al=-.5)
        for v in S['vis']:
            if v['bonk']:stars(g,mix(cx,1010,.45),350,t,v['bonk'],11,200)
        k=='BR' and kickleg(g,S,t,cx,cy,sc/S0);drawvis(g,V,t)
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
    fitextra(g,S,t)
    if full<1e8:g.gold('FULL!',1105,310,120,vis(t,full,full+3.2),.09+.03*sin(t*8));confetti(g,t,full)
    [timer(g,t,*q,x=150,y=230) for q in S['timers']]
    card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def sc_copies(g,S,t):
    cc,n_=S['arg'].split()[:2];N=int(n_);R=REG[cc];ev=S['ev'];tw=ev['two'];al=ev['all'][0]+.05;t1=tw[0];t2=mix(tw[0],tw[1],.55 if cc!='GB' else .5);bg(g,t,COL[S['id']]);um=ev.get('umb')
    n=0 if t<t1 else 1 if t<t2 else 2 if t<tw[1] else min(N,2+int((N-2)*cl((t-tw[1])/(al+.25-tw[1]))**1.3+1e-6));cx,cy=520,378+bob(t)*.4;lv=1-ss(t,t2,t2+.45);cen=R['cent']*S0;pos={'BR':(cx,cy),cc:(cx+cen[N//2][0],cy+cen[N//2][1]) if lv<.5 else (1010,400)};pc=min(n/N,1)*R['cum'][-1]
    with cam(g,S,t,pos):
        with g.at(cx,cy,1+.03*exp(-6*max(0,t-al))*(t>al)):
            with g.at(0,0,S0):limbs(g,S,t,1/S0);container(g,'BR');paintcount(g,cc,n) if n else None
            tk=talk(cc,t);ka=talk('BR',t)
            if n==0 or ka>0 or (cur(t) or {}).get('who')=='BR':face(g,HF[0],HF[1],28,t,'ok',ka,(.8*lv,0),2)
            else:
                for i in range(n):face(g,cen[i][0],cen[i][1],(10 if N>15 else 15),t,'ok' if t<al else ('hey','ok','smug','hey')[i%4],tk if (t>tw[1] or i<2) else 0,(.5*sin(t*2+i),0),i)
            hosthat(g,HX,HY,HS,t,.10)
        if um and t>um[0]-.1:umbrella(g,590,430,1.7*pop(t,um[0]),t);rain(g,t,pop(t,um[0]),130,900)
        if lv>0:
            a=[v['a'] for v in S['vis']][0];x=mix(1600,1030,out(t,a,a+.5))+430*(1-lv);o=SPR[cc];s=min(330/o['h'],380/o['w']);f=o['face']*s
            if t>a:sticker(g,cc,x,400+6*sin(t*4),s);face(g,x+f[0],400+f[1],24,t,'ok',tk,(-.7,0),4);hat(g,cc,x+f[0],400+f[1],24,t)
    if n>0:q=ss(t,t2,t2+.5);g.gold(f'x{n}',mix(1190,1080,q),mix(180,290,q),mix(100,190,q),1+.06*(n<N)*sin(t*40),-.04)
    if t>al+.3:g.tag(f'{R["cum"][-1]:.0f}% full',1080,430,38,pop(t,al+.3),.03);confetti(g,t,al,60)
    hud(g,vis(t,t1-.1,1e9),f'{dict(PT="PORTUGAL",SE="SWEDEN",NO="NORWAY",FR="FRANCE",GB="UK",TX="TEXAS",JP="JAPAN",NZ="N. ZEALAND",DE="GERMANY",GA="GABON")[cc]} COPIES',pc);card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def sc_fill(g,S,t):
    k=S['arg'];ev=S['ev'];kn=kcount(S,t)
    if 'm' in ev and t>ev['m'][0]:k='M';kn=17*ss(t,ev['m'][0]+.3,ev['m'][1]-.2)
    R=REG[k];full=ev.get('full',(1e9,))[0];n=int(round(kn));pc=float(np.interp(kn,np.arange(0,len(R['ccs'])+1),np.r_[0,R['cum']]));bg(g,t,COL[S['id']],rays=ss(t,full,full+.2)*(1-ss(t,full+2.5,full+3)));bk,bs=bigk(S,t);du=duo(S,t);cx=mix(mix(640,330,bk),300,du);cy=385+bob(t)*.4;sc=S0*mix(1,bs,bk)*mix(1,.78,du);V=visitors(g,S,t,cx,cy,sc,None,x0=1000);pos={v[0]:(v[1],v[2]) for v in V};cen=R['cent']*sc
    for i,c in enumerate(R['ccs']):
        if i<n:pos[c]=(cx+cen[i][0],cy+cen[i][1])
    pre=[]
    for j,c in enumerate(pre):pos[c]=(1100,210+j*150)
    ap=np.array(HF)*sc/S0;pos['BR']=(cx+ap[0],cy+ap[1]);z=None
    if 'vatican' in ev:
        q=ss(t,ev['vatican'][0]-.1,ev['vatican'][0]+.4)*(1-ss(t,ev['vatican2'][1]+1.9,ev['vatican2'][1]+2.4));i=R['ccs'].index('MC')
        if q>0:z=(exp(q*math.log(9)),*pos['MC'])
    with cam(g,S,t,pos,z):
        with g.at(cx,cy):
            with g.at(0,0,sc):limbs(g,S,t,1/S0);container(g,'BR');paintcount(g,k,n) if n else None
            l=cur(t);who=l['who'] if l else None;ka=talk('BR',t)
            if (z is None or z[0]<1.3):face(g,ap[0],ap[1],28*sc/S0,t,'hey' if n else 'ok',ka,(.7*sin(t*1.3),0),2)
            hosthat(g,HX*sc/S0,HY*sc/S0,HS*sc/S0,t,.10)
            for i,c in enumerate(R['ccs'][:n]):
                if c!='MC' and any(q['who']==c and q['t']-.25<t<q['e']+.3 for q in S['lines']):face(g,cen[i][0],cen[i][1],cl(math.sqrt((R['lab']==i).sum()*R['A'])*sc*.16,11,24),t,'ok',talk(c,t),(.3,0),i);hat(g,c,cen[i][0],cen[i][1],cl(math.sqrt((R['lab']==i).sum()*R['A'])*sc*.16,11,24),t)
            if z and z[0]>1.05:i=R['ccs'].index('MC');ball(g,'MC',cen[i][0],cen[i][1],7.5,t,1,'hey',talk('MC',t),(0,0))
        if 'music' in ev and ev['music'][0]<t<ev['music'][1]+2.6:notes(g,t,ev['music'][0],*pos.get('CU',(640,300)))
        kickleg(g,S,t,cx,cy,sc/S0);drawvis(g,V,t)
        for v in S['vis']:
            if v['bonk']:stars(g,600,350,t,v['bonk'],11,200)
        for j,c in enumerate(pre):q=pop(t,ev['timer3'][1]+.1*j);ball(g,c,1100,210+j*150,62*q,t,j,'ok',talk(c,t),(-.8,0));q>.5 and hat(g,c,1100,204+j*150,17,t)
    stp=S['stamp'];p2=pc
    for a_,s_,b_ in stp:g.gold(s_,640,250,120,vis(t,a_,b_+1.4),-.05,((1,.75,.6),(.95,.25,.18)))
    tx=None;sh=0;nn=n
    for v in S['vis']:
        if v['bonk'] and v['bonk']<=t<v['b']+.2 and v['cc'] in SPR:w=t-v['bonk'];pc+=SPR[v['cc']]['area']/CONT['BR']['area']*100*out(w,0,.4);sh=8*sin(t*60)*(w<.5);tx=f'{pc:.1f}%'
    hud(g,vis(t,S['a']+.5,1e9),f'{nn} COUNTRIES',pc,sh,tx)
    g.gold('THEY FIT!',1060,300,92,vis(t,full,full+2.6),.06);confetti(g,t,full)
    [timer(g,t,*q,x=165,y=260) for q in S['timers']];duodraw(g,S,t,du)
    card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
MS=5.0
def merc(la):return np.degrees(np.log(np.tan(pi/4+np.radians(np.clip(la,-78,84))/2)))
def m_xy(ll):return np.c_[(ll[:,0]-10)*MS,-(merc(ll[:,1])-35)*MS]
WL=[m_xy(r) for r in G['world']]
def moved(R,lo0,la0,lo1,la1,k):la=mix(la0,la1,k);lo=mix(lo0,lo1,k);return [m_xy(np.c_[lo+(r[:,0]-lo0)*np.cos(np.radians(r[:,1]))/np.cos(np.radians(np.clip(la+(r[:,1]-la0),-80,83.6))),la+(r[:,1]-la0)]) for r in R]
YB=(.96,.72,.10);CR=(.80,.16,.20)
def split(g,t,k=0,cols=(GR,CR)):
    c=g.c;bg(g,t,cols[0],grid=.05);c.save();g.poly([(700+k,-10),(1290,-10),(1290,730),(580+k,730)]);c.clip();bg(g,t,cols[1],grid=.05);c.restore();g.poly([(700+k,-10),(580+k,730)],0);g.ink(None,(1,1,1),12)
def flash(g,u):
    if 0<=u<.2:g.c.set_source_rgba(1,1,1,.8*(1-u/.2)**2);g.c.paint()
TB=['rec','me','brk','us','sa','ptg','ec','cry','vote']
def sc_tease(g,S,t):
    ev=S['ev'];tb=[ev[b][0]-.06 if b!='rec' else S['a'] for b in TB];i=max(j for j in range(len(TB)) if t>=tb[j] or j==0);b=TB[i];a=tb[i];u=t-a;e=tb[i+1] if i<len(TB)-1 else S['b'];q=cl(u/(e-a));c=g.c
    Z=1+(.28 if i else .05)*exp(-9*u)+.05*q;split(g,t,0) if b in('cry','vote') else bg(g,t,(CR,GR,OR,BL,PU,RD,NV)[i],rays=1.2 if b not in('ec',) else 0,grid=0)
    with g.at(640,360,Z):
        c.translate(-640,-360)
        if b=='rec':
            n=int(6+121*q**.7)
            with g.at(640,415,.92*(1+.03*sin(t*22)),.02*sin(t*9)):
                with g.at(0,0,S0):container(g,'CA');paintraw(g,n)
                face(g,-95,62,34,t,'hey',.5+.5*sin(t*26),(sin(t*7),cos(t*5)),2);toque(g,-20,-222-14*abs(sin(t*11)),.92,t,.12*sin(t*13))
            for j,cc in enumerate(['FR','DE','JP','GB','GR','IT','NO','KR','NZ','GH','CH','EC','PT','VN','IS','LU']):p=(t*.8+h(j))%1;an=j*2.4+p*2.2;r=mix(860,60,p**1.4);toon(g,cc,640+r*cos(an),440+r*.7*sin(an),mix(.95,.25,p**1.4),t,1 if cos(an)<0 else -1,rot=t*7+j,al=2.4,ar=2.2,ll=.6,lr=-.6,mood='shock')
            g.gold(str(n),640,108,170,1+.04*sin(t*20),-.03)
        elif b=='me':
            x=mix(-500,560,out(t,a,a+.28));brazil(g,x,385,1.18,t,'smug',(.9,0),S=S);p=cl((u-.75)/.35);canflag(g,1050+500*p*p,360-260*p,.62,t,'shock',r=p*4)
            for j in range(5):flame(g,150+j*250,760,1.3+.2*sin(t*9+j),t+j)
            burst(g,900,250,'MOVE!',u-.72,2)
        elif b=='brk':
            brazil(g,640+7*sin(t*60),400,1.12,t,'shock',(sin(t*8),0),S=S)
            for j,cc in enumerate(('US','GB','MX','JP','DE','AU')):sd=-1 if j%2 else 1;hh=abs(sin(t*9+j*.7));toon(g,cc,640+sd*(330+(j//2)*105),640-(j//2)*20,1.25,t,-sd,ar=mix(1.5,3.2,hh),al=.4,item='hammer',mood='angry',rot=-sd*.15*(1-hh))
            g.gold('BREAK HIM?',640,110,130,1,-.03+.02*sin(t*12))
        elif b=='us':
            k=min(1,u/.42);p=max(0,u-.42);X=mix(1700,900,k*k)+430*out(p,0,.7);brazil(g,430-(60*exp(-5*p) if p else 0),385,1.05,t,'angry' if p else 'shock',(.9,0),S=S)
            with g.at(X,360-140*sin(pi*cl(p/.6)),.92,.7*sin(pi*cl(p/.7))):sticker(g,'US',0,0,S0);fx,fy=SPR['US']['face']*S0;face(g,fx,fy,32,t,'shock' if p else 'hey',0,(-.7,0),3);hat(g,'US',fx,fy,32,t)
            burst(g,690,330,'BONK!',p-.001 if p else -1,2.3)
        elif b=='sa':
            n=int(1+6*cl(q*1.6));brazil(g,520,395,1.12,t,'shock',(.6,.4),'SA',n,S=S);g.gold('ALL OF',1000,190,90,1,-.05);g.gold('SOUTH AMERICA?',1000,300,58,pop(t,a+.1),-.05)
            for j,cc in enumerate(('EC','UY')):toon(g,cc,960+j*170,640-abs(sin(t*9+j))*30,1.35,t,-1,al=2.5,ar=2.4,mood='hey')
        elif b=='ptg':
            n=int(1+91*cl(q*1.35));brazil(g,520,395,1.12,t,'shock',(.6,0),'PT',n,S=S);g.gold(f'x{n}',1010,250,190,1+.05*sin(t*30),-.05);toon(g,'PT',1010,630-abs(sin(t*10))*40,1.9,t,-1,al=2.6,ar=2.5,mood='hey')
        elif b=='ec':
            for j in range(70):g.circ(h(j)*1280,h(j,1)*560,1+2*h(j,2));g.ink((1,1,.9),None,a=.7)
            c.set_source_rgb(.10,.12,.24);c.rectangle(-60,612,1400,200);c.fill();brazil(g,330,395,.92,t,'smug',(-.9,-.3),'fin',122,S=S)
            v=out(t,a+.1,a+.5);z=mix(1,1.5,ss(t,a+.9,e));toon(g,'EC',mix(1500,860,v),628,2.0*z,t,-1,al=.1,ar=.9+.6*sin(t*9)*(v>.9),tk=talk('EC',t),mood='sad',look=(-.6,-.5));rain(g,t,.8,560,1280);suitcase(g,1080,590,1.4,t)
        else:
            d=.05*sin(t*8);brazil(g,315,370,.92,t,'shock' if b=='cry' else 'hey',(.9,0),S=S,r=d);canflag(g,975,380,.86,t,'shock' if b=='cry' else 'hey',(-.9,0),r=-d)
            if b=='cry':
                for sx,sy in((300,335),(945,410)):
                    for j in range(6):p=(t*1.5+j/6)%1;g.circ(sx+(-1)**j*(34+30*p),sy+130*p,9*(1-p)+2);g.ink((.55,.85,1),INK,2.5)
                g.gold('WHO CRIES?',640,120,120,1,.02*sin(t*10))
            else:
                g.gold('TEAM',300,95,64,1);g.gold('BRAZIL',300,165,92,pop(t,a+.15),-.03);g.gold('TEAM',985,95,64,1);g.gold('CANADA',985,165,92,pop(t,a+.35),.03)
                bw=int((t-a)*2.6)%2;[g.tag('COMMENT',x_,588,38,1.12 if bw==j else .95,0,(1,.85,.2) if bw==j else (1,1,1)) for j,x_ in enumerate((315,975))];hx_=(355,1015)[bw]
                with g.at(hx_+10,620-12*abs(sin((t-a)*2.6*pi)),1,-.3):g.rr(-9,-34,20,44,9);g.ink((1,1,1),INK,4);g.rr(-20,-4,44,34,12);g.ink((1,1,1),INK,4)
    i and flash(g,u)
_RW={}
def paintraw(g,n):
    """the 127 countries inside Canada, from last time"""
    im,L=G['cafin']['fin'][1:3]
    if _RW.get('n')!=n:m=(L>=0)&(L<n);_RW.update(n=n,s=surf(im,m)[0])
    k=1/.36;img(_RW['s'],g,-im.shape[1]*k/2,-im.shape[0]*k/2,k)
def sc_rule(g,S,t):
    ev=S['ev'];vs=ev['vs'][0]-.1;sl=S['slapT'][0];L=S['lines'];ct=ev['count'][0]
    if t<vs:
        bg(g,t,GR,rays=1);q=out(t,ev['area'][0]+.5,ev['area'][1]-.2);brazil(g,430,390,mix(1.5,1.14,ss(t,S['a'],S['a']+.7)),t,'smug',(.8,0),S=S);g.gold(f'{8.515767*q:.1f} MILLION',965,190,78,pop(t,ev['area'][0]+.4),-.03);g.tag('square kilometers',965,280,40,pop(t,ev['area'][0]+.7),-.03)
        toon(g,'BR',965,630-abs(sin(t*8))*24,1.7,t,-1,al=2.4,ar=2.2,mood='hey');football(g,1085,590-100*abs(sin(t*4)),24,t*6);return
    r,x=knock(S,t);split(g,t);u=out(t,vs,vs+.35);hurt=0<t-sl<1.6
    with g.at(mix(-400,330,u)+x,405,1,r):brazil(g,0,0,.95,t,'shock' if hurt else 'smug' if t<ct else 'ok',(.8,0),S=S)
    canflag(g,mix(1700,965,u),400,.92,t,'shock' if hurt else 'hey',(-.8,0));rivalarm(g,S,t,770,490,400,390)
    g.gold('VS',640,330,150,vis(t,vs+.25,L[2]['t']-.1),-.08+.05*sin(t*8));k=vis(t,vs+.6,L[2]['t']);[g.tag(str(j+1),250+j*96,590,38,k*pop(t,vs+.7+.1*j)) for j in range(8)];g.tag('FINAL',1055,590,38,k*pop(t,vs+1.7),0,(.97,.42,.36))
    k=vis(t,ct,1e9)
    if k>0:g.gold('SORRY x ?',640,160,120,k,-.04+.02*sin(t*9));g.tag('count them!',640,255,42,pop(t,ct+.5),.02)
SAM=G['sam'];SK_=.0775;_FP={}
def flagpoly(g,k,cc=None,al=1):
    """a country in map kilometres, filled with its flag"""
    R=SAM[k];c=g.c;A_=np.vstack(R);x0,y0=A_.min(0);x1,y1=A_.max(0);s=max((x1-x0)/640,(y1-y0)/480);cc=cc or k
    if cc not in _FP:_FP[cc]=surf(geo.flag(cc),np.ones((480,640),bool))
    c.save();path(c,R);c.clip();c.translate((x0+x1)/2-320*s,(y0+y1)/2-240*s);c.scale(s,s);c.set_source_surface(_FP[cc][0],0,0);c.paint_with_alpha(al);c.restore();path(c,R);c.set_source_rgb(*INK);c.set_line_width(36);c.set_line_join(1);c.stroke()
def scent(k):
    R=max(SAM[k],key=len);return (R.min(0)+R.max(0))/2
ACT=((2.5,2.4),(1.5,.2),(2.8,.3),(.4,2.7))
def sc_nb(g,S,t):
    ev=S['ev'];go=ev['go'][0]-.1;L=S['lines'];K=max(0,0);sl=S['slapT'][0]
    if t<go:
        bg(g,t,CR);rk=ev['rock'][0];d_=word(L[1],'denmark')-.1;canada(g,470,370,1,t,'smug',(.4,.4))
        q=pop(t,word(L[1],'USA')-.1);toon(g,'US',470+0*q,650,1.15*q,t,-1,al=2.4+.3*sin(t*9),ar=.6);g.tag('1',560,590,40,q)
        q=pop(t,d_);g.poly([(980,560),(1010,500),(1080,478),(1160,500),(1200,560)]);g.ink((.55,.57,.62),INK,6) if q>.1 else g.c.new_path()
        if q>.1:v=t*3.2;f=sin(v)>0;toon(g,'DK',1050 if not f else 1030,488-20*abs(sin(v*2)),1.15*q,t,1,ar=1.6 if f else .3,mood='angry' if f else 'ok');toon(g,'CA',1140 if f else 1125,492,1.05*q,t,-1,ar=.3 if f else 1.6,rot=.18*f,mood='ok');g.tag('2',1090,290,40,q);g.tag('one tiny rock',1090,600,34,pop(t,d_+.5),-.03);f and burst(g,1090,330,'SHOVE!',(v%pi)/3.2,.9)
        card(g,S,t);guide(g,t,120,560,.95,(.7,-.3));return
    bg(g,t,SEA,grid=.03);ct=[]
    for ln,ks in((L[4],('Uruguay','Argentina','Paraguay','Bolivia')),(L[5],('Peru','Colombia','Venezuela','Guyana','Suriname'))):
        for w,cc in zip(ks,('UY','AR','PY','BO') if ln is L[4] else ('PE','CO','VE','GY','SR')):ct.append((cc,word(ln,w)))
    fr=ev['fr'][1]-.6;zf=ss(t,fr,fr+.45)*(1-ss(t,ev['long'][0]-.2,ev['long'][0]+.2));ze=ss(t,ev['ec'][0]-.1,ev['ec'][0]+.4)*(1-ss(t,ev['ptB'][0]-.2,ev['ptB'][0]+.2));z=1+2.1*zf+1.7*ze;fo=np.array([200.,400.]);fo=mix(fo,np.array([780.,-2050.]),zf);fo=mix(fo,np.array([-1900.,-1500.]),ze);r,x=knock(S,t);end=t>ev['ptB'][0]-.05;ex=mix(0,-250,ss(t,ev['ptB'][0]-.1,ev['ptB'][0]+.3))
    P=lambda k,v=None:(700+ex+((v if v is not None else scent(k))[0]-fo[0])*SK_*z,372+((v if v is not None else scent(k))[1]-fo[1])*SK_*z)
    with g.at(700+ex+x,372,SK_*z,r):
        g.c.translate(-fo[0],-fo[1])
        for k in SAM:path(g.c,SAM[k]);g.c.set_source_rgb(*INK);g.c.set_line_width(150);g.c.set_line_join(1);g.c.stroke()
        for k in SAM:
            path(g.c,SAM[k]);g.c.set_source_rgb(.72,.76,.72);g.c.fill_preserve();g.c.set_source_rgb(.5,.55,.52);g.c.set_line_width(24);g.c.stroke()
        flagpoly(g,'BR')
        for cc,a in ct:t>a and flagpoly(g,cc)
        if t>fr:flagpoly(g,'GF','FR')
        if ev['two'][0]<t:
            for k in('CL','EC'):path(g.c,SAM[k]);g.c.set_source_rgba(.95,.2,.2,.55+.4*sin(t*9));g.c.fill()
        if t>ev['long'][0]:path(g.c,[SAM['GF'][0]]);g.c.set_source_rgb(1,.85,.2);g.c.set_line_width(80*(1+.3*sin(t*12)));g.c.stroke()
    fx,fy=P('BR',np.array([600.,-900.]));face(g,fx,fy,30*(1+.6*zf),t,'shock' if t>fr and t<ev['two'][0] or 0<t-sl<1.4 else 'smug',talk('BR',t),(.4,-.7) if t>fr else (.7*sin(t*3),.2),2);hosthat(g,*P('BR',np.array([300.,-2100.])),.55*(1+.5*zf),t) if ze<.5 else None
    for j,(cc,a) in enumerate(ct):
        q=pop(t,a)*(1-ss(t,fr-.2,fr+.1))
        if q>.02:X,Y=P(cc);u=t-a;toon(g,cc,X+4,Y+40-60*sin(pi*cl(u/.35)),.62*q,t,1 if j%2 else -1,al=2.2+.6*sin(t*8+j),ar=1.2+1.2*sin(t*7+j*2),mood='hey',ll=.4*sin(t*8+j),lr=-.4*sin(t*8+j))
    n=sum(t>=a for _,a in ct)+(t>=fr);sh=t<ev['two'][0]
    if sh and n:a=max([a for _,a in ct if t>=a]+[fr if t>=fr else 0]);g.gold(str(n),1090,230,190,1+.35*exp(-9*(t-a)),-.04)
    if t>fr and t<ev['long'][0]:X,Y=P('GF');toon(g,'FR',X+10,Y+60,1.25*pop(t,fr+.15),t,-1,al=.3,ar=1.4+.6*sin(t*6),tk=talk('FR',t),mood='smug')
    e=ev['euro'][0]
    q=vis(t,word(L[9],'euro')-.1,ev['long'][0])
    if q>0:
        with g.at(330,300-20*abs(sin(t*6)),q,0,q):c=g.c;c.scale(cos(t*4) if abs(cos(t*4))>.1 else .1,1);g.circ(0,0,82);g.ink((1,.80,.22),INK,8);g.circ(0,0,62);g.ink((1,.88,.42),(.75,.5,.1),4);g.text('€',0,34,100,'Montserrat',(.65,.42,.05))
    a=ev['long'][0];q=vis(t,a+.2,ev['two'][0]-.05)
    if q>0:
        g.rr(925,170,340,250,20);g.ink((1,1,1),INK,6);g.text("FRANCE'S BORDERS",1095,212,26,'Lilita One',INK)
        for j,(nm,v,cc,t0) in enumerate((('SPAIN',623,'ES',a+.6),('BRAZIL',730,'BR',L[11]['t']))):
            w=out(t,t0,t0+.5);ball(g,cc,968,262+j*92,27*pop(t,t0),t,j,'sad' if j==0 and t>L[11]['t'] else 'hey');g.rr(1004,242+j*92,max(16,w*v/730*170),40,10);g.ink((.95,.45,.3) if j==0 else (.25,.75,.4),INK,4);w>.5 and g.text(f'{v} km',1188,303+j*92,22,'Lilita One',INK)
    for l in L:
        if l['who']=='FR' and l['t']>a and l['t']-.2<t<l['e']+.4:q=vis(t,l['t']-.2,l['e']+.4);toon(g,'FR',345,640,1.7*q,t,1,al=.4,ar=2.0+.3*sin(t*9),tk=talk('FR',t),mood='sad')
    q=vis(t,ev['two'][0]+.2,ev['ec'][0]);[g.tag('NEVER TOUCH BRAZIL',1090,250,36,q,-.03,(.97,.42,.36))]
    if ze>.02:
        X,Y=P('EC');u=t-ev['ec'][0];bx,by=P('BR',np.array([-1500.,-900.]));e2=max([ss(t,l['t'],l['t']+.3)*(1-ss(t,l['e'],l['e']+.4)) for l in L if l['who']=='EC'] or [0]);toon(g,'EC',X-70,Y+130,1.6*pop(t,ev['ec'][0]+.2),t,1,al=1.4+.2*sin(t*9),ar=1.5+.25*sin(t*11),tk=talk('EC',t),mood='sad',rot=.12*e2);g.tag('SO CLOSE...',X+270,Y-170,34,pop(t,ev['ec'][0]+1.5),.04)
    if end:canflag(g,1040,400,.86*pop(t,ev['ptB'][0]),t,'shock' if 0<t-sl<1.5 else 'ok');rivalarm(g,S,t,840,480,fx+60,fy+20)
    guide(g,t,120,560,.95,(.7,-.3))
AS=.0445
def sc_dist(g,S,t):
    ev=S['ev'];L=S['lines'];an=ev['ans'][0];ask=ev['ask'][0];sl=S['slapT'][0];bg(g,t,SEA,grid=.03);X0,Y0=640,392;N_=np.array([642.7,963.]);S_=np.array([1270.,5152.]);C_=np.array([30.9,-3235.6]);r,x=knock(S,t)
    ns=ev['ns'];zi=(1-ss(t,ask-.1,ask+.4))*1.0;zz=max(ss(t,sl-1.6,sl-1.1)*(1-ss(t,sl+3.0,sl+3.5)),0) if 0 else 0;z=mix(1,1.75,zi);fo=mix(np.array([-300.,-1000.]),np.array([700.,2900.]),zi);P=lambda v:(X0+(v[0]-fo[0])*AS*z,Y0+(v[1]-fo[1])*AS*z);c=g.c
    dn=0
    if t>L[12]['t']-1.0 if len(L)>12 else 0:pass
    with g.at(X0,Y0,AS*z):
        c.translate(-fo[0],-fo[1]);c.set_line_join(1);path(c,G['amL']);g.ink((.55,.76,.50),(.36,.56,.36),40);path(c,G['amCA']);g.ink((.90,.24,.26),INK,90);path(c,G['amCA']);g.ink(None,(1,1,1),36)
        with g.at(x/AS/z,0,1):path(c,G['amBR']);g.ink((1,.84,.16),INK,90);path(c,G['amBR']);g.ink(None,(.12,.55,.30),50)
    bf=P(np.array([1300.,2500.]));face(g,bf[0]+x,bf[1],19*z,t,'shock' if 0<t-sl<1.6 or an<t<an+2 else 'ok',talk('BR',t),(.5*sin(t*2),-.4 if t>an else .2),2);cf=P(np.array([-1700.,-4300.]));face(g,*cf,20*z,t,'hey',talk('CA',t),(.3,.7),3);toque(g,cf[0]+8,cf[1]-34*z,.42*z,t,.08)
    n_,s_,k_=P(N_),P(S_),P(C_)
    # two little Brazilians shout along the map
    for w,p,f,a in(('XN',n_,1,word(L[1],'north')-.1),('XB',s_,-1,word(L[1],'south')-.1)):
        q=pop(t,a)
        if q>.02:tk=talk(w,t);toon(g,'BR',p[0]+(34 if w=='XB' else -34)*z*.9,p[1]+14,.50*z*q*(1+.3*(tk>.05)),t,f,al=2.6 if tk>.05 else .3,ar=2.5+.4*sin(t*16) if tk>.05 else .4+.3*sin(t*5),tk=tk,mood='hey');g.tag('NORTH' if w=='XN' else 'SOUTH',p[0]+(120 if w=='XB' else -130)*z*.9,p[1]-12,19*z,q)
    b=an
    for j,(tt,cc,xx) in enumerate((('A: SOUTH','BR',262),('B: CANADA','CA',1030))):
        a=word(L[5],'the south' if j==0 else 'canada')-.1;q=pop(t,a)*(1-ss(t,an+(0.0 if j==0 else 1.0),an+(.4 if j==0 else 1.4)))
        if q>.02:w_=j==1 and t>an;toon(g,cc,xx,470-abs(sin(t*(12 if w_ else 6)+j))*(36 if w_ else 14),1.75*q,t,1-2*j,al=2.4 if w_ else .4+.4*sin(t*7),ar=2.5 if w_ else 1.5,mood='hey' if w_ else 'ok');g.tag(tt,xx,530,40,q,0,(.35,.85,.45) if w_ else (1,.80,.16))
    [timer(g,t,*q,x=865,y=290) for q in S['timers']]
    if t>an:
        for p,q_,t0,col,tx,xx,yy in((n_,k_,an+.3,(.35,.95,.45),'4,276 km',-92,-10),(n_,s_,L[8]['t']+.3,(1,.35,.3),'4,396 km',128,20)):
            u=out(t,t0,t0+.8);e=(mix(p[0],q_[0],u),mix(p[1],q_[1],u))
            if u>0:g.poly([p,e],0);c.set_line_cap(1);g.ink(None,INK,15);g.poly([p,e],0);g.ink(None,col,8);c.set_line_cap(0);g.tag(tx,(p[0]+q_[0])/2+xx,(p[1]+q_[1])/2+yy,32,pop(t,t0+.7),0,col)
        a=ev['feet'][0]+.5;q=pop(t,a)
        if q>.02:
            for d in(-1,1):legs_(c,g,s_[0]-6+d*11,s_[1]-4,d*.12+.4*sin(t*9)*d,34*q,9,(1,.84,.16),(.12,.5,.28),1)
    rivalarm(g,S,t,cf[0]+30,cf[1]+30,n_[0]+30,n_[1]+20);card(g,S,t);guide(g,t,120,560,.95,(.7,-.3))
def crowd(g,xs,n,t,s=1,seed=0):
    for i in range(min(n,len(xs))):
        x,y=xs[i];y-=3*abs(sin(t*6+i));g.circ(x,y+4*s,6.5*s);g.ink([(.95,.45,.35),(.35,.6,.95),(.98,.78,.25),(.55,.4,.85),(.3,.75,.5)][i%5],INK,1.8);g.circ(x,y-6*s,5*s);g.ink([(.98,.82,.68),(.72,.5,.34),(.45,.3,.2)][i%3],INK,1.8)
def spread(k,n):
    P_=CONT[k]['P']*S0;o=[int(np.argmin(np.hypot(*P_.T)))];d=np.hypot(*(P_-P_[o[0]]).T)
    for _ in range(n-1):j=int(np.argmax(d));o.append(j);d=np.minimum(d,np.hypot(*(P_-P_[j]).T))
    return P_[o]
SP_CA,SP_BR=spread('CA',42),spread('BR',214)
def sc_ppl(g,S,t):
    ev=S['ev'];L=S['lines'];sp=ev['sp'][0]-.1
    if t<sp:
        split(g,t,40);a,b_=ev['ca'],ev['br'];canflag(g,980,392,.95,t,'ok');nc=int(42*out(t,a[0]+.2,a[1]));nb=int(214*ss(t,b_[0]+.3,b_[1]+.2))
        with g.at(980,392,.95):crowd(g,SP_CA,nc,t,1.15)
        brazil(g,330,400,1.0,t,'hey' if nb else 'ok',S=S)
        with g.at(330,400):crowd(g,SP_BR,nb,t,1.0);nb and face(g,*HF,31,t,'hey',talk('BR',t),(.6,0),2)
        g.gold(f'{nc}M',985,150,96,pop(t,a[0]+.2),.03);g.gold(f'{nb}M',330,150,96,pop(t,b_[0]+.2),-.03);card(g,S,t);guide(g,t,120,560,.95,(.7,-.3));return
    bt=ev['beat'];sy=ev['cars'][0];split(g,t,40);n1=42;n2=int(46*ss(t,sp+.8,bt[0]+.7));xs=lambda x0,n:[(x0+(i%6)*34-85,600-(i//6)*34) for i in range(n)]
    with g.at(0,0):
        crowd(g,xs(985,42),42,t,1.45);crowd(g,xs(400,46),n2,t,1.45);hy=600-(n2//6+1)*34;toon(g,'BR',400,hy+16,1.0,t,1,al=2.5 if t>bt[0]+.6 else .4,ar=2.4 if t>bt[0]+.6 else .4,mood='hey',tk=talk('BR',t),rot=.08*sin(t*7));toon(g,'CA',985,600-7*34+10,1.0,t,-1,al=.4,ar=1.4+.5*sin(t*8),mood='shock' if t>bt[0] else 'ok',tk=talk('CA',t))
    g.tag('SAO PAULO',400,130,40,pop(t,sp+.4),-.02);g.gold(f'{n2}M',620,300,92,pop(t,sp+.9),-.04);g.tag('ALL OF CANADA',985,130,40,pop(t,sp+.2),.02);g.gold('42M',1175,300,92,pop(t,sp+.2),.04);confetti(g,t,bt[1]-.2)
    if t>sy-.2:
        for j in range(9):
            x=mix(-500,0,out(t,sy-.2,sy+.5))+j*142+30+5*sin(t*9+j)
            with g.at(x,628,1,.02*sin(t*24+j)):g.rr(-56,-30,112,32,10);g.ink([(.92,.3,.3),(.3,.55,.95),(1,.8,.2),(.35,.75,.45)][j%4],INK,4);g.rr(-34,-56,66,30,9);g.ink((.78,.92,1),INK,4);[(g.circ(d*32,4,12),g.ink((.15,.15,.2),INK,3)) for d in(-1,1)]
            j%3==int(t*4)%3 and burst(g,x,540,'BEEP!',(t*4%1)*.25,.55)
    guide(g,t,120,560,.95,(.7,-.3))
RV=[(-69.9,-4.2),(-67.5,-3.0),(-64.7,-3.35),(-62.3,-3.9),(-60,-3.1),(-58.4,-3.1),(-56.7,-2.6),(-55.5,-1.9),(-54.2,-2.2),(-52.5,-1.55),(-51.2,-.8),(-50.0,.1)]
_f=geo.laea(-54,-14);_c=np.array(_f(-49.7,-1.0))-np.array([524.,-1468.]);RVK=[(np.array(_f(*p))-_c)*S0 for p in RV]
def pool(g,x,y,k,t,seed=0):
    with g.at(x,y,k):g.poly([(-92,-26),(92,-26),(118,34),(-118,34)]);g.ink((.95,.95,.97),INK,5);g.poly([(-78,-17),(78,-17),(98,25),(-98,25)]);g.ink((.25,.72,.95),INK,3);[(g.poly([(-80+j*0-4*j,-17+10*j),(80+4*j,-17+10*j)],0),g.ink(None,(1,1,1),2.5)) for j in range(1,4)]
def sc_river(g,S,t):
    ev=S['ev'];L=S['lines'];am=ev['ama'][0]-.1;po=ev['pool'][0]-.1;br=ev['bri'][0]-.1;c=g.c
    if t<am:
        bg(g,t,CR);lk=ev['lakes'][0]
        with g.at(620,375):
            canada(g,0,0,1.08,t,'smug',(.3,0))
            for j in range(26):
                p=SP_CA[(j*5+3)%42]*1.08;q=pop(t,lk+.3+.06*j)
                if np.hypot(p[0]+105,p[1]-70)>90:g.circ(p[0],p[1],15*q+.1,10*q+.1);q>.05 and g.ink((.25,.65,.95),INK,3) or c.new_path()
        kv=word(L[2],'that one') if len(L)>2 else 0;q=pop(t,kv);toon(g,'CA',1090,640,1.7*pop(t,L[2]['t']-.1),t,-1,al=.4,ar=1.9+.2*sin(t*8),tk=talk('CA',t));g.tag('KEVIN',900,235,46,q,-.05+.03*sin(t*8),(.55,.85,1));card(g,S,t);guide(g,t,120,560,.95,(.7,-.3));return
    if t<po:
        bg(g,t,GR,rays=.6);k=out(t,am+.3,am+1.5);brazil(g,520,392,1.12,t,'smug',(.3,-.8),S=S);n=1+k*(len(RVK)-1.001);pts=[RVK[i] for i in range(int(n)+1)]+[mix(RVK[int(n)],RVK[min(int(n)+1,len(RVK)-1)],n%1)]
        with g.at(520,392,1.12):
            for w,cc in((23,INK),(14,(.20,.62,.98))):g.poly(pts,0);c.set_line_cap(1);c.set_line_join(1);g.ink(None,cc,w+5*sin(t*6)*(w<20));c.set_line_cap(0)
            if k>.98:
                for j in range(22):p=(t*1.3+j/22)%1;q=RVK[-1];g.circ(q[0]+170*p,q[1]-10+(h(j)-.5)*150*p,8*(1-p*.5));g.ink((.35,.75,1),INK,2)
        a=ev['fifth'][0]
        for i in range(5):
            q=pop(t,a+.1*i);on=i==0
            if q>.02:g.circ(1000+(i-2)*0+cos(i*tau/5-pi/2)*88,260+sin(i*tau/5-pi/2)*88,(44 if on else 36)*q*(1+.15*sin(t*9)*on));g.ink((.15,.60,.98) if on else (.55,.62,.68),INK,5)
        g.gold('1 / 5',1000,450,110,pop(t,a+.6),-.03);g.tag('of the river water',1000,530,32,pop(t,a+.8),.02);guide(g,t,120,560,.95,(.7,-.3));return
    if t<br:
        bg(g,t,TE,rays=1);fl=ev['fill'][0];bl=ev['blink'][0];n=int(80*ss(t,fl+.0,fl+.9))+int(80*ss(t,word(L[8],'there'),word(L[8],'there')+.5));m=1 if t<fl else 0
        if t<fl:
            pool(g,640,420+6*sin(t*4),2.6*pop(t,po),t);sw=(t*.5)%1;toon(g,'AU',640+300*(abs(sw*2-1)*2-1),455,1.0,t,-1 if sw<.5 else 1,rot=(-1.2 if sw<.5 else 1.2),al=2.6+1.0*sin(t*9),ar=2.6-1.0*sin(t*9),mood='hey');g.tag('ONE OLYMPIC POOL',640,190,46,pop(t,po+.4),-.02);[g.gold('?',220+j*280+(j>1)*280,270,130,pop(t,ev['ask'][0]+.2+.15*j),.1*sin(t*6+j)) for j in(0,3-0)]
        else:
            for i in range(80):
                q=pop(t,fl+.011*i,.2)
                if q>.02:pool(g,150+(i%10)*109,196+(i//10)*50-(3*sin(t*6+i)),.44*q,t)
            g.gold('80 A SECOND',640,122,90,pop(t,fl+.2),-.02);g.gold(f'{n}',1010,560,110,1+.05*sin(t*30)*(n%80>0),.03);toon(g,'BR',380,652,1.5*pop(t,bl-.1),t,1,al=.4,ar=1.6+.7*sin(t*9),tk=talk('BR',t),mood='smug')
        guide(g,t,120,560,.95,(.7,-.3));return
    bg(g,t,(.42,.72,.92),grid=0);ze=ev['zero'][0];g.c.set_source_rgb(.13,.50,.85);c.rectangle(-60,430,1400,340);c.fill()
    for j in range(16):x=((j*97+t*130)%1500)-100;g.poly([(x,470+j%5*36),(x+60,470+j%5*36)],0);g.ink(None,(.6,.85,1),5)
    for d in(-1,1):X=640+d*560;g.poly([(X-d*340,780),(X-d*300,430),(X-d*230,392),(X+d*260,392),(X+d*260,780)]);g.ink((.30,.62,.32),INK,6);[(g.poly([(X+d*(40*j-90),394),(X+d*(40*j-90),330)],0),g.ink(None,(.42,.28,.16),12),g.circ(X+d*(40*j-90),310,38),g.ink((.16,.48,.26),INK,4)) for j in range(0,5,2)]
    tk_=t<L[11]['t']-.2;u=t-br
    if t<ze+.9:  # Canada walks to the river, looks for the bridge, falls in
        q=cl(u/(ze-br));X=mix(120,395,q);p=max(0,t-ze);toon(g,'CA',X+150*p,392-150*p+520*p*p if p else 392,1.5,t,1,rot=6*p,al=-wk(t)*.7 if not p else 2.6,ar=wk(t)*.7 if not p else 2.4,ll=wk(t)*(not p)*.8,lr=-wk(t)*(not p)*.8,mood='shock' if p else 'ok',look=(.8*sin(t*6),0));0<t-ze-.75<.6 and [(g.circ(530+(j-5)*22*(1+t-ze),455-abs(sin((t-ze-.75)*5))*(120-abs(j-5)*16),13),g.ink((.75,.92,1),INK,3)) for j in range(11)]
    else:toon(g,'CA',500+20*sin(t*2),560+8*sin(t*4),1.5,t,1,al=2.3+.4*sin(t*9),ar=2.2-.4*sin(t*9),tk=talk('CA',t),mood='sad' if tk_ else 'ok');g.c.set_source_rgba(.13,.50,.85,.85);c.rectangle(390,500,230,150);c.fill()
    bx=mix(1500,840,out(t,L[11]['t']-.6,L[11]['t']+.2));by=505+7*sin(t*3)
    if t>L[11]['t']-.7:toon(g,'BR',bx,by-4,1.5,t,-1,al=.6+.5*sin(t*5),ar=1.2+.5*sin(t*5),tk=talk('BR',t),mood='smug');g.poly([(bx-150,by-34),(bx+150,by-34),(bx+105,by+30),(bx-105,by+30)]);g.ink((.72,.42,.20),INK,6);g.poly([(bx-140,by-16),(bx+138,by-16)],0);g.ink(None,(1,.82,.2),7)
    q=vis(t,br+.4,ze-.05);g.gold('BRIDGES: ?',640,170,100,q,-.02+.02*sin(t*9));g.gold('ZERO!',640,190,190,vis(t,ze,ev['ptB'][0]-.1),-.05,((1,.75,.6),(.95,.25,.18)));guide(g,t,120,560,.95,(.7,-.3))
def brazilmap():return [m_xy(r) for r in G['m_br']]
MBR=brazilmap()
def sc_map(g,S,t):
    ev=S['ev'];c=g.c;bg(g,t,(.20,.50,.74),grid=0);dn=ev['down'][0]+.5;sm=ev['small'][0]-.1;k=ss(t,dn,sm+.2);z=mix(.62,1.62,ss(t,dn,sm+.2));cm=(mix(370,408,k),mix(262,-172,k))
    lo=ev['look'][0];g_=1+.10*sin(t*5)*ss(t,ev['mon'][0],ev['mon'][0]+.3)*(1-k);Cq=moved(G['m_ca'],-96,62,-103,-13,k);A_=np.vstack(Cq);x0,y0=A_.min(0);x1,y1=A_.max(0);ax,ay=(x0+x1)/2,(y0+y1)/2;w=x1-x0;fx,fy=ax-.10*w,ay+mix(.24,.10,k)*(y1-y0);B_=np.vstack(MBR);bx,by=(B_.min(0)+B_.max(0))/2
    with g.at(640,350,z):
        c.set_line_join(1);c.translate(*cm);path(c,WL);g.ink((.55,.76,.50),(.36,.56,.36),1.5);y=float(m_xy(np.array([[0,0]]))[0,1]);c.set_dash([14,10]);g.poly([(-1000,y),(900,y)],0);g.ink(None,(1,1,1),2.5,a=.7);c.set_dash([])
        path(c,MBR);c.set_source_rgb(*INK);c.set_line_width(7);c.stroke_preserve();c.set_source_rgb(1,.84,.16);c.fill();face(g,bx-6,by-14,14,t,'smug' if k>.9 else 'shock',talk('BR',t),(-.7,-.6*(1-k)),2);feathers(g,bx-12,by-62,.36,t)
        with g.at(ax,ay,g_):
            c.translate(-ax,-ay);path(c,Cq);c.set_source_rgb(*INK);c.set_line_width(9);c.stroke_preserve();c.set_source_rgb(1,1,1);c.set_line_width(5);c.stroke_preserve();c.set_source_rgba(.90,.22,.24,.94);c.fill();face(g,fx,fy,mix(34,13,k),t,'shock' if dn<t<sm+1.2 else 'smug',talk('CA',t),(.5,.3),3);toque(g,ax+.02*w,y0+4,mix(.95,.36,k),t,.08)
            if t>ev['mon'][0] and k<.02:[(g.poly([(fx-42+j*28,fy+74),(fx-28+j*28,fy+96),(fx-14+j*28,fy+74)]),g.ink((1,1,1),INK,3)) for j in range(3)]
    g.tag('FLAT MAP',1040,130,44,vis(t,S['a']+.4,dn),-.03,(.97,.42,.36));g.tag('TRUE SIZE',1040,130,44,vis(t,sm+.1,1e9),-.03,(.35,.85,.45))
    li=ev['lie'][0]
    if li<t<dn:
        for d in(-1,1):toon(g,'GB' if d<0 else 'DE',(330,1010)[d>0]+12*sin(t*14)*d,400,1.15,t,-d,al=1.5,ar=1.5,rot=d*.28,ll=.5,lr=.8,mood='angry')
        g.gold('STRETCH!',640,470,90,pop(t,li+.4),.03*sin(t*14))
    g.gold('+17%',1010,560,140,vis(t,ev['pc'][0]+.6,ev['hope'][0]),-.05);guide(g,t,120,560,.95,(.7,-.4))
BUSN=122
def bus(g,bx,by,j0,t):
    with g.at(bx,by):
        g.rr(-150,-74,300,104,18);g.ink((1,.78,.14),INK,6);g.rr(-150,-6,300,12,2);g.ink((.94,.52,.10),INK,3)
        for i in range(5):g.rr(-138+i*56,-62,48,46,8);g.ink((.75,.92,1),INK,4);ball(g,FIN['order'][(j0+i*5)%BUSN][2],-114+i*56,-38,17,t,i,'ok',0,(.7,0))
        for x in(-90,90):g.circ(x,32,24);g.ink((.16,.17,.24),INK,5);g.circ(x,32,9);g.ink((.85,.87,.9),INK,3)
        for i in range(2):toon(g,FIN['order'][(j0+3+i*9)%BUSN][2],-60+i*110,-74,.62,t,1,al=2.6+.4*sin(t*12+i),ar=2.4-.4*sin(t*12+i),mood='hey')
_od=[x[2] for x in FIN['order']];MI,LI=_od.index('MU'),_od.index('LU');GPA=FIN['gapP'];_GS={}
def gapsurf(ex):
    if ex not in _GS:
        P_=np.vstack([GPA]+[FIN[q] for q in ex]);z=np.ptp(P_,0)+400;o=(P_.min(0)+P_.max(0))/2-z/2;im,L=geo.raster(P_,1e3,np.zeros(len(P_),int),['EC'],.5,o,(int(z[0]*.5),int(z[1]*.5)));_GS[ex]=(*surf(im,L>=0),o)
    return _GS[ex]
def sc_final(g,S,t):
    ev=S['ev'];k=kcount(S,t);n=int(round(k));pc=float(np.interp(k,np.arange(0,123),np.r_[0,FIN['cum'][:122]]));ga=ev['gap'][0];inn=ev['in'][0];ra=ev['rain'][0];mo=ev['out'][0]+.4;mb=ev['back'][0]+.5;lo=ev['out2'][0]+.4;b1,b2=S['bo'],S['bo2'];ex=(MI,) if mo<t<mb else (LI,) if t>lo else ();bg(g,t,NV,rays=ss(t,inn,inn+.2)*(1-ss(t,ra-.4,ra)))
    z=ss(t,ga+.2,ga+.8)*(1-ss(t,ra-.45,ra+.1));gp=FIN['gap']*S0;Z=1.7;sc=mix(1,Z,z);r_=t>ra-.1;bx0=640-190*ss(t,ra-.45,ra+.1);cx=mix(bx0,530-gp[0]*Z,z);cy=mix(392,370-gp[1]*Z,z)+bob(t)*.3*(1-z);cen=FIN['cent']*S0;pos={'BR':(cx+HF[0]*sc,cy+HF[1]*sc)};cc=FINR['ccs']
    for l in S['lines']:
        if l['who'] in cc[:n]:i=cc.index(l['who']);pos[l['who']]=(cx+cen[i][0]*sc,cy+cen[i][1]*sc)
    hx,hy=cx+gp[0]*sc,cy+gp[1]*sc;out_=(1130,470);pos.update(EC=out_,CA=(1120,500),CL=(1120,500))
    with (cam(g,S,t,pos) if t<ga else cam(g,S,t,{})):
        with g.at(cx,cy,sc):
            (1-z)>.1 and limbs(g,S,t)
            with g.at(0,0,S0):
                container(g,'BR');n and paintcount(g,'fin',n,ex)
                if t>S['inT']:s_,_,o=gapsurf(('luP',));img(s_,g,o[0],o[1],1/.5)
            fk=1-z;m='ok' if k<60 else 'hey' if k<112 else 'shock'
            if fk>.1:face(g,HF[0],HF[1],30*fk,t,m,talk('BR',t),(-.7 if k<60 else .5*sin(t*4),0),2)
            hosthat(g,HX,HY,HS,t)
            if k>100 and fk>.5:
                for j in range(4):
                    q=(t*1.1+j/4)%1
                    with g.at(HF[0]+(-1)**j*(60+j*9),HF[1]-40+90*q,1.1*(1-q)):g.c.new_path();g.c.move_to(0,-12);g.c.curve_to(10,2,8,10,0,10);g.c.curve_to(-8,10,-10,2,0,-12);g.ink((.5,.82,1),INK,2.5)
            for l in S['lines']:
                w=l['who']
                if w in cc[:n] and l['t']<ga and l['t']-.25<t<l['e']+.3:
                    i=cc.index(w);q=vis(t,l['t']-.25,l['e']+.3,.25);toon(g,w,cen[i][0],cen[i][1]+34,.62*q,t,1,al=2.2+.5*sin(t*13),ar=1.6+.9*sin(t*11),tk=talk(w,t),mood='hey',ll=.4*sin(t*12),lr=-.4*sin(t*12))
            if z>.3 and t<S['inT']:
                for j in range(2):q=(t*1.2+j/2)%1;g.circ(gp[0],gp[1],14+46*q);g.ink(None,(1,.85,.2),6*(1-q)+1,a=1-q)
        # Ecuador: asks, waits, tries, gets in
        e0=[l for l in S['lines'] if l['who']=='EC'];ew=e0[0]['t'];o=SPR['EC'];s=S0*Z
        if ew-.3<t<S['ge'] :q=out(t,ew-.3,ew+.1);far=ss(t,e0[1]['e'],e0[1]['e']+.4);toon(g,'EC',mix(1500,mix(1090,1205,far),q),645,mix(1.8,1.0,far),t,-1,al=.2,ar=1.2+.6*sin(t*7) if far<.5 else .4+.2*sin(t*3),tk=talk('EC',t),mood='ok' if int(t/3)%2 else 'sad',look=(-.7,-.4));g.tag('123',1205,470,26,far)
        if S['ge']<=t<S['inT']:
            u=out(t,S['ge'],S['ge']+.5);X,Y,r=mix(1500,out_[0],u),mix(470,330,u),0;st='ok'
            if t>S['tryT']:
                T0,B0=(S['tryT'],b1) if t<S['tryT2'] else (S['tryT2'],b2);q=cl((t-T0)/(B0-T0));X=mix(out_[0],hx+18,q*q);Y=mix(330,hy,q)-90*sin(pi*q)
                if t>B0:w=t-B0;q=out(w,0,.55);X=mix(hx+18,out_[0],q);Y=mix(hy,330,q)-160*sin(pi*cl(w/.55));r=.9*sin(pi*cl(w/.55));st='shock' if w<.7 else 'sad'
            if t>S['swT']:q=cl((t-S['swT'])/(S['inT']-S['swT']));X=mix(out_[0],hx,q*q);Y=mix(330,hy,q)-120*sin(pi*q);r=tau*q;st='hey'
            with g.at(X,Y,1,r):
                kk=mix(1.7,1,cl(max((t-S['swT'])*2,0)))
                for d in(-1,1):legs_(g.c,g,d*22,46*kk,.5*sin(t*9)*d,36,12,(1,1,1),(.13,.13,.18),1);legs_(g.c,g,d*44*kk,4,d*(1.5+.6*sin(t*8)),32,11,(1,.84,.10),GLV)
                sticker(g,'EC',0,0,s*kk);f=o['face']*s;face(g,f[0]+10,f[1],19*kk/1.4,t,st,talk('EC',t),(-.7,0),8)
                with g.at(8,-58*kk,1.2):toonhat(g,'EC',t)
        if t>=S['inT']:face(g,hx,hy-4,17*sc/1.5,t,'hey',talk('EC',t),(0,-.2),8);(z>.5) and [legs_(g.c,g,hx+d*44,hy+6,d*(2.2+.4*sin(t*11)),38,12,(1,.84,.10),GLV) for d in(-1,1)]
        [stars(g,hx,hy,t,q,11,150) for q in(b1,b2,S['inT'])];[burst(g,hx+90,hy-110,w_,t-q,1.8) for q,w_ in((b1,'BONK!'),(b2,'NOPE!'))]
        # the two tiny helpers
        for w,i,a,b_ in(('MU',MI,mo,mb),('LU',LI,lo,1e9)):
            if a-.4<t<b_:
                q=ss(t,a-.4,a+.3);w_=ss(t,ra-.4,ra) if w=='LU' else 0;q*=1-ss(t,b_-.45,b_);X=mix(cx+cen[i][0]*sc,mix(1010,900,w_),q);Y=mix(cy+cen[i][1]*sc,mix(650,640,w_),q)-150*sin(pi*q)*(0<q<1);toon(g,w,X,Y,mix(.4,mix(1.3,1.9,w_),q),t,-1 if w_==0 else 1,al=.3+.3*sin(t*5),ar=1.0+.5*sin(t*7),tk=talk(w,t),mood='sad' if r_ else 'ok',rot=tau*q*(q<1))
        if r_:rain(g,t,ss(t,ra-.1,ra+.4),720,1280);umbrella(g,985,520,1.0*pop(t,ra+1.0),t)
        for j,(a_,b_) in enumerate(S['buses']):
            q=(t-a_-.1)/3.0
            if 0<q<1:bus(g,mix(-330,1610,q),590+3*sin(t*26),j*30+4,t)
        ca=[l for l in S['lines'] if l['who'] in('CA','CL')]
    for l in ca:
        if l['t']-.22<t<l['e']+.35:popup(g,dict(lines=[l],id='fin'),t,(),1120 if l['who']=='CL' else 1120)
    f=S['kk'][1][0]
    if t>f and z<.5 and t<ra:g.gold(str(n),165,250,130,pop(t,f));g.tag('countries',165,345,30,pop(t,f+.05),.02)
    over=t>=b1 and t<S['swT'];hud(g,vis(t,S['a']+.4,1e9),f'{122 if t>S["inT"] else 123 if over else n} COUNTRIES',100.03 if over else 100. if t>=S['inT'] else pc,8*sin(t*60)*(0<t-b1<.6 or 0<t-b2<.6),('100.002%' if t>mo and t<mb else '100.026%') if over else '99.995%' if t>=S['inT'] else f'{pc:.1f}%' if k>121.5 else None)
    ta=ev['target'][0];g.gold('BEAT 127!',1030,230,110,vis(t,ta+.5,S['timers'][0][0]-.1),-.04+.02*sin(t*9))
    if t>=b1:
        g.gold('100.026%',250,300,86,vis(t,b1+.1,ev['zoom'][0]),-.05,((1,.75,.6),(.95,.25,.18)));q=vis(t,ev['zoom'][0]+.1,ev['vote3'][0])
        if q>0:
            with g.at(275,350,q):
                g.circ(0,0,150);g.ink((.90,.95,1),INK,14);g.c.save();g.circ(0,0,143);g.c.clip();a=ev['city'][0];kk=pop(t,word(S['cityL'],'tokyo'))
                g.poly([(-150,30),(150,-10),(150,30),(-150,72)]);g.ink((1,.84,.1),INK,5);[(g.rr(-96+j*32,20-kk*(40+30*h(j)),26,kk*(40+30*h(j))+10,3),g.ink([(.55,.6,.75),(.75,.5,.55),(.5,.7,.7)][j%3],INK,3)) for j in range(7) if kk>.05];kk>.05 and (g.poly([(-10,16),(0,16-120*kk),(10,16)]),g.ink((.92,.25,.2),INK,4));g.c.restore()
            g.poly([(380,458),(450,528)],0);g.c.set_line_cap(1);g.ink(None,INK,30);g.c.set_line_cap(0);g.tag('OVER BY 2,184 km2',275,170,34,q,-.03,(.97,.42,.36));g.tag('= ONE TOKYO',275,520,36,pop(t,word(S['cityL'],'tokyo')+.2)*q,.03)
    tk=[l for l in S['lines'] if l['who']=='BR' and 'Tokyo' in l['text']];a,b=tk[0]['t']-.2,tk[1]['t']-.1;q=vis(t,a,tk[1]['e']+.5)
    if q>0:
        fl=ss(t,b,b+.3);X=760+6*sin(t*50)*(1-fl);[(g.rr(X+j*27,640-(70+34*h(j)),25,70+34*h(j),3),g.ink([(.55,.6,.75),(.75,.5,.55),(.5,.7,.7)][j%3],INK,4)) for j in range(5)] if q>.5 else None;g.poly([(X+48,570),(X+66,440),(X+84,570)]) if q>.5 else g.c.new_path();q>.5 and g.ink((.92,.25,.2),INK,5);toon(g,'BR',680-60*fl,648,1.6*q,t,1,al=1.6+fl,ar=1.5+fl,ll=.7,lr=-.5 if fl<.5 else 1.1,rot=mix(.35,-1.45,fl),mood='angry' if fl<.5 else 'sad',tk=talk('BR',t));fl<.3 and [g.circ(640-j*16,450+50*((t*2+j/3)%1),6) or g.ink((.5,.82,1),INK,2) for j in range(3)]
    a=ev['vote3'][1]
    for j,(w,nm) in enumerate((('MU','A: MAURITIUS'),('LU','B: LUXEMBOURG'))):
        q=vis(t,word(S['voteL'],'mauritius' if j==0 else 'luxembourg')-.1,S['timers'][-1][0]+S['timers'][-1][1]);toon(g,w,190+j*200,520,1.5*q,t,1,al=.4+.5*sin(t*8+j),ar=2.4+.4*sin(t*10+j),mood='hey');g.tag(nm,190+j*200,570+(j*0),22,q)
    if t>S['inT'] and t<ra:toon(g,'BR',215,640-abs(sin(t*9))*30,1.6*pop(t,S['inT']+.4),t,1,al=2.5,ar=2.4,mood='hey')
    if S['inT']+.5<t<ev['hug'][0]:[toon(g,cc,440+j*95,650-abs(sin(t*8+j*.8))*26,.85*pop(t,S['inT']+.5+.08*j),t,(1,-1)[int(t*3+j)%2],al=2.4+.7*sin(t*8+j),ar=2.4-.7*sin(t*8+j),ll=.5*sin(t*8+j),lr=-.5*sin(t*8+j),mood='hey',rot=.12*sin(t*8+j)) for j,cc in enumerate(('GH','JP','GR','GB','NZ'))]
    g.gold('HE IS IN!',290,240,100,vis(t,inn,ra-.3),-.04,((.7,1,.6),(.2,.75,.35)));confetti(g,t,inn);card(g,S,t);[timer(g,t,*q,x=(1090,640)[j],y=(230,270)[j]) for j,q in enumerate(S['timers'])];guide(g,t,70 if z>.5 else 120,585,.8 if z>.5 else .95,(.7,-.3))
def cup(g,x,y,k,t):
    if k<.02:return
    with g.at(x,y,k):c=g.c;[(c.new_path(),c.arc(d*30,-52,17,0,tau),g.ink(None,INK,13),c.arc(d*30,-52,17,0,tau),g.ink(None,(1,.80,.2),6)) for d in(-1,1)];c.new_path();c.move_to(-34,-84);c.curve_to(-34,-26,-16,-22,-7,-16);c.line_to(-7,0);c.line_to(-26,10);c.line_to(26,10);c.line_to(7,0);c.line_to(7,-16);c.curve_to(16,-22,34,-26,34,-84);c.close_path();g.ink((1,.82,.22),INK,5);g.rr(-20,-74,9,30,4);g.ink((1,.95,.7),None)
def sc_answer(g,S,t):
    ev=S['ev'];L=S['lines'];a=word(L[0],'one hundred')-.1;b=word(L[1],'one hundred')-.1;wi=ev['win'][0];kq=S['kickT'];cu=ev['cups'][0];split(g,t);p=t-kq;u=cl(p/1.5) if p>0 else 0
    brazil(g,315,410,.90,t,'sad' if wi<t<kq-.8 else 'smug' if p>0 else 'ok',(.8,0),'fin',122,S=S)
    kx=0;r=0;ky=0
    if p>0:q=cl(p/.7);kx=170*sin(pi*q);ky=-190*sin(pi*q);r=tau*q
    with g.at(965+kx,410+ky,.86,r):
        with g.at(0,0,S0):container(g,'CA');paintraw(g,127)
        face(g,-95,62,34,t,'shock' if 0<p<1.4 else 'hey' if t>wi else 'ok',talk('CA',t),(-.7,0),3);toque(g,-20,-222,.92,t,.1)
    z_=ss(t,kq-.10,kq+.02)*(1-ss(t,kq+.25,kq+.55))
    if kq-.45<t<kq+.6:
        w=ss(t,kq-.43,kq-.14)*(1-ss(t,kq-.1,kq));X,Y=mix(430-90*w,800,z_),mix(620,450,z_);g.c.set_line_cap(1)
        for ww,cc_ in((38,INK),(27,(1,1,1))):g.c.new_path();g.c.move_to(400,520);g.c.curve_to(450,mix(620,560,z_),X-60,Y+30,X,Y);g.c.set_source_rgb(*cc_);g.c.set_line_width(ww);g.c.stroke()
        g.c.set_line_cap(0)
        with g.at(X,Y,1.6,-1.0*z_+.1):g.rr(-16,-14,62,30,14);g.ink((.12,.55,.30),INK,5)
    burst(g,800,330,'KICK!',p,2.2);g.gold(str(int(122*out(t,a,a+.7))),315,135,140,vis(t,a,cu-.2));g.gold(str(int(127*out(t,b,b+.7))),965,135,140*(1+.12*sin(t*9)*(t>wi)),vis(t,b,1e9));g.tag('WINNER, BY 5',965,235,34,pop(t,wi+.5),.03);confetti(g,t,wi+.1)
    for j in range(5):q=pop(t,cu+.9+.16*j);cup(g,110+j*100,215-10*abs(sin(t*6+j)),1.05*q,t)
    if t>L[-1]['t']-.2:q=pop(t,L[-1]['t']-.1);g.poly([(905,650),(925,650-70*q),(985,650-95*q),(1050,650-60*q),(1075,650)]);g.ink((.55,.57,.62),INK,6);toon(g,'CA',985,650-88*q,1.0*q,t,-1,al=2.4,ar=2.3+.3*sin(t*9),mood='hey',tk=talk('CA',t))
def sc_end(g,S,t):
    ev=S['ev'];L=S['lines'];ca=ev['ca'][0]-.2;pt=ev['pts'][0]
    if t<ca:
        split(g,t);d=.05*sin(t*7);so=ev['sorry'][0];brazil(g,315,395,.86,t,'hey',(.8,0),'fin',122,S=S,r=d);canflag(g,970,400,.82,t,'hey',(-.8,0),r=-d);g.gold('TEAM BRAZIL',300,125,66,vis(t,S['a']+.5,pt-.1),-.03);g.gold('TEAM CANADA',980,125,66,vis(t,S['a']+.9,pt-.1),.03);g.gold('OR',640,350,100,vis(t,S['a']+.8,pt-.1),.05*sin(t*8))
        for j in range(3):
            v=vis(t,pt+.25+.18*j,so-.05)
            if v>.02:
                with g.at(470+j*170,130,v*1.35,.1*sin(t*5+j)):g.poly([(cos(z*pi/5-pi/2)*(58 if z%2==0 else 26),sin(z*pi/5-pi/2)*(58 if z%2==0 else 26)) for z in range(10)]);g.ink((1,.82,.2),INK,6)
        g.gold('SORRY x ?',640,130,130,vis(t,so,ca+.1),-.03+.02*sin(t*9));popup(g,S,t,('BR','CA'),640);guide(g,t,70,600,.8,(.7,-.3));return
    bg(g,t,BL,rays=1);q=out(t,ca,ca+.5);nx=L[-2]['t'];X=mix(1900,690,q);k=1.25
    with g.at(X,395+6*sin(t*4),k,.03*sin(t*6)):
        for d in(-1,1):biglimb(g,[(d*200,30),(d*250,70),(d*285,20+50*sin(t*7+d))],20,(.16,.27,.62),GLV,23)
        sticker(g,'US',0,0,S0);fx,fy=SPR['US']['face']*S0;face(g,fx,fy,34,t,'hey',talk('US',t),(-.3,0),3);hat(g,'US',fx,fy,34,t)
    g.gold('?',330,200,170,pop(t,ca+.8),.1*sin(t*7));g.gold('NEXT TIME',690,112,120,pop(t,nx),-.03)
    y=mix(960,660,out(t,L[-1]['t']-.3,L[-1]['t']+.1));toon(g,'LU',1120,y,1.7,t,-1,al=.4,ar=2.0+.4*sin(t*13),tk=talk('LU',t),mood='sad');umbrella(g,1195,y-130,.8,t) if y<900 else None;guide(g,t,120,560,.95,(.7,-.3))
KIND=dict(tease=sc_tease,rule=sc_rule,fit=sc_fit,copies=sc_copies,fill=sc_fill,nb=sc_nb,dist=sc_dist,ppl=sc_ppl,river=sc_river,map=sc_map,final=sc_final,answer=sc_answer,end=sc_end)
# ---------------- where slaps, kicks and points happen, and their sounds
PTS=[]
for S in SC:
    ev=S['ev'];q=lambda k:ev[k][0]
    S['ouch']=[];S['slapT']=[];BR_=[l for l in S['lines'] if l['who']=='BR']
    if 'slap' in ev:
        l=[l for l in S['lines'] if '+slap' in l['tags']][0];x=word(l,'sorry')-.30 if S['id']!='r4' else word(l,'sorry')-.28;S['slapT']=[x];S['ouch']=[x];cue(x-.3,'008-swish',.4);cue(x,'slap-1',1.0);cue(x+.02,'impactPunch_heavy_002',.5);HITS.append((x,20));STOP.append((x,x+.5))
    if 'kick' in ev:l=[l for l in S['lines'] if '+kick' in l['tags']][0];x=word(l,'sorry')-.28;S['kickT']=x;cue(x-.3,'008-swish',.4);cue(x,'025-punch',.8);cue(x+.03,'093-slide-whistle',.35);HITS.append((x,24));STOP.append((x,x+.6))
    for v in S['vis']:
        if v['bonk']:cue(v['bonk']-.02,'025-punch',.6);cue(v['bonk']-.2,'009-swish',.35);S['ouch'].append(v['bonk']) if 0 else None
    for k,w in(('ptC','CA'),('ptB','BR')):
        if k in ev:PTS.append((q(k)+.25,w));cue(q(k)+.25,'068-level-up',.4);cue(q(k)+.3,'104-coin',.35)
    if 'pt' in ev:cue(q('pt')+.3,'104-coin',.5);cue(q('pt')+.4,'041-correct',.35)
    if S['kind']=='tease':
        cue(.02,'appear-burst',.55);cue(.02,'boom-hit-medium',.5);cue(.1,'110-counter',.3,0,1.8)
        for i,k in enumerate(TB[1:]):a=q(k)-.06;HITS.append((a+.05,13));cue(a-.08,'whoosh-fast-hard' if i%2 else '001-whoosh-fast',.4);cue(a+.05,'boom-hit-soft' if k=='ec' else 'boom-hit-medium',.45)
        a=q('me')+.66;cue(a,'026-punch',.6);HITS.append((a,16));a=q('us')+.36;cue(a,'098-bonk',.8);cue(a+.02,'boom-hit-medium',.5);HITS.append((a,24));[cue(q('brk')+.2+.35*j,'099-bonk',.35,(-.4,.4)[j%2]) for j in range(5)];cue(q('ptg')+.2,'110-counter',.35,0,1.2);cue(q('ec')+.3,'146-thunder',.3);STOP.append((q('ec'),ev['ec'][1]));cue(q('cry'),'riser-1s-strong',.35,0,1.0);cue(q('vote')+.2,'179-gong',.35);[cue(q('vote')+.5+.38*j,'053-click',.4,(-.4,.4)[j%2]) for j in range(4)]
    if S['kind']=='rule':cue(q('area')+.5,'data-countup-short',.35,0,1.4);cue(q('vs')-.05,'boom-hit-medium',.5);cue(q('vs')+.2,'179-gong',.3);[cue(q('vs')+.7+.1*j,'052-pop',.25) for j in range(8)];cue(q('count'),'068-level-up',.3)
    if S['kind']=='copies':
        a=q('two');b=ev['two'][1];al=q('all')+.05;cue(a,'052-pop',.5);[cue(b+(al+.25-b)*i/12,'049-pop' if i%2 else '050-pop',.3,(i%5-2)/4) for i in range(12)];cue(al+.2,'181-party-popper',.45);HITS.append((al+.2,10))
    if S['kind']=='nb':
        L=S['lines'];cue(q('rock')+1.6,'impactPunch_medium_001',.3);cue(q('go')-.1,'whoosh-fast-hard',.4)
        for ln,ks in((L[4],('Uruguay','Argentina','Paraguay','Bolivia')),(L[5],('Peru','Colombia','Venezuela','Guyana','Suriname'))):[cue(word(ln,w),'052-pop',.5,(j%3-1)/2) for j,w in enumerate(ks)]
        a=ev['fr'][1]-.6;cue(a,'whoosh-fast-hard',.4);cue(a+.2,'bicycle_bell-1',.3);cue(q('euro')+.6,'103-coin',.4);cue(q('long')+.4,'mechanical-ratchet-light',.3,0,.8);cue(L[11]['t'],'041-correct',.4);cue(q('two')+.2,'045-wrong',.3);cue(q('ec')-.05,'117-fall-tone',.25)
    if S['kind']=='dist':L=S['lines'];cue(word(L[1],'north')-.1,'051-pop',.4);cue(word(L[1],'south')-.1,'052-pop',.4);cue(q('ans'),'191-victory',.4,0,1.5);cue(q('ans')+.3,'mechanical-ratchet-light',.3,0,.8);cue(L[8]['t']+.3,'mechanical-ratchet-light',.3,0,.8);cue(q('feet')+.5,'087-boing',.35);HITS.append((q('ans'),12))
    if S['kind']=='ppl':cue(q('ca')+.2,'153-footsteps',.4,0,1.0);cue(q('br')+.3,'153-footsteps',.5,0,1.6);cue(q('br')+.3,'data-countup-short',.3,0,1.4);cue(q('sp')+.7,'110-counter',.35,0,1.5);cue(ev['beat'][1]-.2,'181-party-popper',.5);[cue(q('cars')+.1+j*.4,'bicycle_horn-1' if j%2 else 'car_horn-1',.22,(-.5,.5)[j%2],.35) for j in range(4)]
    if S['kind']=='river':cue(q('lakes')+.4,'bubbles-1',.4,0,1.4);cue(q('ama')+.2,'160-water-pour',.35,0,2.2);cue(q('fifth'),'160-water-pour',.25,0,2.0);cue(q('pool'),'051-pop',.4);[cue(q('fill')+j*.08,'052-pop' if j%2 else '049-pop',.25,(j%5-2)/4) for j in range(11)];cue(q('fill'),'181-party-popper',.4);HITS.append((q('fill'),14));cue(q('zero'),'092-slide-whistle',.35);cue(q('zero')+.75,'162-water-pour',.5,0,.9);cue(q('zero')+.75,'impactPunch_medium_002',.3)
    if 'full' in ev and S['kind']=='fill':HITS.append((q('full'),10))
    if 'm' in ev:cue(q('m')+.4,'110-counter',.3,0,1.5)
    for k in('canfit','canm','baf'):
        if k in ev:cue(q(k),'001-whoosh-fast',.4);cue(q(k)+.3,'110-counter',.25,0,1.0)
    if S['kind']=='map':cue(q('mon')+.2,'bass-rumble-short',.5);cue(q('lie')+.3,'087-boing',.35);cue(q('small')-1.3,'092-slide-whistle',.35,0,1.2);cue(q('pc')+.6,'036-ding',.4)
    if S['kind']=='final':
        L=S['lines'];S['cityL']=[l for l in L if '+city' in l['tags']][0];S['voteL']=[l for l in L if '+timer3' in l['tags']][-1];S['buses']=[(l['t'],l['e']) for l in L if '+bus' in l['tags']];EC_=[l for l in L if l['who']=='EC'];S['ge']=EC_[2]['t']-.3
        S['tryT']=ev['try'][1]+.05;S['bo']=ev['try'][1]+.55;S['tryT2']=ev['try2'][1]+.05;S['bo2']=ev['try2'][1]+.55;S['swT']=ev['swap'][1]+.1;S['inT']=ev['swap'][1]+.75
        for b in(S['bo'],S['bo2']):HITS.append((b,22));STOP.append(b);cue(b,'099-bonk',.75);cue(b+.02,'boom-hit-medium',.5);cue(b+.12,'045-wrong',.35)
        S['vis']=[]
        for a,b in S['buses']:cue(a+.2,'bicycle_horn-1',.3,-.5,.6)
        for k in('out','out2','back'):cue(q(k)+.3,'087-boing',.35)
        HITS.append((S['inT'],14));cue(q('gap')+.2,'riser-1s-strong',.3,0,.8);cue(q('zoom')+.1,'appear-materialise',.3);cue(S['swT'],'whoosh-fast-hard',.4);cue(S['inT'],'chips-stack-1',.6);cue(S['inT']+.05,'191-victory',.5,0,1.8);cue(S['inT']+.2,'celebration-applause-big',.35,0,2.5);cue(q('rain')-.3,'146-thunder',.3)
    if S['kind']=='answer':L=S['lines'];[cue(word(l,'one hundred')-.1,'110-counter',.35,0,.8) for l in L[:2]];cue(q('win'),'191-victory',.45,0,1.8);[cue(q('cups')+.9+.16*j,'036-ding',.35,(j-2)/3) for j in range(5)]
    if S['kind']=='end':cue(q('q'),'068-level-up',.35,0,1.2);[cue(q('pts')+.25+.18*j,'104-coin',.35) for j in range(3)];cue(q('ca')-.2,'whoosh-fast-hard',.4);cue(S['lines'][-2]['t'],'029-stamp',.4);cue(S['lines'][-1]['t']-.4,'158-knock',.5)
    if S is not SC[0]:cue(S['a']-.1,'001-whoosh-fast',.38)
# ---------------- little fights: a new one every second or two, always on a free side
CAST_=dict(r1=['US','BR','MX','CA','AU','CN','JP','DE'],r1b=['AR','BR','IT','FR','DZ','GB','US','KR'],r2=['AR','UY','PE','CL','CO','FR','EC'],r3=['AR','BR','CL','UY','PE','CO','EC','VE'],r4=['CA','BR','US','MX'],r5=['BR','CA'],r5b=['PT','BR','ES','FR','IT'],r6=['CH','DE','BR','CA','NO','BT'],r7=['BR','CA','AU','PE'],r8=['SE','ES','KR','MX','ZA','CH','NO','GB'],map=['GB','DE','CA','BR','FR','AU'],rule=['US','FR','GB','JP','MX','DE'],ans=['BR','CA','AR','DE','IT','ES'],end=['BR','CA','GH','JP','LU','US'],fin=['GH','JP','NZ','GR','IT','GB','UY','KE','VN','PT','NO','IS'])
ORD=['kick','slap','banana','domino','pie','ball','hammer','chase','bump','stomp','tug','slap','kick','pie','samba','hammer','banana','ball','domino'];SKITS=[];_n=0;_m=0
def zones(S,a,b):
    """free sides of the picture between a and b"""
    ev=S['ev'];k=S['kind'];z={'L','R'};X=lambda p,q:a<q and b>p
    if k=='tease':return set()
    if k=='rule':return {'C'} if a>S['slapT'][0]+.8 else set()
    if k=='answer':return {'C'} if a>S['a']+.5 and not X(S['kickT']-.6,S['kickT']+1.3) else set()
    if k=='end':return {'C'} if b<ev['ca'][0]-.2 and not any(X(l['t']-.25,l['e']+.4) for l in S['lines'] if l['who']=='EC') else set()
    if k=='ppl':return {'C'} if b<ev['cars'][0]-.2 else set()
    if k=='river':return {'L'} if (b<ev['fill'][0]) else set()
    for v in S['vis']:
        if X(v['a']-.2,min(v['b'],1e8)+.45):z-={'R'}
    for l in S['lines']:
        if l['who']=='CA' and X(l['t']-.25,l['e']+.4) and k in('fit','fill'):z-={'R'}
        if l['who']=='BR' and k=='fit' and S['arg']=='MJ' and X(l['t']-.25,l['e']+.4):z-={'L'}
    for tm,n in S['timers']:
        if X(tm,tm+n) and k=='final':z-={'R','L'} if n and tm>ev['gap'][0] else {'R'}
    if k=='final':
        if a>ev['hug'][0]:return {'C'} if b<ev['rain'][0]-.4 else set()
        if X(ev['gap'][0]-.2,1e9):return {'L'} if a>ev['gap'][0]+.9 and not X(ev['vote3'][0]-.1,ev['out'][0]+.1) and b<S['inT'] and not X(S['cityL']['t']-.2,[l for l in S['lines'] if 'tiny country' in l['text']][0]['t']) else set()
        E_=[l for l in S['lines'] if l['who']=='EC'];z-={'R'} if X(E_[0]['t']-.4,E_[1]['e']+.5) else set()
        for p,q in S['buses']:z-={'L','R'} if X(p,p+3.0) else set()
        for l in S['lines']:z-={'R'} if l['who'] in('CA','CL') and X(l['t']-.3,l['e']+.4) else set()
        for l in S['lines']:z-={'L','R'} if l['who'] not in('N','CA','CL','EC','BR') and X(l['t']-.3,l['e']+.3) and 0 else set()
    if k=='nb':
        if a<ev['go'][0]:z-={'R','L'} if X(ev['rock'][0]-.2,1e9) and b<=ev['go'][0]+.2 else set()
        if X(ev['ec'][0]-.3,1e9):return set()
        for l in S['lines']:z-={'L'} if l['who']=='FR' and X(l['t']-.3,l['e']+.4) else set()
        if X(ev['go'][0]-.3,ev['go'][0]+.3):return set()
    if k=='dist':
        if X(S['lines'][5]['t'],ev['ans'][0]+1.2):return set()
    if k=='map':
        if X(ev['lie'][0]-.1,ev['down'][0]+.6):return set()
        z-={'L'} if a>ev['down'][0] else set()
        if X(ev['pc'][0]+.3,ev['hope'][0]):z-={'R'}
    if k=='copies':z-={'R'}
    if k=='fill':
        q=[ev[e][0] for e in('canfit','canm') if e in ev]
        if q and X(q[0]-.3,1e9):return {'C'} if a>q[0]+.4 else set()
        if S['timers'] and any(X(x,x+n) for x,n in S['timers']):pass
    if S['id']=='r1' and a<S['vis'][0]['a']:z-={'R'}
    if 'baf' in ev and X(ev['baf'][0]-.3,1e9):return {'C'} if a>ev['baf'][0]+.8 else set()
    if 'isl' in ev and X(ev['isl'][0]-.2,ev['isl'][1]+.3):return set()
    return z
_last='L'
for S in SC:
    C_=CAST_.get(S['id'])
    if not C_:continue
    x=S['a']+.35
    while x<S['b']-1.0:
        kd=ORD[_n%len(ORD)];D_=SK[kd][0];z=zones(S,x,x+D_)
        if not z or x+D_>S['b']-.05:x+=.2;continue
        sd=('R' if _last=='L' else 'L') if len(z)==2 else list(z)[0];_last=sd;A_=C_[_m%len(C_)];B_=C_[(_m+1+_m//len(C_))%len(C_)]
        if A_==B_:B_=C_[(_m+2)%len(C_)] if C_[(_m+2)%len(C_)]!=A_ else C_[(_m+1)%len(C_)]
        a_=x;f=1 if sd=='L' else -1;f=f if kd not in('kick',) else -f;rm=[c for c in C_ if c not in(A_,B_)];SKITS.append(dict(a=a_,k=kd,A=A_,B=B_,x={'L':362,'R':1100,'C':(520 if 'baf' in S['ev'] else 610)}[sd],y=648,s=1.06,f=f,more=(rm+[B_,A_])[:2]))
        for u,nm,gn,_ in SK[kd][2]:cue(a_+u,nm,gn*.62,{'L':-.4,'R':.4,'C':0}[sd])
        _n+=1;_m+=1;x+=D_+.06
def scoreboard(g,t):
    r1=[s for s in SC if s['id']=='r1'][0]['a'];an=[s for s in SC if s['id']=='ans'][0]['a'];k=vis(t,r1+.3,an-.05)
    if k<=.02:return
    n={w:sum(1 for a,c in PTS if c==w and t>=a) for w in('CA','BR')};la=max([(a,c) for a,c in PTS if t>=a] or [(-9,'')]);p=t-la[0]
    with g.at(160,44,k*.95):
        g.rr(-140,-29,280,58,20);g.ink((.12,.14,.26),INK,5);ball(g,'BR',-108,0,25*(1+.35*exp(-5*p)*(la[1]=='BR')),t,1,'hey' if p<2 and la[1]=='BR' else 'ok');ball(g,'CA',108,0,25*(1+.35*exp(-5*p)*(la[1]=='CA')),t,2,'hey' if p<2 and la[1]=='CA' else 'ok');g.gold(f"{n['BR']}",-42,0,46*(1+.8*exp(-5*p)*(la[1]=='BR')));g.gold('-',0,0,40);g.gold(f"{n['CA']}",42,0,46*(1+.8*exp(-5*p)*(la[1]=='CA')))
    if 0<=p<1.7:
        q=vis(t,la[0],la[0]+1.7,.25);g.tag(f"POINT: {'BRAZIL' if la[1]=='BR' else 'CANADA'}",640,150,60,q,-.03+.015*sin(t*12),(1,.84,.16) if la[1]=='BR' else (.97,.45,.42))
YP=[s['ev']['pt'][0]+.3 for s in SC if 'pt' in s['ev']]
def extras(g,S,t):
    popup(g,S,t,{'fit':('BR','US','CN','AU','IN','AR','DZ','CH','BT'),'fill':('BR','AR','EC','SE','SA','ES','MX')+(('CL',) if t<S['ev'].get('ptC',(1e9,))[0] and S['id']=='r3' else ())+(('CA',) if duo(S,t)>.5 else ())}.get(S['kind'],())) if S['kind'] in('fit','fill') and not('baf' in S['ev'] and t>S['ev']['baf'][0]-.3) else None
    for a in YP:
        k=vis(t,a,a+2.2)
        if k>0:
            with g.at(1100,330,k*1.25,-.06+.03*sin(t*9)):g.poly([(cos(j*pi/5-pi/2)*(82 if j%2==0 else 38),sin(j*pi/5-pi/2)*(82 if j%2==0 else 38)) for j in range(10)]);g.ink((1,.82,.2),INK,6);g.gold('+1',0,10,64);g.tag('YOUR POINT',0,96,30,1)
    n=sum(t>=a for a in YP)
    if n and S['id'] not in('ans','end'):g.tag(f'YOU  {n}/3',1160,46,30,pop(t,YP[0]+1.8))
def frame(t):
    sf=C.ImageSurface(C.FORMAT_RGB24,PW,PH);c=C.Context(sf);c.scale(Q,Q);g=P(c);sx=sy=0
    for a,m in HITS:
        q=t-a
        if 0<=q<.4:e=m*(1-q/.4)**2;sx+=e*sin(q*88);sy+=e*cos(q*75)
    S=[s for s in SC if s['a']<=t][-1];c.set_source_rgb(*[v*.8 for v in COL.get(S['id'],BL)]);c.paint();c.save();c.translate(sx,sy);KIND[S['kind']](g,S,t)
    for k in SKITS:skit(g,k,t)
    extras(g,S,t);scoreboard(g,t)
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
