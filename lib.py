from cast import *
import scenes0 as Z
G=hx
COL=dict(r=RED,b=N4,w=PAR,g=G('5f9468'))
# ------------------------------------------------ icons, about 260 units, centred
def ic(k,n,x,y,z=1,t=0):
    c=k.c
    with k.at(x,y,z):
        if n=='crown':Z.crown(k,0,20,.85)
        elif n=='coin':
            for i in range(3):
                for j in range(3-i+1):k.cut([(-150+i*95,100-j*34),(-60+i*95,100-j*34),(-60+i*95,72-j*34),(-150+i*95,72-j*34)],(GOLD,G('c98f35'))[j%2],4)
            k.circ(60,-50,78,GOLD,10);k.circ(60,-50,58,G('c98f35'),0);k.cut([(36,-20),(36,-72),(48,-58),(60,-84),(72,-58),(84,-72),(84,-20)],PAR,3)
        elif n in('book','bible'):
            k.cut([(-130,-90),(110,-100),(130,90),(-110,104)],(G('8b2c2c') if n=='book' else INK),12);k.cut([(-104,82),(118,68),(122,92),(-104,104)],PAR,0);k.rect(-108,-88,16,180,GOLD,0,edge=0)
            if n=='bible':k.rect(-4,-66,16,120,GOLD,2);k.rect(-36,-30,80,16,GOLD,2)
            else:k.rect(-60,-50,130,14,GOLD,0,edge=0);k.rect(-60,-24,96,10,GOLD,0,edge=0)
        elif n=='candle':k.rect(-30,-30,60,140,PAR,8);k.cut([(-80,104),(80,104),(60,130),(-60,130)],GOLD,6);k.rect(-3,-48,6,20,INK,0);Z.flame(k,0,-40,.55,t)
        elif n=='rifle':
            for q in(-.6,.6):
                with k.at(0,0,1,q):k.cut([(-16,150),(20,150),(12,40),(8,-40),(-8,-40),(-8,40)],G('6a4327'),8);k.rect(-5,-150,10,130,G('9aa7ba'),3);k.cut([(-4,-148),(0,-215),(4,-148)],G('dfe6ee'),2);k.rect(-10,20,20,10,GOLD,0)
        elif n=='sword':
            with k.at(0,0,1,.5):k.cut([(-14,60),(-12,-130),(0,-170),(12,-130),(14,60)],G('dfe6ee'),9);k.rect(-62,56,124,20,GOLD,6);k.rect(-11,74,22,64,G('5a3a24'),4);k.circ(0,148,17,GOLD,4)
        elif n=='shield':k.cut([(-110,-110),(110,-110),(104,10),(0,140),(-104,10)],G('7b2f45'),12,smooth=.25);k.cut([(-20,-90),(20,-90),(20,-30),(80,-30),(80,8),(20,8),(20,90),(-20,90),(-20,8),(-80,8),(-80,-30),(-20,-30)],GOLD,4)
        elif n=='castle':
            c_=G('a8493a');[k.cut([(q-46,130),(q-46,-70-hh),(q-26,-70-hh),(q-26,-50-hh),(q-8,-50-hh),(q-8,-70-hh),(q+12,-70-hh),(q+12,-50-hh),(q+28,-50-hh),(q+28,-70-hh),(q+46,-70-hh),(q+46,130)],mix(c_,INK,.12*(q==0)),9) for q,hh in((-100,0),(100,0),(0,60))];k.cut([(-26,130),(-26,70),(0,46),(26,70),(26,130)],INK,0);k.cut([(4,-128),(4,-186),(62,-166),(4,-146)],RED,3)
        elif n=='house':k.rect(-90,-10,180,130,G('b98d5f'),9);k.cut([(-120,0),(0,-120),(120,0)],G('8b3a30'),10);k.rect(-22,40,44,80,G('4b3222'),0);[k.rect(q,20,36,36,G('ffcf7a'),0) for q in(-74,38)]
        elif n in CAST:who(k,n,0,140,.86,t)
        elif n=='amber':[(k.cut([(q[0]-w,q[1]),(q[0]-w*.4,q[1]-w*.8),(q[0]+w*.7,q[1]-w*.6),(q[0]+w,q[1]+w*.2),(q[0]+w*.2,q[1]+w*.8),(q[0]-w*.7,q[1]+w*.6)],cc,9,smooth=.8),k.circ(q[0]-w*.3,q[1]-w*.3,w*.18,G('ffe6a8'))) for q,w,cc in(((-60,40),76,G('d98a26')),((66,56),62,G('e8a53a')),((10,-52),70,G('c9741f')))]
        elif n in('boat','ship'):
            q=6*sin(t*2);k.cut([(-150,40+q),(150,40-q),(104,110),(-104,110)],G('6b4630'),10,smooth=.15);k.rect(-6,-150,12,190,G('4b3222'),4);k.cut([(12,-140),(110,-30),(104,24),(12,20)],PAR,7,smooth=.2);k.cut([(-14,-120),(-90,-20),(-86,22),(-14,20)],(PAR2 if n=='ship' else RED),7,smooth=.2)
            if n=='ship':k.cut([(6,-150),(6,-184),(60,-168)],RED,2)
        elif n=='axe':
            with k.at(0,0,1,.5):k.rect(-11,-130,22,270,G('7a5234'),7);k.cut([(8,-120),(90,-140),(100,-40),(8,-60)],G('b9c3d2'),8,smooth=.5)
        elif n=='grain':
            for q in(-2,-1,0,1,2):
                with k.at(0,120,1,q*.19):k.line([(0,0),(0,-170)],GOLD,6);[k.cut([(0,-90-i*24),(s_*24,-112-i*24),(s_*6,-126-i*24)],GOLD if i%2 else G('c98f35'),3,smooth=.6) for i in range(5) for s_ in(-1,1)]
            k.rect(-40,40,80,20,RED,4)
        elif n=='key':
            with k.at(0,0,1,.7):k.circ(0,-80,56,GOLD,9);k.circ(0,-80,28,N1);k.rect(-11,-30,22,170,GOLD,8);k.rect(8,90,46,18,GOLD,5);k.rect(8,122,34,18,GOLD,5)
        elif n=='tree':k.rect(-16,20,32,110,G('5a3d29'),5);[k.circ(a_,b_,w,mix(G('4e7252'),G('8a9a55'),q),7) for a_,b_,w,q in((-54,0,62,.1),(54,4,60,.3),(0,-60,76,.5))]
        elif n=='sand':k.cut([(-160,110),(-60,20),(0,56),(80,-20),(170,110)],G('d9b878'),9,smooth=.8);[k.circ(-120+i*21,60+30*sin(i),3,G('a8894f')) for i in range(12)]
        elif n=='plough':k.limb([(-140,-60),(-30,50),(90,60)],G('7a5234'),18);k.limb([(-140,-10),(-30,50)],G('7a5234'),14);k.cut([(20,50),(110,56),(60,130),(10,104)],G('9aa7ba'),7);k.circ(120,84,44,G('7a5234'),7);k.circ(120,84,28,N1)
        elif n=='vote':k.rect(-110,-20,220,140,G('6b4630'),11);k.rect(-50,-26,100,12,INK,0);
        elif n=='flag':k.rect(-90,-150,14,290,G('6b4630'),6);q=[14*sin(t*5+i) for i in range(4)];[k.cut([(-76,-140+i*50),(20,-140+i*50+q[1]*.6),(130,-140+i*50+q[2]),(130,-90+i*50+q[2]),(20,-90+i*50+q[1]*.6),(-76,-90+i*50)],(INK,WHT,RED)[i],6 if i==2 else 2) for i in range(3)]
        elif n=='frflag':k.rect(-90,-150,14,290,G('6b4630'),6);q=[12*sin(t*5+i) for i in range(4)];[k.cut([(-76+i*68,-140+q[i]*.7),(-8+i*68,-140+q[i+1]*.7),(-8+i*68,10+q[i+1]*.7),(-76+i*68,10+q[i]*.7)],(N3,WHT,RED)[i],3) for i in range(3)]
        elif n=='flute':
            with k.at(0,0,1,-.5):k.rect(-170,-13,340,26,G('d9c07a'),9,r=8);[k.circ(-60+i*36,0,6,INK) for i in range(6)];k.rect(-110,-16,12,32,G('8a6a3a'),0);k.rect(150,-16,12,32,G('8a6a3a'),0)
        elif n in('scroll','paper'):k.cut([(-90,-120),(94,-112),(86,120),(-96,112)],PAR,11);[k.line([(-62,-76+i*32),(56-14*(i%3),-73+i*32)],mix(INK,PAR,.4),6) for i in range(5)];k.circ(50,92,24,RED,5)
        elif n=='chest':k.rect(-130,-10,260,130,G('6b4630'),11);k.cut([(-136,-6),(-120,-76),(120,-76),(136,-6)],G('805638'),6,smooth=.3);k.rect(-136,-14,272,16,GOLD,3);k.rect(-20,-20,40,48,GOLD,4);k.circ(0,2,7,INK)
        elif n=='wig':k.cut([(-80,110),(-92,-10),(-50,-100),(40,-110),(92,-20),(80,110),(48,60),(40,-10),(-30,-10),(-46,60)],G('e9e6de'),10,smooth=.8);[k.circ(q*70,-20+i*38,24,G('d6d2c8'),4) for i in range(4) for q in(-1,1)]
        elif n=='hat':k.cut([(-150,50),(-70,20),(-60,-80),(60,-80),(70,20),(150,50),(0,80)],G('3a2a20'),11,smooth=.35);k.rect(-64,-10,128,26,RED,0)
        elif n=='watch':k.circ(0,20,96,GOLD,11);k.circ(0,20,78,PAR);k.rect(-14,-112,28,34,GOLD,4);[k.line([(0,20),(sin(a_)*w,20-cos(a_)*w)],INK,7) for a_,w in((t*2,58),(t*.3+1,38))]
        elif n=='loom':k.rect(-130,-120,24,240,G('7a5234'),8);k.rect(106,-120,24,240,G('7a5234'),8);k.rect(-140,-120,280,22,G('7a5234'),6);[k.line([(-96+i*24,-98),(-96+i*24,90)],PAR,4) for i in range(9)];[k.rect(-104,60-i*22,208,18,(RED,N4,GOLD)[i%3],2) for i in range(5)]
        elif n=='potato':[(k.cut([(q-w,p),(q-w*.5,p-w*.7),(q+w*.6,p-w*.62),(q+w,p+w*.1),(q+w*.3,p+w*.66),(q-w*.7,p+w*.55)],G('b98a52'),9,smooth=.95),[k.circ(q+(h(i,w)-.5)*w,p+(h(i,w+1)-.5)*w*.7,4,G('7d5a30')) for i in range(4)]) for q,p,w in((-60,50,78),(62,62,66),(6,-34,70))]
        elif n in('coal','iron'):[k.cut([(q-w,p+w*.4),(q-w*.7,p-w*.5),(q,p-w*.9),(q+w*.8,p-w*.4),(q+w,p+w*.5),(q,p+w*.8)],(mix(INK,N3,.25+.12*i) if n=='coal' else G('98a3b5')),9) for i,(q,p,w) in enumerate(((-66,60,72),(70,66,66),(0,-26,76)))]
        elif n=='gear':
            with k.at(0,0,1,t*.8):[k.at(0,0,1,i*tau/10).__enter__() or k.rect(-20,-132,40,50,G('9aa7ba'),4) or k.c.restore() for i in range(10)];k.circ(0,0,96,G('9aa7ba'),8);k.circ(0,0,38,N1)
        elif n=='medal':k.cut([(-40,-130),(40,-130),(26,-30),(-26,-30)],INK,6);k.rect(-9,-130,18,100,WHT,0,edge=0);k.cut([(-24,-20),(24,-20),(16,24),(84,16),(84,64),(16,56),(24,124),(-24,124),(-16,56),(-84,64),(-84,16),(-16,24)],G('4b5160'),9);
        if n=='vote':q=(t*.8)%1.6;p=-150+130*min(1,q);k.c.save();k.c.rectangle(-60,-220,120,200);k.c.clip();k.rect(-36,p-60,72,90,PAR,4);k.line([(-18,p-20),(-4,p-4),(20,p-40)],RED,8);k.c.restore()
# ------------------------------------------------ stages
def smoke(k,x,y,t,s=1,col=G('8f8a9a'),n=7,v=90,a=.3):
    for i in range(n):q=(t*.35+i/n+h(i,3))%1;k.circ(x+(h(i)-.5)*60*s+q*90*s+14*sin(t+i),y-q*v*3.2*s,(22+70*q)*s,col,a=a*(1-q))
def houses(k,y,sd,cols,z=1,n=15,win=1,gap=170):
    for i in range(n):
        x=-420+i*gap;w=150+40*h(i,sd);hh=(200+170*h(i,sd+1))*z;co=mix(cols[i%len(cols)],INK,.12*h(i,sd+2));k.rect(x,y-hh,w,hh+30,co,8);r=70+60*h(i,sd+3)
        if h(i,sd+4)<.4:k.cut([(x,y-hh),(x,y-hh-r*.5),(x+w*.25,y-hh-r*.5),(x+w*.25,y-hh-r*.9),(x+w*.5,y-hh-r*1.3),(x+w*.75,y-hh-r*.9),(x+w*.75,y-hh-r*.5),(x+w,y-hh-r*.5),(x+w,y-hh)],co,0)
        else:k.cut([(x-12,y-hh+4),(x+w/2,y-hh-r),(x+w+12,y-hh+4)],mix(G('8b3a30'),INK,.3*h(i,sd+5)),6)
        if win:[k.rect(x+18+a_*(w-50)/2,y-hh+26+b*64,26,38,G('ffcf7a') if h(i*9+a_*3+b,sd)<.45 else mix(co,INK,.5),0,edge=0) for a_ in range(3) for b in range(max(1,int((hh-30)//64)))]
def snowf(k,t,n=70,v=.6):snow(k,t,n,v)
SKY=dict(night=(N0,N2),dusk=(G('1a1a33'),G('8a4a40')),dawn=(G('40314e'),G('e08a55')),snow=(G('2a3a5a'),G('8ea2bd')),fire=(G('1a1220'),G('8a3420')))
def stage(k,n,u,sd=0,far=True):
    """draws the set; returns nothing. floor is near y=960"""
    f=sd%7
    if n in SKY:
        with k.lay(.1):
            k.grad(*SKY[n],0,900)
            if n=='night':stars(k,u,60);moon(k,300+1300*h(sd),200+60*h(sd,1),66)
            if n in('dusk','dawn'):x=400+1100*h(sd);k.glow(x,620,900,(1,.5,.2),.5);k.circ(x,630,105,G('ffc987'))
            if n=='fire':k.glow(960,800,1300,(1,.35,.1),.6)
        with k.lay(.3):hills(k,sd+3,670,60,mix(SKY[n][1],INK,.5),11)
        with k.lay(.55):
            if n=='fire':houses(k,800,sd,[G('2a1a22')],.7,win=0);[Z.flame(k,120+i*360+90*h(i,sd),720-70*h(i,sd+1),1.0+.7*h(i,sd+2),u+i) for i in range(6)];[smoke(k,200+i*420,650,u+i*3,1.7,G('2a2028'),6,110,.4) for i in range(5)]
            elif f<4:[pine(k,-200+i*165+70*h(i,sd),800+20*h(i,sd+1),1.4+.8*h(i,sd+2),mix(G('8fa0b4') if n=='snow' else GRN,SKY[n][0],.5),.015*sin(u+i)) for i in range(15)]
            else:houses(k,800,sd,[mix(SKY[n][1],INK,.55)],.55,win=n=='night')
            hills(k,sd+5,815,18,mix(SKY[n][1],INK,.62) if n!='snow' else G('9fb0c6'))
        with k.lay():hills(k,sd+1,935,12,mix(SKY[n][1],INK,.74) if n!='snow' else G('d5deea'))
    elif n in('forest','village','field','sea'):
        nt=n in('forest',)
        with k.lay(.1):
            k.grad(*((N0,N3) if nt else ((G('2d4a78'),G('d9a67a')) if n!='sea' else (N1,G('6d86ad')))),0,900);moon(k,1500,200,60) if nt else k.glow(1500,420,900,(1,.75,.4),.35)
            nt and stars(k,u,60)
            if not nt:[k.cut([(x-120,y),(x-60,y-44),(x+20,y-60),(x+90,y-36),(x+140,y)],WHT,4,smooth=.8,a=.75) for x,y in [((i*520+u*22+h(i,sd)*200)%2500-250,190+110*h(i,sd+1)) for i in range(4)]]
        if n=='sea':
            with k.lay(.3):hills(k,sd,590,26,G('4b6288'));k.rect(-900,600,3800,900,G('2c4e78'),0)
            with k.lay(.6):[k.line([(j*170-300+34*sin(u*.9+i),660+i*42),(j*170-220+34*sin(u*.9+i),660+i*42)],G('7f9fc4'),5,.5) for i in range(6) for j in range(16)]
            with k.lay():hills(k,sd+2,955,16,G('c9a873'))
        else:
            with k.lay(.3):hills(k,sd+3,650,50,mix(G('5f8468'),N2,.5 if nt else .25),11)
            with k.lay(.55):
                if nt:[pine(k,-200+i*140+60*h(i,sd),800,1.6+.8*h(i,sd+2),mix(GRN,N1,.5),.015*sin(u+i)) for i in range(17)]
                elif n=='village':[Z.hut(k,60+i*430+80*h(i,sd),820,.95+.25*h(i,sd+1)) for i in range(5)];[pine(k,250+i*430,800,1.2,mix(GRN,N1,.3)) for i in range(5)]
                else:[k.cut([(-900,700+i*34),(2900,690+i*34+20*h(i)),(2900,740+i*34),(-900,740+i*34)],mix(G('c9a44e'),G('7d8a45'),(i%3)*.4),3) for i in range(5)];ic(k,'tree',300+900*h(sd),640,1.1);ic(k,'house',1500-500*h(sd,1),660,.7)
            with k.lay():hills(k,sd+1,930,14,G('33483f') if nt else G('6d7a45'))
    elif n in('hall','church','palacebg','mirror'):
        ch=n=='church';mi=n in('mirror','palacebg')
        with k.lay(.3):
            k.grad(G('241c30') if not ch else G('1c2136'),G('4a3040') if not ch else G('39415c'))
            for i in range(-1,7):
                x=i*340+60
                if ch:k.cut([(x,760),(x,330),(x+75,170),(x+150,330),(x+150,760)],G('f0b861') if i%2 else G('5f8fd0'),7,edge=.5);[k.line([(x+75,190),(x+75,760)],INK,8),k.line([(x,450),(x+150,450)],INK,8),k.line([(x,610),(x+150,610)],INK,8)]
                elif mi:k.cut([(x,740),(x,300),(x+100,210),(x+200,300),(x+200,740)],G('6f8fb8'),7,smooth=.1);k.cut([(x+20,700),(x+110,300),(x+150,300),(x+60,700)],WHT,0,a=.18,edge=0)
                else:k.rect(x,250,170,330,G('2b4470'),7);k.rect(x+80,250,10,330,GOLD,2);k.rect(x,400,170,10,GOLD,2)
                k.rect(x+230,-300,56,1120,G('5a4a5c') if not mi else GOLD,9)
            k.rect(-900,790,3800,900,G('3a2a30'),0)
        with k.lay(.6):
            [k.cut([(-700+i*260,800),(-570+i*260,800),(-960+i*340,1500),(-1130+i*340,1500)],G('5e4238') if not ch else G('5a607a'),0,edge=0,a=.7) for i in range(12)]
            if not ch:[k.cut([(x-70,-300),(x+70,-300),(x+90+8*sin(u),430),(x-60+8*sin(u),470)],(G('7b2f3a'),N3)[sd%2],11,smooth=.15) for x in(150,1770)]
            for x in(520,1400):k.limb([(x,-300),(x,60)],GOLD,5);k.cut([(x-120,60),(x+120,60),(x+80,96),(x-80,96)],GOLD,7,smooth=.3);[(k.glow(x-90+i*60,26,100,(1,.7,.3),.55),k.cut([(x-96+i*60,60),(x-90+i*60,20+3*sin(u*11+i)),(x-84+i*60,60)],G('ffd98a'),0)) for i in range(4)]
    elif n in('study','office','barracks'):
        with k.lay(.3):
            k.grad(G('231a22'),G('4b3630') if n!='barracks' else G('4a4a52'))
            if n=='barracks':[(k.rect(-300+i*330,330,240,20,BRN,6),[ic(k,'rifle',-180+i*330,520,.62)]) for i in range(8)]
            else:
                [k.rect(-420+i*62,60+r*170+20*h(i,r),44,140-20*h(i,r),(RED,N3,GRN,PAR2,BRN,GOLD)[int(h(i,r+3)*6)],3) for i in range(12) for r in range(4)];[k.rect(-430,206+r*170,770,16,G('3a2418'),5) for r in range(4)]
                k.rect(900,110,330,430,G('2b4470'),10);k.rect(1058,110,14,430,G('4b3424'),3);k.rect(900,310,330,14,G('4b3424'),3)
                if n=='office':k.rect(1420,120,330,230,PAR,9);k.cut([(1450,300),(1500,200),(1580,230),(1650,170),(1710,310)],G('5f9468'),3,smooth=.5)
                else:ic(k,'candle',1560,470,1.);k.rect(1400,570,400,20,BRN,6)
            k.rect(-900,800,3800,900,G('3a2a24'),0)
        with k.lay(.6):k.glow(1100,330,900,(1,.72,.38),.28)
    elif n in('street','city','square','gate'):
        with k.lay(.1):k.grad(N1,G('8a6a72'));stars(k,u,30)
        with k.lay(.35):houses(k,760,sd+4,[N3,G('4a4766')],.9)
        with k.lay(.6):
            if n=='gate':[k.rect(480+i*190,330,58,520,G('d9c9a3'),9) for i in range(6)];k.rect(430,210,1100,130,G('d9c9a3'),12);k.rect(560,140,840,80,G('c9b78e'),8);horse(k,960,150,.42,0,G('4f8a74'))
            elif n=='square':houses(k,810,sd,[G('b98d5f'),G('8b5a50'),G('7a8a8f')],1.05,n=6);houses(k,810,sd+9,[G('b98d5f'),G('8b5a50')],1.,n=16);
            else:houses(k,820,sd,[G('b98d5f'),G('8b5a50'),G('6d7f95'),G('a8a06a')],1.15)
        with k.lay():k.rect(-900,900,3800,900,G('3d3a48'),0);[k.line([(j*150-400+(i%2)*75,930+i*44),(j*150-290+(i%2)*75,930+i*44)],G('565262'),6) for i in range(5) for j in range(18)]
    elif n in('factory','factorybg'):
        with k.lay(.1):k.grad(G('2a2838'),G('a8604a'));k.glow(1300,600,900,(1,.5,.2),.4)
        with k.lay(.4):[(k.rect(100+i*300,300-60*h(i),64,560,G('6b3a34'),8),smoke(k,132+i*300,290-60*h(i),u+i*2,1.3,G('57505e'),7,80,.45)) for i in range(7)]
        with k.lay(.6):[(k.rect(-300+i*380,600,370,260,G('7a463c'),9),k.cut([(-300+i*380,600),(-300+i*380,510),(-115+i*380,600),(-115+i*380,510),(70+i*380,600)],G('5a332e'),6),[k.rect(-270+i*380+j*84,660,52,70,G('ffcf7a'),0) for j in range(4)]) for i in range(7)]
        with k.lay():k.rect(-900,880,3800,900,G('2c2630'),0)
horse=Z.horse
def camera(k,u,d,sd,cx=960,cy=540,z=1.04):
    """slow drift plus one fast move near the middle"""
    m=.42+.2*h(sd,7);q=snap(u,d*m,d*m+.42);t=u/d;typ=sd%5
    x,y,zz,r=((cx+46*(t-.5),cy,z+.07*t+.16*q,.012*sin(u*.7)),(cx-60+120*q+20*t,cy-10*t,z+.10+.04*t,-.012),(cx+70*(.5-t),cy,z+.24-.20*q+.03*t,.01),(cx-30*t,cy+20*(1-q),z+.05*t+.13*q,.02*(1-q)),(cx+80-150*q,cy,z+.11+.05*t,.012*sin(u)))[typ];k.cam=(x,y,zz,r)
def card(k,s,u,a,x=960,y=175,z=110,col=RED,r=-.025,bg=PAR):
    if u<a:return
    k.c.select_font_face('Anton',0,0);k.c.set_font_size(z);w=k.c.text_extents(s)[4];q=min(1,1560/(w+90));e=(1+1.1*(1-ss(u,a,a+.16)))*q
    with k.at(x,y,e,r):k.rect(-w/2-45,-z*.78,w+90,z*1.5,bg,16);k.text(s,0,z*.36,z,col,sh=0)
def acts(m,i,u,sd,n):  # arm poses by mood
    t=u*(2+.5*h(i,sd))+i
    if m=='angry':return dict(L=(2.3+.3*sin(t*4),.3),R=(.5+.3*sin(t*3),1.2),brow=1,mouth=1)
    if m=='sad':return dict(L=(.25,.3),R=(-.25,-.4),brow=-1,look=-.5)
    if m=='happy':return dict(L=(2.4+.25*sin(t*3),.2),R=(-2.3+.25*sin(t*3+1),-.2) if i%2 else (-.4,-.4),brow=-.2,mouth=1)
    return [dict(L=(.35+.12*sin(t),.4),R=(-.5,-.5)),dict(L=(.3,.2),R=(1.0+.35*sin(t*1.7),.8),mouth=1),dict(L=(-.7,-1.),R=(-.4,-.3)),dict(L=(.5,.9),R=(-.6,-.9))][int(h(i,sd+2)*4)]
def f_c(k,u,d,A,sd):
    q=A[0].split(',');bg,P=q[0],q[1:];m=A[1] if len(A)>1 else '';camera(k,u,d,sd);stage(k,bg,u,sd);n=len(P);z=1.32 if n<5 else 1.2;sp=min(330,1350/n)
    with k.lay(.86):
        if n<=4 and bg not in('snow','night'):
            for i in range(5):who(k,P[(i*2+1)%n],170+i*400+60*h(i,sd),935,.92,u+i*1.7,face=(-1,1)[int(h(i,sd+4)*2)],**(dict(L=(.3,.3),R=(-.4,-.4)) if P[(i*2+1)%n]!='dog' and m!='angry' else acts(m,i+7,u,sd,n) if P[(i*2+1)%n]!='dog' else {})) if P[(i*2+1)%n] in('peasant','peasant2','woman','burgher','soldier','spike','worker','worker2','officer1','police','pruss','pruss2','pruss3','student','french3','french2','huguenot') else 0
    with k.lay():
        for i,p in enumerate(P):
            a=.04+i*.07;e=pop(u,a,.3);x=960+(i-(n-1)/2)*sp;y=1010+(i%2)*26;f=1 if x<960 else -1
            if m=='sad' and i%2:f=-f
            if e>0:who(k,p,x,y+(1-e)*260,z,u+i*.8,face=f,**({} if p=='dog' else acts(m,i,u,sd,n)))
    with k.lay(1.5):
        if bg=='snow':snowf(k,u)
        if bg=='fire':[k.circ(h(i)*2000-40,1080-((u*.35+h(i,1))%1)*1100,4,G('ffb45a'),a=.8) for i in range(40)]
def f_p(k,u,d,A,sd):
    n,nm,sub=A[0].split(',',2);m=snap(u,d*.5,d*.5+.4);k.cam=(960+30*(u/d),500,1.02+.10*u/d+.14*m,.01*sin(u));stage(k,A[1],u,sd);L_=sd%2;x=(620 if L_ else 1300);e=pop(u,.02,.35)
    with k.lay():
        k.glow(x,560,700,(1,.75,.4),.25);t=u*2;who(k,n,x,1120+(1-e)*420,2.35,u,face=1 if L_ else -1,L=(.35+.08*sin(t),.5),R=(-.5+.0*t,-.7) if h(sd,3)<.5 else (.7+.2*sin(t),1.4),look=.3*sin(u*.8),mouth=0)
    a=.35;w=1330 if L_ else 590
    if u>a:
        with k.at(w,430,pop(u,a,.32),.02 if L_ else -.02):
            k.rect(-440,-150,880,290,PAR,18);k.c.select_font_face('Anton',0,0);k.c.set_font_size(120);tw=k.c.text_extents(nm)[4];z=min(120,120*800/max(tw,1));k.text(nm,0,20,z,RED,sh=0);k.rect(-330*ss(u,a+.2,a+.5),46,660*ss(u,a+.2,a+.5),7,GOLD,0,edge=0);k.text(sub,0,110,46,INK,'Montserrat',sh=0,a=ss(u,a+.3,a+.6))
def army(k,n,u,y,z,sp,cnt,dr,off=0,gun=1,moving=1,sd=0):
    for i in range(cnt):
        x=(i*sp+dr*u*150*z*moving+off)%(cnt*sp)-(cnt*sp-1920)/2
        def hold(k,fa,fb):
            if n in SPEAR:k.limb([(fb[0]-4,fb[1]+110),(fb[0]+4,fb[1]-330)],G('7a5234'),11);k.cut([(fb[0]-13,fb[1]-325),(fb[0]+4,fb[1]-400),(fb[0]+21,fb[1]-325)],G('c9d2de'),3);i%3==0 and k.cut([(fb[0]+4,fb[1]-318),(fb[0]+92,fb[1]-296+9*sin(u*6+i)),(fb[0]+4,fb[1]-262)],CAST[n].get('trim') or CAST[n].get('cross') or RED,3);return
            k.limb([(fb[0]-6,fb[1]+40),(fb[0]+4,fb[1]-250)],G('6a4327'),12);k.limb([(fb[0]+4,fb[1]-240),(fb[0]+7,fb[1]-325)],G('c9d2de'),6)
        who(k,n,x,y+8*h(i,sd),z,u+i,face=dr,walk=(u*8.5+(i%2)*.2)*moving if moving else None,L=(.35*sin(u*8.5),.1),R=(.35,2.1),hold=hold if gun else None,blinkseed=i)
SPEAR={'lancer','crusader','knightfoot','polman','dukeman'}
GUN={'soldier13','soldier','austrian','french','french2','french3','spike','soldier19','russian','giant','soldier0','swede','merc','officer1'}
def f_w(k,u,d,A,sd):
    n,bg=A[0].split(',');camera(k,u,d,sd);stage(k,bg,u,sd);g=n in GUN or n in SPEAR;dr=1 if sd%2 else -1
    if n=='bluecher':
        with k.lay(.8):army(k,'soldier13',u,930,1.0,190,15,dr,sd=sd)
        with k.lay():horse_rider(k,960+dr*(u/d-.5)*500,1030,1.45,u,'bluecher',G('8a7460'),dr)
    elif n=='wagon':
        with k.lay():
            for i in range(3):
                x=(i*1100+dr*u*230)%3300-600
                with k.at(x,1000,1.25*dr,ky=1.25):
                    horse(k,330,0,.95,u*8+i,(G('5a4034'),G('8a7460'),G('2d2a33'))[i]);k.line([(130,-150),(260,-170)],INK,6);k.cut([(-190,-90),(-210,-250),(-120,-320),(110,-320),(160,-240),(140,-90)],(G('8b2c4c'),N3,G('2f6b52'))[i],12,smooth=.4);k.rect(-110,-280,190,100,G('ffcf7a'),4);k.rect(-200,-330,360,16,GOLD,5)
                    for w in(-120,90):k.circ(w,-52,62,G('4b3222'),7);k.circ(w,-52,46,N2);[k.line([(w,-52),(w+cos(u*3*1+j*pi/3)*52,-52+sin(u*3+j*pi/3)*52)],GOLD,8) for j in range(6)]
    else:
        with k.lay(.62):army(k,n,u,850,.72,140,18,dr,0,g,sd=sd)
        with k.lay(.85):army(k,n,u,935,1.0,200,14,dr,70,g,sd=sd+1)
        with k.lay():army(k,n,u,1050,1.36,275,11,dr,130,g,sd=sd+2)
    with k.lay(1.5):
        if bg=='snow':snowf(k,u,90,1)
        else:[k.circ(h(i)*2100-90,1090-((u*.7+h(i,1))%1)*130,40+70*((u*.7+h(i,1))%1),G('a88a80'),a=.2*(1-((u*.7+h(i,1))%1))) for i in range(12)]
def horse_rider(k,x,y,z,u,n,col,dr=1):
    g=u*9
    with k.at(x,y,dr,ky=1):horse(k,0,0,z,g,col);who(k,n,-22*z,-120*z-9*z*abs(sin(g)),z*.9,u,ride=1,L=(.7,.7),R=(2.2+.15*sin(u*5),.2),mouth=1,hold=lambda k,fa,fb:k.cut([(fb[0]-6,fb[1]),(fb[0]+30,fb[1]-170),(fb[0]+42,fb[1]-172),(fb[0]+10,fb[1])],G('dfe6ee'),4))
def f_b(k,u,d,A,sd):
    a,b=[dict(polking='polman',duke='dukeman').get(q,q) for q in A[0].split(',')];k.cam=(960,540,1.04+.05*u/d+.16*snap(u,d*.5,d*.5+.35),.012*sin(u*2));sh=0
    F=[.35+i*.62 for i in range(int(d/.62))]
    for f in F:
        if 0<=u-f<.3:sh=10*(1-(u-f)/.3)*sin((u-f)*90)
    k.cam=(k.cam[0]+sh,)+k.cam[1:];stage(k,A[1],u,sd);cl_=ss(u,0,d*.55)*150;melee=a not in GUN or b not in GUN
    for ly,y,z,sp,n in((.7,870,.78,125,6),(.88,950,1.04,170,5),(1.,1050,1.36,230,4)):
        with k.lay(ly):
            for sdx,(p,s_) in enumerate(((a,1),(b,-1))):
                for i in range(n):
                    x=960-s_*(250*z-cl_*z+i*sp) -s_*40*h(i,ly*9);t=u*7+i*1.9+sdx
                    if melee:
                        w=.7*sin(t);hold=lambda k,fa,fb:(k.cut([(fb[0]-7,fb[1]),(fb[0]-3,fb[1]-190),(fb[0]+5,fb[1]-205),(fb[0]+9,fb[1])],G('dfe6ee'),4),k.rect(fb[0]-24,fb[1]-8,50,9,GOLD,0,edge=0))
                        who(k,p,x,y,z,u+i,face=s_,walk=t*.8,L=(.8,.9),R=(1.5+w,.6),hold=hold,brow=1,blinkseed=i)
                    else:
                        def hold(k,fa,fb):k.limb([(fb[0]-70,fb[1]+14),(fb[0]+60,fb[1]-4)],G('6a4327'),13);k.limb([(fb[0]+60,fb[1]-4),(fb[0]+190,fb[1]-18)],G('b9c3d2'),7)
                        who(k,p,x,y,z,u+i,face=s_,L=(1.1,.7),R=(.8,1.0),hold=hold,brow=1,blinkseed=i,legs=None or CAST[p].get('legs',BRN))
                        for j,f in enumerate(F):
                            q=u-f-.16*h(i,j)
                            if (i+j+sdx)%2==0 and 0<q<1.5:
                                mx=x+s_*z*235;my=y-z*232
                                if q<.09:k.glow(mx,my,170,(1,.75,.3),1.);k.cut([(mx-20,my),(mx+s_*20,my-26),(mx+s_*80,my),(mx+s_*20,my+26)],G('ffe08a'),0)
                                k.circ(mx+s_*60*q,my-70*q,30+75*q,G('cfc9c6'),a=.5*(1-q/1.5))
    with k.lay(1.4):
        smoke(k,300,1000,u,2.2,G('b9b0b0'),6,60,.22);smoke(k,1500,1010,u+4,2.2,G('b9b0b0'),6,60,.22)
        if A[1]=='snow':snowf(k,u)
def f_t(k,u,d,A,sd):
    bg,a,b=A[0].split(',');w=A[1];m=d*.5;q=snap(u,m-.2,m+.2);k.cam=(960-120+240*q,520,1.12+.05*u/d+.05*sin(pi*q),0);stage(k,bg,u,sd);sw=sd%2
    with k.lay():
        for i,(p,x,f) in enumerate(((a,560,1),(b,1360,-1))):
            on=(u<m)==(i==0);t=u*3+i;who(k,p,x+(1-ss(u,0,.35))*(-300 if i==0 else 300),1080,1.78,u+i,face=f,mouth=on,L=(.35,.4),R=((1.1+.4*sin(t*1.3),1.0) if on else (-.4,-.5)),look=.3,brow=.3*on,walk=u*14 if u<.35 else None)
    a_=d*.42
    if u>a_:
        k.c.select_font_face('Anton',0,0);k.c.set_font_size(100);tw=k.c.text_extents(w)[4]
        with k.at(960,210,pop(u,a_,.3),.02*sin(u*3)):W2=max(tw/2+60,150);k.cut([(-W2,-95),(W2,-95),(W2,70),(70 if sw else -20,70),(130 if sw else -130,150),(-20 if sw else -90,70),(-W2,70)],PAR,16);k.text(w,0,24,100,RED,sh=0)
def f_k(k,u,d,A,sd):
    k.cam=(960,560,1.0+.22*ss(u,0,d)+.08*snap(u,d*.55,d*.55+.4),.012*sin(u));stage(k,'hall' if A[1] in SKY else A[1],u,sd)
    if A[1] in SKY:k.c.set_source_rgba(.02,.03,.10,.55);k.c.paint()
    with k.lay():
        k.cut([(700,960),(1220,960),(1320,1100),(600,1100)],G('6d2226'),12);k.cut([(770,960),(790,330),(850,250),(1070,250),(1130,330),(1150,960)],G('8b2c2c'),16,smooth=.2);k.rect(790,300,340,16,GOLD,4);[k.circ(q,262,22,GOLD,5) for q in(800,1120)]
        who(k,A[0],960,1010,1.75,u,L=(.55,.9),R=(-.45,-.8),brow=.3 if A[1]!='night' else -.7,look=.35*sin(u*.7));k.rect(700,770,110,34,GOLD,8);k.rect(1110,770,110,34,GOLD,8);k.glow(960,520,800,(1,.65,.3),.28)
def f_i(k,u,d,A,sd):
    P=A[0].split(',');camera(k,u,d,sd,960,560,1.0);stage(k,A[1] if len(A)>1 else 'study',u,sd);n=len(P);sp=min(520,1560/n);D=d*.72/n
    with k.lay():
        k.cut([(-900,850),(2800,850),(2900,1500),(-1000,1500)],G('4a2e1e'),14);[k.line([(-900,900+i*60),(2800,900+i*60)],G('38220f'),5,.7) for i in range(4)]
        for i,p in enumerate(P):
            a=.08+i*D
            if u<a:continue
            q=ss(u,a,a+.2);b=abs(sin((u-a-.2)*11))*30*exp(-(u-a-.2)*7) if u>a+.2 else 0;x=960+(i-(n-1)/2)*sp;act=a<=u<a+D
            k.circ(x,860,170*q,INK,a=.0)
            with k.at(x,670-700*(1-q)-b,(1.32 if n<4 else 1.06)+(.12*ss(u,a,a+.3) if act else 0)):k.circ(0,0,190,N1,14);k.circ(0,0,176,mix(N2,(RED,GOLD,N3,GRN)[(i+sd)%4],.35));ic(k,p,0,6,.86,u)
def f_v(k,u,d,A,sd):
    a,ia,b,ib=A[0].split(',');q=snap(u,.05,.4);w=snap(u,d*.42,d*.42+.35);k.cam=(960,540,1+.05*u/d,0);k.c.save();sp=960+260*(1-w)*q-0
    if w>=1:sp=960
    with k.lay():
        k.rect(-300,-200,2600,1500,G('7a2a2c'),0,edge=0);[k.cut([(560,600),(560+1500*cos(z),600+1500*sin(z)),(560+1500*cos(z+.12),600+1500*sin(z+.12))],G('93363a'),0,edge=0) for z in [i*tau/14+u*.1 for i in range(14)]]
        P=[(sp+70,-200),(2400,-200),(2400,1300),(sp-70,1300)]
        with k.at(0,0):k.cut(P,N2,24);k.c.save();k.path(P);k.c.clip();[k.cut([(1400,600),(1400+1500*cos(z),600+1500*sin(z)),(1400+1500*cos(z+.12),600+1500*sin(z+.12))],N3,0,edge=0) for z in [i*tau/14-u*.1 for i in range(14)]];k.c.restore();k.line([(sp+70,-200),(sp-70,1300)],PAR,12)
        for x,t_,i_,a_,s_ in((480,a,ia,.1,-1),(1440,b,ib,d*.42,1)):
            if u<a_:continue
            e=pop(u,a_,.32);on=(u<d*.42)==(s_<0)
            with k.at(x,560,e*(1.75 if on else 1.55),.05*s_*sin(u*1.6)):ic(k,i_,0,0,1,u)
            card(k,t_,u,a_+.12,x,220 if s_<0 else 250,92 if len(t_)<12 else 74,RED if s_<0 else INK,.03*s_)
def f_x(k,u,d,A,sd):
    s=A[0];a,_,b=s.partition('>');v=sd%4;k.cam=(960,540,1+.10*u/d,.015*sin(u))
    with k.lay(.2):
        k.grad(*((N0,N2),(G('241019'),G('6d2226')),(G('2a1c12'),G('7a5a30')),(G('10201f'),G('2f5b57')))[v]);[k.cut([(960,560),(960+1600*cos(q),560+1600*sin(q)),(960+1600*cos(q+.13),560+1600*sin(q+.13))],(N3,RED,GOLD,GRN)[v],0,a=.28,edge=0) for q in [i*tau/14+u*.12 for i in range(14)]]
    with k.lay(.5):
        for i in range(26):
            y=(h(i,sd)*1300+u*(60+110*h(i,1)))%1300-110
            with k.at(h(i,sd+2)*2000-40+30*sin(u+i),y,1,u*(h(i,3)-.5)*3+i):z=10+20*h(i,4);k.cut([(-z,-z*.7),(z,-z),(z*.8,z),(-z*.8,z*.7)],(PAR,PAR2,RED,GOLD)[i%4],4,a=.75)
    with k.lay():
        t=b if b and u>d*.45 else a;a0=(d*.45 if b and u>d*.45 else 0.05);W_=t.split(' ');L_=[t]
        if len(t)>13 and len(W_)>1:
            best=min(range(1,len(W_)),key=lambda i:abs(len(' '.join(W_[:i]))-len(' '.join(W_[i:]))));L_=[' '.join(W_[:best]),' '.join(W_[best:])]
        if u>d*.45 and not b:0
        n=max(map(len,L_));sz=min(250,1480/n*1.65);C0=0
        for li,ln in enumerate(L_):
            k.c.select_font_face('Anton',0,0);k.c.set_font_size(sz);ws=[k.c.text_extents(q)[4]+sz*.15 for q in ln];X=960-sum(ws)/2;yy=560+(li-(len(L_)-1)/2)*sz*1.42
            for i,ch in enumerate(ln):
                e=pop(u,a0+(C0+i)*.028,.28)
                if ch!=' ' and e>0:
                    with k.at(X+ws[i]/2,yy+4*sin(u*2+i),e,.035*sin(i*2.3+sd)):k.rect(-ws[i]/2+3,-sz*.62,ws[i]-6,sz*1.24,(PAR,PAR2)[i%2],13);k.text(ch,0,sz*.41,sz,RED if (i+li)%4==0 else INK,sh=0)
                X+=ws[i]
            C0+=len(ln)
def f_n(k,u,d,A,sd):
    n,l,i_=A[0].split(',');k.cam=(960,540,1.02+.10*u/d+.1*snap(u,d*.5,d*.5+.35),.012*sin(u));stage(k,('night','dusk','dawn')[sd%3],u,sd)
    with k.lay():
        import re
        m=re.fullmatch(r'\d{4}',n);t=str(int(int(n)-90*(1-ss(u,.1,.95)))) if m else n;e=pop(u,.05,.35)
        with k.at(1180,480,e,-.02):k.rect(-560,-230,1120,420,PAR,22);k.c.select_font_face('Anton',0,0);k.c.set_font_size(330);z=min(330,330*980/k.c.text_extents(t)[4]);k.text(t,0,z*.36-20,z,RED,sh=0)
        k.circ(400,520,255*e,N1,18);k.circ(400,520,236*e,mix(N2,GOLD,.25))
        if e>.3:ic(k,i_,400,530,1.35*e,u)
        card(k,l,u,.55,1180,830,80,INK,.015)
def f_d(k,u,d,A,sd):
    P=A[0].split(',');sg=len(A)>1;m=snap(u,d*.45,d*.45+.4);k.cam=(960+(80*m if sg else 0),540+(130*m if sg else -130*m),1.02+.05*u/d+(.38 if sg else .22)*m,.02-.03*m)
    with k.lay(.8):k.grad(G('2c1a11'),G('3a2418'));[k.line([(-900,60+i*120),(2800,66+i*120)],G('22140c'),6,.8) for i in range(10)]
    with k.lay():
        Z.sheet(k,1010,560,1040,1010,PAR2,.05);Z.sheet(k,960,540,1040,1010,PAR,-.015);k.glow(1300,240,1000,(1,.72,.35),.3);t=P[0];k.c.select_font_face('Anton',0,0);k.c.set_font_size(130);z=min(130,130*880/k.c.text_extents(t)[4]);k.text(t,960,210,z,INK,sh=0);k.line([(520,250),(1400,250)],RED,7)
        [Z.wr(k,[(530+j*28,330+i*62+3*sin(j)) for j in range(int(31-10*h(i,sd)))],(u-.15-i*.18)/.7,mix(INK,PAR,.4),9) for i in range(6)];q=ss(u,.5,.64)
        if q>0:
            with k.at(1290,730,2-1*q,-.12):k.text(P[1],0,40,140,RED,sh=0,a=q);k.c.rectangle(-170,-100,340,170);k.c.set_source_rgba(*RED,q);k.c.set_line_width(9);k.c.stroke()
        if sg:
            v=(u-d*.5)/(d*.35);S=Z.sig(sd,560,880,520);k.line([(540,930),(1100,930)],mix(INK,PAR,.5),5);Z.wr(k,S,v,G('1d2a5c'),10)
            if u>d*.45:p=S[int(40*cl(v))];Z.pen(k,p[0],p[1],.62,.95)
            k.circ(1260,900,64*pop(u,d*.86,.2),RED,9)
def f_g(k,u,d,A,sd):
    k.cam=(960-60+120*u/d,540-30*u/d,1.05+.12*u/d,0);stage(k,A[0],u,sd)
    for ly,y,z,n in((.6,850,.6,13),(.8,920,.9,10),(1.,1030,1.35,7)):
        with k.lay(ly):
            for i in range(n):
                x=60+i*1900/n+60*h(i,sd+y);r=.12*(h(i,y)-.5)
                with k.at(x,y,z,r):
                    if h(i,sd+z)<.7:k.rect(-9,-150,18,160,G('5a4334'),6);k.rect(-46,-116,92,17,G('5a4334'),5)
                    else:k.limb([(0,10),(14,-190)],G('5a4334'),11);k.cut([(14,-190),(100,-176+8*sin(u*3+i)),(84,-140),(104,-110+8*sin(u*3+i+1)),(10,-112)],(RED,PAR2)[i%2],5)
                    k.cut([(-90,14),(-40,-16),(40,-18),(95,14)],mix(SKY[A[0]][1],INK,.6) if A[0]!='snow' else G('e6edf5'),4,smooth=.8)
    with k.lay():
        for i in range(5):
            q=(u*.09+i*.2+h(i,sd))%1;x=2100-2300*q;y=300+80*sin(i*2+u)+60*i;w=22*sin(u*9+i);k.path([(x-46,y-w),(x-14,y-6),(x,y+4),(x+14,y-6),(x+46,y-w)],.6,False);k.c.set_source_rgb(*INK);k.c.set_line_width(8);k.c.stroke()
    with k.lay(1.5):snowf(k,u,110,.5) if A[0]=='snow' else snow(k,u,45,.4,G('b9a9a0'),.4)
def f_h(k,u,d,A,sd):
    kd=A[0];bg=A[1] if len(A)>1 else 'dawn';k.cam=(960,540+60*(1-u/d),1.0+.14*u/d,.01*sin(u));stage(k,bg,u,sd);br=G('a8493a') if kd!='palace' else G('e0c56a');br=G('7a5a3c') if kd=='fort' and sd%2 else br
    B=[(-520,190,300),(-330,240,210),(-90,260,300),(170,240,230),(400,190,340)] if kd!='palace' else [(-620,280,170),(-340,260,170),(-130,260,230),(130,260,170),(390,280,170)]
    with k.lay():
        for i,(x,w,hh) in enumerate(B):
            q=pop(u,.08+(i*2%5)*.16,.4)
            if q<=0:continue
            y=960;hh*=1.35;x+=960;t=y-hh*q;co=mix(br,INK,.10*(i%2));k.rect(x,t,w,hh*q+30,co,14)
            if kd in('castle','fort'):
                [k.rect(x+j*w/5+4,t-26,w/10+6,30,co,3) for j in range(5)]
                if i in(0,4,2):k.cut([(x-10,t-24),(x+w/2,t-170),(x+w+10,t-24)],G('4a3038'),8);k.rect(x+w/2-3,t-240,6,74,INK,0);k.cut([(x+w/2+3,t-238),(x+w/2+84,t-218+8*sin(u*6+i)),(x+w/2+3,t-194)],WHT,3)
            if kd=='church':
                if i==2:k.cut([(x-14,t),(x+w/2,t-330),(x+w+14,t)],G('3f5d6d'),10);k.rect(x+w/2-6,t-410,12,90,GOLD,0);k.rect(x+w/2-30,t-385,60,12,GOLD,0)
                else:k.cut([(x-14,t),(x+w/2,t-110),(x+w+14,t)],G('3f5d6d'),8)
            if kd=='palace':
                k.rect(x-8,t-16,w+16,18,WHT,4)
                if i==2:k.cut([(x+10,t-14),(x+40,t-110),(x+w-40,t-110),(x+w-10,t-14)],G('4f8a74'),8,smooth=.7);k.circ(x+w/2,t-128,18,GOLD,4)
            [k.cut([(x+w*(j+.5)/3-17,t+80+r*105),(x+w*(j+.5)/3-17,t+46+r*105),(x+w*(j+.5)/3,t+28+r*105),(x+w*(j+.5)/3+17,t+46+r*105),(x+w*(j+.5)/3+17,t+80+r*105)],G('ffcf7a') if (i+j+r)%3 else INK,0,edge=0) for j in range(3) for r in range(int(hh*q//130))]
            q<.98 and smoke(k,x+w/2,960,u+i,1.4,G('c9b8a0'),5,30,.4)
        kd=='palace' and [k.cut([(200-r*60,970+r*44),(1720+r*60,970+r*44),(1750+r*60,1014+r*44),(170-r*60,1014+r*44)],(G('6d7a45'),G('8a9a55'))[r%2],6) for r in range(4)]
        bg=='fire' and [Z.flame(k,430+i*270,940-60*(i%2),1.2,u+i) for i in range(5)]
def f_s(k,u,d,A,sd):
    camera(k,u,d,sd);stage(k,'sea',u,2)
    with k.lay(.7):[ic(k,'ship',300+i*480+40*u*(1 if i%2 else -.6),690+30*(i%2),.7,u+i) for i in range(4)]
    with k.lay():ic(k,'ship',620+90*u,800,2.1,u);k.rect(-900,1000,3800,500,G('2c4e78'),0);[k.line([(j*190-300+40*sin(u*1.4+i),1020+i*30),(j*190-190+40*sin(u*1.4+i),1020+i*30)],G('9fbcd9'),6,.6) for i in range(2) for j in range(14)]
def f_z(k,u,d,A,sd):
    camera(k,u,d,sd);stage(k,'factory' if A[0]=='factory' else ('dawn','night')[sd%2],u,sd)
    if A[0]=='factory':
        with k.lay():
            [ic(k,'gear',200+i*380,930,1.25+.5*(i%2),u*(1 if i%2 else -1)) for i in range(5)];[who(k,('worker','worker2')[i%2],380+i*380,1050,1.15,u+i,face=(-1)**i,L=(.4,.5),R=(1.6+.8*sin(u*6+i),.4),hold=lambda k,fa,fb:(k.limb([fb,(fb[0]+10,fb[1]-90)],G('7a5234'),10),k.rect(fb[0]-20,fb[1]-120,62,36,G('9aa7ba'),4))) for i in range(4)];[k.circ(560+(h(i)-.5)*500*((u*1.8+h(i,1))%1)+400*(i%2),930-160*sin(pi*((u*1.8+h(i,1))%1)),4,G('ffcf7a')) for i in range(30)]
    else:
        with k.lay():
            k.rect(-900,985,3800,16,G('8b8f9c'),4);[k.rect((i*90-u*760)%3000-500,1000,54,20,G('4b3222'),2) for i in range(33)];x=1240+40*sin(u*.8);b=3*sin(u*30)
            for j in range(3):k.rect(x-1180+j*330-150,700+b,310,230,(G('6d2f35'),N3)[j%2],12);[k.rect(x-1180+j*330-120+q*70,750+b,46,70,G('ffcf7a'),0) for q in range(4)];k.rect(x-1180+j*330-160,686+b,330,20,INK,3)
            k.rect(x-150,760+b,420,150,G('2f5b57'),13,r=30);k.rect(x-170,640+b,170,270,G('24443f'),12);k.rect(x-140,680+b,90,80,G('ffcf7a'),0);k.rect(x+190,640+b,44,130,INK,6);k.cut([(x+176,640+b),(x+250,640+b),(x+236,606+b),(x+190,606+b)],INK,4);k.rect(x+80,720+b,60,46,GOLD,4);k.cut([(x+262,910),(x+340,985),(x+250,985)],RED,6)
            for q in range(4):k.circ(x-110+q*115,935,50,G('8b2c2c'),6);k.circ(x-110+q*115,935,14,GOLD);[k.line([(x-110+q*115,935),(x-110+q*115+cos(u*13+i*pi/3)*44,935+sin(u*13+i*pi/3)*44)],GOLD,5) for i in range(6)]
            for q in range(4):
                for ww in(-60,60):k.circ(x-1180+q*330-0+ww,950,32,INK,3) if q<3 else 0
            for i in range(12):q=(u*.7+i/12)%1;k.circ(x+210-900*q,600-150*q+20*sin(i),34+90*q,G('d5d0d6'),a=.5*(1-q))
def f_m(k,u,d,A,sd):
    lon,lat,w=map(float,A[0].split(','));X={a.split('=')[0]:a.split('=',1)[1] for a in A[1:]};m0=1.55 if w<30 else 1.12 if w<50 else 1.0;q=snap(u,0,.75,2.4);ww=w*(m0*(1-q)+q)*(1-.07*u/d);lo=lon+(-.10*w*(1-q))*(1 if sd%2 else -1)+.012*w*sin(u*.5);r=.06*(1-q)*(1 if sd%2 else -1)+.01*sin(u*.4)
    n='ce' if fits('ce',lon,lat,w*1.18) else 'eu'
    if n=='ce' and not fits('ce',lo,lat,ww*1.08):n='eu'
    m=Map(n,lo,lat,ww,r);m.put(k);k.cam=(960,540,1,0);S=u*1.
    for j,e in enumerate(X.get('R','').split('+') if 'R' in X else []):
        nm,co=e.split(':');a=.55+j*.45;g=snap(u,a,a+.8,2)
        if g<=0:continue
        for R in REG[nm]:
            P=[m.p(*p) for p in R];
            if len(P)<3:continue
            k.c.new_path();[k.c.line_to(*p) for p in P];k.c.close_path();pp=k.c.copy_path();x0=sum(p[0] for p in P)/len(P);y0=sum(p[1] for p in P)/len(P)
            k.c.save();k.c.clip();k.c.arc(x0,y0,2600*g,0,tau);k.c.set_source_rgba(*COL[co],.72);k.c.fill();k.c.set_line_width(5);k.c.set_source_rgba(1,1,1,.10)
            for z in range(-20,60):k.c.move_to(z*46,0);k.c.line_to(z*46-420,1080)
            k.c.stroke();k.c.restore();k.c.append_path(pp);k.c.set_source_rgba(*mix(COL[co],WHT,.65),g);k.c.set_line_width(6);k.c.stroke()
    for j,e in enumerate(X['A'].split('+') if 'A' in X else []):
        p,b=[tuple(map(float,z.split('/'))) for z in e.split('>')];a=d*.28+j*.35;g=ss(u,a,a+1.0);P0,P1=m.p(*p),m.p(*b);L=math.hypot(P1[0]-P0[0],P1[1]-P0[1]);C_=((P0[0]+P1[0])/2,(P0[1]+P1[1])/2-L*.28)
        if g>.03:
            Q=[((1-z)**2*P0[0]+2*z*(1-z)*C_[0]+z*z*P1[0],(1-z)**2*P0[1]+2*z*(1-z)*C_[1]+z*z*P1[1]) for z in np.linspace(0,g,26)];k.line(Q,INK,26);k.line(Q,(WHT,GOLD,PAR2)[j%3],16)
            with k.at(*Q[-1],1,math.atan2(Q[-1][1]-Q[-3][1],Q[-1][0]-Q[-3][0])):k.cut([(-20,-36),(46,0),(-20,36)],(WHT,GOLD,PAR2)[j%3],8)
    for j,e in enumerate(X['P'].split('+') if 'P' in X else []):
        nm,pt=e.split('@');a=.7+j*.4;x,y=m.p(*map(float,pt.split('/')))
        if u<a:continue
        i=((u-a)*.8)%1;k.c.new_path();k.c.arc(x,y,16+90*i,0,tau);k.c.set_source_rgba(*RED,1-i);k.c.set_line_width(7);k.c.stroke()
        with k.at(x,y-380*(1-ss(u,a,a+.18)),.8):k.cut([(0,0),(-44,-86),(-30,-140),(30,-140),(44,-86)],RED,10,smooth=.5);k.circ(0,-98,20,WHT)
        k.c.select_font_face('Anton',0,0);k.c.set_font_size(62);tw=k.c.text_extents(nm)[4];rgt=x<1480
        with k.at(x+(60 if rgt else -60),y-70,pop(u,a+.1,.25)):k.rect(0 if rgt else -tw-40,-46,tw+40,84,PAR,10);k.text(nm,20 if rgt else -tw-20,22,62,INK,al=0,sh=0)
    if 'Y' in X:
        with k.at(250,170,pop(u,.1,.3),-.04):k.rect(-185,-95,370,180,PAR,16);k.text(X['Y'],0,62,150,RED,sh=0)
def f_chap(k,u,d,A,sd):
    n,t=A;k.cam=(960,540,1+.05*u/d,0)
    with k.lay(.3):k.grad(N0,G('3a2430'));stars(k,u,60)
    with k.lay(.6):hills(k,sd,860,50,N1);[pine(k,-100+i*170,900,1.6,mix(GRN,N0,.7)) for i in range(13)]
    with k.lay():
        q=snap(u,.05,.55);[k.cut([(960+s_*(1100*q),-300),(960+s_*2400,-300),(960+s_*2400,1400),(960+s_*(1100*q)+s_*40*sin(3*q),1400)],G('6d2226'),24) for s_ in(-1,1)]
        Z.crown(k,960,250-500*(1-ss(u,.3,.6)),.55);k.text('KAPITEL '+n,960,480,96,GOLD,sp=10,a=ss(u,.35,.6))
        k.c.select_font_face('Anton',0,0);k.c.set_font_size(120);z=min(120,120*1450/k.c.text_extents(t)[4]);tw=min(1450,k.c.text_extents(t)[4])
        with k.at(960,640,pop(u,.55,.32),-.012):k.rect(-tw/2-60,-105,tw+120,200,PAR,20);k.text(t,0,z*.36,z,RED,sh=0)
FN={k[2:]:v for k,v in globals().items() if k.startswith('f_')}
