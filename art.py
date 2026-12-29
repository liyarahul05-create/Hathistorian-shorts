"""all characters and props, drawn as vectors. unit space: feet at (0,0), about 200 units tall"""
from mapfx import *
K=(.10,.07,.05)
def lg(c,y0,y1,a,b):
    g=C.LinearGradient(0,y0,0,y1);g.add_color_stop_rgb(0,*a);g.add_color_stop_rgb(1,*b);c.set_source(g)
def fillg(g,y0,y1,a,b,lw=4,line=K):
    lg(g.c,y0,y1,a,b);g.c.fill_preserve();g.c.set_source_rgb(*line);g.c.set_line_width(lw);g.c.stroke();g.c.new_path()
def path(c,P):
    """P: list of (x,y) or 6-tuples (bezier)"""
    c.new_path();c.move_to(*P[0])
    for p in P[1:]:(c.curve_to if len(p)==6 else c.line_to)(*p)
    c.close_path()
def shadow(g,w=70,a=.30):
    c=g.c;c.save();c.translate(6,2);c.scale(1,.22);r=C.RadialGradient(0,0,4,0,0,w);r.add_color_stop_rgba(0,0,0,0,a*1.5);r.add_color_stop_rgba(1,0,0,0,0);c.set_source(r);c.arc(0,0,w,0,tau);c.fill();c.restore()
def arm(g,x,y,up,side,t,wave=0):
    """thin line arm. up 0 (down) .. 1 (raised)"""
    a=(1.15-2.0*up+wave*.16*sin(t*13+side))*1;L=62;ex=x+side*cos(a)*L;ey=y+sin(a)*L;mx=x+side*cos(a)*L*.55+side*8*up;my=y+sin(a)*L*.5+14
    c=g.c;c.set_line_cap(1);c.new_path();c.move_to(x,y);c.curve_to(mx,my,mx,my,ex,ey);c.set_source_rgb(.05,.04,.04);c.set_line_width(5);c.stroke();c.set_line_cap(0);return ex,ey
def head(g,t,skin=(1,.86,.72),y=-132,r=40):
    c=g.c;c.save();c.translate(0,y);c.scale(1.08,1);c.new_path();c.arc(0,0,r,0,tau);c.restore();fillg(g,y-r,y+r,skin,tuple(v*.88 for v in skin))
def eyes(g,t,y=-134,d=16,look=0,seed=0):
    bl=1 if ((t+seed)%2.7)>.12 else .12
    for s in(-1,1):
        c=g.c;c.save();c.translate(s*d+look*5,y);c.scale(1,bl);c.new_path();c.arc(0,0,5.4,0,tau);c.restore();c.set_source_rgb(.04,.03,.03);c.fill();
        if bl==1:g.circ(s*d+look*5-1.6,y-2,1.7);g.ink((1,1,1),None)
def bell(g,top,bot,w0=36,w1=60,y0=-108):path(g.c,[(-w0,y0),(-w0-12,y0+30,-w1-4,-40,-w1,-6),(-w1*.5,8,w1*.5,8,w1,-6),(w1+4,-40,w0+12,y0+30,w0,y0)]);fillg(g,y0,0,top,bot)
def hair(g,col,dark,y=-132,shag=0,long=0):
    n=15;P=[]
    for i in range(n*2+1):
        a=pi*1.13+(pi*.74+0)*i/(n*2)*1.0*(1);a=pi-.18+(pi+.36)*i/(n*2);r=(50 if i%2==0 else 50-shag);P.append((cos(a)*r*1.05,y+sin(a)*r))
    P.append((40,y+30*long+6));P+=[(33,y-14),(14,y-25),(-8,y-20),(-31,y-15),(-41,y+30*long+6)];path(g.c,P);fillg(g,y-50,y+20,col,dark)
def beard(g,col,dark,y=-132,L=34,talk=0,shag=0):
    P=[(-40,y+2),(-26,y+10),(-13,y+8),(0,y+12),(13,y+8),(26,y+10),(40,y+2)];n=10
    for i in range(n+1):a=.02+(pi-.04)*i/n;r=1 if i%2 else 1-shag;P.append((cos(a)*41,y+4+sin(a)*(L+12)*r))
    path(g.c,P);fillg(g,y,y+L+14,col,dark)
    if talk>.05:c=g.c;c.save();c.translate(0,y+21);c.scale(1,talk);c.new_path();c.arc(0,0,7.5,0,tau);c.restore();c.set_source_rgb(.35,.05,.05);c.fill()
def talk(t,a,b):return (.35+.65*abs(sin(t*17))) if a<t<b else 0
def caveman(g,t,up=0,tk=0):
    shadow(g);x,y=54,-70
    c=g.c;g.poly([(66,-2),(74,-2),(72,-178),(68,-178)]);fillg(g,-178,0,(.55,.36,.2),(.36,.22,.12),3);g.poly([(70,-212),(82,-184),(70,-172),(58,-184)]);fillg(g,-212,-172,(.8,.8,.76),(.5,.5,.48),3)
    bell(g,(.62,.43,.26),(.40,.26,.14))
    for i in range(16):q=h(i)*92-46;w=-88+h(i,1)*70;g.poly([(q,w),(q+5,w),(q+1,w+13)]);g.ink((.30,.19,.10),None)
    n=9;P=[(-62,-8)]+[(-62+124*i/(n*2),(8 if i%2 else -8)) for i in range(n*2+1)]+[(62,-20),(-62,-20)];path(c,P);fillg(g,-20,8,(.85,.74,.56),(.7,.58,.4),3)
    P=[(-46,-100)]+[(-46+92*i/12,(-78 if i%2 else -90)) for i in range(13)]+[(46,-100),(20,-112),(-20,-112)];path(c,P);fillg(g,-112,-78,(.36,.23,.14),(.24,.15,.09),3)
    head(g,t);beard(g,(.32,.19,.10),(.20,.11,.06),L=36,talk=tk,shag=.2);hair(g,(.36,.22,.12),(.22,.12,.06),shag=9,long=1);eyes(g,t,seed=.7);arm(g,-46,-76,up,-1,t,up);arm(g,44,-76,.42,1,t)
def celt(g,t,up=0,tk=0):
    shadow(g);bell(g,(.93,.88,.76),(.80,.72,.58));c=g.c
    for i in range(3):c.new_path();c.move_to(-50+i*3,-34+i*11);c.curve_to(-20,-24+i*11,20,-24+i*11,50-i*3,-34+i*11);c.set_source_rgba(.25,.45,.25,.55);c.set_line_width(3);c.stroke()
    g.rr(-52,-58,104,12,4);fillg(g,-58,-46,(.5,.32,.17),(.36,.22,.11),3);g.circ(0,-52,8);g.ink((.95,.78,.3),K,3)
    for s in(-1,1):path(c,[(s*12,-108),(s*52,-104,s*82,-40,s*72,-2),(s*56,6),(s*44,-50,s*30,-80,s*2,-96)]);fillg(g,-108,0,(.36,.52,.30),(.20,.34,.19))
    g.circ(0,-98,9);g.ink((.98,.80,.32),K,3);g.circ(0,-98,3.5);g.ink((.2,.5,.3),None)
    head(g,t);beard(g,(.80,.45,.18),(.62,.30,.10),L=24,talk=tk);hair(g,(.84,.48,.20),(.66,.34,.12),shag=4,long=.8);eyes(g,t,seed=1.3)
    for s in(-1,1):arm(g,s*52,-74,up,s,t,up)
def viking(g,t,up=0,tk=0):
    shadow(g,80);c=g.c
    path(c,[(-44,-108),(-84,-70,-92,-20,-78,-2),(78,-2),(92,-20,84,-70,44,-108)]);fillg(g,-108,0,(.22,.26,.38),(.12,.14,.24));bell(g,(.52,.17,.14),(.36,.10,.10),34,56)
    for i in range(3):g.poly([(-30+i*4,-96+i*13),(30-i*4,-84+i*13)],0);g.ink(None,(.25,.08,.06),4)
    g.rr(-54,-48,108,14,4);fillg(g,-48,-34,(.42,.27,.15),(.28,.17,.09),3);g.circ(0,-41,11);g.ink((.80,.82,.86),K,3);g.circ(0,-41,5);g.ink((.3,.2,.12),None)
    P=[]
    for i in range(25):a=pi+pi*i/24;P.append((cos(a)*(70 if i%2 else 61),-78+sin(a)*(34 if i%2 else 28)))
    P+=[(44,-68),(0,-90),(-44,-68)];path(c,P);fillg(g,-112,-68,(.95,.93,.88),(.76,.73,.67),3)
    head(g,t);beard(g,(.94,.45,.10),(.78,.30,.05),L=34,talk=tk)
    for s in(-1,1):
        for i in range(3):g.circ(s*20,-92+i*13,8-i*1.2);fillg(g,-100+i*13,-84+i*13,(.98,.52,.14),(.80,.32,.05),2.5)
        g.rr(s*20-6,-58,12,6,2);g.ink((.95,.8,.3),K,2)
        path(c,[(s*36,-160),(s*66,-164,s*74,-190,s*62,-214),(s*56,-196,s*46,-184,s*30,-180)]);fillg(g,-214,-160,(.99,.96,.88),(.80,.72,.56),3.5)
    path(c,[(-46,-142),(-46,-200,46,-200,46,-142)]);fillg(g,-188,-142,(.72,.76,.82),(.45,.49,.56));g.rr(-49,-152,98,13,5);fillg(g,-152,-139,(.86,.70,.32),(.62,.46,.16),3)
    for i in range(5):g.circ(-36+i*18,-145.5,2.6);g.ink((.3,.22,.1),None)
    g.rr(-5,-184,10,56,3);fillg(g,-184,-128,(.8,.84,.9),(.5,.54,.6),3);eyes(g,t,-131,19,seed=.2)
    for s in(-1,1):arm(g,s*56,-78,up,s,t,up)
def crown(g,y=-164,w=46,H=44):
    c=g.c;P=[(-w,y),(-w-7,y-H),(-w*.55,y-H*.55),(-w*.36,y-H*1.12),(0,y-H*.6),(w*.36,y-H*1.12),(w*.55,y-H*.55),(w+7,y-H),(w,y)];path(c,[(-w+4,y-8),(-w,y-H*1.0,w,y-H*1.0,w-4,y-8)]);fillg(g,y-H,y,(.72,.08,.12),(.45,.03,.06),3);path(c,P);fillg(g,y-H,y,(1,.86,.36),(.86,.60,.12))
    for x,yy in((-w-7,-H),(-w*.36,-H*1.12),(w*.36,-H*1.12),(w+7,-H)):g.circ(x,y+yy,6);g.ink((1,.95,.8),K,2.5)
    g.rr(-w-3,y-8,2*w+6,16,5);fillg(g,y-8,y+8,(1,.84,.34),(.80,.54,.1),3)
    for i,cc in enumerate(((.85,.1,.15),(.15,.4,.85),(.1,.65,.3),(.15,.4,.85),(.85,.1,.15))):g.circ(-32+i*16,y,4.4);g.ink(cc,K,2)
def king(g,t,up=0,tk=0,look=0):
    shadow(g,86);c=g.c
    path(c,[(-40,-108),(-86,-70,-100,-24,-92,2),(92,2),(100,-24,86,-70,40,-108)]);fillg(g,-108,0,(.78,.10,.14),(.52,.04,.08))
    P=[(-94,-12)]+[(-94+188*i/14,(8 if i%2 else 3)) for i in range(15)]+[(94,-12)];path(c,P);fillg(g,-12,8,(1,.98,.93),(.85,.82,.76),3)
    bell(g,(.24,.32,.58),(.13,.18,.38),32,52);g.rr(-50,-52,100,11,4);fillg(g,-52,-41,(.62,.40,.18),(.42,.26,.1),3);g.rr(-9,-55,18,17,3);g.ink((1,.82,.3),K,3)
    path(c,[(-17,-92),(17,-92),(17,-66,0,-60,0,-58),(0,-60,-17,-66,-17,-92)]);fillg(g,-92,-58,(.85,.14,.16),(.66,.06,.1),3);g.poly([(0,-88),(9,-77),(0,-66),(-9,-77)]);g.ink((1,.82,.3),None)
    P=[]
    for s in(-1,1):path(c,[(s*8,-104),(s*46,-110,s*64,-84,s*74,-4),(s*56,0),(s*50,-60,s*36,-84,s*4,-92)]);fillg(g,-108,0,(1,.98,.93),(.86,.83,.77),3)
    for s in(-1,1):
        for i in range(4):g.rr(s*(40+i*7.2)-2,-90+i*22,4,9,2);g.ink((.12,.1,.1),None)
    head(g,t);beard(g,(.50,.30,.15),(.34,.18,.08),L=26,talk=tk);hair(g,(.54,.33,.17),(.36,.20,.09),shag=3,long=1);eyes(g,t,-133,17,look,seed=1.9);crown(g)
    for s in(-1,1):arm(g,s*58,-74,up,s,t,up)
def ship(g,t,seed=0,fl=1):
    c=g.c;c.save();c.scale(fl,1);c.rotate(.05*sin(t*4+seed));c.translate(0,3*sin(t*3+seed))
    path(c,[(-96,-6),(-70,30,70,30,96,-6),(112,-34,108,-64,98,-78),(92,-50,84,-26,64,-18),(-62,-18),(-84,-26,-94,-46,-98,-74),(-112,-56,-110,-28,-96,-6)]);fillg(g,-70,26,(.66,.46,.22),(.36,.22,.09),4)
    path(c,[(-98,-74),(-104,-96,-126,-94,-130,-76),(-122,-82,-114,-80,-112,-70)]);fillg(g,-96,-66,(.72,.52,.26),(.45,.29,.12),4);g.circ(-110,-82,2.6);g.ink(K,None)
    for q in(4,12):c.new_path();c.move_to(-88+q,-10+q);c.curve_to(-60,14+q*.6,60,14+q*.6,88-q,-10+q);c.set_source_rgba(.2,.11,.04,.7);c.set_line_width(2.5);c.stroke()
    g.rr(-4,-128,7,112,2);fillg(g,-128,-16,(.52,.34,.17),(.35,.21,.1),3);g.rr(-56,-124,112,6,3);g.ink((.42,.27,.12),K,2.5)
    b=6*sin(t*3.4+seed);S=[(-52,-119),(52,-119),(58+b,-90,56+b,-60,50,-34),(20,-26+b*.5,-20,-26+b*.5,-50,-34),(-44+b,-60,-46+b,-90,-52,-119)];path(c,S);c.save();c.clip()
    for i in range(8):c.rectangle(-60+i*16,-130,16,110);c.set_source_rgb(*((.95,.90,.78) if i%2 else (.62,.42,.14)));c.fill()
    c.restore();path(c,S);g.ink(None,K,4)
    for i in range(6):g.circ(-52+i*21,-7,9.5);g.ink(((.75,.58,.24),(.56,.36,.16))[i%2],K,3);g.circ(-52+i*21,-7,3);g.ink((.9,.85,.7),None)
    c.restore()
def flame(g,t,seed=0,k=1):
    c=g.c;r=C.RadialGradient(0,-40,5,0,-40,110);r.add_color_stop_rgba(0,1,.55,.1,.55*k);r.add_color_stop_rgba(1,1,.3,0,0);c.set_source(r);c.arc(0,-40,110,0,tau);c.fill()
    for (w,H,a) in((44,150,(.86,.16,.03)),(35,115,(1,.42,.03)),(24,78,(1,.75,.12)),(13,42,(1,.96,.62))):
        s=lambda j:sin(t*(11+j*2.3)+seed*5+j*1.7+w);c.new_path();c.move_to(-w,-4);c.curve_to(-w*1.35,-H*.32,-w*.75+7*s(1),-H*.42,-w*.62+9*s(2),-H*.72);c.curve_to(-w*.3,-H*.5,-w*.25+8*s(3),-H*.7,5*s(4),-H*(1+.14*s(5)));c.curve_to(w*.35+8*s(2),-H*.66,w*.3,-H*.5,w*.66+7*s(6),-H*.66);c.curve_to(w*.8,-H*.4,w*1.35,-H*.3,w,-4);c.curve_to(w*.5,12,-w*.5,12,-w,-4);c.close_path();c.set_source_rgba(*a,.96);c.fill()
    for i in range(5):
        q=(t*1.3+h(i,seed))%1;g.circ((h(i,seed+3)-.5)*70+8*sin(t*6+i),-70-q*130,5*(1-q));g.ink((1,.6,.15),None,a=1-q)
def chest(g,t,op=0):
    """op 0 closed .. 1 open"""
    c=g.c;shadow(g,80)
    if op>.02:
        r=C.RadialGradient(0,-70,5,0,-80,150);r.add_color_stop_rgba(0,1,.95,.5,.8*op);r.add_color_stop_rgba(1,1,.8,.2,0);c.set_source(r);c.arc(0,-80,150,0,tau);c.fill()
    H=44*(1-op)+58*op;y=-58;path(c,[(-62,y),(-64,y-H*.9,-44,y-H,-34,y-H),(34,y-H),(44,y-H,64,y-H*.9,62,y)]);fillg(g,y-H,y,(.70,.46,.18) if op<.5 else (.34,.19,.08),(.46,.27,.09) if op<.5 else (.2,.1,.04))
    g.rr(-62,-60,124,60,6);fillg(g,-60,0,(.72,.47,.19),(.44,.25,.08))
    if op>.3:path(c,[(-54,-60),(-30,-78,30,-78,54,-60)]);fillg(g,-76,-58,(1,.9,.4),(.9,.62,.1),2.5)
    for x in(-50,38):g.rr(x,-60,12,60,1);fillg(g,-60,0,(1,.82,.32),(.78,.52,.1),2.5)
    g.rr(-62,-62,124,9,2);fillg(g,-62,-53,(1,.84,.36),(.8,.54,.12),2.5);g.rr(-12,-58,24,24,4);fillg(g,-58,-34,(1,.88,.42),(.82,.56,.14),3);g.circ(0,-48,4);g.ink(K,None);g.rr(-1.6,-47,3.2,9,1);g.ink(K,None)
def badge(g,kind,R=60):
    c=g.c;W1=(1,1,1);G=(.05,.42,.14);g.circ(4,7,R);g.ink((0,0,0),None,a=.35);g.circ(0,0,R);fillg(g,-R,R,(.12,.60,.24),(.03,.38,.12),0.01);g.circ(0,0,R-3);g.ink(None,W1,5)
    if kind=='lang':
        g.circ(-8,-8,26);g.ink(None,W1,4.5);c.save();c.translate(-8,-8);c.scale(.45,1);c.new_path();c.arc(0,0,26,0,tau);c.restore();g.ink(None,W1,4)
        for y in(-20,-8,4):g.poly([(-32 if y==-8 else -30,y),(16 if y==-8 else 14,y)],0);g.ink(None,W1,3.5)
        g.rr(2,6,36,24,9);g.ink(W1,G,4);g.poly([(12,28),(24,28),(12,38)]);g.ink(W1,None)
        for i in range(3):g.circ(12+i*8,18,2.6);g.ink(G,None)
    elif kind=='harp':
        c.new_path();c.move_to(-20,32);c.line_to(-24,-26);c.curve_to(-8,-40,4,-10,26,-24);c.curve_to(30,4,6,24,-20,32);c.close_path();g.ink(None,W1,7)
        for i in range(5):x=-14+i*8;g.poly([(x,-24+abs(i-1)*3),(x,27-i*6.5)],0);g.ink(None,W1,2.6)
    else:
        g.poly([(-32,8),(0,-26),(32,8)]);g.ink(W1,None);g.rr(-24,8,48,26,2);g.ink(W1,None);g.rr(-8,14,16,20,7);g.ink(G,None);g.circ(16,-18,0.1);g.rr(12,-26,8,16,1);g.ink(W1,None)
def helm(g,t,gold=0,cr=0):
    c=g.c;path(c,[(-34,34),(-40,-14,-30,-46,0,-50),(30,-46,40,-14,34,34),(16,46,-16,46,-34,34)]);fillg(g,-50,44,(.93,.95,.98),(.50,.54,.60),4)
    path(c,[(6,-49),(30,-44,40,-14,34,34),(24,41,14,43,6,44)]);c.set_source_rgba(.2,.24,.3,.25);c.fill();cc=((1,.82,.28),(.72,.5,.1)) if gold else ((.72,.76,.82),(.44,.48,.55))
    g.rr(-5,-50,10,94,2);fillg(g,-50,44,*cc,2.5);g.rr(-37,-12,74,9,2);fillg(g,-12,-3,*cc,2.5)
    for s in(-1,1):
        g.rr(s*19-12,-1,24,6,2);g.ink((.05,.05,.07),None)
        for i in range(3):g.circ(s*(13+i*7),18,2);g.circ(s*(13+i*7),18,2);g.ink((.08,.08,.1),None)
    if cr:c.save();c.translate(0,116);c.scale(.8,.95);crown(g);c.restore()
def sword(g,L=120):
    g.poly([(-6,-16),(6,-16),(6,-L+14),(0,-L),(-6,-L+14)]);fillg(g,-L,-16,(.97,.98,1),(.66,.70,.76),3);g.poly([(0,-18),(0,-L+12)],0);g.ink(None,(.55,.6,.66),1.6);g.rr(-20,-18,40,8,3);fillg(g,-18,-10,(1,.82,.3),(.7,.48,.1),2.5);g.rr(-4,-10,8,20,3);g.ink((.36,.2,.1),K,2.5)
def knight(g,t,gold,side,seed=0,fight=1,cr=0):
    """helmet with a sword swinging toward side"""
    q=sin(t*15+seed);b=4*abs(sin(t*9+seed))*fight
    with g.at(0,-b,1,.08*q*fight):
        with g.at(side*40,14,1,side*(.55+.62*q*fight)):sword(g)
        g.poly([(side*22,24),(side*42,16)],0);g.ink(None,(.05,.05,.05),5);helm(g,t,gold,cr)
def boot(g):
    c=g.c;path(c,[(-34,-120),(20,-124),(24,-64,30,-46,52,-34),(84,-26,96,-8,92,6),(-34,6),(-26,-30,-36,-70,-34,-120)]);fillg(g,-124,6,(.62,.24,.14),(.38,.12,.07),5);g.rr(-38,2,134,12,4);g.ink((.18,.10,.07),K,3);g.rr(-42,-132,68,20,8);fillg(g,-132,-112,(.45,.47,.36),(.30,.32,.24),4)
    for i in range(3):g.poly([(-4,-92+i*24),(28+i*4,-84+i*22)],0);g.ink(None,(1,.8,.4),5);g.poly([(28+i*4,-94+i*24),(-4,-80+i*22)],0);g.ink(None,(1,.8,.4),5)
def splat(g,q,seed=0):
    c=g.c;n=13;P=[]
    for i in range(n*2):a=tau*i/(n*2);r=(66+30*h(i,seed) if i%2==0 else 40)*q;P.append((cos(a)*r,sin(a)*r))
    c.new_path()
    for i in range(0,n*2,2):
        a,b,d=P[i],P[(i+1)%(2*n)],P[(i+2)%(2*n)]
        if i==0:c.move_to(*a)
        c.curve_to(a[0]*.55+b[0]*.45,a[1]*.55+b[1]*.45,b[0]*.95,b[1]*.95,b[0],b[1]);c.curve_to(b[0]*.95,b[1]*.95,d[0]*.55+b[0]*.45,d[1]*.55+b[1]*.45,*d)
    c.close_path();c.set_source_rgb(1,.99,.95);c.fill_preserve();c.set_source_rgba(.5,.45,.4,.5);c.set_line_width(2.5);c.stroke()
    for i in range(n):a=tau*i/n+.1;r=(66+30*h(i*2,seed))*q;g.circ(cos(a)*r,sin(a)*r,(6+5*h(i,4))*q);g.ink((1,.99,.95),None)
    g.circ(0,0,50*q);g.ink((1,.99,.95),None);g.circ(2,2,24*q);fillg(g,-22,26,(1,.82,.25),(.96,.58,.05),2,(.8,.45,.05));g.circ(-5,-5,5*q);g.ink((1,.95,.7),None)
def egg(g,r=1):
    c=g.c;c.save();c.scale(.8*r,r);c.new_path();c.arc(0,0,17,0,tau);c.restore();g.ink((1,.99,.96),(.1,.08,.08),3.5)
def face(g,t,mood='angry',look=(0,0),tk=0,k=1,r=30,d=36):
    """eyes + brows + mouth, centred at 0"""
    c=g.c;bl=1 if (t%3.1)>.11 else .1
    for s in(-1,1):
        c.save();c.translate(s*d,0);c.scale(1,bl);c.new_path();c.arc(0,0,r,0,tau);c.restore();g.ink((1,1,1),(.03,.03,.03),5)
        if bl==1:
            x,y=s*d+look[0]*r*.42,look[1]*r*.42;g.circ(x,y,r*.46);g.ink((.02,.02,.02),None);g.circ(x-r*.14,y-r*.16,r*.13);g.ink((1,1,1),None);g.circ(x+r*.14,y+r*.12,r*.07);g.ink((1,1,1),None)
        a,b={'angry':(-15,20),'sad':(12,-12),'worry':(14,-9),'calm':(0,0),'smirk':(-8,8)}[mood];yy=-r-14
        c.new_path();c.move_to(s*(d+r*1.05),yy+a);c.curve_to(s*(d+r*.4),yy-16+(a+b)*.2,s*(d-r*.2),yy-10+b*.6,s*(d-r*.85),yy+b);c.curve_to(s*(d-r*.2),yy+4+b*.7,s*(d+r*.4),yy-2+(a+b)*.2,s*(d+r*1.05),yy+a);c.close_path();g.ink((.02,.02,.02),(.02,.02,.02),3)
    y=r+34
    if tk>.05:c.save();c.translate(0,y);c.scale(1,.25+.75*tk);g.rr(-24,-13,48,26,12);c.restore();g.ink((1,1,1),(.03,.03,.03),5)
    else:
        c.new_path();b={'angry':-18,'sad':-14,'worry':-6,'calm':2,'smirk':12}[mood];c.move_to(-28,y);c.curve_to(-14,y+b,14,y+b,28,y);c.set_line_cap(1);g.ink(None,(.03,.03,.03),6);c.set_line_cap(0)
def fist(g,skin):
    d=tuple(v*.8 for v in skin);L=tuple(v*.35 for v in skin);c=g.c;path(c,[(-20,0),(-17,-60),(-26,-84),(26,-84),(17,-60),(22,0)]);fillg(g,-90,0,skin,d,4,L);g.rr(-31,-128,62,54,16);fillg(g,-128,-74,skin,d,4,L)
    for i in range(4):g.rr(-30+i*15,-134,15.5,34,7);fillg(g,-134,-100,skin,d,3.5,L)
    g.rr(-32,-102,44,18,9);fillg(g,-102,-84,skin,d,3.5,L)
def person(g,col=(1,1,1)):
    for o,cc,a in((5,(0,0,0),.4),(0,col,1)):
        g.circ(o,-96+o,14);g.ink(cc,None,a=a);g.rr(-20+o,-78+o,40,44,11);g.ink(cc,None,a=a);g.rr(-14+o,-46+o,12.5,48,5);g.ink(cc,None,a=a);g.rr(1.5+o,-46+o,12.5,48,5);g.ink(cc,None,a=a)
def icon(g,kind):
    c=g.c
    for o,W1,a in((6,(0,0,0),.4),(0,(1,1,1),1)):
        c.save();c.translate(o,o)
        if kind=='land':
            for x0,y0,x1 in((-70,-18,10),(-14,-34,72)):path(c,[(x0,y0),(x0+20,y0-14,x1-20,y0-14,x1,y0),(x1-6,30,10,50,0,54),(-10,50,-60,30,x0,y0)]);g.ink(W1,None,a=a)
            if not o:
                for i in range(5):c.new_path();c.move_to(-54+i*14,-18);c.curve_to(-40+i*14,10,-14+i*6,30,0,48);g.ink(None,(.08,.32,.3),4)
                for i in range(3):c.new_path();c.move_to(22+i*17,-38);c.curve_to(26+i*12,0,14+i*4,24,4,46);g.ink(None,(.08,.32,.3),4)
            for x in(-44,-26):g.poly([(x-9,-28),(x,-60),(x+9,-28)]);g.ink(W1,None,a=a)
            g.poly([(36,-46),(36,-66),(48,-78),(60,-66),(60,-46)]);g.ink(W1,None,a=a)
        elif kind=='crown':
            g.poly([(-62,30),(-74,-34),(-36,-4),(-24,-54),(0,-10),(24,-54),(36,-4),(74,-34),(62,30)]);g.ink(W1,W1,6,a)
            for x,y in((-74,-40),(-24,-60),(24,-60),(74,-40)):g.circ(x,y,9);g.ink(W1,None,a=a)
            g.rr(-62,38,124,14,4);g.ink(W1,None,a=a)
        else:
            g.rr(-30,-48,72,50,5);g.ink(W1,None,a=a);g.rr(-36,-62,84,17,5);g.ink(W1,None,a=a)
            for s in(-1,1):c.save();c.translate(6+s*15,-74);c.scale(1.3,.8);c.new_path();c.arc(0,0,10,0,tau);c.restore();g.ink(None,W1,7,a)
            if not o:g.rr(1,-62,10,64,1);g.ink((.08,.32,.3),None)
            path(c,[(-74,16),(-50,2,-30,12,-14,16),(16,16),(26,18,24,30,14,30),(-4,31),(20,33),(62,8),(74,6,78,16,68,24),(30,50),(0,58,-40,46,-74,52)]);g.ink(W1,None,a=a)
        c.restore()
def cross(g,col,line,catholic=0):
    c=g.c
    for o,f,l in((8,None,None),(0,col,line)):
        g.poly([(x+o,y+o) for x,y in((-14,-80),(14,-80),(14,-42),(48,-42),(48,-14),(14,-14),(14,80),(-14,80),(-14,-14),(-48,-14),(-48,-42),(-14,-42))]);g.ink(f or (0,0,0),l,8,a=1 if f else .4)
    if catholic:g.poly([(-6,-72),(6,-72),(6,-34),(40,-34),(40,-22),(6,-22),(6,72),(-6,72),(-6,-22),(-40,-22),(-40,-34),(-6,-34)]);g.ink(None,(.95,.66,.15),3.5)
def arrow(g):
    for o,cc,a in((8,(0,0,0),.4),(0,(1,1,1),1)):g.poly([(o,o),(-44+o,-50+o),(-20+o,-50+o),(-20+o,-118+o),(20+o,-118+o),(20+o,-50+o),(44+o,-50+o)]);g.ink(cc,cc,6,a)
def bulb(g,on=1):
    c=g.c;r=C.RadialGradient(0,-30,8,0,-30,130);r.add_color_stop_rgba(0,1,.95,.4,.8*on);r.add_color_stop_rgba(1,1,.9,.2,0);c.set_source(r);c.arc(0,-30,130,0,tau);c.fill();path(c,[(-16,20),(-18,-2,-40,-12,-40,-38),(-40,-90,40,-90,40,-38),(40,-12,18,-2,16,20)]);fillg(g,-80,20,(1,.96,.5),(1,.76,.12),4);g.rr(-17,20,34,24,5);fillg(g,20,44,(.8,.82,.86),(.5,.52,.56),3.5);g.poly([(-10,16),(-13,-28),(-4,-18),(0,-30),(4,-18),(13,-28),(10,16)],0);g.ink(None,(.85,.45,.05),3)
def heart(g,r=1):
    c=g.c;c.new_path();c.move_to(0,30*r);c.curve_to(-60*r,-10*r,-34*r,-50*r,0,-20*r);c.curve_to(34*r,-50*r,60*r,-10*r,0,30*r);c.close_path();g.ink((1,.25,.35),(1,1,1),5)
SK=[(.98,.78,.74),(.90,.68,.46),(1,.82,.78),(.72,.48,.32),(.95,.72,.62),(.84,.6,.4)]
if __name__=='__main__':
    im=np.full((H,W,3),(110,125,105),np.uint8);b,sf,g=pen(im);L=[lambda:caveman(g,1),lambda:celt(g,1,1,.8),lambda:viking(g,1,1,.8),lambda:king(g,1,.9),lambda:ship(g,1),lambda:flame(g,1),lambda:chest(g,1,0),lambda:chest(g,1,1),lambda:badge(g,'lang'),lambda:badge(g,'harp'),lambda:badge(g,'home'),lambda:knight(g,1.1,1,1),lambda:knight(g,1,0,-1,cr=1),lambda:boot(g),lambda:splat(g,1),lambda:face(g,1,look=(.4,0)),lambda:face(g,1,'worry',tk=.8),lambda:fist(g,SK[0]),lambda:person(g),lambda:icon(g,'land'),lambda:icon(g,'crown'),lambda:icon(g,'gift'),lambda:cross(g,(.85,.58,.12),(.05,.05,.05)),lambda:cross(g,(.03,.03,.03),(.95,.66,.15),0),lambda:arrow(g),lambda:bulb(g),lambda:egg(g),lambda:heart(g)]
    for i,f in enumerate(L):
        with g.at(140+(i%4)*265,250+(i//4)*262,1.05):f()
    sf.flush();cv2.imwrite('st_art.jpg',b[...,:3])
