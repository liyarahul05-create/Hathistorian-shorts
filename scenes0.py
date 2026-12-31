from kit import *
LAND=REG['prus']
def desk(k):
    k.cut([(-900,560),(2800,560),(2800,1800),(-900,1800)],hx('3a2418'),0,edge=.3);[k.line([(-900,620+i*95),(2800,610+i*97)],hx('2c1a11'),5,.8) for i in range(9)]
def sheet(k,x,y,w,hh,col=PAR,r=0):
    with k.at(x,y,1,r):k.cut([(-w/2,-hh/2),(w/2-4,-hh/2+5),(w/2,hh/2),(-w/2+6,hh/2-4)],col,16)
def wr(k,P,q,col,w):  # draw-on line
    n=max(2,int(len(P)*cl(q)));q>0 and k.line(P[:n],col,w,smooth=1)
def sig(seed,x,y,w,n=40):return [(x+w*i/n,y+(sin(i*(.75+.4*h(seed))+seed)*22+sin(i*1.9+seed*2)*14)*(1-.45*i/n)) for i in range(n+1)]
def pen(k,x,y,r=.62,z=1):
    with k.at(x,y,z,r):
        k.cut([(0,0),(-13,-46),(13,-46)],hx('d9c07a'),6);k.rect(-15,-330,30,286,hx('1a1f30'),8,r=12);k.rect(-15,-110,30,12,GOLD,0);k.cut([(-52,-120),(-20,-168),(30,-166),(64,-110),(58,-40),(26,-52),(-10,-70)],SK_,8,smooth=.8);k.cut([(18,-160),(190,-250),(250,-120),(66,-60)],hx('4a5340'),8,smooth=.3);k.rect(44,-166,16,100,GOLD,0,edge=0)
def s0(k,u,d):  # night office, paper, date stamp
    k.cam=(960+30*u/d,540-20*u/d,1.0+.16*snap(u,0,.7)+.10*u/d,-.03+.03*u/d);
    with k.lay(.3):
        k.grad(N0,N1);k.rect(420,-60,460,420,hx('22365c'),0);[k.rect(420+i*230-6,-60,12,420,hx('4b3424'),5) for i in(0,1,2)];k.rect(410,350,480,18,hx('4b3424'),6)
        for i in range(60):yy=(h(i)*420+u*(50+60*h(i,1)))%410-60;k.circ(430+h(i,2)*440,yy,2+3*h(i,3),WHT,a=.8)
        k.cut([(300,-200),(440,-200),(420,200),(360,420),(290,430)],hx('5d2422'),12,smooth=.3);k.cut([(870,-200),(1010,-200),(1020,430),(940,420),(890,200)],hx('5d2422'),12,smooth=.3);k.rect(1260,-40,430,600,hx('33231a'),14);[k.rect(1290+(i%9)*42,-10+(i//9)*190+h(i)*24,34,160-h(i)*24,(RED,N3,GRN,PAR2,BRN)[i%5],3) for i in range(27)]
    with k.lay(.8):desk(k)
    with k.lay():
        k.cut([(1480,690),(1660,690),(1640,730),(1500,730)],GOLD,10);k.rect(1562,440,16,255,GOLD,6);k.cut([(1470,470),(1510,360),(1630,360),(1670,470)],hx('2f6b52'),10);k.glow(1570,490,800,(1,.72,.35),.55)
        sheet(k,900,700,760,560,PAR2,.05);sheet(k,860,690,760,580,PAR,-.03)
        with k.at(860,690,1,-.03):
            k.text('GESETZ NR. 46',0,-170,86,INK,a=ss(u,.15,.5),sh=0);k.line([(-300,-140),(300,-140)],RED,6,ss(u,.3,.7));[wr(k,[(-300+j*20,-90+i*42) for j in range(int(30-9*h(i)))],(u-.4-i*.22)/.8,mix(INK,PAR,.35),7) for i in range(6)]
        a=.55;q=ss(u,a,a+.16)
        if u>a:
            with k.at(1190,850,2.2-1.2*q,-.13):k.text('25. FEBRUAR 1947',0,20,74,RED,sh=0,a=q);k.c.rectangle(-270,-62,540,110);k.c.set_source_rgba(*RED,q);k.c.set_line_width(7);k.c.stroke()
        if u>d-2.2:
            z=ss(u,d-1.9,d-.2);k.c.new_path();x=520+z*690;k.line([(520,700-20*z),(x,610+170*z)],RED,26*min(1,z*4))
def s1(k,u,d):  # no battle, no uprising, only signatures
    b=d*.24,d*.46
    if u<b[1]:
        w=u<b[0];k.cam=(960,540,1.05+.12*(u if w else u-b[0]),.02 if w else -.02)
        with k.lay(.2):k.grad(hx('1c1730') if w else N1,hx('57303a') if w else hx('4c3a4d'))
        with k.lay(.6):hills(k,3,720,40,N2)
        with k.lay():
            if w:
                for i in range(9):
                    x=330+i*160;k.limb([(x,980),(x+(60 if i%2 else -60),380)],hx('8b5b38'),17);k.cut([(x+(60 if i%2 else -60)-20,385),(x+(60 if i%2 else -60),290),(x+(60 if i%2 else -60)+20,385)],hx('b9c3d2'),6)
                k.cut([(700,560),(1220,560),(1180,860),(960,960),(740,860)],N3,14,smooth=.3);k.rect(930,590,60,330,PAR,0);k.rect(740,690,440,56,PAR,0)
            else:
                for i in range(7):puppet(k,300+i*215,1010+20*(i%2),1.25,u+i,coat=(BRN,N3,GRN,hx('74424a'))[i%4],hat=(None,'fur',None)[i%3],L=(2.7+.2*sin(u*8+i),.2),R=(-.4,-.3),brow=1,mouth=1,blinkseed=i,beard=(None,hx('4b3222'))[i%2]);x=300+i*215-98;flame(k,x-0,590+20*(i%2),.35,u+i)
        a=.42*b[0] if w else b[0]+.4*(b[1]-b[0]);q=ss(u,a,a+.13);r=ss(u,a+.1,a+.23)
        if q>0:k.line([(480,180),(480+960*q,180+720*q)],RED,46)
        if r>0:k.line([(1440,180),(1440-960*r,180+720*r)],RED,46)
    else:
        v=u-b[1];k.cam=(900+110*v/(d-b[1]),560,1.45+.1*v,-.05)
        with k.lay(.8):k.grad(hx('2c1a11'),hx('3a2418'))
        with k.lay():
            sheet(k,960,620,1500,900,PAR,.01);k.glow(1300,300,1000,(1,.72,.35),.28);n=4;D=(d-b[1]-.2)/n
            for i in range(n):
                x,y=430+(i%2)*570,520+(i//2)*200;k.line([(x-20,y+44),(x+440,y+44)],mix(INK,PAR,.5),4);wr(k,sig(i*3+1,x,y,390),(v-i*D)/(D*.8),hx('1d2a5c'),8)
            i=min(n-1,int(v/D));P=sig(i*3+1,430+(i%2)*570,520+(i//2)*200,390);p=P[min(40,int(41*cl((v-i*D)/(D*.8))))];pen(k,p[0],p[1])
def s2(k,u,d):  # the name, then the rip
    a=d*.42;k.cam=(960,540,.90+.12*ss(u,a,a+.2)+.03*u,0)
    with k.lay(.2):k.grad(N0,N2);[k.cut([(960,540),(960+1500*cos(q),540+1500*sin(q)),(960+1500*cos(q+.13),540+1500*sin(q+.13))],N2,0,a=.55,edge=0) for q in [i*tau/14+u*.12 for i in range(14)]]
    with k.lay():
        k.glow(960,540,900,(.9,.6,.25),.35*ss(u,a,a+.3));g=70*snap(u,d-.75,d-.45)
        for i,ch in enumerate('PREUSSEN'):
            q=pop(u,a+i*.03,.3);x=960-3.5*192+i*192;up=-g if i<4 else g
            if q>0:
                with k.at(x+up,540+abs(up)*.2,q,.05*sin(i*2.3)+up*.0012):k.rect(-86,-170,172,340,(PAR,PAR2)[i%2],16);k.text(ch,0,92,236,RED if i%3==0 else INK,sh=0)
def s3(k,u,d):  # night map, years run back, dive to the Baltic
    q=snap(u,d*.38,d*.72,2.6);m=Map('eu' if q<.5 else 'pr',12+(19.9-12)*q+.15*sin(u*.6),51+(54.9-51)*q,exp(math.log(38)*(1-q)+math.log(7.2)*q)*(1-.03*u/d),.10*(1-q)-.03*sin(u*.5));m.put(k);k.cam=(960,540,1,0)
    y=int(1947-717*ss(u,.15,d*.62));w=pop(u,.05,.3)
    with k.at(330,190,w,-.04):k.rect(-215,-105,430,200,PAR,16);k.text(str(y),0,68,170,RED,sh=0)
    v=u-d*.74
    if v>0:
        x,yy=m.p(19.7,55.25);k.text('OSTSEE',x,yy-60,120,hx('cfe0f5'),a=ss(v,0,.3),sp=26)
        X,Y=m.p(20.4,54.55)
        for i in range(3):r=((v*.9+i/3)%1);k.c.arc(X,Y,30+190*r,0,tau);k.c.set_source_rgba(*RED,1-r);k.c.set_line_width(9);k.c.stroke()
        with k.at(X,Y-420*(1-ss(v,0,.2)),1):k.cut([(0,0),(-44,-86),(-30,-140),(30,-140),(44,-86)],RED,10,smooth=.5);k.circ(0,-98,20,WHT)
def shore(k,u,fire=False,dawn=0):
    with k.lay(.1):k.grad(N0,mix(N3,hx('b0705a'),dawn));stars(k,u);moon(k,1520,210,74)
    with k.lay(.3):hills(k,5,560,40,N2,12);k.rect(-900,600,3700,300,hx('1f3d63'),0);[k.line([(j*150-60+30*sin(u+i),630+i*32),(j*150+20+30*sin(u+i),630+i*32)],N4,4,.5) for i in range(5) for j in range(15)]
    with k.lay(.55):[pine(k,-150+i*170+60*h(i),760+30*h(i,1),1.5+.7*h(i,2),mix(GRN,N1,.55),.015*sin(u*1.2+i)) for i in range(14) if not 4<i<9];hills(k,8,770,18,mix(GRN,N1,.45))
LOOKS=[dict(coat=hx('8a5a3c'),trim=RED,hat='fur',beard=hx('7a4b2b')),dict(coat=hx('b98d4f'),trim=hx('5a2f2a'),hat='band',skirt=1,hair=hx('c89a4e')),dict(coat=GRN,trim=GOLD,hair=hx('a9702f'),beard=hx('a9702f')),dict(coat=hx('7a3f46'),trim=PAR,skirt=.8,hat='band',hair=hx('6b3d22')),dict(coat=N3,trim=PAR2,hat='fur',beard=hx('d8d2c4'),hair=hx('d8d2c4'))]
def hut(k,x,y,z):
    with k.at(x,y,z):k.rect(-120,-120,240,130,hx('6b4a33'),8);[k.line([(-120,-100+i*28),(120,-100+i*28)],hx('4d3323'),4) for i in range(4)];k.rect(-30,-86,60,96,hx('ffb95a'),0);k.cut([(-168,-108),(0,-262),(168,-108)],hx('a8894f'),10);[k.line([(i*24,-240+abs(i)*22),(i*27,-112)],hx('7d6336'),4) for i in range(-5,6)];k.glow(0,-40,190,(1,.6,.25),.5)
def s4(k,u,d):  # the first Prussians turn towards us
    k.cam=(960-60*(1-u/d),540,1.02+.10*u/d+.25*snap(u,d*.5,d*.62),0);shore(k,u)
    with k.lay(.8):hut(k,250,850,1.25);hut(k,1690,860,1.15)
    with k.lay():
        hills(k,2,905,14,hx('33483f'));tn=d*.42
        for i,l in enumerate(LOOKS):
            f=ss(u,tn+i*.05,tn+.25+i*.05);puppet(k,460+i*250,985+(i%2)*28,1.28,u+i*.7,face=-1 if f<.5 else 1,look=0,L=(.3+.1*sin(u*2+i),.35),R=(-.5,-.5),blinkseed=i,brow=.4*f,**l)
        snow(k,u,50,.5)
    a=d*.6
    if u>a:
        with k.at(960,190,pop(u,a,.3),-.03):k.rect(-470,-88,940,170,PAR,16);k.text('KEINE DEUTSCHEN',0,52,138,RED,sh=0)
def idol(k,x,y,z,s):
    with k.at(x,y,z):
        k.cut([(-50,0),(-56,-300),(-30,-345),(30,-345),(56,-300),(50,0)],hx('74502f'),10,smooth=.3);k.cut([(-34,-300),(34,-300),(40,-225),(0,-180),(-40,-225)],hx('8f6840'),5,smooth=.4);[k.rect(q*18-10,-272,20,9,INK,0) for q in(-1,1)];k.cut([(-6,-262),(6,-262),(11,-228),(-11,-228)],hx('5d3e24'),0)
        if s==0:k.cut([(8,-160),(-24,-96),(0,-98),(-12,-36),(28,-110),(4,-108)],GOLD,3)
        if s==1:k.circ(0,-100,30,GOLD,3);[k.line([(cos(i*pi/4)*38,-100+sin(i*pi/4)*38),(cos(i*pi/4)*52,-100+sin(i*pi/4)*52)],GOLD,7) for i in range(8)]
        if s==2:k.cut([(0,-160),(28,-100),(0,-36),(-28,-100)],hx('7fa36b'),3,smooth=.5);k.line([(0,-150),(0,-40)],hx('4c6b41'),5)
def s5(k,u,d):  # language and gods: the sacred oak
    k.cam=(700+520*ss(u,.1,d),560,1.12+.10*sin(pi*u/d),0)
    with k.lay(.1):k.grad(N0,hx('2c2c4e'));stars(k,u);moon(k,380,190,60)
    with k.lay(.5):[pine(k,-200+i*150,790,1.7+.7*h(i,4),mix(GRN,N1,.6),.02*sin(u+i)) for i in range(17)]
    with k.lay(.9):
        k.cut([(860,900),(900,560),(780,380),(850,400),(930,500),(955,330),(1005,330),(1010,500),(1110,390),(1160,410),(1040,560),(1080,900)],hx('5a3d29'),12,smooth=.4)
        for i in range(34):q=i/26*tau if i<26 else i;R_=1 if i<26 else .35;k.cut([(970+cos(q)*330*R_*(.4+.6*h(i))+cos(w)*105,270+sin(q)*175*R_*(.4+.6*h(i))+sin(w)*80+5*sin(u*1.6+i)) for w in np.linspace(0,tau,9)[:-1]],mix(hx('4e7252'),hx('8a9a55'),h(i,3)*.6),8,smooth=1)
    with k.lay():
        hills(k,4,905,12,hx('2f4339'));[idol(k,x,930,1.05*pop(u,d*.62+i*.13,.35),i) for i,x in enumerate((1190,1370,1550)) if u>d*.62];flame(k,760,960,1.15,u);[k.limb([(700+i*40,972),(800-i*30,950)],BRN,20) for i in range(3)]
        for i,x in enumerate((420,570,1010)):puppet(k,x,985,1.22,u+i,face=1 if x<760 else -1,L=(.6+.5*sin(u*3+i),.8),R=(-.6-.3*sin(u*2.4+i),-.7),mouth=1,blinkseed=i+3,**LOOKS[(i*2)%5])
        for i in range(6):
            v=u-d*.28-i*.16
            if 0<v<1.6:k.text(('ā','š','ū','ž','ē','ķ')[i],520+i*70+20*sin(v*4+i),560-v*130,110,(PAR,GOLD)[i%2],'DejaVu Serif',a=ss(v,0,.2)*(1-ss(v,1.1,1.6)))
        for i in range(24):v=(u*.6+h(i))%1;k.circ(760+(h(i,1)-.5)*160+50*sin(u*3+i),900-v*620,4*(1-v)+1,hx('ffb45a'),a=1-v)
def horse(k,x,y,z,g,col,cloth=None,cross=None):
    b=9*abs(sin(g))
    with k.at(x,y-b,z,.03*sin(g)):
        for i,(hx_,ph) in enumerate(((-96,0),(-72,1.2),(92,2.6),(116,3.6))):a=.62*sin(g+ph);kx=hx_+sin(a)*66;ky_=-118+cos(a)*62;kn=.8*max(0,cos(g+ph));k.limb([(hx_,-124),(kx,ky_),(kx+sin(a-kn)*62,ky_+cos(a-kn)*58)],mix(col,INK,.3 if i%2 else .05),23)
        k.cut([(-150,-190),(-172,-150),(-196+10*sin(g),-60),(-164,-66),(-136,-140)],mix(col,INK,.5),4,smooth=.6);k.cut([(-150,-205),(-60,-222),(60,-214),(140,-226),(146,-130),(60,-104),(-90,-104),(-152,-126)],col,8,smooth=.7);k.cut([(84,-196),(150,-330),(186,-366),(194,-334),(262,-284),(256,-256),(200,-262),(164,-150)],col,7,smooth=.45);k.cut([(84,-216),(136,-330),(176,-362),(150,-290),(112,-200)],mix(col,INK,.5),3,smooth=.5);k.circ(200,-314,6,INK);k.pin(-104,-128,5);k.pin(104,-128,5)
        if cloth:
            k.cut([(-150,-214),(70,-222),(84,-90+6*sin(g)),(-40,-76),(-162,-86+6*sin(g+1))],cloth,6,smooth=.2)
            if cross:k.rect(-62,-196,20,104,cross,0,edge=0);k.rect(-96,-160,88,20,cross,0,edge=0)
def rider(k,x,y,z,g,t,col,cloth,cross,flag=True):
    horse(k,x,y,z,g,col,cloth,cross)
    def hold(k,fa,fb):
        k.limb([(fb[0],fb[1]+110),(fb[0]+20,fb[1]-330)],hx('8b5b38'),13)
        if flag:q=lambda i:14*sin(t*7+i);k.cut([(fb[0]+18,fb[1]-320),(fb[0]-70,fb[1]-322+q(0)),(fb[0]-170,fb[1]-300+q(1)),(fb[0]-120,fb[1]-265+q(1)),(fb[0]-176,fb[1]-222+q(2)),(fb[0]-70,fb[1]-226+q(.5)),(fb[0]+12,fb[1]-222)],WHT,6);k.rect(fb[0]-66,fb[1]-312+q(.3),16,82,INK,0,edge=0);k.rect(fb[0]-100,fb[1]-280+q(.3),82,16,INK,0,edge=0)
    puppet(k,x-20*z,y-112*z-9*z*abs(sin(g)),z*.92,t,ride=1,coat=WHT,cross=INK,hat='great',cloak=WHT,legs=hx('76839a'),L=(.7,.7),R=(.55,.9),hold=hold,hair=None)
def s6(k,u,d):  # knights come
    k.cam=(960+90*(u/d-.5),540,1.05+.2*snap(u,d*.42,d*.55)+.04*u,.015*sin(u))
    with k.lay(.1):k.grad(hx('1a1a33'),hx('8a4a40'));k.glow(1500,640,900,(1,.45,.2),.5);k.circ(1500,650,120,hx('f2a35e'))
    with k.lay(.3):hills(k,7,650,60,hx('3a2c48'),11)
    with k.lay(.5):
        for i in range(16):x=(i*150-u*70)%2400-200;k.limb([(x,760),(x+8,520-30*h(i))],hx('2a2138'),9);k.cut([(x+8,522-30*h(i)),(x-50,535-30*h(i)+6*sin(u*7+i)),(x+8,562-30*h(i))],WHT if i%3 else RED,0)
        hills(k,9,755,22,hx('2a2138'))
    with k.lay(.8):
        for i in range(7):x=(i*330-u*0+260*u*.35)%2300-200;puppet(k,x,900,1.0,u+i,walk=u*7+i,coat=hx('5b657a'),cloak=hx('8792a8'),hat='helm',L=(.3,.5),R=(-.2,.9),legs=hx('3b4356'),beard=(None,BRN)[i%2],blinkseed=i,brow=1)
    with k.lay():
        hills(k,6,945,10,hx('221a2c'))
        for i in range(3):rider(k,-330+i*560+300*ss(u,0,d)+(0 if i else 0),1010+(i%2)*24,1.32,u*8.5+i*1.7,u+i,(hx('5a4034'),hx('2d2a33'),hx('8a7460'))[i],WHT,INK)
    with k.lay(1.6):
        for i in range(18):v=(u*.9+h(i))%1;k.circ(h(i,1)*2100-90-v*260,1090-v*150,30+90*v,hx('6d5560'),a=.32*(1-v))
        snow(k,u,60,1.6,hx('ffcf9a'),.6)
def poly_on(k,m,q,col,a=1):
    for r in LAND:
        P=[m.p(*p) for p in r[::max(1,len(r)//260)]];k.c.new_path();[k.c.line_to(*p) for p in P];k.c.close_path();pp=k.c.copy_path()
        k.c.save();k.c.clip();X,Y=m.p(18.9,53.8);k.c.arc(X,Y,max(1,1900*q),0,tau);k.c.set_source_rgba(*col,.72*a);k.c.fill();k.c.restore();k.c.append_path(pp);k.c.set_source_rgba(*mix(col,WHT,.6),a);k.c.set_line_width(6);k.c.set_dash([]);k.c.stroke()
def s7(k,u,d):  # conquest on the map, people turn to ash, the name stays
    a=d*.36
    if u<a:
        m=Map('pr',20.4,54.35,8.2-1.2*u,.05*sin(u));m.put(k);k.cam=(960,540,1,0);poly_on(k,m,snap(u,.05,a*.95,2.),RED)
        for i,(p,q) in enumerate((((18.3,53.1),(19.5,53.9)),((18.5,53.3),(20.6,54.2)),((18.7,53.6),(21.4,54.7)))):
            e=ss(u,.1+i*.16,.75+i*.16);A,B=m.p(*p),m.p(*q);C_=((A[0]+B[0])/2,(A[1]+B[1])/2-150);f=lambda w:tuple((1-w)**2*x+2*w*(1-w)*y+w*w*z for x,y,z in zip(A,C_,B));P=[f(w*e) for w in np.linspace(0,1,20)]
            if e>.03:
                k.line(P,INK,26);k.line(P,WHT,17);dx,dy=P[-1][0]-P[-3][0],P[-1][1]-P[-3][1];n=math.hypot(dx,dy)+1e-6
                with k.at(*P[-1],1,math.atan2(dy,dx)):k.cut([(-20,-36),(44,0),(-20,36)],WHT,8)
    else:
        v=u-a;D=d-a;k.cam=(960,540,1.02+.10*v/D,0);b=D*.12;c_=D*.62
        with k.lay(.1):k.grad(N0,hx('33283c'))
        with k.lay(.5):hills(k,8,770,18,hx('2a2438'));[pine(k,-150+i*180,800,1.6,hx('241f33')) for i in range(13)]
        with k.lay():
            hills(k,2,905,14,hx('231d2d'))
            for i,l in enumerate(LOOKS):
                f=ss(v,b+i*.12,b+.55+i*.12)
                if f<.98:
                    k.c.push_group();puppet(k,460+i*250,985,1.28,.4+i,L=(.3,.3),R=(-.4,-.4),brow=-1,blinkseed=i,**l);k.c.pop_group_to_source();k.c.paint_with_alpha(1-f)
                for j in range(16):
                    w=v-b-i*.12-h(j,i)*.35
                    if 0<w<1.5:
                        with k.at(460+i*250+(h(j,1)-.5)*110+w*w*170+w*60,900-h(j,2)*330-w*120,1-w*.55,w*6+j):s_=17*h(j,3)+9;k.cut([(-s_,-s_*.6),(s_,-s_),(s_*.8,s_),(-s_*.7,s_*.7)],(l['coat'],PAR,SK_)[j%3],3,a=1-w/1.5)
            if v>c_:
                q=1+1.1*(1-ss(v,c_,c_+.18))
                with k.at(960,520,q,-.02):k.rect(-520,-150,1040,290,PAR,20);k.text('PRUSSEN',0,92,250,RED,sh=0,sp=8)
def crown(k,x,y,z,r=0):
    with k.at(x,y,z,r):k.cut([(-150,40),(-176,-90),(-96,-30),(-62,-140),(0,-40),(62,-140),(96,-30),(176,-90),(150,40)],GOLD,14,smooth=0);k.rect(-156,30,312,44,hx('b9822c'),8);[k.circ(q,-(142 if abs(q)==62 else 92)+0,15,RED,4) for q in(-176,-62,62,176)];[k.circ(-110+i*55,52,11,(RED,N4)[i%2],3) for i in range(5)]
def s8(k,u,d):  # crown on the stolen name; Europe looks on
    a=d*.45;hit=a+.22;q=u-hit;sh=(9*sin(u*70)*exp(-q*7)) if q>0 else 0;k.cam=(960+sh,540,1.0+.05*u/d+.16*snap(u,d*.6,d*.8),0)
    with k.lay(.15):k.grad(hx('1a1428'),hx('4a2430'));[k.cut([(960+i*260-60,-300),(960+i*260+60,-300),(960+i*330+90,1300),(960+i*330-90,1300)],hx('6d2b2e'),12,a=.8) for i in(-3,-2,2,3)]
    with k.lay():
        k.glow(960,470,900,(1,.65,.25),.45*ss(u,a,a+.4));k.rect(-900,800,3700,900,hx('2a1c28'),0);k.cut([(620,700),(1300,700),(1400,1300),(520,1300)],hx('8b2c2c'),12)
        with k.at(960,560,1,0):k.rect(-430,-120,860,230,PAR,18);k.text('PREUSSEN' if u>d*.28 else 'PRUSSEN',0,74,200,INK if u<=d*.28 or u>d*.28+.12 else RED,sh=0,sp=4)
        if u>a-.1:crown(k,960,378-620*(1-ss(u,a-.1,hit)),1.35)
        cr=[(1,hx('3b5a8c'),'tri',None),(2,hx('8b7a4a'),'mitre',hx('d8d2c4')),(3,hx('4f6b4a'),'fur',BRN)]
        for i,(s_,co,ha,be) in enumerate(cr+cr):
            sd=-1 if i<3 else 1;x=960+sd*(560+ (i%3)*185)+(sd*46*ss(q,0,.35) if q>0 else 0);tr=5*sin(u*42+i) if q>.3 else 0;puppet(k,x+tr,1010+(i%2)*26,1.15,u+i,face=-sd,coat=mix(co,(N3,RED)[i%2],.35 if i>2 else 0),trim=GOLD,hat=ha if i<3 else ('tri','fur','wig')[i%3],beard=be if i<3 else None,cloak=mix(co,INK,.3),L=(.3+(1.9 if q>0 else 0)*ss(q,0,.25),.9),R=(-.3,-.4),brow=-1 if q>0 else .3,mouth=q>0 and i%2,blinkseed=i)
        if 0<q<1:[k.circ(960+cos(i*tau/20)*(200+700*q),430+sin(i*tau/20)*(100+380*q),9*(1-q),GOLD,a=1-q) for i in range(20)]
def s9(k,u,d):  # flute by night, war at dawn
    b=d*.45;q=snap(u,b-.15,b+.2)
    def flute(k):
        k.cam=(960-40*u/d,540,1.12+.05*u,0)
        with k.lay(.2):k.grad(hx('16142c'),hx('3d2b3c'));[k.rect(130+i*480,60,250,560,hx('2b4470'),0) or k.rect(247+i*480,60,14,560,GOLD,4) or k.rect(130+i*480,330,250,12,GOLD,4) for i in range(4)];stars(k,u,0)
        with k.lay(.7):
            k.rect(-900,800,3700,900,hx('4a2f2a'),0);[k.cut([(-300+i*260,800),(-170+i*260,800),(-420+i*330,1300),(-590+i*330,1300)],hx('5e3d33'),0,edge=0) for i in range(9)];k.limb([(960,-300),(960,90)],GOLD,7);k.cut([(700,90),(1220,90),(1130,150),(790,150)],GOLD,10,smooth=.4)
            for i in range(6):k.rect(722+i*90,36,18,56,PAR,3);k.glow(731+i*90,20,130,(1,.7,.3),.6);k.cut([(724+i*90,36),(731+i*90,4+3*sin(u*12+i)),(738+i*90,36)],hx('ffd98a'),0,smooth=.6)
        with k.lay():
            k.rect(500,700,220,16,BRN,6);k.limb([(610,710),(610,985)],BRN,14);k.cut([(520,560),(700,560),(712,704),(508,704)],PAR,8);[k.line([(536,590+i*24),(686,590+i*24)],INK,2.5) for i in range(5)]
            def fl(k,fa,fb):k.limb([(2,-262),(150,-250+6*sin(u*4))],hx('d9c07a'),12);[k.circ(50+i*18,-258+i*1.5,3,INK) for i in range(5)]
            puppet(k,940+14*sin(u*2.2),1000,1.72,u,coat=hx('2b4f8c'),trim=RED,hat='wig',L=(1.75+.05*sin(u*8),1.1),R=(1.5,.75),hold=fl,legs=PAR2,look=.3,blinkseed=2,face=-1)
            for i in range(9):
                v=(u*.7+i/9)%1;x=760-v*560;y=520-v*230+50*sin(v*7+i);z=1-v*.3
                with k.at(x,y,z,.2*sin(v*9)):k.circ(0,0,19,GOLD,5,a=1-v);k.line([(17,0),(17,-78),(46,-60)],GOLD,8,1-v)
    def war(k):
        v=u-b;k.cam=(960+60*v,540,1.06+.06*v,.01*sin(v*6))
        with k.lay(.1):k.grad(hx('40314e'),hx('e08a55'));k.glow(1250,560,900,(1,.55,.2),.6);k.circ(1250,560,110,hx('ffd08a'))
        with k.lay(.35):hills(k,11,660,50,hx('6d4a5a'),11);[k.circ(300+i*330+30*v,600-((v*.7+h(i))%1)*170,50+60*((v*.7+h(i))%1),hx('b9a0a0'),a=.45*(1-((v*.7+h(i))%1))) for i in range(6)]
        def row(n,y,z,sp,s_,co):
            for i in range(n):
                x=(i*sp+v*190*z+s_)%(n*sp)-240
                def gun(k,fa,fb):k.limb([(fb[0]-6,fb[1]+30),(fb[0]+4,fb[1]-250)],hx('6a4327'),12);k.limb([(fb[0]+4,fb[1]-240),(fb[0]+7,fb[1]-325)],hx('c9d2de'),6)
                puppet(k,x,y,z,v+i,walk=v*9+(i%2)*.15,coat=co,trim=WHT,hat='tri',L=(.35*sin(v*9),.1),R=(.35,2.1),hold=gun,legs=PAR2,blinkseed=i+s_,hair=hx('d9d3c6'))
        with k.lay(.6):row(17,820,.72,150,0,hx('283a60'))
        with k.lay(.85):row(13,915,.98,200,60,hx('2c4470'))
        with k.lay():hills(k,6,960,10,hx('3c2f3a'));row(10,1040,1.32,262,120,hx('2f4f8a'))
        with k.lay(1.5):[k.circ(h(i)*2100-90-(v*300+h(i,2)*200)%400,1080-((v+h(i,1))%1)*130,40+70*((v+h(i,1))%1),hx('a88a80'),a=.3*(1-((v+h(i,1))%1))) for i in range(16)]
    if q<.999:flute(k)
    if q>0:
        k2=K();war(k2)
        if q>=.999:k.b[:]=k2.b
        else:k.sf.flush();k.b[...,:3]=torn(k.b[...,:3],k2.b[...,:3],q,5,-.3);k.sf.mark_dirty()
QM=True
def s10(k,u,d):  # four silhouettes, one pen
    k.cam=(960,560,1.0+.08*u/d+.55*snap(u,d*.45,d*.7),0)
    with k.lay(.3):
        k.grad(N0,hx('26304a'));k.cut([(840,-300),(1080,-300),(1640,900),(280,900)],hx('e8c987'),0,a=.17,edge=0);k.limb([(960,-300),(960,40)],INK,8);k.cut([(850,100),(900,30),(1020,30),(1070,100)],hx('2f6b52'),10);k.glow(960,120,620,(1,.8,.45),.6)
    with k.lay(.8):
        for i in range(4):x=390+i*380;puppet(k,x,960,1.5,u*.6+i,coat=mix(hx('2a3040'),N1,.3),hat='officer',skin=mix(SK_,N1,.55),L=(.35,.5),R=(-.35,-.5),blinkseed=i,brow=.6,hair=hx('241d1c'))
    with k.lay():
        k.cut([(120,790),(1800,790),(2100,1500),(-180,1500)],hx('4a2e1e'),16);sheet(k,960,880,430,150,PAR,0);[k.line([(790,840+i*24),(1120-60*(i%2),840+i*24)],mix(INK,PAR,.4),4) for i in range(4)];pen(k,985+8*sin(u*3),898+3*sin(u*5),.55,.62)
        if QM and u>d*.5:k.text('?',960,560,420,RED,a=ss(u,d*.5,d*.6),sh=14)
def s11(k,u,d):  # not a king: a cry for help rides through the night
    a=d*.40;b=d*.80
    if u<a:
        k.cam=(960,540,1.05+.06*u,0)
        with k.lay(.2):k.grad(hx('16142c'),hx('4a2430'))
        with k.lay():k.rect(-900,860,3700,900,hx('2a1c28'),0);k.cut([(740,900),(760,330),(830,250),(1090,250),(1160,330),(1180,900)],hx('8b2c2c'),16,smooth=.2);k.rect(700,640,520,46,GOLD,8);k.rect(800,690,320,200,hx('6d2226'),8);f=ss(u,a*.35,a*.75);crown(k,960,560+300*f*f,1.05,1.9*f);k.glow(960,500,600,(1,.6,.25),.35*(1-f))
        return
    v=u-a;k.cam=(960,540,1.04+.05*v+.08*snap(u,b-.2,b),.012*sin(v*9))
    with k.lay(.08):k.grad(N0,hx('26386a'));stars(k,u);moon(k,1440,230,96)
    with k.lay(.3):hills(k,12,690,60,N2,11)
    sp=(u-a)*900
    with k.lay(.6):[pine(k,(i*170-sp*.55)%2700-300,850,2.0+.8*h(i),mix(GRN,N0,.65)) for i in range(16)]
    with k.lay():
        hills(k,13,930,8,hx('1c2a3a'));[k.line([((i*260-sp)%2600-300,960+40*h(i)),((i*260-sp)%2600-190,960+40*h(i))],N3,7,.6) for i in range(10)];g=v*13;x=900-120*(1-ss(v,0,.6));horse(k,x,1000,1.62,g,hx('5a3a2c'))
        def let(k,fa,fb):
            with k.at(fb[0]+14,fb[1]-22,1,.3+.08*sin(g)):k.rect(-60,-38,120,76,PAR,7);k.line([(-58,-36),(0,8),(58,-36)],PAR2,5);k.circ(0,8,15,RED,3)
        puppet(k,x-26,1000-182-14*abs(sin(g)),1.40,u,ride=1,coat=hx('74424a'),trim=PAR2,cloak=RED,hat=None,L=(.9,.9),R=(1.9,.5),hold=let,brow=-1,mouth=1,legs=BRN,look=.4)
    with k.lay(1.7):[pine(k,(i*1900-sp*1.7)%3800-900,1330,3.0,INK) for i in range(0)]
    if u>b:
        q=1+1.2*(1-ss(u,b,b+.17))
        with k.at(440,190,q*.62,-.04):k.rect(-560,-150,1120,280,PAR,20);k.text('DER HILFERUF',0,72,205,RED,sh=0)
