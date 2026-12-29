"""Hand-drawn (code) scenes: Aomori streets in deep snow, and the 24 m snow wall next to an eight-storey tower."""
def bind(d):globals().update({k:v for k,v in d.items() if not k.startswith('__')})
def lin(g,y0,y1,*st):
    import cairocffi as C
    G=C.LinearGradient(0,y0,0,y1)
    for k,c in st:G.add_color_stop_rgba(k,*c,*(() if len(c)==4 else (1,)))
    return G
def base(c0,c1):
    a=np.array(c0[::-1],np.float32)*255*(1-_yy)+np.array(c1[::-1],np.float32)*255*_yy;return np.clip(np.repeat(a,W,1)+(_N[...,None]-.5)*18,0,255).astype(np.uint8)
def lump(g,x0,x1,y,amp,seed,col0,col1,bot=1960,step=20,lw=0,f=1.):
    P=[(x,y+amp*(sin(x*.006*f+seed*1.7)*.5+sin(x*.017*f+seed*3.1)*.3+sin(x*.041*f+seed)*.12)) for x in np.arange(x0,x1+step,step)];g.poly(P+[(x1+step,bot),(x0,bot)]);g.c.set_source(lin(g,y-amp,min(bot,y+520),(0,col0),(1,col1)));g.c.fill()
    g.poly(P,0);g.ink(None,(1,1,1),5,.75);return P
def pole(g,x,y0,s,a=1):
    g.poly([(x,y0),(x,y0-900*s)],0);g.ink(None,(.26,.28,.34),16*s,a)
    for k in(840,760):g.poly([(x-110*s,y0-k*s),(x+110*s,y0-k*s)],0);g.ink(None,(.26,.28,.34),10*s,a);g.poly([(x-114*s,y0-k*s-8*s),(x+114*s,y0-k*s-8*s)],0);g.ink(None,(1,1,1),9*s,a)
    g.rr(x-34*s,y0-720*s,46*s,80*s,8*s);g.ink((.42,.45,.5),None,a=a)
def wires(g,A,B,s,a=.8):
    for d in(-100,0,100):
        g.poly([(A[0]+d*s[0]+(B[0]+d*s[1]-A[0]-d*s[0])*u,A[1]+(B[1]-A[1])*u+60*sin(pi*u)*s[0]) for u in np.linspace(0,1,14)],0);g.ink(None,(.24,.26,.32),3.5,a)
def person(g,x,y,s,t,coat,walk=0,shovel=False,umb=False,dir=1):
    with g.at(x,y,s):
        c=g.c;c.scale(dir,1);c.set_line_cap(1);sw=sin(t*5.2)*walk;bob=-5*abs(cos(t*5.2))*walk;lean=.10*sin(t*3.4) if shovel else 0
        g.c.save();c.scale(1,.18);g.circ(0,0,60);g.ink((.35,.42,.55),None,a=.35);g.c.restore()
        for k in(-1,1):
            a=sw*k*.5;kx,ky=sin(a)*38,-66;fx,fy=kx+sin(a-.25*walk)*34,-6 if walk==0 else -6-9*max(0,sin(t*5.2+k));g.poly([(k*9,-104),(kx+k*9,ky+4),(fx+k*9,fy)],0);g.ink(None,(.16,.18,.26),25);g.rr(fx+k*9-13,fy-8,36,18,8);g.ink((.42,.26,.18),None)
        with g.at(0,bob,1,.10*walk+lean+(.12 if shovel else 0)):
            g.c.new_path();g.c.move_to(-40,-96);g.c.curve_to(-48,-150,-40,-196,-24,-206);g.c.line_to(24,-206);g.c.curve_to(42,-196,48,-150,42,-96);g.c.close_path();g.ink(coat,tuple(v*.45 for v in coat),4)
            for yy in(-126,-152,-178):g.poly([(-42,yy),(42,yy)],0);g.ink(None,tuple(v*.62 for v in coat),4)
            g.circ(0,-232,30);g.ink((.96,.80,.68),(.4,.25,.2),3);g.c.new_path();g.c.arc(0,-238,33,pi,tau);g.c.line_to(33,-228);g.c.line_to(-33,-228);g.c.close_path();g.ink((.93,.93,.96),(.5,.5,.6),3);g.circ(0,-274,10);g.ink((.95,.3,.3),None);g.circ(13,-226,3.5);g.ink((.1,.1,.15),None);g.rr(-30,-212,60,20,10);g.ink((.92,.25,.28),None)
            if shovel:
                k=.5+.5*sin(t*3.4);hx,hy=64+20*k,-150+30*k;g.poly([(18,-188),(48,-160),(hx,hy)],0);g.ink(None,tuple(v*.85 for v in coat),24);g.poly([(8,-170),(120+18*k,-62+34*k)],0);g.ink(None,(.62,.42,.22),9);qx,qy=128+18*k,-52+36*k;g.poly([(qx-30,qy-26),(qx+28,qy-22),(qx+42,qy+34),(qx-14,qy+34)]);g.ink((.85,.20,.18),(.4,.08,.08),4);g.circ(qx+4,qy-20+14*k,26*(1-k)+4);g.ink((1,1,1),None)
            elif umb:
                g.poly([(12,-180),(46,-190),(48,-230)],0);g.ink(None,tuple(v*.85 for v in coat),22);g.poly([(48,-200),(40,-350)],0);g.ink(None,(.3,.3,.35),6);g.c.new_path();g.c.arc(38,-336,112,pi*1.02,tau*.995);g.c.curve_to(120,-352,100,-352,84,-334);g.c.curve_to(66,-352,34,-352,20,-334);g.c.curve_to(0,-352,-40,-352,-74,-338);g.c.close_path();g.ink((.88,.20,.22),(.45,.08,.1),4);g.c.new_path();g.c.arc(38,-344,108,pi*1.15,pi*1.85);g.ink(None,(1,1,1),18)
            else:
                for k in(-1,1):g.poly([(k*34,-190),(k*44+sw*k*14,-146),(k*30+sw*k*26,-112)],0);g.ink(None,tuple(v*.85 for v in coat),22)
def f_city(t):
    if t<40.2:  # plough between snow walls
        u=t-39.13;im=base((.60,.66,.76),(.86,.90,.96));b,sf,g=pen(im);z=1.+.10*u+.9*exp(-u*7);vx,vy=540+8*sin(t*2),800
        with g.at(540,900,z):
            g.c.translate(-540,-900)
            lump(g,-300,1400,690,70,2,(.62,.68,.78),(.80,.85,.92),1100);g.poly([(-300,1960),(420,850),(660,850),(1400,1960)]);g.c.set_source(lin(g,850,1700,(0,(.74,.80,.89)),(1,(.88,.92,.97))));g.c.fill()
            for d in(-1,1):
                X=lambda k,w:540+d*(120+w*k);P=[(X(k**1.7,900),850-(60+640*k**1.6)+16*sin(k*31+d)+10*sin(k*67)) for k in np.linspace(0,1,40)];Q=[(X(k**1.7,560),850+(1100*k**1.7)) for k in np.linspace(1,0,20)];g.poly(P+Q);import cairocffi as C;G=C.LinearGradient(540+d*120,0,540+d*900,0);G.add_color_stop_rgb(0,.70,.77,.88);G.add_color_stop_rgb(1,.95,.97,1);g.c.set_source(G);g.c.fill();g.poly(P,0);g.ink(None,(1,1,1),12)
                for j in range(1,7):
                    k0=j/7;g.poly([(X(k**1.7,900-340*k0),850-(60+640*k**1.6)*(1-k0)+1100*k**1.7*k0+9*sin(k*40+j*2)) for k in np.linspace(0,1,30)],0);g.ink(None,(.60,.69,.84),5,.45)
                for j in range(3):kk=.25+.3*j;y=850-(60+640*kk**1.6);xx=X(kk**1.7,900);g.poly([(xx,y+20),(xx,y-210*kk-60)],0);g.ink(None,(.9,.35,.2),12*kk+4);g.poly([(xx,y-100*kk-30),(xx,y-150*kk-45)],0);g.ink(None,(1,1,1),12*kk+4)
            s=.72+.55*u
            with g.at(540,905+130*u,s,.008*sin(t*30)):
                for x in(-86,86):g.rr(x-26,30,52,72,14);g.ink((.10,.11,.14),None)
                g.rr(-124,-190,248,250,22);g.ink((.98,.62,.10),(.35,.18,.02),6);g.rr(-104,-172,208,110,14);g.ink((.16,.24,.34),(.35,.18,.02),5);g.poly([(-90,-70),(-40,-166),(-10,-166),(-60,-70)]);g.ink((.6,.75,.88),None,a=.4);g.rr(-60,-214,120,24,8);g.ink((.2,.2,.24),None)
                f=.5+.5*sin(t*22);g.circ(-34,-218,15);g.ink((1,.55+.4*f,.1),None);g.circ(34,-218,15);g.ink((1,.95-.4*f,.1),None)
                for x in(-88,88):G=C.RadialGradient(x,-18,2,x,-18,120);G.add_color_stop_rgba(0,1,.97,.8,.95);G.add_color_stop_rgba(.2,1,.95,.7,.45);G.add_color_stop_rgba(1,1,.95,.7,0);g.c.set_source(G);g.c.arc(x,-18,120,0,tau);g.c.fill()
                g.poly([(-190,30),(190,30),(214,128),(-214,128)]);g.ink((.82,.20,.16),(.35,.05,.05),6);g.poly([(-196,56),(196,56)],0);g.ink(None,(1,.8,.2),10)
                for i in range(44):p=(t*2.2+h(i))%1;d=1 if i%2 else -1;g.circ(d*(190+220*p*h(i,1)),110-230*p*h(i,2)+240*p*p,10+30*p*h(i,3));g.ink((1,1,1),None,a=.8*(1-p))
        snowfall(g,t,90,.9,90,11,5,700);sf.flush();return b
    if t<41.25:  # clearing the front door
        u=t-40.2;im=base((.62,.68,.78),(.88,.92,.97));b,sf,g=pen(im);z=1.08+.07*u
        with g.at(540,1000,z):
            g.c.translate(-540-14*u,-1000);lump(g,-200,1300,760,60,5,(.68,.74,.84),(.82,.87,.94),1200);pole(g,900,1050,1.05)
            wires(g,(900,170),(1500,40),(1.05,1.6));wires(g,(900,170),(-200,120),(1.05,.8))
            g.poly([(-120,560),(560,560),(560,1420),(-120,1420)]);g.ink((.30,.24,.24),None)
            for i in range(9):g.poly([(-120,600+i*92),(560,600+i*92)],0);g.ink(None,(.22,.17,.18),6)
            for x in(40,300):g.rr(x,690,170,190,8);g.ink((1,.80,.42),(.16,.12,.13),12);g.poly([(x+85,690),(x+85,880)],0);g.ink(None,(.16,.12,.13),8);g.poly([(x,785),(x+170,785)],0);g.ink(None,(.16,.12,.13),8)
            g.poly([(-160,570),(620,570),(560,500),(-160,430)]);g.ink((.18,.15,.18),None);import cairocffi as C
            P=[(-160,250),(120,240),(380,280),(560,370),(660,480),(672,560),(610,590)]+[(600-i*46,585+18*sin(i*1.9)) for i in range(17)]+[(-160,600)];g.poly(P);g.c.set_source(lin(g,240,610,(0,(1,1,1)),(.6,(.93,.96,1)),(1,(.66,.75,.90))));g.c.fill()
            for i in range(11):x=600-i*62;L=40+70*h(i);g.poly([(x-9,588),(x+9,588),(x,588+L)]);g.ink((.80,.91,1),None,a=.9)
            lump(g,-200,1300,1090,150,8,(.95,.97,1),(.70,.79,.92),1500,f=1.2);lump(g,520,1300,930,130,3,(1,1,1),(.74,.82,.94),1500,f=1.6);lump(g,-200,1300,1320,34,4,(.95,.97,1),(.68,.77,.91));person(g,400,1390,1.62,t,(.16,.42,.80),0,True)
            for i in range(16):p=((t-40.2)*.54+h(i)*.25)%1;g.circ(690+260*p*h(i,1),1240-420*p*h(i,2)+560*p*p,16*(1-p)+4);g.ink((1,1,1),None,a=1-p)
        pops(g,'7 m',540,370,200,t,40.85,[YEL,(1,1,1),(1,1,1)],lw=.04);snowfall(g,t,90,.9,50,12,5,480);sf.flush();return b
    u=t-41.25;im=base((.70,.72,.80),(.93,.94,.97));b,sf,g=pen(im);z=1.+.05*u  # white-out street
    with g.at(540,960,z):
        g.c.translate(-540,-960)
        for i,k in enumerate((.28,.42,.64,1.)):
            a=.30+.62*k;g.poly([(540-560*k-90*k,960+100*k),(540-560*k-90*k,960-420*k),(540-330*k,960-330*k),(540-330*k,960+80*k)]);g.ink((.52,.55,.64),None,a=a*.55);g.poly([(540+330*k,960+80*k),(540+330*k,960-300*k),(540+650*k,960-400*k),(540+650*k,960+100*k)]);g.ink((.55,.57,.66),None,a=a*.55)
            for x in(-1,1):X=540+x*430*k;g.c.save();pole(g,X,980+60*k,.95*k,a);g.c.restore()
            if i:k0=(.28,.42,.64,1.)[i-1];[wires(g,(540+x*430*k0,980+60*k0-840*.95*k0),(540+x*430*k,980+60*k-840*.95*k),(k0,k),a*.8) for x in(-1,1)]
            g.poly([(-100,960+30*k),(1180,960+30*k),(1180,1500),(-100,1500)]);g.ink((.86,.88,.93),None,a=.25)
        for x in(330,770):f=.6+.4*sin(t*7+x);import cairocffi as C;G=C.RadialGradient(x,800,1,x,800,60);G.add_color_stop_rgba(0,1,.25,.2,.95);G.add_color_stop_rgba(1,1,.2,.2,0);g.c.set_source(G);g.c.arc(x,800,60*f+10,0,tau);g.c.fill()
        lump(g,-200,430,1010,120,6,(.98,.99,1),(.78,.84,.93),1960,f=1.5);lump(g,690,1300,970,140,9,(.98,.99,1),(.78,.84,.93),1960,f=1.4);lump(g,-200,1300,1190,16,2,(.94,.96,1),(.70,.77,.89))
        for i in range(9):y=1240+i*22+(t*0);g.c.save();g.c.translate(565-i*13+110*0,y);g.c.scale(1,.45);g.circ((-1)**i*16,0,12+i);g.ink((.70,.77,.88),None);g.c.restore()
        person(g,560-26*u,1235,1.25,t,(.24,.30,.46),.9,umb=True,dir=-1)
    pops(g,'7 m',540,370,200,t,40.85,[YEL,(1,1,1),(1,1,1)],lw=.04,a=1);pops(g,'23 ft',540,550,180,t,41.32,[YEL,YEL]+[(1,1,1)]*4,lw=.04);snowfall(g,t,150,.95,170,13,7,560);sf.flush();return b
_pine={}
def f_tower(t):
    im=base((.66,.76,.90),(.93,.95,.98));b,sf,g=pen(im);k=snap(t,48.35,49.45,2.2);s=math.exp(math.log(235)*(1-k)+math.log(42.5)*k)*(1+.04*max(0,t-49.4));cx=(0.)*(1-k)+(-1.2)*k;gy=1300-10*k
    P=lambda x,y,p=1.:(540+(x-cx)*s*p,gy-y*s*p)
    for i,(d,hh,c0) in enumerate(((.42,30,(.70,.79,.93)),(.55,22,(.56,.66,.85)),(.70,12.5,(.38,.47,.68)))):
        Q=[];ss_=s*d+18
        for x in range(-40,1130,14):w=(x-540)/ss_+i*9;Q.append((x,gy-ss_*(hh*(.55+.45*abs(sin(w*.062*(3-i)+i*1.3)))*.8+(.9*abs((w*1.3)%2-1)*(2.4 if i==2 else .6)))))
        g.poly(Q+[(1130,gy+60),(-40,gy+60)]);g.c.set_source(lin(g,gy-ss_*hh,gy,(0,c0),(1,tuple(.35*v+.62 for v in c0))));g.c.fill()
    # snow wall
    x0,y0=P(5.6,0);x1,y1=P(16,24);E=[(P(7.6-1.6*(1-y/24)**4+.22*sin(y*1.3)+.12*sin(y*3.7),y)) for y in np.linspace(24,0,50)];g.poly([(x1+400,y1)]+E+[(x1+400,y0+20)]);import cairocffi as C;G=C.LinearGradient(P(6,0)[0],0,P(13,0)[0],0);G.add_color_stop_rgb(0,.74,.83,.95);G.add_color_stop_rgb(.35,.93,.96,1);G.add_color_stop_rgb(1,.84,.90,.97);g.c.set_source(G);g.c.fill()
    for i in range(1,24):g.poly([(P(7.5-1.6*(1-i/24)**4+.22*sin(i*1.3)+j*.8,i+.18*sin(j*1.9+i*2))) for j in range(12)],0);g.ink(None,(.62,.72,.88),max(1.5,s*.05),.40 if i%3 else .8)
    g.poly([P(6.9+j*.5,24+.35*sin(j*1.2)+.25) for j in range(24)]+[P(18,23.2),P(7.1,23.1)]);g.ink((1,1,1),None)
    # eight-storey tower
    bx=-7.4;rise=ss(t,48.95,49.55);W0=6.2
    if rise>0:
        for f in range(8):
            q=cl((t-48.85-f*.07)/.28);q=q*q*(3-2*q)
            if q<=0:continue
            w=W0*(1-.052*f);y=f*2.72-(1-q)*1.6;c=g.c;A=lambda x,yy:P(bx+x,y+yy);g.poly([A(-w/2,0),A(w/2,0),A(w/2,2.0),A(-w/2,2.0)]);G=C.LinearGradient(A(-w/2,0)[0],0,A(w/2,0)[0],0);G.add_color_stop_rgba(0,.80,.24,.20,q);G.add_color_stop_rgba(1,.52,.10,.12,q);c.set_source(G);c.fill()
            lit=cl((t-49.45-f*.09)/.12)
            for j in range(5):xx=-w/2+w*(j+.5)/5;g.poly([A(xx-.36,.45),A(xx+.36,.45),A(xx+.36,1.55),A(xx-.36,1.55)]);g.ink(tuple(a*(1-lit)+b_*lit for a,b_ in zip((.36,.10,.12),(1,.86,.50))),(.30,.06,.08),max(1,s*.06),q);
            for j in range(6):xx=-w/2+w*j/5;g.poly([A(xx-.09,0),A(xx+.09,0),A(xx+.09,2),A(xx-.09,2)]);g.ink((.38,.07,.09),None,a=q)
            ov=1.25;R=[A(-w/2-ov,2.25),A(-w/2-ov*.45,2.28),A(-w/2+.2,2.62),A(w/2-.2,2.62),A(w/2+ov*.45,2.28),A(w/2+ov,2.25),A(w/2+ov*.8,1.95),A(-w/2-ov*.8,1.95)];g.poly(R);g.ink((.20,.17,.24),None,a=q);g.poly([A(-w/2-ov-.05,2.30),A(-w/2-ov*.4,2.42),A(-w/2+.1,2.86),A(w/2-.1,2.86),A(w/2+ov*.4,2.42),A(w/2+ov+.05,2.30),A(w/2+ov*.4,2.25),A(-w/2-ov*.4,2.25)]);g.ink((.97,.99,1),(.70,.79,.92),max(1,s*.04),q)
        q=pop(t,49.5,.3);x,y=P(bx,21.9);g.poly([(x-s*1.5*q,y),(x+s*1.5*q,y),(x,y-s*1.5*q)]);g.ink((.97,.99,1),(.7,.79,.92),2);g.poly([(x,y-s*1.2*q),(x,y-s*2.4*q)],0);g.ink(None,(.95,.75,.2),max(3,s*.12))
        for f in range(8):q=pop(t,49.45+f*.09,.25);x,y=P(bx-4.75,f*2.72+1.1);q>0 and (g.circ(x,y,24*q),g.ink((.06,.08,.14),(1,1,1),3),g.text(str(f+1),x,y+11,30*q+.1,sh=0,col=YEL))
    lump(g,-60,1140,gy+6,10,3,(.96,.98,1),(.68,.77,.91));[(g.poly([(x*140-40+60*h(x),gy+70+60*h(x,1)),(x*140+70+60*h(x),gy+66+60*h(x,1))],0),g.ink(None,(.74,.81,.90),4,.7)) for x in range(9)]
    q=ss(t,48.75,49.3)
    if q>0:x,y=P(5.2,0);y2=P(5.2,24*q)[1];g.c.set_dash([18,14]);g.poly([(x,y),(x,y2),(P(7.2,0)[0],y2)],0);g.ink(None,(.10,.42,.90),8);g.c.set_dash([]);n=24*q;xx,yy=P(1.6,17.2);g.text(f'{n:.0f} m',xx,yy,120*cl(q*3)+.1,col=YEL,lw=8);g.text('(78 ft)',xx,yy+64,54*pop(t,49.2,.35)+.1,lw=6)
    x,y=P(0,0);person(g,x,y+4,1.72*s/290,t,(.98,.72,.12),0,umb=True);snowfall(g,t,80,.9,40,15,4,360);sf.flush();return b
