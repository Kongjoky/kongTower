from themes2 import *
import themes
W_='#ffffff'
def circ(r,n=24,sx=1,sy=1,a0=0,a1=2*pi): return [(r*sx*math.cos(a0+(a1-a0)*i/n),r*sy*math.sin(a0+(a1-a0)*i/n)) for i in range(n)]
def gearpts(r,n=10,d=.2):
    P=[]
    for i in range(n):
        a=i*2*pi/n;w=pi/n
        for q,k in((a-w*.62,1),(a-w*.42,1+d),(a+w*.42,1+d),(a+w*.62,1)):P.append((r*k*math.cos(q),r*k*math.sin(q)))
    return P
def palmtree(rnd,c1='#3aa84a',c2='#55c054',nut='#7a4a26'):
    def palm(b):
        b.tube([(0,0,0),(.1,0,.8),(.35,0,1.6),(.75,0,2.4)],.15,mat('#a9774a',.8),[1.3,1,.85,.7])
        for i in range(8):t=.15+i*.11;b.tor((.03+.62*t*t+.03,0,.1+t*2.25),.135-.05*t,.035,mat('#8a5c36',.8),rot=(0,.15+t*.4,0),seg=14)
        for i in range(9):
            a=i*2*pi/9
            for k in range(1,9):t=k/9;b.ball((.75+1.15*t*math.cos(a),1.15*t*math.sin(a),2.45+.42*math.sin(t*2.7)-.42*t),.25*(1-t)+.07,mat([c1,c2][i%2],.55),(.62,1,.14),seg=8,rot=(0,-.7+t*1.9,a))
        for a in(0,2,4):b.ball((.75+.16*math.cos(a),.16*math.sin(a),2.32),.11,mat(nut,.5))
    return T(palm)
def dots(cs,r=.05,e=4,z=-.1):
    def d(c):
        def f(b): b.ball((0,0,z),r,mat(c,.4,e),seg=8)
        return T(f)
    return [d(c) for c in cs]
def rocks(rnd,c,n=4,sm=9):
    def f(b):
        for i in range(n):b.ball((rnd.uniform(-.35,.35),rnd.uniform(-.3,.3),.18),rnd.uniform(.25,.45),mat(c,.85),(1,1,.8),seg=sm)
    return T(f)
def crystal(c,e=.7):
    def f(b):
        for i,(a,h) in enumerate(((0,1.0),(.5,.62),(-.55,.7),(.28,.45))):x=.2*math.sin(a*2);y=.1*(i-1);b.cyl((x,y,h/2),.16,h,mat(c,.1,e),r2=.12,rot=(.1,a*.7,0),seg=6,bev=0);b.cyl((x+math.sin(a*.7)*(h/2+.1),y,h/2+math.cos(a*.7)*(h/2+.1)),.12,.2,mat(c,.1,e),r2=0,rot=(.1,a*.7,0),seg=6,bev=0)
    return T(f)
# ───────── 21 해적 바다
def pirate(rnd):
    ground('#27aebf',.07,.3);WD=mat('#a8693a',.7,noise=.12);WL=mat('#d39a5c',.7);DK=mat('#6a3f22',.7);GD=mat('#ffc62e',.22,.12,metal=.35);IR=mat('#3c4258',.35,metal=.4);RD='#e8384c'
    def isle(k):
        def f(b): b.ball((0,0,-.3),1.0,mat('#f6dc9c',.9,noise=.06),(1.5*k,1.1*k,.32),seg=24);b.tor((0,0,-.13),1.02*k,.05,mat('#d8fbf6',.5,.1),sc=(1.52,1.14,.4),seg=40)
        return T(f)
    def ship(b):
        b.ball((0,0,.62),1.0,WD,(2.0,.82,.72),seg=30);b.cube((0,0,1.08),(3.3,1.35,.3),WL,bev=.12);b.cube((-1.35,0,1.45),(1.0,1.3,.75),WD,bev=.08);b.cube((-1.35,0,1.88),(1.2,1.45,.14),DK,bev=.05);b.tube([(1.6,0,1.15),(2.5,0,1.65)],.07,DK)
        for i in range(4):x=-.75+i*.62;b.cyl((x,-.74,.78),.15,.12,GD,rot=(pi/2,0,0),seg=18);b.cyl((x,-.85,.78),.1,.3,IR,rot=(pi/2,0,0),seg=14)
        for i in range(2):b.cube((-1.55+i*.42,-.67,1.5),(.26,.06,.3),mat('#ffe27a',.4,1.6),bev=.03)
        for x,h,w in((-.35,3.4,1.0),(.95,2.7,.78)):
            b.cyl((x,0,1.1+h/2),.075,h,DK,seg=14);b.ball((x+.14,0,1.15+h*.55),1.0,mat('#fff8ea',.75),(.2,w*.95,h*.27),seg=24);b.tube([(x,-w,1.1+h*.83),(x,w,1.1+h*.83)],.05,DK);b.tube([(x,-w,1.1+h*.28),(x,w,1.1+h*.28)],.05,DK)
        b.flat([(0,0),(.75,.1),(0,.5)],0,.03,mat(RD,.5),rot=(pi/2,0,0),loc=(-.35,0,4.35));b.ball((-.35,0,4.52),.09,GD)
        b.ball((2.0,0,.95),.2,GD)
    def chest(b):
        b.cube((0,0,.3),(1.05,.7,.55),WD,bev=.04);b.cyl((0,.18,.78),.36,1.05,WD,rot=(0,pi/2,0),seg=24,bev=.03);b.cube((0,-.05,.6),(.98,.6,.1),DK)
        for x in(-.42,.42):b.cube((x,0,.3),(.1,.74,.58),GD,bev=.02);b.tor((x,.18,.78),.36,.05,GD,rot=(0,pi/2,0),seg=24)
        b.cube((0,-.37,.46),(.2,.06,.24),GD,bev=.03)
        for i in range(12):b.ball((rnd.uniform(-.4,.4),rnd.uniform(-.28,.02),.66+rnd.random()*.08),.1,GD,(1,1,.5),seg=12)
        for x,c in((-.2,'#ff4a7a'),(.24,'#4ad0ff')):b.ball((x,-.2,.75),.1,mat(c,.1,.5),seg=6)
    def barrel(b):
        b.cyl((0,0,.22),.3,.44,WD,r2=.39,seg=20,bev=.01);b.cyl((0,0,.66),.39,.44,WD,r2=.3,seg=20,bev=.01);b.cyl((0,0,.88),.26,.03,WL,seg=20,bev=0)
        for z,r in((.12,.335),(.44,.395),(.76,.335)):b.tor((0,0,z),r,.03,IR,seg=24)
    def cannon(b):
        b.cyl((0,-.1,.55),.24,1.2,IR,r2=.18,rot=(pi/2+.18,0,0),seg=22);b.tor((0,-.68,.64),.17,.06,IR,rot=(pi/2+.18,0,0),seg=20);b.ball((0,.52,.45),.23,IR);b.cube((0,.12,.3),(.5,.8,.26),WD)
        for s in(-1,1):b.cyl((s*.36,.1,.28),.28,.1,DK,rot=(0,pi/2,0),seg=18);b.cyl((s*.42,.1,.28),.08,.06,GD,rot=(0,pi/2,0),seg=12)
        for x,y in((.75,-.2),(.95,.08),(.72,.22)):b.ball((x,y,.16),.16,IR,seg=16)
        b.ball((.82,.02,.4),.16,IR,seg=16)
    def flag(b):
        b.cyl((0,0,1.1),.05,2.2,DK,seg=10);k=mat('#1f2036',.7);b.flat([(0,0),(.5,.07),(1.05,0),(1.05,.72),(.5,.79),(0,.72)],0,.04,k,rot=(pi/2,0,0),loc=(.03,0,1.42));w=mat(W_,.5);b.ball((.54,-.05,1.86),.17,w,(1,.3,.95),seg=16);b.cube((.54,-.05,1.7),(.17,.06,.1),w,bev=.02)
        for s in(-1,1):b.ball((.54+s*.065,-.1,1.86),.042,k,(1,.4,1),seg=8);b.tube([(.54-s*.24,-.04,1.55),(.54+s*.24,-.04,1.67)],.025,w)
        b.ball((0,0,2.24),.08,GD)
    def helm(b):
        z=.75;b.tor((0,0,z),.5,.07,WL,rot=(pi/2-.25,0,0),seg=30);b.ball((0,0,z),.14,GD)
        for i in range(8):a=i*pi/4;c,s=math.cos(a),math.sin(a);b.tube([(.08*c,-.02*s,z+.08*s),(.72*c,-.17*s,z+.7*s)],.04,WL);b.ball((.74*c,-.18*s,z+.72*s),.065,DK,seg=10)
        b.cyl((0,.12,.35),.12,.7,DK,seg=14)
    def anchor(b):
        b.tube([(0,0,.2),(0,0,1.25)],.075,IR);b.tor((0,0,1.38),.14,.05,IR,rot=(pi/2,0,0),seg=20);b.cube((0,0,1.08),(.6,.11,.11),IR);b.tube([(-.58,0,.55),(-.42,0,.25),(0,0,.12),(.42,0,.25),(.58,0,.55)],.075,IR,[.7,1,1.2,1,.7])
        for s in(-1,1):b.cyl((s*.6,0,.62),.15,.22,IR,r2=0,seg=4,bev=0)
        b.tube([(0,0,1.45),(.35,-.1,1.2),(.5,-.2,.6),(.75,-.25,.1),(1.05,-.2,.08)],.035,mat('#e8c58a',.8))
    def fish(c):
        def f(b): b.flat(star(.38,.5),0,.12,mat(c,.7),loc=(0,0,.02),bev=.06);[b.ball((.17*math.cos(a),.17*math.sin(a),.12),.03,mat('#fff2d8',.5),seg=8) for a in np.linspace(pi/2,pi/2+2*pi,6)[:-1]]
        return T(f)
    def tent(b):
        m=mat('#ff7a8a',.4);s=mat('#ffd0d4',.5);P=[(0,0,-.2),(.05,0,.6),(-.15,0,1.2),(.1,0,1.65),(.42,0,1.6),(.42,0,1.35)];b.tube(P,.24,m,[1.3,1.1,.85,.6,.38,.2]);[b.ball((-.2+.02*i-.05*(i%3),-.14+.015*i,.15+.27*i),.1-.014*i,s,(.6,1,1),seg=12) for i in range(5)]
    def wave(b): b.tube([(-.4,0,-.12),(-.2,.08,-.1),(0,0,-.12),(.2,.08,-.1),(.4,0,-.12)],.035,mat('#c8f6f4',.4,.2),[.2,1,1,1,.2])
    def coin(b): b.cyl((0,0,-.09),.1,.04,GD,seg=14,bev=.01)
    PM=palmtree(rnd);IS=[isle(1),isle(.75)];SH=T(ship);CH=T(chest);BR=T(barrel);CN=T(cannon);FL=T(flag);HE=T(helm);AN=T(anchor);FI=[fish('#ff8a4a'),fish('#ff6aa0')];TE=T(tent);WV=T(wave);CO=T(coin);S=[]
    def grp(x,y,s,items):
        inst(IS[0],x,y,0,s);[inst(m,x+dx,y+dy,0,q,r) for m,dx,dy,q,r in items];S.append((x,y,1.6*s))
    inst(SH,-6.6,9.0,0,1.05,.25);S.append((-6.6,9.0,2.7));inst(SH,8.8,2.2,0,.95,-.5);S.append((8.8,2.2,2.3))
    grp(6.4,9.6,1.7,[(PM,-.9,.3,1.25,.4),(CH,.6,-.3,1.25,-.3),(PM,1.4,.6,1.0,2.6)]);grp(-8.2,1.2,1.55,[(PM,-.7,.4,1.2,-.2),(BR,.7,-.4,1.0,0),(BR,1.3,.1,1.0,.4),(FL,.1,.5,1.1,.1)]);grp(-8.4,-5.0,1.3,[(CN,0,0,1.15,.5)]);grp(8.4,-5.0,1.35,[(CH,-.2,0,1.2,.3),(PM,.9,.6,.95,0)]);grp(.8,9.9,1.2,[(FL,-.4,.1,1.2,-.1),(BR,.6,-.1,.95,0)])
    scatter(rnd,[(HE,1.1,.6,1),(AN,1.05,.7,1.1),(TE,1.1,.5,1.3),(BR,.95,.4,1.5),(CN,.9,.8,.8),(FL,1.0,.6,.8),(CH,.95,.65,1)],70,mind=.6,seen=S);scatter(rnd,[(m,.9,.35,1) for m in FI]+[(WV,1.2,.4,3)],120,seen=S);scatter(rnd,[(CO,1.2,.08,1),(WV,.7,.25,1.4)],200,seen=S,clear=(4.3,6.4))
    light('#fff2d0',3.3,'#c8f0ff',.9)
    return dict(edge=mat('#7a4a28',.7),road=mat('#d9a566',.7,noise=.08),tiles=['#ffe9b8','#f7d792','#fff5da','#a5e6de'],small=[BR,FI[0],FI[1],CH,rocks(rnd,'#9aa4b0')])
# ───────── 22 벚꽃 마을
def blossom(rnd):
    ground('#a4d47a',.12,.85);PK=['#ffb3d1','#ff9ac4','#ffd0e4'];TR=mat('#7a5240',.8);ST=mat('#b8b4b8',.8,noise=.08);RF=mat('#4a5272',.6);WH=mat('#fff6e8',.7);RD=mat('#e8504e',.5);GL=mat('#ffdf8a',.4,2.2)
    def tree(k):
        def f(b):
            b.tube([(0,0,0),(.08,0,.55),(-.05,.02,1.1),(.1,0,1.5)],.17,TR,[1.5,1,.85,.6]);b.tube([(0,0,.95),(.4,-.05,1.35),(.65,-.05,1.6)],.09,TR,[1,.8,.5]);b.tube([(0,0,1.0),(-.45,.05,1.4),(-.65,.05,1.65)],.09,TR,[1,.8,.5])
            for i in range(13):a=i*2.4;r=.72*math.sqrt((i%7+.6)/7);b.ball((r*1.15*math.cos(a),r*.85*math.sin(a),1.75+.42*math.sin(i*1.7)+.25*(1-r)),rnd.uniform(.34,.5)*k,mat(PK[i%3],.85),(1,1,.85),seg=16)
        return T(f)
    def roof(b,z,w,d,h):
        n=9;P=[];me=bpy.data.meshes.new('r')
        for s in(-1,1):
            for i in range(n+1):
                t=i/n;y=s*(d/2)*t;zz=z+h*(1-t)**1.7+.06*t**3*4*h*.3
                P+= [(-w/2*(1+.05*t),y,zz+.1*abs(1)*t*t),(w/2*(1+.05*t),y,zz+.1*t*t)]
        F=[]
        for q in range(2):
            o=q*(n+1)*2
            for i in range(n):k=o+i*2;F.append((k,k+1,k+3,k+2))
        me.from_pydata(P,[],F);o=bpy.data.objects.new('r',me);bpy.context.collection.objects.link(o);m=o.modifiers.new('s','SOLIDIFY');m.thickness=.12;b.add(o,RF)
        b.tube([(-w/2,0,z+h+.02),(0,0,z+h-.03),(w/2,0,z+h+.02)],.1,RF)
        for i in range(int(w/.26)+1):
            x=-w/2+.05+i*.26
            for s in(-1,1):b.tube([(x,s*d*.03,z+h*.95),(x,s*d*.25,z+h*.36),(x,s*d*.5,z+.12*h+.08)],.035,mat('#5d6688',.6))
    def house(b):
        b.cube((0,0,.12),(3.0,1.9,.24),ST);b.cube((0,0,.85),(2.4,1.3,1.25),WH,bev=.03)
        for x in(-1.2,-.4,.4,1.2):b.cyl((x,-.68,.85),.07,1.25,TR,seg=12,bev=0)
        for x in(-.8,.8):
            b.cube((x,-.67,.85),(.6,.05,.75),mat('#ffeec0',.5,.7),bev=.01);[b.cube((x-.2+.2*i,-.7,.85),(.03,.04,.75),TR,bev=0) for i in range(3)];[b.cube((x,-.7,.6+.25*i),(.6,.04,.03),TR,bev=0) for i in range(3)]
        b.cube((0,-.67,.75),(.55,.06,1.0),TR,bev=.02);roof(b,1.45,3.4,2.5,.75)
        for s in(-1,1):b.tube([(s*1.5,-1.0,1.55),(s*1.5,-1.0,1.35)],.015,TR);b.ball((s*1.5,-1.0,1.2),.16,mat('#ff7a6a',.4,1.6),(1,1,1.15),seg=14)
    def pagoda(b):
        b.cyl((0,0,.12),1.05,.24,ST,seg=8)
        for i in range(3):
            z=.24+i*1.0;r=.72-.13*i;b.cyl((0,0,z+.35),r,.7,WH,seg=8,bev=.02);[b.cyl((r*math.cos(a),r*math.sin(a),z+.35),.05,.7,RD,seg=8,bev=0) for a in np.linspace(0,2*pi,9)[:-1]];b.cyl((0,0,z+.82),r+.5,.34,RF,r2=r*.55,seg=8,bev=.03);b.tor((0,0,z+.68),r+.47,.05,mat('#5d6688',.6),seg=8)
        b.cyl((0,0,3.45),.05,.6,mat('#ffcf3a',.25,.2,metal=.35),seg=10);[b.ball((0,0,3.3+.17*i),.13-.03*i,mat('#ffcf3a',.25,.2,metal=.35),seg=12) for i in range(3)]
    def lamp(b): b.cyl((0,0,.08),.3,.16,ST,seg=6);b.cyl((0,0,.4),.12,.5,ST,seg=10);b.cyl((0,0,.7),.27,.12,ST,seg=6);b.cube((0,0,.92),(.34,.34,.32),GL,bev=.03);[b.cube((x*.17,y*.17,.92),(.06,.06,.34),ST,bev=.01) for x in(-1,1) for y in(-1,1)];b.cyl((0,0,1.18),.42,.22,ST,r2=.08,seg=6);b.ball((0,0,1.34),.08,ST)
    def bridge(b):
        for y in(-.4,.4):b.tube([(-1.3,y,.35),(-.7,y,.75),(0,y,.9),(.7,y,.75),(1.3,y,.35)],.05,RD);[b.cyl((x,y,.3+.42*(1-(x/1.3)**2)),.05,.6,RD,seg=10,bev=0) for x in(-1.2,-.6,0,.6,1.2)]
        for i in range(11):x=-1.2+i*.24;b.cube((x,0,.12+.42*(1-(x/1.3)**2)),(.22,.9,.07),mat('#c97a4a',.7),rot=(0,.6*x*.5,0),bev=.02)
    def pond(b):
        b.flat([(x*(1+.12*math.sin(3*i)),y*(1+.1*math.cos(2*i))) for i,(x,y) in enumerate(circ(1.0,28,1.25,.85))],-.1,.04,mat('#5fc4e6',.08,.1),bev=.01);[b.ball((1.22*math.cos(a)*(1+.1*math.sin(7*a)),.84*math.sin(a),-.05),rnd.uniform(.12,.2),ST,(1,1,.7),seg=9) for a in np.linspace(0,2*pi,17)[:-1]]
        for x,y,c in((.3,.1,'#ff7a3a'),(-.4,-.2,W_)):b.ball((x,y,-.06),.13,mat(c,.4),(1.8,.8,.4),seg=12);b.ball((x-.25,y,-.06),.08,mat(c,.4),(1,1.4,.2),seg=8)
        for x,y in((.65,-.25),(-.1,.4)):b.cyl((x,y,-.05),.18,.02,mat('#4aa85a',.6),seg=16,bev=0);b.ball((x,y,.0),.07,mat('#ffb0d0',.5),seg=8)
    def bamboo(b):
        for x,y,h in((0,0,2.3),(.28,.12,1.9),(-.25,.1,2.0),(.1,-.2,1.6)):
            n=int(h/.4)
            for i in range(n):b.cyl((x,y,.2+.4*i),.07,.38,mat('#6fbf4a',.45),seg=10,bev=.015);b.tor((x,y,.4+.4*i),.07,.015,mat('#4f9a38',.5),seg=10)
            for i in range(4):a=i*1.6+x*9;z=h*.55+i*.22;b.ball((x+.25*math.cos(a),y+.25*math.sin(a),z),.2,mat('#58ad46',.6),(1.25,.35,.12),rot=(0,.4,a),seg=8)
    def lant(c):
        def f(b): b.cyl((0,0,.9),.045,1.8,TR,seg=10);b.tube([(0,0,1.75),(.25,0,1.85),(.5,0,1.72)],.035,TR);b.ball((.5,0,1.4),.24,mat(c,.45,1.0),(1,1,1.12),seg=18);[b.cyl((.5,0,1.4+s*.26),.12,.05,TR,seg=12,bev=0) for s in(-1,1)];b.tube([(.5,0,1.1),(.5,0,.92)],.02,mat('#ffcf3a',.4))
        return T(f)
    def drum(b): b.cyl((0,0,.55),.45,.7,RD,rot=(pi/2,0,0),seg=26,bev=.08);[b.cyl((0,s*.37,.55),.4,.04,WH,rot=(pi/2,0,0),seg=26,bev=0) for s in(-1,1)];b.flat(circ(.16),0,.02,mat('#4a7ae8',.4),rot=(pi/2,0,0),loc=(0,-.4,.55));[b.tube([(s*.45,0,0),(s*.2,0,.35)],.05,TR) for s in(-1,1)]
    def petal(c):
        def f(b): b.ball((0,0,-.12),.08,mat(c,.6),(1.3,.8,.25),seg=8)
        return T(f)
    def grass(b): [b.cyl((.07*math.cos(a),.07*math.sin(a),.1),.03,.28,mat('#6fb24a',.8),r2=0,rot=(-.35*math.sin(a),.35*math.cos(a),0),seg=6,bev=0) for a in range(6)]
    TT=[tree(1),tree(1.1),tree(.9)];H=T(house);P=T(pagoda);L=T(lamp);BG=T(bridge);PO=T(pond);BB=T(bamboo);LN=[lant('#ff6a6a'),lant('#ffd05a'),lant('#ff9ad0')];DR=T(drum);PE=[petal(c) for c in PK];G=T(grass);RO=rocks(rnd,'#b0acb4');S=[]
    for x,y,s,r,m,q in((-6.9,9.9,1.45,.2,H,2.6),(7.0,10.0,1.35,-.1,P,1.8),(-8.2,2.0,1.6,.3,TT[1],1.6),(8.6,3.4,1.35,-.35,H,2.2),(.9,10.0,1.55,0,TT[0],1.5),(-8.4,-3.9,1.4,.2,PO,1.8),(8.3,-3.4,1.3,-.3,BG,1.7),(3.4,10.6,1.3,0,TT[2],1.2),(-3.0,10.4,1.3,0,TT[2],1.2)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(TT[0],1.2,.95,2.4),(TT[1],1.05,.9,2.2),(BB,1.1,.5,1.6),(L,1.15,.45,1.8),(DR,1,.6,.8),(RO,1,.5,1)]+[(m,1.1,.45,.9) for m in LN],140,seen=S);scatter(rnd,[(RO,.5,.25,1),(TT[2],.55,.5,1)],50,seen=S);scatter(rnd,[(m,1.2,.08,2) for m in PE]+[(G,1.3,.12,2)],420,seen=S,clear=(4.3,6.4))
    light('#fff0e4',3.2,'#ffe8f4',.9)
    return dict(edge=mat('#b06a7e',.7),road=mat('#ffd9c8',.7,noise=.05),tiles=['#d6efad','#bfe292','#ffe3ee','#ffd0e2'],small=[RO,L,LN[0],T(lambda b:[b.ball((rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),.24),.24,mat(PK[i%3],.85)) for i in range(5)])])
# ───────── 23 깊은 정글
def jungle(rnd):
    ground('#2f7f4b',.2,.9);GR=['#2f9a4a','#3fb35a','#57c462','#238446'];BK=mat('#7a5534',.85,noise=.1);ST=mat('#8f9a86',.85,noise=.12);MS=mat('#5aa84a',.9)
    def monst(c):
        def f(b):
            for i in range(6):
                a=i*2*pi/6+rnd.uniform(-.2,.2);l=rnd.uniform(.65,.95);h=rnd.uniform(.7,1.15);X,Y=l*math.cos(a),l*math.sin(a);b.tube([(0,0,0),(X*.4,Y*.4,h*.8),(X*.8,Y*.8,h)],.035,mat('#2a7a3a',.7));b.ball((X,Y,h),.42,mat(c,.45),(1.05,.8,.09),rot=(0,.45,a),seg=14);b.tube([(X*.6,Y*.6,h+.08),(X*1.3,Y*1.3,h-.1)],.018,mat('#a8e07a',.6))
        return T(f)
    def banana(b):
        b.tube([(0,0,0),(.05,0,.9),(0,0,1.7)],.16,mat('#8fae4a',.7),[1.2,1,.8])
        for i in range(8):
            a=i*2*pi/8;c=mat(GR[i%3],.5)
            for k in range(1,8):t=k/8;b.ball((1.15*t*math.cos(a),1.15*t*math.sin(a),1.75+.5*math.sin(t*2.6)-.35*t),.24*(1-t*.55),c,(.75,1,.12),rot=(0,-.8+t*1.9,a),seg=8)
        for i in range(9):a=i*2.4;b.tube([(.12*math.cos(a),-.2+.1*math.sin(a),1.5-.06*i),(.2*math.cos(a),-.28+.16*math.sin(a),1.4-.06*i),(.18*math.cos(a),-.3+.16*math.sin(a),1.22-.06*i)],.05,mat('#ffd93a',.4),[.5,1,.4])
    def totem(cs):
        def f(b):
            for i,c in enumerate(cs):
                z=.42+.82*i;b.cyl((0,0,z),.44,.78,mat(c,.6),seg=20,bev=.06);w=mat('#fff4d8',.5);k=mat('#2a2030',.5)
                for s in(-1,1):b.ball((s*.17,-.4,z+.13),.12,w,(1,.5,1.1),seg=12);b.ball((s*.16,-.46,z+.12),.06,k,(1,.5,1.1),seg=8);b.tube([(s*.3,-.38,z+.32),(s*.06,-.45,z+.24)],.04,k)
                if i%2:b.cube((0,-.42,z-.16),(.42,.1,.16),k,bev=.04);[b.cube((-.14+.095*j,-.47,z-.13),(.07,.04,.08),w,bev=.01) for j in range(4)]
                else:b.cyl((0,-.5,z-.05),.1,.3,mat('#ffb52e',.5),r2=.02,rot=(pi/2,0,0),seg=10)
            z=.42+.82*(len(cs)-1)
            for s in(-1,1):b.flat([(0,-.2),(.75,.1),(.9,.45),(.35,.3),(0,.25)] if s>0 else [(0,-.2),(-.75,.1),(-.9,.45),(-.35,.3),(0,.25)],0,.1,mat('#ff7a3a',.6),rot=(pi/2,0,0),loc=(s*.38,.05,z))
            [b.cyl((x,0,z+.52+.1*(1-abs(x)*2)),.09,.4,mat(c,.5),r2=.02,rot=(0,x*1.2,0),seg=8) for x,c in((-.28,'#4ad0ff'),(0,'#ffd93a'),(.28,'#ff5a8a'))]
        return T(f)
    def head(b):
        b.cube((0,0,.95),(1.2,1.1,1.9),ST,bev=.22);b.cube((0,-.55,1.32),(1.05,.25,.2),ST,bev=.07);b.cube((0,-.62,.98),(.26,.34,.6),ST,bev=.09);b.cube((0,-.56,.45),(.62,.16,.18),ST,bev=.06)
        for s in(-1,1):b.ball((s*.32,-.52,1.1),.14,mat('#8affc0',.3,1.6),(1,.5,.7),seg=12);b.cube((s*.66,0,1.0),(.16,.4,.8),ST,bev=.06)
        for i in range(9):b.ball((rnd.uniform(-.5,.5),rnd.uniform(-.4,.4),1.9),rnd.uniform(.16,.28),MS,(1,1,.4),seg=10)
        for x in(-.45,.1,.4):b.tube([(x,-.5,1.9),(x+.04,-.62,1.5),(x-.03,-.6,1.0+rnd.random()*.4)],.03,mat('#4a9a3a',.7))
    def bigtree(b):
        b.tube([(0,0,0),(.1,0,1.0),(-.05,0,2.2),(.05,0,3.2)],.45,BK,[1.5,1,.9,.7])
        for a in np.linspace(0,2*pi,7)[:-1]:b.tube([(.3*math.cos(a),.3*math.sin(a),.6),(.7*math.cos(a),.7*math.sin(a),.15),(1.0*math.cos(a),1.0*math.sin(a),-.1)],.15,BK,[1,.8,.3])
        for i in range(14):a=i*2.4;r=1.25*math.sqrt((i+.5)/14);b.ball((r*math.cos(a),r*math.sin(a),3.2+.5*math.sin(i*1.9)+.4*(1-r)),rnd.uniform(.5,.75),mat(GR[i%4],.8),(1,1,.75),seg=16)
        for i in range(6):a=i*1.05;x,y=1.1*math.cos(a),1.1*math.sin(a);l=rnd.uniform(1.0,1.9);b.tube([(x,y,3.0),(x*1.05,y*1.05,3.0-l/2),(x,y,3.0-l)],.028,mat('#4a9a3a',.7));b.ball((x,y,3.0-l),.09,mat(['#ff6a9a','#ffd93a','#b07aff'][i%3],.4,.4),seg=8)
    def fall(b):
        for x,y,z,r in((-.9,.3,.7,1.0),(.9,.3,.8,1.05),(0,.7,1.3,1.2),(-1.4,-.1,.3,.6),(1.4,-.1,.3,.65)):b.ball((x,y,z),r,ST,(1,.8,1),seg=10)
        w=mat('#8fe6ff',.12,.35);b.cube((0,-.42,1.2),(.75,.14,2.0),w,bev=.06);b.ball((0,-.15,2.2),.42,w,(1,1,.4));[b.cube((x,-.51,1.2),(.06,.03,1.9),mat(W_,.4,.5),bev=.01) for x in(-.22,.02,.25)];b.flat(circ(1.0,24,1.2,.75),-.08,.05,w,loc=(0,-1.0,0),bev=.01);[b.ball((rnd.uniform(-.5,.5),-.62,rnd.uniform(.0,.2)),rnd.uniform(.12,.22),mat(W_,.8),seg=10) for _ in range(8)];[b.ball((s*.9,.1,1.65),.35,MS,(1.2,1,.4),seg=12) for s in(-1,1)]
    def flytrap(b):
        g=mat('#58c050',.5);b.tube([(0,0,0),(.1,0,.5),(-.05,-.05,.95)],.07,g);m=mat('#ff5a7a',.45);w=mat('#fff8e0',.4)
        b.ball((-.05,-.15,1.2),.42,g,(1,.95,.5),rot=(-.5,0,0),seg=18);b.ball((-.05,-.25,.98),.4,g,(1,.95,.42),rot=(.35,0,0),seg=18);b.ball((-.05,-.35,1.08),.33,m,(1,.7,.3),seg=16)
        for i in range(6):x=-.32+.11*i;b.cyl((x,-.58+.35*x*x,1.17),.035,.14,w,r2=0,rot=(pi,0,0),seg=6,bev=0);b.cyl((x,-.57+.35*x*x,.98),.035,.14,w,r2=0,seg=6,bev=0)
        for s in(-1,1):b.ball((s*.4,-.05,.2),.32,g,(1.2,.6,.1),rot=(0,s*-.4,0),seg=12);b.ball((-.05+s*.14,-.25,1.42),.06,w,seg=8)
    def raff(c):
        def f(b): [b.ball((.36*math.cos(a),.36*math.sin(a),.1),.27,mat(c,.55),(1.1,.9,.3),rot=(0,0,a),seg=14) for a in np.linspace(0,2*pi,6)[:-1]];[b.ball((.36*math.cos(a+k),.36*math.sin(a+k),.18),.05,mat('#fff0c8',.5),seg=6) for a in np.linspace(0,2*pi,6)[:-1] for k in(-.2,.2)];b.tor((0,0,.17),.17,.07,mat('#ffcf4a',.4),seg=18)
        return T(f)
    def bird(c,c2):
        def f(b): b.ball((0,0,.42),.26,mat(c,.5),(.85,.95,1.25),seg=16);b.ball((0,-.04,.8),.2,mat(c,.5),seg=14);b.ball((0,-.24,.76),.08,mat('#ffb52e',.4),(.8,1.2,1),seg=8);[b.ball((s*.1,-.17,.86),.035,'#1a1420',seg=8) for s in(-1,1)];[b.ball((s*.23,.04,.42),.18,mat(c2,.5),(.4,.8,1.2),seg=10) for s in(-1,1)];b.tube([(0,.2,.3),(0,.45,.05)],.07,mat(c2,.5),[1,.4]);b.cyl((0,0,.06),.05,.12,'#ffb52e',seg=8,bev=0)
        return T(f)
    def leaf(b): b.ball((0,0,-.11),.13,mat('#8fd06a',.7),(1.4,.7,.2),seg=8)
    M=[monst(c) for c in GR[:3]];BN=T(banana);TO=[totem(('#e85a4a','#ffb03a','#3aa8c8')),totem(('#5a7ae8','#e85a9a'))];HD=T(head);BT=T(bigtree);WF=T(fall);FT=T(flytrap);RF=[raff('#ff5a6a'),raff('#c86aff')];BI=[bird('#ff4a5a','#3a8aff'),bird('#3ac8f0','#ffd93a')];LF=T(leaf);RO=rocks(rnd,'#8a9684');S=[]
    for x,y,s,r,m,q in((-6.8,10.0,1.35,0,BT,2.2),(6.7,10.0,1.4,0,WF,2.6),(-8.3,1.6,1.4,.35,HD,1.5),(8.4,2.4,1.35,-.3,TO[0],1.2),(.9,9.8,1.3,.05,TO[1],1.1),(8.6,-4.2,1.25,0,BT,1.9),(-8.4,-4.6,1.35,.3,BN,1.6)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.2,.85,2) for m in M]+[(BN,1.1,1.0,1.5),(FT,1.1,.5,1.5),(TO[1],.8,.6,.8),(RO,1.1,.5,1)]+[(m,1.1,.5,1) for m in RF]+[(m,1.0,.4,.9) for m in BI],170,seen=S);scatter(rnd,[(m,.55,.45,1) for m in M]+[(RO,.5,.25,1)],70,seen=S);scatter(rnd,[(LF,1.2,.1,1)],240,seen=S,clear=(4.3,6.4))
    light('#fff0b8',3.2,'#c8ffd8',.8)
    return dict(edge=mat('#6b4a2c',.85),road=mat('#d8b27a',.85,noise=.12),tiles=['#93d873','#74c25e','#b9e68c','#62b063'],small=[RO,RF[0],RF[1],BI[0],T(lambda b:[b.ball((.22*math.cos(a),.22*math.sin(a),.25),.28,mat(GR[int(a)%3],.5),(1,.6,.12),rot=(0,-.7,a),seg=10) for a in range(6)])])
# ───────── 24 얼음 궁전
def ice(rnd):
    ground('#c4e6fb',.06,.35);I1=mat('#a8e4ff',.08,.12,coat=.6);I2=mat('#6cc6f8',.08,.15,coat=.6);SN=mat('#ffffff',.85);SV=mat('#dfeaff',.25,.05,metal=.3);BL=mat('#3a7ae0',.4)
    def castle(b):
        for x,y,h,r in((0,.3,3.4,.75),(-1.4,0,2.2,.5),(1.4,0,2.4,.5),(-.75,-.5,1.5,.38),(.75,-.5,1.6,.38)):
            b.cyl((x,y,h/2),r,h,I1,seg=8,bev=.04);b.tor((x,y,h),r*1.05,.07,SV,seg=8);b.cyl((x,y,h+r*1.25),r*1.1,r*2.5,I2,r2=0,seg=8,bev=.02);b.ball((x,y,h+r*2.55),.08,mat(W_,.2,1.5),seg=8);b.cube((x,y-r*.95,h*.68),(.2,.12,.42),mat('#eafcff',.3,1.6),bev=.06)
            for i in range(6):a=i*pi/3;b.cyl((x+r*1.02*math.cos(a),y+r*1.02*math.sin(a),h-.18),.07,.3,mat(W_,.1,.3),r2=0,rot=(pi,0,0),seg=6,bev=0)
        b.cube((0,-.75,.5),(.75,.2,1.0),BL,bev=.14);[b.ball((rnd.uniform(-2.1,2.1),rnd.uniform(-1.0,-.2),0),rnd.uniform(.3,.5),SN,(1,1,.6),seg=14) for _ in range(9)]
    def igloo(b):
        b.ball((0,0,0),1.0,mat('#eef8ff',.6),seg=28);[b.tor((0,0,1.0*math.sin(t)),1.0*math.cos(t),.018,mat('#b0d6f0',.6),seg=36) for t in(.25,.55,.85,1.15)];b.cyl((0,-.95,.3),.42,.6,mat('#eef8ff',.6),rot=(pi/2,0,0),seg=22);b.cyl((0,-1.26,.28),.3,.04,mat('#2a4a8a',.7),rot=(pi/2,0,0),seg=22,bev=0)
        for i in range(9):a=i*2*pi/9;z=.4;b.cube((.92*math.cos(a),.92*math.sin(a),z),(.015,.05,.28),mat('#b0d6f0',.6),rot=(0,0,a),bev=0)
        b.ball((0,0,1.0),.13,mat('#ff6a8a',.5),seg=10)
    def penguin(c):
        def f(b):
            k=mat('#2c3a66',.5);b.ball((0,0,.5),.42,k,(1,.9,1.15),seg=20);b.ball((0,-.12,.46),.34,SN,(.9,.9,1.1),seg=18);b.ball((0,-.38,.75),.07,mat('#ff9a2e',.4),(1.2,1.2,.7),seg=10)
            for s in(-1,1):b.ball((s*.13,-.33,.86),.05,'#141a30',seg=8);b.ball((s*.42,0,.5),.17,k,(.4,.8,1.5),rot=(0,s*-.4,0),seg=10);b.ball((s*.17,-.16,.05),.13,mat('#ff9a2e',.4),(1,1.4,.5),seg=10);b.ball((s*.22,-.33,.73),.05,mat('#ff9ab0',.5),seg=8)
            b.tor((0,0,.66),.35,.07,mat(c,.7),seg=22);b.tube([(.22,-.3,.63),(.26,-.38,.4)],.07,mat(c,.7))
        return T(f)
    def flake(b):
        z=1.0
        for i in range(3):a=i*pi/3;b.tube([(-.75*math.cos(a),0,z-.75*math.sin(a)),(.75*math.cos(a),0,z+.75*math.sin(a))],.055,I1)
        for i in range(6):
            a=i*pi/3;c,s=math.cos(a),math.sin(a);b.ball((.78*c,0,z+.78*s),.09,mat(W_,.1,.6),seg=8)
            for q in(-.6,.6):b.tube([(.45*c,0,z+.45*s),(.45*c+.24*math.cos(a+q),0,z+.45*s+.24*math.sin(a+q))],.04,I1)
        b.ball((0,0,z),.14,I2,seg=6);b.ball((0,0,.05),.35,SN,(1,1,.5),seg=14)
    def tree(b):
        t=mat('#dfeaff',.4);b.tube([(0,0,0),(.05,0,.7),(0,0,1.4)],.12,t,[1.4,1,.6])
        for i in range(8):a=i*2.4;z=.7+.1*i;l=.75-.05*i;x,y=l*math.cos(a),l*math.sin(a);b.tube([(0,0,z),(x*.6,y*.6,z+.25),(x,y,z+.55)],.05,t,[1,.7,.4]);b.ball((x,y,z+.6),.17,[I1,I2,mat('#ffd4f4',.1,.4)][i%3],(1,1,1.5),seg=6)
    def arch(b):
        b.tube([(-1.1,0,0),(-1.0,0,1.0),(0,0,1.75),(1.0,0,1.0),(1.1,0,0)],.28,I1,[1.4,1,.85,1,1.4]);[b.cyl((x,0,z),.09,.5,mat(W_,.1,.3),r2=0,rot=(pi,0,0),seg=6,bev=0) for x,z in((-.6,1.05),(-.2,1.3),(.25,1.25),(.65,1.0))];[b.ball((s*1.1,0,.05),.45,SN,(1,1,.6),seg=14) for s in(-1,1)]
    def sled(b): [b.tube([(-.6,s*.25,.08),(.4,s*.25,.08),(.65,s*.25,.25),(.6,s*.25,.4)],.04,SV) for s in(-1,1)];b.cube((-.05,0,.24),(1.1,.6,.09),mat('#e8505e',.5));b.cube((-.25,0,.48),(.42,.42,.4),mat('#ffd05a',.4));b.cube((-.25,0,.49),(.1,.44,.42),mat('#ff5a8a',.4));b.cube((.18,0,.42),(.3,.3,.28),mat('#5ad08a',.4))
    def drift(b): [b.ball((rnd.uniform(-.5,.5),rnd.uniform(-.25,.25),-.08),rnd.uniform(.25,.45),SN,(1,1,.55),seg=14) for _ in range(5)]
    def ripple(b): b.tube([(-.5,0,-.15),(-.1,.05,-.15),(.3,-.03,-.15),(.6,.06,-.15)],.02,mat(W_,.3,.2),[.2,1,1,.2])
    C=T(castle);IG=T(igloo);PN=[penguin('#ff5a6a'),penguin('#ffc83a'),penguin('#5ad0a0')];FK=T(flake);TR=T(tree);AR=T(arch);SL=T(sled);DF=T(drift);RP=T(ripple);CY=[crystal('#7ad8ff',.35),crystal('#b0a8ff',.4),crystal('#d8f8ff',.3)];Z=dots((W_,'#d8f4ff'),.05,1.5);S=[]
    for x,y,s,r,m,q in((-7.0,9.8,1.4,.12,C,2.9),(7.0,9.6,1.6,-.15,IG,1.9),(-8.3,1.4,1.5,.4,AR,1.7),(8.5,2.2,1.2,-.25,C,2.2),(1.0,9.9,1.3,0,TR,1.2),(8.3,-4.6,1.5,-.3,IG,1.8),(-8.4,-4.8,1.4,.3,FK,1.1)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.15,.5,1.5) for m in CY]+[(TR,1.05,.8,1.6),(FK,1,.75,1.2),(SL,1.05,.75,.7),(DF,1.2,.8,2)]+[(m,1.05,.45,1.1) for m in PN],150,seen=S);scatter(rnd,[(m,.5,.25,1) for m in CY]+[(DF,.55,.45,1.5)],90,seen=S);scatter(rnd,[(m,1.1,.06,1) for m in Z]+[(RP,1,.3,1.2)],260,seen=S,clear=(4.3,6.4))
    light('#f0f6ff',2.6,'#c8dcff',.85)
    return dict(edge=mat('#5a9ae0',.25,.1),road=mat('#f6fbff',.35,noise=.02),tiles=['#a6d8f8','#8cc8f2','#c4d2ff','#7cb8ec'],small=[CY[0],CY[1],DF,PN[0],PN[1]])
# ───────── 25 네온 도시
def neon(rnd):
    ground('#1d1938',.1,.32);NC=['#ff4ad0','#3af0ff','#ffe03a','#7dff6a','#ff8a3a','#9a6aff'];DK=['#3a3568','#2c3a70','#4a2f6a','#254a66'];SV=mat('#b8c0e0',.35,metal=.3)
    def bld(w,d,h,c,n):
        def f(b):
            b.cube((0,0,h/2),(w,d,h),mat(DK[c%4],.5),bev=.05);nx=int(w/.32);nz=int(h/.42);e1=[mat('#ffe9a0',.4,2.2),mat('#8af0ff',.4,2.0),mat('#5a548a',.4)]
            for i in range(nx):
                for k in range(nz):
                    x=-w/2+(i+.5)*w/nx;z=.35+k*(h-.35)/nz
                    b.cube((x,-d/2-.01,z),(.17,.05,.22),e1[rnd.choice((0,0,1,2,2))],bev=.01)
            for s in(-1,1):
                for k in range(nz):b.cube((s*(w/2+.01),rnd.uniform(-d*.25,d*.25),.35+k*(h-.35)/nz),(.05,.17,.22),e1[rnd.choice((0,1,2,2))],bev=.01)
            m=mat(NC[n],.4,3.4);b.tube([(-w/2-.03,-d/2-.03,.1),(-w/2-.03,-d/2-.03,h)],.035,m);b.tube([(w/2+.03,-d/2-.03,.1),(w/2+.03,-d/2-.03,h)],.035,m);b.tube([(-w/2,-d/2-.03,h+.03),(w/2,-d/2-.03,h+.03)],.035,m)
            b.cyl((w*.2,0,h+.3),.03,.6,SV,seg=8);b.ball((w*.2,0,h+.62),.06,mat('#ff4a5a',.4,5),seg=8);b.cube((-w*.2,0,h+.13),(.35,.35,.26),SV)
        return T(f)
    def sign(kind,c):
        def f(b):
            b.cyl((0,0,.55),.05,1.1,SV,seg=10);b.cube((0,0,1.5),(1.1,.14,.95),mat('#15122c',.4),bev=.08);m=mat(c,.4,4);b.tube([(-.48,-.1,1.12),(.48,-.1,1.12),(.48,-.1,1.88),(-.48,-.1,1.88)],.028,m,closed=True);p={'star':star(.28,.45),'note':None,'heart':[(.018*16*math.sin(t)**3,.018*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in [i*2*pi/24 for i in range(24)]],'bolt':[(-.02,.32),(-.2,-.04),(-.03,-.04),(-.08,-.32),(.2,.06),(.03,.06),(.12,.32)]}[kind]
            if p:b.flat(p,0,.04,m,rot=(pi/2,0,0),loc=(0,-.1,1.5),bev=.01)
            else:b.ball((-.13,-.1,1.35),.1,m,(1.2,.4,.9),seg=10);b.ball((.17,-.1,1.4),.1,m,(1.2,.4,.9),seg=10);b.tube([(-.04,-.1,1.36),(-.04,-.1,1.72),(.26,-.1,1.78),(.26,-.1,1.42)],.026,m)
        return T(f)
    def car(c,n):
        def f(b):
            m=mat(c,.2,coat=.6);b.cube((0,0,.32),(1.5,.75,.32),m,bev=.12);b.cube((-.08,0,.6),(.85,.65,.34),mat('#9ae8ff',.1,.3),bev=.12);b.cube((-.08,0,.77),(.6,.6,.06),m,bev=.02)
            for x in(-.45,.45):
                for s in(-1,1):b.cyl((x,s*.36,.17),.17,.12,mat('#141226',.6),rot=(pi/2,0,0),seg=16);b.cyl((x,s*.42,.17),.08,.03,SV,rot=(pi/2,0,0),seg=12,bev=0)
            for s in(-1,1):b.ball((.75,s*.24,.34),.07,mat('#fff6c0',.4,6),seg=8);b.ball((-.75,s*.24,.34),.06,mat('#ff3a5a',.4,5),seg=8)
            b.cube((0,0,.06),(1.3,.6,.02),mat(NC[n],.4,3),bev=0)
        return T(f)
    def lamp(c):
        def f(b): b.tube([(0,0,0),(0,0,1.7),(.12,0,1.95),(.45,0,2.0)],.045,SV);b.ball((.5,0,1.93),.15,mat(c,.4,5),(1.2,1,.6),seg=12);b.cyl((0,0,.08),.17,.16,SV,seg=14)
        return T(f)
    def vend(c,n):
        def f(b): b.cube((0,0,.7),(.8,.6,1.4),mat(c,.35),bev=.06);b.cube((-.1,-.31,.85),(.48,.03,.8),mat('#dff8ff',.3,1.4),bev=.02);[b.cyl((-.26+.16*i,-.34,.6+.26*k),.055,.16,mat(NC[(i+k)%6],.3,.8),seg=10,bev=.01) for i in range(3) for k in range(3)];b.cube((.28,-.32,.85),(.14,.03,.5),mat(NC[n],.4,2.5),bev=.02);b.cube((0,-.31,.2),(.5,.04,.2),'#15122c')
        return T(f)
    def arc(b): b.cube((0,.05,.75),(.7,.65,1.5),mat('#6a3ae0',.4),bev=.05);b.cube((0,-.26,1.08),(.55,.06,.45),mat('#3af0ff',.3,2),rot=(-.2,0,0),bev=.02);b.cube((0,-.42,.75),(.66,.4,.1),mat('#ff4ad0',.4),rot=(.2,0,0));b.cyl((-.15,-.45,.88),.02,.16,SV,seg=6,bev=0);b.ball((-.15,-.45,.98),.06,mat('#ff4a5a',.3),seg=10);[b.ball((.08+.12*i,-.45,.83),.04,mat(NC[2+i],.3,1.5),seg=8) for i in range(2)];b.cube((0,-.28,1.43),(.62,.06,.16),mat('#ffe03a',.4,3),bev=.02)
    def light_(b): b.cyl((0,0,.8),.045,1.6,SV,seg=10);b.cube((0,-.02,1.75),(.3,.24,.8),mat('#20203a',.5),bev=.05);[b.ball((0,-.15,1.98-.23*i),.095,mat(c,.4,e),(1,.5,1),seg=12) for i,(c,e) in enumerate((('#ff3a4a',4),('#ffd03a',1.2),('#4aff7a',1.2)))]
    def cone(b): b.cube((0,0,.03),(.45,.45,.06),'#ff7a2a');b.cyl((0,0,.32),.17,.55,mat('#ff7a2a',.5),r2=.04,seg=16);b.cyl((0,0,.34),.125,.12,W_,r2=.095,seg=16,bev=0)
    def dash(c):
        def f(b): b.cube((0,0,-.15),(.7,.06,.02),mat(c,.4,2.6),bev=0)
        return T(f)
    def holo(c):
        def f(b): b.cyl((0,0,.1),.35,.2,SV,seg=22);b.cyl((0,0,.75),.32,1.1,mat(c,.4,1.2,alpha=.22,coat=0),r2=.55,seg=24,bev=0);b.flat(star(.3,.45),0,.08,mat(c,.4,3),rot=(pi/2,0,0),loc=(0,0,1.15),bev=.02);b.tor((0,0,.22),.33,.03,mat(c,.4,4),seg=24)
        return T(f)
    BL=[bld(1.7,1.4,4.2,0,0),bld(1.5,1.4,3.3,1,1),bld(1.9,1.3,2.6,2,2),bld(1.3,1.2,3.7,3,3)];SG=[sign('star','#ffe03a'),sign('heart','#ff4ad0'),sign('bolt','#3af0ff'),sign('note','#7dff6a')];CA=[car('#ff4a6a',1),car('#ffc83a',0),car('#4a9aff',3),car('#f4f0ff',5)];LP=[lamp('#ff8ae0'),lamp('#8af0ff'),lamp('#ffe88a')];VE=[vend('#ff5a7a',1),vend('#3a8aff',2)];AC=T(arc);TL=T(light_);CO=T(cone);DA=[dash(c) for c in('#ffe03a','#3af0ff','#ff4ad0')];HO=[holo('#3af0ff'),holo('#ff4ad0')];Z=dots(NC[:4],.045,4);S=[]
    for x,y,s,r,m,q in((-8.0,10.6,1.35,.12,BL[0],1.7),(-5.0,11.2,1.3,0,BL[1],1.5),(5.2,11.0,1.3,0,BL[3],1.4),(8.2,10.4,1.35,-.12,BL[2],1.8),(.4,11.4,1.35,0,BL[2],1.7),(-9.2,3.2,1.3,.3,BL[3],1.4),(9.3,4.0,1.3,-.3,BL[1],1.5),(-9.2,-2.4,1.2,.35,BL[2],1.7),(9.4,-2.6,1.1,-.35,BL[0],1.4)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.2,.65,1.3) for m in SG]+[(m,1.15,.8,1) for m in CA]+[(m,1.15,.4,1.2) for m in LP]+[(m,1.1,.5,1) for m in VE]+[(m,1.1,.5,1) for m in HO]+[(AC,1.1,.5,1.3),(TL,1.1,.35,1.1),(CO,1.0,.3,1)],150,seen=S);scatter(rnd,[(m,1.2,.4,1) for m in DA],110,seen=S);scatter(rnd,[(m,1,.05,1) for m in Z],240,seen=S,clear=(4.3,6.4))
    light('#d8d0ff',2.3,'#8a80ff',1.0)
    return dict(edge=mat('#ff4ad0',.4,1.6),road=mat('#8c86d8',.4,.06,noise=.05),tiles=['#4a478c','#3d3b78','#6660b4','#35508c'],small=[CO,VE[0],HO[0],HO[1],TL])
# ───────── 26 거인의 부엌
def kitchen(rnd):
    ground('#fff1dc',.03,.4);RD,YL,GN,OR='#f04848','#ffcb3a','#5cb84a','#ff8a2e';SV=mat('#d4dae6',.22,metal=.35);WD=mat('#c98a52',.7,noise=.08);WH=mat('#fffaf2',.4)
    for i in range(-9,11):
        for q in(0,1):
            bpy.ops.mesh.primitive_cube_add(size=1,location=(0,i*2.2,-.155) if q else (i*2.2,8,-.155));o=bpy.context.object;o.scale=(60,.06,.02) if q else (.06,60,.02);o.data.materials.append(mat('#f2cfa0',.7))
    def pot(c):
        def f(b):
            m=mat(c,.25,coat=.6);b.cyl((0,0,.5),.72,.95,m,seg=36,bev=.1);b.tor((0,0,.98),.72,.05,SV,seg=36);b.ball((0,0,1.0),.7,m,(1,1,.35),seg=30);b.ball((0,0,1.32),.12,'#3a3048')
            for s in(-1,1):b.tor((s*.78,0,.7),.17,.05,'#3a3048',seg=18)
            for i in range(3):b.ball((-.2+.2*i,.05,1.7+.22*i),.14+.04*i,mat(W_,.95),seg=12)
        return T(f)
    def pan(b): k=mat('#3c3a4a',.35);b.cyl((0,0,.12),.85,.2,k,r2=.95,seg=36,bev=.05);b.cyl((0,0,.2),.8,.06,mat('#26243a',.4),seg=36,bev=0);b.tube([(.9,0,.2),(1.5,0,.32),(2.1,0,.38)],.09,mat('#e85a4a',.4));b.ball((0,.05,.24),.55,WH,(1.05,.9,.1),seg=20);b.ball((-.25,-.2,.24),.28,WH,(1.1,1,.18),seg=14);b.ball((.05,.05,.3),.24,mat('#ffb41e',.15,.1,coat=.6),(1,1,.6),seg=18)
    def tomato(b): m=mat(RD,.2,coat=.6);[b.ball((.13*math.cos(a),.13*math.sin(a),.4),.38,m,(1,1,.88),seg=18) for a in np.linspace(0,2*pi,6)[:-1]];[b.ball((.15*math.cos(a),.15*math.sin(a),.75),.13,mat(GN,.6),(1.5,.45,.25),rot=(0,0,a),seg=8) for a in np.linspace(0,2*pi,6)[:-1]];b.cyl((0,0,.82),.035,.18,mat(GN,.6),seg=8,bev=0)
    def carrot(b): m=mat(OR,.45);b.cyl((0,0,.24),.26,1.4,m,r2=.05,rot=(0,pi/2,0),seg=18,bev=.04);[b.tor((-.45+.3*i,0,.24),.24-.045*i,.015,mat('#d86a18',.5),rot=(0,pi/2,0),seg=18) for i in range(4)];[b.tube([(-.68,0,.24),(-.95,y,.34+z),(-1.2,y*1.6,.3+z)],.05,mat(GN,.6),[1,1.3,.4]) for y,z in((-.15,.05),(0,.18),(.15,.05),(0,-.05))]
    def broc(b): b.cyl((0,0,.3),.17,.6,mat('#a8d878',.6),r2=.22,seg=14);[b.ball((.36*math.cos(a)*r,.36*math.sin(a)*r,.72+.2*(1-r)),.24,mat(['#3f9a42','#4fae4e'][i%2],.9),seg=12) for i,(a,r) in enumerate([(k*2*pi/7,1) for k in range(7)]+[(k*2.1+.3,.45) for k in range(3)]+[(0,0)])];[b.ball((rnd.uniform(-.45,.45),rnd.uniform(-.45,.45),.9+rnd.uniform(-.1,.12)),.08,mat('#62c05a',.9),seg=8) for _ in range(14)]
    def cheese(b): b.flat([(-.6,-.45),(.65,0),(-.6,.45)],.3,.55,mat('#ffd24a',.45),bev=.04);[b.ball((x,y,z),r,mat('#f0b02a',.5),seg=12) for x,y,z,r in((-.2,-.31,.35,.1),(.1,-.2,.2,.08),(-.42,-.4,.18,.07),(-.2,0,.62,.12),(.2,.05,.62,.08))]
    def shaker(c,k):
        def f(b): b.cyl((0,0,.4),.32,.8,WH if k else mat('#4a3c50',.4),r2=.24,seg=22,bev=.05);b.ball((0,0,.82),.26,SV,(1,1,.75),seg=18);[b.ball((.1*math.cos(a),.1*math.sin(a),1.0),.025,'#2a2030',seg=6) for a in(0,2,4)];b.flat(star(.14,.5),0,.03,mat(c,.4),rot=(pi/2,0,0),loc=(0,-.31,.42),bev=.01)
        return T(f)
    def spoon(b): b.ball((-.7,0,.1),.3,SV,(1.35,1,.35),seg=18);b.tube([(-.35,0,.12),(.2,0,.16),(.95,0,.08)],.06,SV,[.8,1,1.5])
    def fork(b): b.tube([(-.25,0,.12),(.3,0,.16),(1.0,0,.08)],.06,SV,[.9,1,1.5]);b.cube((-.35,0,.12),(.22,.42,.07),SV);[b.tube([(-.42,y,.12),(-.65,y,.14),(-.88,y,.1)],.035,SV) for y in(-.17,-.057,.057,.17)]
    def whisk(b): b.cyl((.55,0,.2),.09,.8,mat(RD,.4),rot=(0,pi/2,0),seg=14);[b.tube([(.15,0,.2),(-.25,.3*math.cos(a),.2+.3*math.sin(a)*.6),(-.75,.24*math.cos(a),.2+.24*math.sin(a)*.6),(-.95,0,.2)],.02,SV) for a in np.linspace(0,2*pi,9)[:-1]]
    def board_(b): b.cube((0,0,.08),(2.2,1.3,.14),WD,bev=.08);b.cyl((.95,0,.16),.1,.02,'#7a4a2a',seg=14,bev=0);[b.cyl((-.75+.27*i,.2,.2),.24,.07,mat(OR,.4),rot=(0,.35,0),seg=20,bev=.02) for i in range(4)];[b.cyl((-.6+.3*i,-.3,.2),.24,.07,mat('#c8f08a',.4),rot=(0,.35,0),seg=20,bev=.02) for i in range(4)];b.cube((.55,-.2,.26),(.1,.9,.03),SV,bev=.01);b.cube((.55,.4,.28),(.13,.5,.09),mat('#3a3048',.4))
    def bread(b): m=mat('#e0a052',.7);b.ball((0,0,.35),.5,m,(1.7,1,.85),seg=22);[b.tube([(-.5+.33*i,-.3,.66),(-.42+.33*i,0,.78),(-.34+.33*i,.3,.66)],.045,mat('#fff0cc',.7)) for i in range(4)]
    def milk(b): b.cube((0,0,.6),(.6,.6,1.2),WH,bev=.03);b.flat([(-.3,0),(.3,0),(0,.32)],0,.58,WH,rot=(pi/2,0,0),loc=(0,0,1.2),bev=0);b.cube((0,0,1.55),(.1,.6,.14),mat('#4a9aff',.4));b.cube((0,0,.42),(.62,.62,.36),mat('#4a9aff',.4),bev=.02);b.ball((0,-.32,.85),.13,mat('#4a9aff',.4),(1,.2,1.3),seg=12)
    def cook(b): m=mat('#fffaf0',.8);b.cyl((0,0,.3),.5,.5,m,seg=26,bev=.04);[b.ball((.42*math.cos(a),.42*math.sin(a),.75),.35,m,seg=16) for a in np.linspace(0,2*pi,7)[:-1]];b.ball((0,0,.95),.45,m,seg=16);b.tor((0,0,.14),.5,.05,mat(RD,.4),seg=28)
    def pea(c,r=.09):
        def f(b): b.ball((0,0,-.07),r,mat(c,.35),seg=10)
        return T(f)
    def egg(b): b.ball((0,0,.3),.28,mat('#ffe6c8',.4),(1,1,1.3),seg=18);b.cyl((0,0,.08),.2,.16,mat('#6ac8e8',.4),r2=.27,seg=20)
    PT=[pot('#ff5a5a'),pot('#4ab8d8'),pot('#ffb83a')];PA=T(pan);TM=T(tomato);CR=T(carrot);BC=T(broc);CH=T(cheese);SK=[shaker('#ff6a8a',1),shaker('#ffd24a',0)];SP=T(spoon);FK=T(fork);WK=T(whisk);BO=T(board_);BD=T(bread);MK=T(milk);HT_=T(cook);EG=T(egg);PE=[pea(GN),pea('#ff6a5a',.07),pea('#ffd24a',.07)];S=[]
    for x,y,s,r,m,q in((-7.0,9.8,2.0,.1,PT[0],2.2),(6.7,10.0,1.7,.3,PA,2.6),(-8.4,1.6,1.45,.3,BO,1.9),(8.4,2.4,1.9,-.2,PT[1],2.0),(.8,9.9,1.7,.1,HT_,1.4),(8.4,-4.4,1.6,.2,BD,1.6),(-8.4,-4.4,1.75,0,PT[2],1.9),(3.2,10.8,1.5,0,MK,1),(-3.2,10.4,1.5,0,BC,1)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(TM,1.2,.55,1.8),(CR,1.15,.9,1.5),(BC,1.2,.6,1.6),(CH,1.1,.65,1.2),(SK[0],1.2,.4,1),(SK[1],1.2,.4,1),(SP,1.2,.9,1),(FK,1.15,.9,1),(WK,1.1,.9,1),(MK,1.1,.5,1),(BD,.85,.8,.7),(EG,1.1,.35,1.2),(HT_,.9,.6,.7)],150,seen=S);scatter(rnd,[(TM,.55,.3,1),(EG,.7,.25,.8)],50,seen=S);scatter(rnd,[(m,1.2,.1,1) for m in PE],260,seen=S,clear=(4.3,6.4))
    light('#fff0d8',2.8,'#ffece0',.82)
    return dict(edge=mat('#c8743a',.6),road=mat('#ffd98c',.55,noise=.04),tiles=['#ffd2c2','#ffbfa8','#fff4e0','#c8ecc0'],small=[TM,EG,CH,SK[0],BC])
# ───────── 27 버섯 나라
def mushroom(rnd):
    ground('#2e5a62',.16,.9);CP=['#ff4f5e','#ff9a3a','#b06aff','#3fc8e0','#ff7ac0'];ST=mat('#fff0dc',.7);WH=mat('#fff8ee',.5)
    def shroom(c,h=1.0,r=.8,g=0):
        def f(b):
            b.tube([(0,0,0),(.05,0,h*.5),(0,0,h)],.17+.08*r,ST,[1.35,.9,.85]);b.ball((0,0,h),r,mat(c,.35,g,coat=.5),(1,1,.62),seg=28);b.cyl((0,0,h-.04),r*.98,.12,mat('#ffe2c0',.8),r2=r*.5,rot=(pi,0,0),seg=28,bev=0);b.tor((0,0,h*.62),.2+.07*r,.045,ST,seg=20)
            for i in range(9):
                a=i*2.4;q=.18+.68*(i/9);z=h+.62*r*math.sqrt(max(0,1-q*q));b.ball((r*q*math.cos(a),r*q*math.sin(a),z),.13*r*(1.15-.4*q),WH,(1,1,.45),seg=10)
        return T(f)
    def house(c):
        def f(b):
            b.cyl((0,0,.75),.85,1.5,ST,r2=.7,seg=26,bev=.1);b.ball((0,0,1.55),1.45,mat(c,.35,coat=.5),(1,1,.72),seg=30);b.cyl((0,0,1.5),1.42,.14,mat('#ffe2c0',.8),r2=.8,rot=(pi,0,0),seg=30,bev=0)
            for i in range(10):a=i*2.4;q=.2+.66*(i/10);z=1.55+1.05*math.sqrt(max(0,1-q*q));b.ball((1.45*q*math.cos(a),1.45*q*math.sin(a),z-.03),.21*(1.1-.4*q),WH,(1,1,.4),seg=12)
            b.cube((0,-.8,.5),(.5,.14,.95),mat('#a0623a',.6),bev=.16);b.ball((.14,-.89,.5),.045,mat('#ffcf3a',.3),seg=8)
            for s in(-1,1):b.cyl((s*.52,-.62,.95),.17,.1,mat('#ffe88a',.4,2.2),rot=(pi/2,0,s*.7),seg=18);b.tor((s*.52,-.65,.95),.17,.035,mat('#a0623a',.6),rot=(pi/2,0,s*.7),seg=18)
            b.cyl((.7,.3,2.55),.13,.6,mat('#c87a5a',.7),seg=12)
        return T(f)
    def glow(c):
        def f(b):
            for x,y,h,r in((0,0,.6,.24),(.25,.1,.4,.17),(-.22,.08,.45,.18),(.05,-.2,.28,.13)):b.cyl((x,y,h/2),.05,h,mat('#dffcff',.5,.5),seg=8,bev=0);b.ball((x,y,h),r,mat(c,.4,1.8),(1,1,.8),seg=14)
        return T(f)
    def snail(c):
        def f(b): m=mat('#ffd8a0',.5);b.tube([(-.6,0,.08),(0,0,.12),(.45,0,.16),(.6,0,.45)],.14,m,[.4,1.1,1,.8]);b.ball((.64,0,.52),.17,m,seg=14);b.ball((-.05,0,.5),.4,mat(c,.35),(1,.75,1),seg=20);spiral(b,(-.05,-.3,.5),.3,mat('#fff0dc',.5),.035,2.2);[b.tube([(.68,s*.07,.62),(.78,s*.12,.86)],.025,m) for s in(-1,1)];[b.ball((.79,s*.13,.9),.055,'#2a1a30',seg=8) for s in(-1,1)]
        return T(f)
    def curl(c):
        def f(b):
            for i,(x,h,s) in enumerate(((0,1.3,1),(.25,.95,1),(-.25,1.0,-1))):P=[(x,0,0),(x+.02*s,0,h*.6)]+[(x+s*(.2-.2*math.cos(t)*(1-t/8)),0,h*.85+.2*math.sin(t)*(1-t/8)) for t in np.linspace(0,5.5,9)];b.tube(P,.055,mat(c,.5),[1.2]+[1]*5+[.8,.7,.6,.5,.4])
        return T(f)
    def bell(c):
        def f(b): b.tube([(0,0,0),(-.05,0,.9),(.15,0,1.4),(.5,0,1.35)],.045,mat('#4a9a6a',.6));b.ball((.5,0,1.1),.24,mat(c,.4,1.6),(1,1,1.1),seg=16);b.cyl((.5,0,.93),.28,.12,mat(c,.4,1.6),r2=.22,seg=16,bev=0);[b.ball((s*.22,0,.15),.24,mat('#4a9a6a',.6),(1.2,.45,.14),rot=(0,s*-.5,0),seg=10) for s in(-1,1)]
        return T(f)
    def log(b): m=mat('#8a5e3e',.85,noise=.1);b.cyl((0,0,.3),.32,1.7,m,rot=(0,pi/2,0),seg=18,bev=.03);[b.cyl((s*.86,0,.3),.26,.02,mat('#e8c08a',.8),rot=(0,pi/2,0),seg=18,bev=0) for s in(-1,1)];[b.ball((x,rnd.uniform(-.1,.1),.6),.16,mat('#6fbf6a',.95),(1.3,1,.5),seg=10) for x in(-.5,0,.4)];[(b.cyl((x,-.1,.72),.04,.25,ST,seg=8,bev=0),b.ball((x,-.1,.86),.12,mat(c,.4),(1,1,.7),seg=10)) for x,c in((-.25,'#ff4f5e'),(.2,'#ffd03a'))]
    def puff(c):
        def f(b): b.ball((0,0,.4),.42,mat(c,.8),(1,1,.95),seg=18);[b.ball((-s*.14,-.37,.46),.04,'#2a1a30',seg=8) for s in(-1,1)];b.ball((0,-.4,.38),.035,mat('#ff7a9a',.5),(1.5,.5,.8),seg=8);[b.ball((s*.23,-.33,.36),.055,mat('#ff9ab8',.5),(1,.4,.7),seg=8) for s in(-1,1)];b.cyl((0,0,.82),.12,.05,mat('#fff8ee',.8),seg=12)
        return T(f)
    SH=[shroom(c,h,r) for c,h,r in zip(CP,(1.1,.8,1.3,.9,1.0),(.8,.65,.75,.7,.6))];BG=[shroom('#ff4f5e',2.3,1.5),shroom('#b06aff',2.7,1.35),shroom('#3fc8e0',2.0,1.3,.12)];H=[house('#ff4f5e'),house('#ff9a3a')];GL=[glow('#5affe0'),glow('#ff8af0'),glow('#ffe86a')];SN=[snail('#ff8ab0'),snail('#7ac8ff')];CU=[curl('#5ac07a'),curl('#8a7af0')];BE=[bell('#ffd86a'),bell('#8af0ff')];LG=T(log);PU=[puff('#fff0e0'),puff('#ffd0e8')];Z=dots(('#5affe0','#ffe86a','#ff9af0'),.05,3.5);S=[]
    for x,y,s,r,m,q in((-7.0,9.8,1.35,.15,H[0],2.1),(7.2,9.9,1.25,0,BG[1],1.9),(-8.5,1.8,1.2,0,BG[0],1.9),(8.4,2.4,1.25,-.25,H[1],2.0),(.9,10.1,1.1,0,BG[2],1.6),(8.6,-4.4,1.15,0,BG[0],1.8),(-8.4,-4.8,1.15,.3,H[1],1.8),(3.6,10.8,1.0,0,BG[0],1.4)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.15,.75,1.7) for m in SH]+[(m,1.2,.45,1.2) for m in GL]+[(m,1.05,.6,.8) for m in SN]+[(m,1.1,.45,1) for m in CU]+[(m,1.1,.45,1) for m in BE]+[(LG,1.0,.95,.9)]+[(m,1.0,.45,.9) for m in PU],160,seen=S);scatter(rnd,[(m,.5,.35,1) for m in SH]+[(m,.6,.25,1.4) for m in GL],100,seen=S);scatter(rnd,[(m,1,.06,1) for m in Z],320,seen=S,clear=(4.3,6.4))
    light('#e4f0ff',2.6,'#a0c8ff',.95)
    return dict(edge=mat('#1e8f8a',.5,.25),road=mat('#e2c8f2',.7,noise=.05),tiles=['#6fb8a0','#5aa58f','#8fccb4','#6a9cc0'],small=[SH[0],SH[1],GL[0],GL[1],PU[0]])
# ───────── 28 황금 피라미드
def pyramid(rnd):
    ground('#f0c474',.1,.9);SS=mat('#ffd98a',.8,noise=.06);SD=mat('#d8a452',.85);GD=mat('#ffc21e',.2,.15,metal=.4);BL=mat('#2a6ae0',.35);TQ=mat('#2ec4b6',.35);RD=mat('#e8504e',.4);BK=mat('#2a2440',.45)
    def pyr(b):
        for i in range(9):s=3.6*(1-i/9.6);b.cube((0,0,.2+.36*i),(s,s,.37),SS if i%2 else mat('#f6cb74',.8),bev=.03)
        b.cyl((0,0,3.5),.42,.55,GD,r2=0,seg=4,rot=(0,0,pi/4),bev=0);b.cube((0,-1.78,.45),(.7,.3,.9),SD);b.cube((0,-1.9,.4),(.42,.12,.72),BK);b.flat(circ(.24),0,.05,GD,rot=(pi/2,0,0),loc=(0,-1.98,1.05));[b.flat([(0,-.06),(.6,.05),(.55,.16),(0,.08)] if s>0 else [(0,-.06),(-.6,.05),(-.55,.16),(0,.08)],0,.04,TQ,rot=(pi/2,0,0),loc=(s*.2,-1.97,1.05)) for s in(-1,1)]
    def catst(b):
        b.cube((0,.2,.2),(1.3,2.0,.4),SD,bev=.05);b.ball((0,.45,.85),.55,SS,(1,1.4,.85),seg=22);b.ball((0,-.35,1.0),.42,SS,(1,.9,1.2),seg=20);[b.cyl((s*.27,-.55,.55),.13,.7,SS,seg=14) for s in(-1,1)];b.ball((0,-.5,1.7),.42,SS,(1.05,.95,.95),seg=22)
        for s in(-1,1):b.cyl((s*.26,-.45,2.12),.15,.36,SS,r2=.02,seg=10,rot=(0,s*.15,0));b.ball((s*.16,-.86,1.75),.075,TQ,(1.3,.5,.8),seg=10);b.cube((s*.4,-.35,1.55),(.16,.5,.75),mat('#3a78e8',.4),bev=.05);b.cube((s*.4,-.36,1.4),(.18,.52,.1),GD,bev=.02);b.cube((s*.4,-.36,1.7),(.18,.52,.1),GD,bev=.02)
        b.ball((0,-.9,1.62),.06,mat('#ff8a7a',.5),seg=8);b.tor((0,-.4,1.3),.34,.08,GD,seg=24);b.cyl((0,-.72,1.27),.12,.06,RD,rot=(pi/2,0,0),seg=14);b.cube((0,-.55,2.1),(.7,.3,.12),GD)
    def obel(b):
        b.cube((0,0,.12),(.95,.95,.24),SD);b.cyl((0,0,1.4),.4,2.4,SS,r2=.28,seg=4,rot=(0,0,pi/4),bev=.02);b.cyl((0,0,2.78),.29,.4,GD,r2=0,seg=4,rot=(0,0,pi/4),bev=0)
        for i,q in enumerate(('o','s','t','o')):
            z=.65+.45*i;y=-.285+.028*i
            if q=='o':b.flat(circ(.1,14),0,.03,BL,rot=(pi/2,0,0),loc=(0,y,z),bev=.004)
            elif q=='s':b.flat(star(.13,.5),0,.03,RD,rot=(pi/2,0,0),loc=(0,y,z),bev=.004)
            else:b.flat([(-.1,-.08),(.1,-.08),(0,.1)],0,.03,TQ,rot=(pi/2,0,0),loc=(0,y,z),bev=.004)
    def urn(c):
        def f(b): m=mat(c,.5);b.ball((0,0,.42),.4,m,(1,1,1.05),seg=22);b.cyl((0,0,.85),.16,.24,m,r2=.24,seg=18);b.cyl((0,0,.06),.2,.12,m,seg=18);b.tor((0,0,.55),.38,.035,GD,seg=26);b.tor((0,0,.32),.39,.03,BL,seg=26);[b.tube([(s*.18,0,.88),(s*.42,0,.82),(s*.38,0,.6)],.045,m) for s in(-1,1)]
        return T(f)
    def sun(b): b.cyl((0,0,.3),.14,.6,SD,seg=12);b.cyl((0,0,1.15),.48,.12,GD,rot=(pi/2,0,0),seg=30,bev=.03);[b.cyl((.68*math.cos(a),0,1.15+.68*math.sin(a)),.09,.28,GD,r2=0,rot=(0,pi/2-a,0),seg=8,bev=0) for a in np.linspace(0,2*pi,13)[:-1]];b.cyl((0,-.08,1.15),.26,.06,mat('#ff7a3a',.3,.4),rot=(pi/2,0,0),seg=24)
    def scarab(b): b.ball((0,0,.25),.42,TQ,(1,1.25,.6),seg=20);b.tube([(0,-.45,.38),(0,.1,.52),(0,.5,.3)],.02,GD);b.ball((0,-.5,.22),.2,GD,(1.2,.8,.7),seg=14);[b.tube([(s*.3,y,.2),(s*.62,y-.1,.22),(s*.72,y-.05,.0)],.035,GD) for s in(-1,1) for y in(-.25,.05,.35)];b.ball((0,-.82,.28),.2,mat('#ff7a3a',.3,.5),seg=14)
    def sarco(b): b.cube((0,0,.1),(.95,.7,.2),SD);b.cyl((0,0,.75),.3,1.2,GD,r2=.42,seg=20,bev=.06);b.ball((0,-.02,1.55),.4,GD,(1,.85,1),seg=20);[b.cube((0,0,.4+.24*i),(.86-.03*(3-i),.62,.07),BL,bev=.02) for i in range(4)];b.cube((0,.02,1.5),(.98,.5,.6),mat('#3a78e8',.4),bev=.14);b.ball((0,-.2,1.52),.3,GD,(1,.75,1.05),seg=16);[(b.ball((s*.11,-.42,1.57),.05,BK,(1.3,.5,.8),seg=8),b.tube([(s*.05,-.42,1.66),(s*.2,-.4,1.66)],.015,BK)) for s in(-1,1)];[b.tube([(0,-.3,.95),(s*.3,-.28,1.1)],.07,GD) for s in(-1,1)]
    def col(b): b.cube((0,0,.1),(.8,.8,.2),SD);b.cyl((0,0,1.0),.28,1.7,SS,r2=.24,seg=18);[b.tor((0,0,z),.29,.045,q,seg=20) for z,q in((.4,TQ),(1.55,RD),(1.4,GD))];b.cyl((0,0,1.95),.26,.25,SS,r2=.45,seg=18);b.cube((0,0,2.13),(.85,.85,.14),SD)
    def torch(b): b.cyl((0,0,.5),.06,1.0,SD,seg=10);b.cyl((0,0,1.05),.12,.2,GD,r2=.22,seg=16);b.ball((0,0,1.3),.19,mat('#ff8a1e',.4,3.5),(1,1,1.4),seg=12);b.ball((0,0,1.4),.11,mat('#ffe25a',.4,5),(1,1,1.6),seg=10)
    def cact(b): m=mat('#5ab05a',.6);b.cyl((0,0,.55),.22,1.1,m,seg=14,bev=.1);b.ball((0,0,1.1),.22,m,seg=14);[(b.tube([(s*.15,0,z),(s*.45,0,z+.03),(s*.47,0,z+.42)],.12,m),b.ball((s*.47,0,z+.42),.12,m,seg=10)) for s,z in((-1,.45),(1,.6))];b.ball((0,0,1.32),.1,mat('#ff6aa0',.5),seg=10)
    def ripple(b): b.tube([(-.6,0,-.14),(-.2,.1,-.12),(.25,.02,-.12),(.6,.1,-.14)],.05,mat('#fbdc9a',.9),[.2,1,1,.2])
    PM=palmtree(rnd,nut='#a0522a');P=T(pyr);CT=T(catst);OB=T(obel);U=[urn('#d8744a'),urn('#e8b04a'),urn('#5aa0c8')];SU=T(sun);SC=T(scarab);SA=T(sarco);CO=T(col);TO=T(torch);CA=T(cact);RP=T(ripple);RO=rocks(rnd,'#d0a060',4,8);S=[]
    for x,y,s,r,m,q in((-7.2,10.6,1.35,.12,P,3.2),(7.4,10.2,1.0,-.12,P,2.4),(-8.4,1.4,1.35,.4,CT,1.6),(8.5,2.6,1.35,-.35,CT,1.6),(1.0,9.7,1.25,0,OB,.9),(8.4,-4.4,1.3,-.2,SA,.9),(-8.4,-4.6,1.3,0,PM,1.3),(3.2,10.6,1.25,0,PM,1.1)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.1,.5,1.1) for m in U]+[(PM,1.1,.75,2),(OB,.85,.6,1),(SU,1.1,.6,1),(SC,1.1,.65,1.2),(SA,.95,.55,.9),(CO,1.0,.55,1.2),(TO,1.1,.3,1.3),(CA,1.05,.5,1.2),(RO,1.1,.5,1)],150,seen=S);scatter(rnd,[(RO,.5,.25,1),(CA,.5,.3,1),(U[0],.55,.25,.6)],60,seen=S);scatter(rnd,[(RP,1.3,.4,1)],120,seen=S,clear=(4.3,6.4))
    light('#ffeec0',3.4,'#fff0d8',.8)
    return dict(edge=mat('#b8842c',.6),road=mat('#fff0c4',.75,noise=.05),tiles=['#f7cf83','#ecbd68','#ffe2a8','#8fd4c4'],small=[U[0],U[1],SC,RO,CA])
# ───────── 29 시간의 탑
def clock(rnd):
    ground('#453a78',.14,.6);GD=mat('#ffcb4a',.22,.12,metal=.4);BR=mat('#c8824a',.35,.03,metal=.3);WH=mat('#fff8e8',.4,.1);DK=mat('#2a2250',.5);PU=mat('#8a5ae0',.4);GL=mat('#c8f4ff',.05,.1,alpha=.32)
    def face(b,p,r,rot=(pi/2,0,0),h=1.9,m=8.0):
        R=Matrix.Rotation(rot[2],3,'Z')@Matrix.Rotation(rot[1],3,'Y')@Matrix.Rotation(rot[0],3,'X');p=Vector(p);q=lambda x,y,z:p+R@Vector((x,y,z))
        b.cyl(p,r,.12,WH,rot=rot,seg=36,bev=.02);b.tor(p,r,.09*r+.02,GD,rot=rot,seg=40)
        for i in range(12):a=i*pi/6;b.ball(q(r*.78*math.cos(a),r*.78*math.sin(a),.07),r*(.075 if i%3 else .1),DK if i%3 else mat('#ff5a8a',.4),seg=8)
        for l,t,w in((.42,h,.06),(.66,m,.04)):b.tube([q(0,0,.1),q(r*l*math.cos(t),r*l*math.sin(t),.1)],r*w,DK)
        b.ball(q(0,0,.12),r*.1,GD,seg=10)
    def tower(b):
        b.cube((0,0,.2),(1.9,1.9,.4),DK);b.cube((0,0,1.7),(1.3,1.3,3.0),mat('#6a58b8',.6),bev=.06);[b.cyl((x*.65,y*.65,1.7),.1,3.0,GD,seg=12) for x in(-1,1) for y in(-1,1)];b.cube((0,0,3.25),(1.7,1.7,.2),GD);b.cube((0,0,3.95),(1.45,1.45,1.3),mat('#7a68cc',.6),bev=.05);face(b,(0,-.76,3.95),.56,h=2.2,m=.6);face(b,(.76,0,3.95),.5,rot=(pi/2,0,pi/2),h=1,m=3);b.cyl((0,0,5.2),1.15,1.3,PU,r2=.05,seg=4,rot=(0,0,pi/4),bev=.03);b.ball((0,0,5.95),.14,GD);b.cube((0,-.68,.85),(.5,.08,.95),DK,bev=.1);[b.cube((0,-.68,1.75+.55*i),(.28,.06,.35),mat('#ffe88a',.4,2),bev=.05) for i in range(2)]
    def hour(c):
        def f(b): [b.cyl((0,0,z),.48,.12,GD,seg=24) for z in(.06,1.54)];b.ball((0,0,.48),.38,GL,(1,1,1.05),seg=20);b.ball((0,0,1.12),.38,GL,(1,1,1.05),seg=20);b.ball((0,0,.36),.33,mat(c,.6,.5),(1,1,.75),seg=18);b.ball((0,0,1.04),.29,mat(c,.6,.5),(1,1,.7),seg=16);b.cyl((0,0,.75),.025,.5,mat(c,.6,.8),seg=6,bev=0);[b.cyl((.42*math.cos(a),.42*math.sin(a),.8),.045,1.44,BR,seg=10,bev=0) for a in(.5,2.6,4.7)]
        return T(f)
    def pocket(b): face(b,(0,0,.75),.6,rot=(pi/2-.25,0,0),h=1.0,m=2.6);b.cyl((0,.16,1.45),.09,.14,GD,seg=12);b.tor((0,.2,1.6),.13,.035,GD,rot=(pi/2,0,0),seg=18);[b.tor((.12+.17*i,.2-.06*i,1.55-.24*i),.09,.028,GD,rot=(pi/2*(i%2),0,.5),seg=12) for i in range(6)];b.cube((0,.12,.08),(.7,.4,.16),DK)
    def alarm(c):
        def f(b): b.cyl((0,.05,.62),.5,.3,mat(c,.35,coat=.5),rot=(pi/2,0,0),seg=32,bev=.05);face(b,(0,-.12,.62),.4,h=2.4,m=.4);[(b.ball((s*.28,.05,1.16),.2,GD,(1,1,.8),rot=(0,s*.5,0),seg=16),b.tube([(s*.3,.05,.2),(s*.42,.05,0)],.06,GD)) for s in(-1,1)];b.tube([(0,.05,1.12),(0,.05,1.32)],.03,GD);b.ball((0,.05,1.33),.07,GD,seg=8)
        return T(f)
    def cuckoo(b): b.cube((0,0,.95),(1.1,.6,1.2),mat('#a8673a',.6),bev=.05);[b.cube((s*.38,0,1.72),(.95,.85,.13),mat('#5a9a5a',.6),rot=(0,s*.72,0)) for s in(-1,1)];face(b,(0,-.32,.8),.36,h=2,m=5);b.cyl((0,-.3,1.4),.16,.08,DK,rot=(pi/2,0,0),seg=16);b.ball((0,-.42,1.4),.12,mat('#5ad0ff',.5),seg=12);b.ball((0,-.55,1.4),.045,mat('#ffb52e',.4),(1,1.5,1),seg=8);[b.tube([(s*.25,-.1,.35),(s*.25,-.1,0.12)],.015,GD) for s in(-1,1)];[b.cyl((s*.25,-.1,.12),.07,.24,GD,seg=10) for s in(-1,1)];b.cyl((0,.1,.15),.08,.4,DK,seg=10)
    def cog(r,n,c):
        def f(b): b.flat([gearpts(r,n),circ(r*.35,16)[::-1]],.02,.14,mat(c,.3,.05,metal=.35),bev=.02);[b.tube([(r*.35*math.cos(a),r*.35*math.sin(a),.04),(r*.8*math.cos(a),r*.8*math.sin(a),.04)],.02,DK) for a in np.linspace(0,2*pi,6)[:-1]]
        return T(f)
    def cogup(r,n,c):
        def f(b): b.flat([gearpts(r,n),circ(r*.35,16)[::-1]],0,.2,mat(c,.3,.05,metal=.35),rot=(pi/2-.12,0,.2),loc=(0,0,r*1.1),bev=.03);b.tor((0,-.12,r*1.1),r*.62,.03,DK,rot=(pi/2-.12,0,.2),seg=28)
        return T(f)
    def key(b): b.tor((0,0,1.25),.28,.08,GD,rot=(pi/2,0,0),seg=24);b.cyl((0,0,.55),.07,.95,GD,seg=12);[b.cube((.17,0,.18+.2*i),(.26,.09,.1),GD,bev=.02) for i in range(2)];b.ball((0,0,.98),.1,GD);b.ball((0,-.06,1.25),.1,mat('#ff5a8a',.1,.6),seg=8)
    def pend(b): [b.cyl((s*.6,0,1.0),.06,2.0,BR,seg=10) for s in(-1,1)];b.cube((0,0,2.0),(1.45,.25,.14),BR);b.tube([(0,0,1.95),(.3,0,.75)],.025,GD);b.cyl((.33,0,.62),.26,.1,GD,rot=(pi/2,0,0),seg=24);b.ball((.33,-.07,.62),.1,mat('#8ae8ff',.1,.8),seg=8);b.cube((0,0,.05),(1.5,.5,.1),DK)
    TW=T(tower);HG=[hour('#ffd86a'),hour('#ff8ac8'),hour('#8af0c0')];PK_=T(pocket);AL=[alarm('#ff5a7a'),alarm('#4ab8ff'),alarm('#5ad08a')];CK=T(cuckoo);CG=[cog(.5,10,'#e8b04a'),cog(.35,8,'#b0b8d8'),cog(.65,12,'#c8824a')];CU=[cogup(.6,10,'#e8b04a'),cogup(.85,14,'#c8824a')];KY=T(key);PD=T(pend);Z=dots(('#ffe08a','#c8b0ff',W_),.045,3.5);S=[]
    for x,y,s,r,m,q in((-7.0,10.0,1.15,.15,TW,1.9),(7.0,9.8,1.7,-.15,PK_,1.7),(-8.4,1.6,1.7,.2,HG[0],1.3),(8.5,2.4,1.5,-.25,CK,1.4),(.9,10.0,1.35,0,PD,1.4),(8.6,-4.4,1.0,-.2,TW,1.5),(-8.4,-4.6,1.55,.25,AL[0],1.3),(3.6,10.8,1.5,0,CU[1],1.5)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.1,.5,1.1) for m in HG]+[(m,1.1,.55,1.1) for m in AL]+[(m,1.1,.75,1) for m in CU]+[(PK_,1.0,.65,1.3),(CK,1.0,.7,1),(KY,1.1,.4,1.3),(PD,.95,.8,.8)],140,seen=S);scatter(rnd,[(m,1.1,.6,1) for m in CG],110,seen=S);scatter(rnd,[(m,1,.05,1) for m in Z],300,seen=S,clear=(4.3,6.4))
    light('#fff0dc',2.7,'#b8a8ff',.95)
    return dict(edge=mat('#ffc83a',.3,.5,metal=.2),road=mat('#b9a4ec',.5,noise=.05),tiles=['#6e60b0','#5c4f9c','#8a7acc','#54629e'],small=[HG[0],AL[0],AL[1],KY,CU[0]])
# ───────── 30 첫 별의 신전
def origin(rnd):
    ground('#101440',.22,.45);GD=mat('#ffd35a',.2,.4,metal=.3);WH=mat('#f4f0ff',.35,.05);SK=mat('#8ac8ff',.1,1.0);PK=mat('#ff9ae8',.1,1.0);DK=mat('#2a2a70',.5);LT=mat('#fff6c8',.3,4)
    def temple(b):
        for i in range(3):b.cyl((0,0,.12+.2*i),2.1-.25*i,.22,WH,seg=40,bev=.03);b.tor((0,0,.22+.2*i),2.08-.25*i,.03,GD,seg=48)
        for i in range(8):a=i*pi/4+pi/8;x,y=1.35*math.cos(a),1.35*math.sin(a);b.cyl((x,y,1.65),.15,2.0,WH,seg=16);b.tor((x,y,.72),.17,.045,GD,seg=16);b.tor((x,y,2.6),.17,.045,GD,seg=16)
        b.tor((0,0,2.78),1.38,.15,WH,seg=40);b.ball((0,0,2.85),1.35,mat('#4a5ae0',.2,.25,coat=.5),(1,1,.75),seg=36);[b.tor((0,0,2.85),1.36,.03,GD,rot=(pi/2,0,i*pi/4),sc=(1,.75,1),seg=40) for i in range(4)];b.flat(star(.5,.45),0,.16,LT,rot=(pi/2,0,0),loc=(0,0,4.35),bev=.05);b.ball((0,0,1.35),.42,mat('#fff2b0',.3,3),seg=20);b.cyl((0,0,.8),.25,.4,GD,seg=18)
    def const(P,E,c):
        def f(b):
            [b.tube([P[i],P[j]],.022,mat('#a8c8ff',.4,1.4)) for i,j in E]
            for i,p in enumerate(P):b.ball(p,.13 if i%3 else .19,mat(c,.4,3.5),seg=12)
            b.cyl((0,0,.05),.32,.1,DK,seg=20);b.tube([(0,0,.05),P[0]],.018,mat('#a8c8ff',.4,.8))
        return T(f)
    def moon_(b): P=[(.75*math.cos(a),.75*math.sin(a)) for a in np.linspace(.75,2*pi-.75,26)]+[(.33+.58*math.cos(a),.58*math.sin(a)) for a in np.linspace(2*pi-1.05,1.05,20)];b.flat(P,0,.24,mat('#ffe98a',.3,.9),rot=(pi/2,0,.0),loc=(0,0,1.05),bev=.07);b.tube([(.35,0,1.6),(.45,0,1.2)],.015,GD);b.flat(star(.18,.5),0,.08,LT,rot=(pi/2,0,0),loc=(.46,0,1.05),bev=.02);b.cyl((0,0,.12),.4,.24,DK,seg=22);b.tor((0,0,.24),.38,.035,GD,seg=26)
    def comet(c):
        def f(b): b.ball((-.5,-.1,.7),.3,mat(c,.3,2.5),seg=18);[b.tube([(-.45,-.1+y,.72+z),(.2,y*1.3,1.05+z*1.3),(1.1,y*1.6,1.7+z*1.7)],.12,mat(q,.4,1.3),[1.2,.7,.05]) for y,z,q in((0,0,c),(-.12,-.1,'#ffffff'),(.12,.1,'#8ac8ff'))]
        return T(f)
    def ring(c):
        def f(b): b.tor((0,0,1.1),.85,.11,WH,rot=(pi/2,0,0),seg=44);b.tor((0,-.1,1.1),.85,.035,mat(c,.4,4),rot=(pi/2,0,0),seg=44);b.cyl((0,0,1.1),.8,.03,mat(c,.2,.7,alpha=.35,coat=0),rot=(pi/2,0,0),seg=40,bev=0);[b.ball((.9*math.cos(a),-.02,1.1+.9*math.sin(a)),.12,GD,seg=12) for a in np.linspace(0,2*pi,7)[:-1]];b.cube((0,0,.12),(1.2,.6,.24),DK)
        return T(f)
    def pillar(c):
        def f(b): b.cyl((0,0,.12),.42,.24,DK,seg=8);b.cyl((0,0,1.0),.25,1.6,WH,r2=.2,seg=8);[b.tor((0,0,z),.25,.04,GD,seg=8) for z in(.35,1.65)];b.cyl((0,0,2.15),.24,.42,mat(c,.1,1.2),r2=0,seg=6,bev=0);b.cyl((0,0,1.85),.24,.2,mat(c,.1,1.2),r2=0,rot=(pi,0,0),seg=6,bev=0)
        return T(f)
    def planet(c,c2,rg):
        def f(b): b.ball((0,0,.95),.6,mat(c,.45,.2,noise=.12),seg=30);b.tor((0,0,.8),.58,.035,mat(c2,.5,.4),seg=34);b.tor((0,0,.95),.95,.07,mat(rg,.4,.9),rot=(.4,.3,0),sc=(1,1,.25),seg=44)
        return T(f)
    def star_(c,e=1.6):
        def f(b): b.flat(star(.42,.5),0,.2,mat(c,.25,e),rot=(pi/2-.4,0,rnd.uniform(-.3,.3)),loc=(0,0,.52),bev=.08)
        return T(f)
    def swirl(c):
        def f(b): [b.tube([(r*math.cos(a+k),r*math.sin(a+k)*.75,-.13) for r,a in((.15,0),(.45,1.0),(.8,1.8),(1.2,2.5),(1.6,3.0))],.07,mat(c,.5,.8),[.6,1.2,1,.6,.1]) for k in np.linspace(0,2*pi,5)[:-1]];b.ball((0,0,-.12),.2,mat('#fff2d8',.4,2.5),(1,1,.4),seg=12)
        return T(f)
    TM=T(temple);CN=[const([(-.7,0,.9),(-.25,0,1.35),(.25,0,1.15),(.7,0,1.6),(.55,0,2.1),(.05,0,2.0),(.25,0,1.15)],[(0,1),(1,2),(2,3),(3,4),(4,5),(5,1)],'#fff2b0'),const([(0,0,.8),(-.6,0,1.3),(-.35,0,1.95),(.35,0,1.95),(.6,0,1.3)],[(0,2),(2,4),(4,1),(1,3),(3,0)],'#8af0ff'),const([(-.8,0,1.9),(-.4,0,1.2),(0,0,1.75),(.4,0,1.2),(.8,0,1.9)],[(0,1),(1,2),(2,3),(3,4)],'#ffb0f0')];MO=T(moon_);CO=[comet('#ffe06a'),comet('#ff8ae0')];RG=[ring('#6af0ff'),ring('#ff8af0')];PL=[pillar('#8ae8ff'),pillar('#ffa8f0'),pillar('#fff08a')];PN=[planet('#6a7aff','#b0c8ff','#ffd35a'),planet('#ff8ab0','#ffd0e0','#8af0ff')];X=[star_('#ffe06a'),star_('#ffb0f0'),star_('#a0e8ff')];CY=[crystal('#8ae8ff',1.0),crystal('#c8a0ff',1.0),crystal('#ffe88a',.9)];SW=[swirl('#5a6aff'),swirl('#b05aff'),swirl('#3aa8e0')];Z=dots((W_,'#8ae8ff','#ffd0f0','#ffe88a'),.045,4.5);S=[]
    for x,y,s,r,m,q in((-6.9,9.9,1.25,0,TM,2.7),(7.0,9.7,1.6,-.1,MO,1.4),(-8.4,1.6,1.45,.3,RG[0],1.5),(8.5,2.4,1.55,0,PN[0],1.7),(1.0,10.0,1.45,0,CN[1],1.3),(8.5,-4.4,.95,0,TM,2.0),(-8.4,-4.6,1.4,.2,CO[0],1.6),(4.0,10.8,1.3,0,PL[0],.8)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.1,.8,1) for m in CN]+[(m,1.05,.8,.8) for m in CO]+[(m,1.0,.8,.7) for m in RG]+[(m,1.1,.4,1.1) for m in PL]+[(m,.95,.8,.8) for m in PN]+[(m,1.1,.45,1.4) for m in X]+[(m,1.1,.5,1.2) for m in CY]+[(MO,.9,.6,.7)],150,seen=S);scatter(rnd,[(m,1.1,1.2,1) for m in SW],40,seen=S);scatter(rnd,[(m,.45,.2,1) for m in CY+X],80,seen=S);scatter(rnd,[(m,1,.05,1) for m in Z],460,seen=S,clear=(4.3,6.4))
    light('#f0ecff',2.8,'#8a94ff',.95)
    return dict(edge=mat('#ffd35a',.3,1.1),road=mat('#dcd6ff',.4,.05,noise=.04),tiles=['#4a52b4','#3c4398','#6a72d8','#5a429e'],small=[CY[0],CY[1],X[0],X[2],CY[2]])
themes.TH.update(pirate=pirate,blossom=blossom,jungle=jungle,ice=ice,neon=neon,kitchen=kitchen,mushroom=mushroom,pyramid=pyramid,clock=clock,origin=origin)
