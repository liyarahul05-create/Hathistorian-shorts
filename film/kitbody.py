INK=(.09,.10,.16);SP={}
def surf(bgr,mask):
    a=np.zeros((*mask.shape,4),np.uint8);m=mask.astype(bool);a[m,:3]=bgr[m];a[m,3]=255;a=np.ascontiguousarray(a);return C.ImageSurface.create_for_data(memoryview(a).cast('B'),C.FORMAT_ARGB32,a.shape[1],a.shape[0],a.shape[1]*4),a
class P:
    def __init__(s,c):s.c=c
    def at(s,x,y,k=1,r=0,ky=None):return _At(s.c,x,y,k,r,k if ky is None else ky)
    def ink(s,fill=None,line=INK,lw=4,a=1):
        c=s.c
        if fill is not None:c.set_source_rgba(*fill,a);(c.fill_preserve if line else c.fill)()
        if line:c.set_source_rgba(*line,a);c.set_line_width(lw);c.stroke()
        c.new_path()
    def poly(s,Q,close=True):s.c.new_path();[s.c.line_to(*p) for p in Q];close and s.c.close_path()
    def circ(s,x,y,r,ry=None):
        s.c.new_path();s.c.save();s.c.translate(x,y);s.c.scale(1,(ry or r)/r if r>0 else 1);s.c.arc(0,0,max(r,.01),0,tau);s.c.restore()
    def rr(s,x,y,w,hh,r):c=s.c;c.new_path();c.arc(x+w-r,y+r,r,-pi/2,0);c.arc(x+w-r,y+hh-r,r,0,pi/2);c.arc(x+r,y+hh-r,r,pi/2,pi);c.arc(x+r,y+r,r,pi,1.5*pi);c.close_path()
    def width(s,t,z,f='Lilita One',b=0):s.c.select_font_face(f,0,b);s.c.set_font_size(z);return s.c.text_extents(t)[4]
    def text(s,t,x,y,z,f='Montserrat',col=(1,1,1),lw=0,al=.5,a=1):
        c=s.c;w=s.width(t,z,f,1 if f=='Montserrat' else 0);c.move_to(x-w*al,y);c.text_path(t)
        if lw:c.set_line_join(1);c.set_source_rgba(*INK,a);c.set_line_width(lw*2);c.stroke_preserve()
        c.set_source_rgba(*col,a);c.fill();return w
    def gold(s,t,x,y,z,k=1,r=0,cols=((1,.93,.42),(1,.62,.08))):
        if k<=.01:return
        with s.at(x,y,k,r):
            c=s.c;w=s.width(t,z);c.set_line_join(1)
            for d,q in((z*.085,z*.20),(0,z*.17)):c.move_to(-w/2,z*.35+d);c.text_path(t);c.set_source_rgb(*INK);c.set_line_width(q);c.stroke()
            c.move_to(-w/2,z*.35+z*.045);c.text_path(t);c.set_source_rgb(.72,.36,.03);c.fill()
            c.move_to(-w/2,z*.35);c.text_path(t);g=C.LinearGradient(0,-z*.4,0,z*.35);g.add_color_stop_rgb(0,*cols[0]);g.add_color_stop_rgb(1,*cols[1]);c.set_source(g);c.fill()
    def tag(s,t,x,y,z,k=1,r=0,bg=(1,.80,.16),fg=INK):
        if k<=.01:return
        with s.at(x,y,k,r):w=s.width(t,z)+z*1.1;s.rr(-w/2,-z*.78,w,z*1.56,z*.35);s.ink((0,0,0),None,a=.25);s.rr(-w/2,-z*.86,w,z*1.56,z*.35);s.ink(bg,INK,4);s.text(t,0,z*.27,z,'Lilita One',fg)
class _At:
    def __init__(s,*a):s.a=a
    def __enter__(s):c,x,y,k,r,ky=s.a;c.save();c.translate(x,y);c.rotate(r);c.scale(k if abs(k)>1e-3 else 1e-3,ky if abs(ky)>1e-3 else 1e-3)
    def __exit__(s,*a):s.a[0].restore()
def path(c,R):
    c.new_path()
    for r in R:
        c.move_to(*r[0]);[c.line_to(*p) for p in r[1:]];c.close_path()
def face(g,x,y,s,t,mood='ok',tk=0,look=(0,0),seed=0):
    """eyes, brows, mouth. s = eye radius"""
    b=((t+seed*1.37)%3.1);bl=1-cl(1-abs(b-.08)/.08);bl=.12+.88*bl;big=1.18 if mood in('shock','hey') else 1
    for d in(-1,1):
        ex=x+d*s*1.12;g.circ(ex,y,s*big,max(s*big*bl,1));g.ink((1,1,1),INK,s*.17)
        if bl>.4:
            pr=s*(.42 if mood=='shock' else .54);px=ex+look[0]*s*.36;py=y+look[1]*s*.36;g.circ(px,py,pr);g.ink(INK,None);g.circ(px-pr*.32,py-pr*.36,pr*.34);g.ink((1,1,1),None)
        by=y-s*1.5*big;a={'ok':-.08,'angry':.42,'sad':-.42,'shock':-.2,'smug':.12,'hey':-.1}[mood]*-d
        with g.at(ex,by-(s*.35 if mood in('shock','hey') else 0)-tk*s*.2,1,a):g.rr(-s*.75,-s*.16,s*1.5,s*.32,s*.15);g.ink(INK,None)
    my=y+s*1.75
    if tk>.06:g.circ(x,my+s*.1,s*(.55+.12*tk),s*(.16+.75*tk));g.ink((.35,.05,.09),INK,s*.15);tk>.35 and (g.circ(x,my+s*(.18+.42*tk),s*.3,s*.18*tk+.5),g.ink((.95,.42,.45),None))
    elif mood=='shock':g.circ(x,my+s*.1,s*.3,s*.38);g.ink((.35,.05,.09),INK,s*.15)
    else:
        c=g.c;c.new_path();k={'ok':.5,'angry':-.35,'sad':-.4,'smug':.35,'hey':.6}[mood]*s;c.move_to(x-s*.6,my);c.curve_to(x-s*.3,my+k,x+s*.3,my+k,x+s*.6,my-(s*.2 if mood=='smug' else 0));c.set_line_cap(1);g.ink(None,INK,s*.2)
def bushhat(g,x,y,s,t,r=0,corks=True):
    with g.at(x,y,s,r):
        c=g.c;g.circ(0,0,86,20);g.ink((.62,.42,.22),INK,5);c.new_path();c.move_to(-46,-4);c.curve_to(-46,-66,-24,-58,0,-52);c.curve_to(24,-58,46,-66,46,-4);c.curve_to(20,8,-20,8,-46,-4);g.ink((.70,.49,.27),INK,5);g.poly([(-46,-18),(46,-18),(47,-5),(20,3),(-20,3),(-47,-5)]);g.ink((.33,.20,.12),INK,3)
        if corks:
            for i,q in enumerate((-78,-54,54,78)):a=.16*sin(t*5+i);x2,y2=q+34*sin(a),8+34*cos(a);g.poly([(q,6),(x2,y2)],0);g.ink(None,INK,2.5);g.rr(x2-6,y2-2,12,14,3);g.ink((.86,.68,.45),INK,3)
def spider(g,x,y,s,t):
    g.poly([(x,-20),(x,y)],0);g.ink(None,(1,1,1),2.5)
    with g.at(x,y,s,.12*sin(t*4)):
        c=g.c
        for d in(-1,1):
            for i in range(4):a=-.75+i*.48+.10*sin(t*14+i*2);c.new_path();c.move_to(d*20,0);c.curve_to(d*48,-40*cos(a)+i*8,d*62,-30+i*20,d*(66-4*i),6+i*17);c.set_line_cap(1);g.ink(None,INK,6)
        g.circ(0,6,36);g.ink((.32,.25,.42),INK,5);face(g,0,-2,12,t,'ok',0,(0,.5),3)
def guide(g,t,x,y,s,look=(0,0)):
    """narrator: a pocket compass with legs"""
    tk=talk('N',t);k=1+.05*tk;b=abs(sin(t*5))*3*(tk>.05)
    with g.at(x,y-b,s*k):
        for d in(-1,1):g.poly([(d*20,52),(d*22,76),(d*34,76)],0);g.ink(None,INK,8)
        a=.5*sin(t*6)*(tk>.05)
        for d in(-1,1):g.poly([(d*52,10),(d*80,14-34*(a*d if tk>.05 else .1))],0);g.ink(None,INK,8);g.circ(d*82,12-34*(a*d if tk>.05 else .1),9);g.ink((1,1,1),INK,4)
        g.rr(-12,-82,24,24,8);g.ink((.96,.66,.16),INK,5);g.circ(0,0,60);g.ink((.13,.66,.68),INK,6);g.circ(0,0,47);g.ink((.97,.98,.94),INK,3)
        with g.at(0,0,1,.5*sin(t*2.2)+.6*tk):g.poly([(0,-46),(8,-30),(-8,-30)]);g.ink((.92,.25,.22),INK,2.5);g.poly([(0,46),(6,34),(-6,34)]);g.ink((.55,.6,.68),INK,2.5)
        face(g,0,-6,12.5,t,'ok',tk,look,1)
def hud(g,k,label,pc,shake=0,txt=None):
    if k<=.01:return
    with g.at(640+shake,46-90*(1-min(k,1)),1):
        g.rr(-300,-27,600,58,18);g.ink((0,0,0),None,a=.25);g.rr(-300,-31,600,58,18);g.ink((1,1,1),INK,4);g.text(label,-280,8,min(25,25*186/max(g.width(label,25),1)),'Lilita One',INK,al=0)
        bad=pc>100;g.rr(-84,-15,230,26,11);g.ink((.20,.23,.32),INK,3);w=max(20,224*cl(pc/100));col=(.92,.22,.22) if pc>95 else (.98,.62,.12) if pc>60 else (.24,.76,.38);g.rr(-81,-12,w,20,9);g.ink(col,None);g.text(txt or (f'{pc:.1f}%' if 98.5<pc<100 else f'{pc:.0f}%'),278,9,29 if len(txt or '')<8 else 21,'Lilita One',(.88,.16,.18) if pc>95 else INK,al=1)
def bg(g,t,col,rays=0,grid=.05):
    c=g.c;r=C.RadialGradient(640,330,60,640,360,820);r.add_color_stop_rgb(0,*(min(1,v*1.18+.03) for v in col));r.add_color_stop_rgb(1,*(v*.80 for v in col));c.set_source(r);c.paint()
    if rays:
        for i in range(12):a=i*tau/12+t*.16;c.new_path();c.move_to(640,350);c.line_to(640+1000*cos(a),350+1000*sin(a));c.line_to(640+1000*cos(a+.26),350+1000*sin(a+.26));c.close_path();c.set_source_rgba(1,1,1,.13*rays);c.fill()
    if grid:
        o=(t*9)%64;c.set_source_rgba(1,1,1,grid);c.set_line_width(2)
        for i in range(-1,22):c.move_to(i*64+o,0);c.line_to(i*64+o,720)
        for i in range(-1,13):c.move_to(0,i*64+o);c.line_to(1280,i*64+o)
        c.stroke()
def confetti(g,t,t0,n=90):
    p=t-t0
    if not 0<p<2.2:return
    for i in range(n):
        a=-pi/2+(h(i)-.5)*2.6;v=700+800*h(i,1);d=(1-exp(-2.6*p))/2.6;x=640+cos(a)*v*d*1.5;y=430+sin(a)*v*d+330*p*p
        with g.at(x,y,1,p*9*(h(i,2)-.5)+i,abs(cos(p*8+i))+.1):g.rr(-8,-5,16,10,2);g.ink([(.98,.8,.2),(.95,.3,.35),(.3,.8,.5),(.35,.6,1),(1,1,1)][i%5],None,a=cl(2.4-p*1.2))
def stars(g,x,y,t,t0,n=9,R=150):
    p=t-t0
    if not 0<p<.55:return
    q=out(p,0,.5)
    for i in range(n):
        a=i*tau/n+.3
        with g.at(x+cos(a)*R*q,y+sin(a)*R*q,1.3*(1-p/.55),p*8):g.poly([(cos(j*pi/5-pi/2)*(17 if j%2==0 else 7),sin(j*pi/5-pi/2)*(17 if j%2==0 else 7)) for j in range(10)]);g.ink((1,.85,.2),INK,3)
def ball(g,cc,x,y,r,t,seed=0,mood='ok',tk=0,look=(0,0)):
    if r<.6:return
    f=FLG(cc)
    with g.at(x,y):
        g.circ(0,0,r);g.c.save();g.c.clip();k=2*r/90;g.c.scale(k,k);g.c.set_source_surface(f,-60,-45);g.c.paint();g.c.restore();g.circ(0,0,r);g.ink(None,INK,max(2,r*.12));face(g,0,-r*.1,r*.27,t,mood,tk,look,seed)
_FL={}
import geo
def FLG(cc):
    if cc not in _FL:im=cv2.resize(geo.flag(cc),(120,90),interpolation=cv2.INTER_AREA);_FL[cc]=surf(im,np.ones((90,120),bool))
    return _FL[cc][0]
def caption(g,t):
    for i in T:
        if T[i]-.03<=t<E(i)+.12:
            s=SAY[i];w=s.split();n=cl((t-T[i])/D[i])*len(s);pa=[];cur='';k=0
            if g.width(s,34,'Montserrat',1)>860:
                bs=min(range(1,len(w)),key=lambda q:abs(len(' '.join(w[:q]))-len(s)/2)-(9 if w[q-1][-1] in '.,!?' else 0));pa.append(' '.join(w[:bs]));cur=' '.join(w[bs:])
            else:cur=s
            pa.append(cur);p=0
            while p<len(pa)-1 and n>k+len(pa[p]):k+=len(pa[p])+1;p+=1
            line=pa[p];tot=g.width(line,34,'Montserrat',1);x=640-tot/2;sp=g.width(' ',34,'Montserrat',1);col={'N':(1,1,1),'AUS':(1,.88,.45)}.get(WHO[i],(.75,.95,1))
            for q in line.split():on=n>=k-1.5;x+=g.text(q,x,690,34,col=col if on else tuple(v*.62 for v in col),lw=5,al=0)+sp;k+=len(q)+1
            return
