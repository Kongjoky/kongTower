from themes import *
import themes
def pick(rnd,L): return rnd.choice(L)
def toy(rnd):
    ground('#f2c48a',.06,.55);RD,YL,BL,GR,PK,WH,PU='#ff4f5e','#ffc930','#3f9bff','#46c46a','#ff8cc0','#fff8ee','#9a6aff';CS=[RD,YL,BL,GR,PU]
    # 마룻바닥 줄과 별 카펫
    for i in range(-14,16):
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0,i*1.25,-.15));o=bpy.context.object;o.scale=(60,.03,.03);o.data.materials.append(mat('#d9a468',.7))
    def block(c,ch):
        def f(b):
            b.cube((0,0,.36),(.72,.72,.72),mat(c,.35),bev=.07)
            for r,l in(((pi/2,0,0),(0,-.365,.36)),((0,0,0),(0,0,.725)),((pi/2,0,pi/2),(.365,0,.36))):b.flat({'s':star(.24,.5),'o':[(.22*math.cos(a*pi/12),.22*math.sin(a*pi/12)) for a in range(24)],'t':[(-.22,-.17),(.22,-.17),(0,.23)],'h':[(.013*16*math.sin(t)**3,.013*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in [i*2*pi/24 for i in range(24)]]}[ch],0,.03,mat(WH,.4),rot=r,loc=l,bev=.005)
        return T(f)
    def tower(b):
        for i,(x,c) in enumerate(((0,BL),(.1,YL),(-.05,RD),(.06,GR))):b.cube((x,0,.36+.72*i),(.7,.7,.7),mat(c,.35),rot=(0,0,.2*i),bev=.07)
        b.cyl((.05,0,3.2),.5,.8,mat(PU,.35),r2=0,seg=4,rot=(0,0,.8),bev=.03)
    def teddy(c,c2):
        def f(b):
            m=mat(c,.85);e=mat(c2,.85);b.ball((0,0,.62),.55,m,(1,.9,1.05));b.ball((0,-.36,.58),.34,e,(1,.5,1.1));b.ball((0,-.05,1.4),.46,m);b.ball((0,-.42,1.3),.2,e,(1.1,.8,.85));b.ball((0,-.6,1.36),.07,'#3a2418')
            for s in(-1,1):b.ball((s*.36,0,1.76),.18,m);b.ball((s*.36,-.1,1.76),.1,e);b.ball((s*.17,-.42,1.5),.06,'#2a1a14');b.ball((s*.55,-.15,.85),.2,m,(1,1,1.5),rot=(0,s*-.6,0));b.ball((s*.35,-.5,.2),.24,m,(1,1.3,1));b.ball((s*.35,-.78,.22),.13,e,(1,.4,1))
            for s in(-1,1):b.ball((s*.14,-.42,1.0),.11,mat(RD,.4),(1.2,.6,.9))
            b.ball((0,-.46,1.0),.06,mat(RD,.4))
        return T(f)
    def duck(b):
        m=mat(YL,.25,coat=.6);b.ball((0,0,.42),.5,m,(.95,1.25,.8));b.ball((0,-.35,.95),.33,m);b.ball((0,-.68,.9),.13,mat('#ff8a2a',.3),(1.3,1,.5));b.ball((0,.6,.62),.18,m,(1,1.1,1.1))
        for s in(-1,1):b.ball((s*.14,-.6,1.04),.055,'#22182a');b.ball((s*.45,.08,.5),.24,m,(.4,1.2,.8))
    def ball_(c,c2):
        def f(b):
            b.ball((0,0,.5),.5,mat(c,.2,coat=.6),seg=30)
            b.tor((0,0,.5),.485,.05,mat(WH,.3),rot=(.5,.3,0),seg=40);b.flat(star(.2,.5),0,.04,mat(c2,.3),rot=(.5,.0,0),loc=(0,-.23,.93),bev=.01)
        return T(f)
    def crayon(c):
        def f(b): b.cyl((0,0,.14),.14,1.3,mat(c,.4),rot=(0,pi/2,0));b.cyl((.78,0,.14),.13,.28,mat(c,.4),r2=.03,rot=(0,pi/2,0));b.cyl((-.05,0,.14),.148,.7,mat(WH,.6),rot=(0,pi/2,0),bev=0);b.cyl((-.05,0,.14),.152,.1,mat(c,.4),rot=(0,pi/2,0),bev=0)
        return T(f)
    def train(b):
        def car(x,c,h=.55):
            b.cube((x,0,.28+h/2),(1.0,.7,h),mat(c,.35),bev=.07)
            for s in(-1,1):
                for q in(-.3,.3):b.cyl((x+q,s*.37,.2),.2,.09,mat(YL,.4),rot=(pi/2,0,0));b.cyl((x+q,s*.42,.2),.07,.05,mat(RD,.4),rot=(pi/2,0,0))
        car(0,BL,.5);b.cyl((.1,0,.78),.3,.95,mat(RD,.3),rot=(0,pi/2,0));b.cube((-.35,0,1.05),(.45,.72,.8),mat(BL,.35),bev=.05);b.cube((-.35,0,1.5),(.62,.88,.1),mat(YL,.35));b.cyl((.38,0,1.2),.09,.4,mat('#3a3050',.4),r2=.15);b.ball((.6,0,.78),.14,mat(YL,.3,.6));[b.ball((.45+.22*i,0,1.6+.25*i),.16+.05*i,mat(WH,.9)) for i in range(3)]
        for i,c in enumerate((GR,PK)):
            car(-1.25-1.15*i,c,.4);[b.ball((-1.25-1.15*i+q,0,.82),.2,mat(pick(rnd,CS),.3)) for q in(-.25,.1,.32)]
    def ring(b):
        b.cyl((0,0,.08),.5,.12,mat(WH,.5))
        for i,c in enumerate((RD,'#ff9a30',YL,GR,BL)):b.tor((0,0,.22+.2*i),.36-.05*i,.13,mat(c,.25,coat=.5))
        b.ball((0,0,1.25),.14,mat(PU,.3))
    def top_(b): b.ball((0,0,.5),.45,mat(PK,.25,coat=.5),(1,1,.75));b.tor((0,0,.5),.44,.05,mat(YL,.3));b.cyl((0,0,.14),.12,.3,mat(BL,.3),r2=.02,rot=(pi,0,0));b.cyl((0,0,.95),.05,.35,mat(YL,.3));b.ball((0,0,1.14),.08,mat(RD,.3))
    def rocket(b): b.cyl((0,0,.95),.36,1.1,mat(WH,.35),r2=.3);b.ball((0,0,1.5),.31,mat(RD,.3),(1,1,1.9));b.ball((0,-.33,1.1),.14,mat(BL,.1),(1,.4,1));[b.cube((.38*math.cos(a),.38*math.sin(a),.42),(.36,.09,.5),mat(RD,.35),rot=(0,0,a)) for a in(pi/6,pi/6+2*pi/3,pi/6+4*pi/3)]
    def jack(c):
        def f(b):
            for i in range(3):
                a=i*pi/2;r=(0,0,0) if i==0 else (pi/2,0,0) if i==1 else (0,pi/2,0);b.cyl((0,0,.2),.035,.42,mat(c,.25,metal=.3),rot=r,seg=10)
            for d in((0,0,.21),(0,0,-.21),(.21,0,0),(-.21,0,0),(0,.21,0),(0,-.21,0)):b.ball((d[0],d[1],.2+d[2]),.06,mat(c,.25,metal=.3),seg=10)
        return T(f)
    def castle(b):
        m=mat('#ffe2b0',.6)
        for x,y in((-1,-.6),(1,-.6),(-1,.8),(1,.8)):b.cyl((x,y,.9),.4,1.8,m,seg=22);b.cyl((x,y,2.15),.52,.8,mat(RD if x*y<0 else BL,.4),r2=0,seg=22);b.ball((x,y,2.6),.07,YL)
        b.cube((0,.1,.65),(2.0,1.4,1.3),m,bev=.05);b.cube((0,-.62,.42),(.6,.1,.84),mat('#7a4a2a',.6),bev=.1);[b.cube((-.8+.4*i,-.55,1.38),(.22,.2,.2),m,bev=.03) for i in range(5)]
    def dot(c): 
        def f(b): b.ball((0,0,-.08),.1,mat(c,.3),(1,1,.5),seg=12)
        return T(f)
    B_=[block(c,k) for c,k in((RD,'s'),(BL,'o'),(GR,'t'),(PK,'h'),(YL,'s'))];TD=[teddy('#c98a52','#ffe0b0'),teddy('#ff9cc4','#fff0f6'),teddy('#9ab8ff','#eef4ff')];Dk=T(duck);BA=[ball_(RD,YL),ball_(BL,WH),ball_(GR,YL)];CR=[crayon(c) for c in CS];TR=T(train);RI=T(ring);TP=T(top_);RO=T(rocket);J=[jack(c) for c in(RD,BL,YL)];CA=T(castle);TW_=T(tower);Z=[dot(c) for c in CS];S=[]
    for x,y,s,r,m,q in((-7.6,9.6,1.5,.15,CA,2.4),(7.2,9.5,1.5,-.2,TD[0],1.4),(-8.0,1.4,1.55,.25,TD[1],1.3),(8.3,1.8,1.2,-.4,TW_,1.1),(1.0,9.6,1.15,.1,TR,2.6),(8.2,-4.6,1.45,-.3,Dk,1.2),(-8.2,-4.6,1.3,.3,TD[2],1.2)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.1,.6,1.3) for m in B_]+[(m,1.05,.55,1) for m in BA]+[(m,1.1,.8,.9) for m in CR]+[(RI,1.1,.55,1.2),(TP,1.1,.5,1.1),(RO,1.1,.6,1.1),(Dk,1,.6,1),(TD[0],.75,.6,.6),(TD[1],.75,.6,.6),(TW_,.8,.6,.8)]+[(m,1.2,.3,.6) for m in J],150,seen=S);scatter(rnd,[(m,.45,.35,1) for m in B_]+[(m,.45,.3,1) for m in BA]+[(m,1,.25,1) for m in J],90,seen=S);scatter(rnd,[(m,1,.1,1) for m in Z],200,seen=S,clear=(4.3,6.4))
    light('#fff2da',3.0,'#ffeede',.85)
    return dict(edge=mat('#8a5a34',.6),road=mat('#ffe9c2',.5,noise=.03),tiles=['#8fd0ff','#ffd873','#a8e6a0','#ffb3c8'],small=[B_[0],B_[1],B_[2],BA[0],TP])
def library(rnd):
    ground('#4b3a63',.12,.8);G_=mat('#f0c04a',.3,.1,metal=.3);BK=['#c8374a','#3466c8','#2f9a6a','#8a4ac8','#e08a2a','#2a8aa8']
    def book(c,op=False):
        def f(b):
            if op:
                for s in(-1,1):b.cube((s*.42,0,.12),(.84,1.1,.06),mat(c,.5),rot=(0,s*-.12,0),bev=.02);b.cube((s*.4,0,.21),(.76,1.0,.12),mat('#fff3d8',.8),rot=(0,s*-.1,0),bev=.02);[b.cube((s*.4,-.32+.16*i,.29),(.5,.035,.01),mat('#b09a80',.8),rot=(0,s*-.1,0),bev=0) for i in range(5)]
            else:b.cube((0,0,.05),(1.0,1.3,.06),mat(c,.45),bev=.02);b.cube((.03,0,.18),(.92,1.2,.2),mat('#fff3d8',.8),bev=.01);b.cube((0,0,.31),(1.0,1.3,.06),mat(c,.45),bev=.02);b.cyl((-.5,0,.18),.16,1.3,mat(c,.45),rot=(pi/2,0,0));b.flat(star(.2,.5),.345,.02,G_,bev=.004)
        return T(f)
    def stack(b):
        z=0
        for i in range(5):
            c=pick(rnd,BK);a=rnd.uniform(-.5,.5);h=.24;R=Matrix.Rotation(a,3,'Z');b.cube((0,0,z+h/2),(1.05,.8,h),mat('#fff3d8',.8),rot=(0,0,a),bev=.01)
            for q in(.02,h-.02):b.cube((0,0,z+q),(1.12,.86,.045),mat(c,.45),rot=(0,0,a),bev=.01)
            v=R@Vector((0,.41,0));b.cube((v.x,v.y,z+h/2),(1.12,.05,h),mat(c,.45),rot=(0,0,a),bev=.01);z+=h+.01
    def shelf(b):
        w=mat('#7a4a2c',.6)
        for x in(-1.25,1.25):b.cube((x,0,1.5),(.14,.6,3.0),w,bev=.03)
        b.cube((0,.27,1.5),(2.5,.06,3.0),mat('#5e3620',.7),bev=0);b.cube((0,0,3.05),(2.8,.75,.16),w,bev=.04)
        for i in range(4):
            z=.1+i*.76;b.cube((0,0,z),(2.5,.6,.09),w,bev=.01);x=-1.12
            while x<1.05:
                t=rnd.uniform(.11,.2);h=rnd.uniform(.42,.6);b.cube((x+t/2,-.05,z+.05+h/2),(t*.94,.42,h),mat(pick(rnd,BK+['#ffe0a0','#f4f0ff']),.5),bev=.012);x+=t+(.18 if rnd.random()<.08 else .005)
        for x in(-1.25,1.25):b.ball((x,0,3.25),.14,G_)
    def candle(n):
        def f(b):
            for i in range(n):
                x,y=(0,0) if n==1 else (.2*math.cos(i*2.1),.2*math.sin(i*2.1));h=.5+.22*(i%3);b.cyl((x,y,h/2),.11,h,mat('#fff2dc',.5),bev=.02);b.ball((x,y,h+.13),.075,mat('#ffb83a',.4,5),(1,1,1.9),seg=10)
            b.cyl((0,0,.02),.2+.12*(n>1),.05,G_)
        return T(f)
    def globe(b): b.cyl((0,0,.08),.38,.14,mat('#7a4a2c',.5));b.cyl((0,0,.3),.06,.4,G_);b.ball((0,0,.95),.48,mat('#3a94e0',.3,.1));b.tor((0,0,.95),.55,.035,G_,rot=(pi/2,.4,0));[b.ball((.36*math.cos(a)*math.cos(h),.36*math.sin(a)*math.cos(h),.95+.36*math.sin(h)),.19,mat('#58c06a',.5)) for a,h in((-1.4,.2),(-.3,.5),(-2.4,-.3),(1,.1),(-1.0,-.7),(2.4,.6))]
    def ink(c):
        def f(b): b.cyl((0,0,.22),.3,.44,mat(c,.1,.15,coat=.7),r2=.24,seg=8);b.cyl((0,0,.5),.13,.14,mat('#2a2038',.4));b.tube([(.05,0,.5),(.2,.05,1.0),(.45,.1,1.5)],.05,mat('#fff6ff',.6),[.4,2.4,.3])
        return T(f)
    def scroll(b): b.cube((0,0,.05),(.9,1.2,.03),mat('#ffeac0',.8),bev=0);[b.cyl((0,s*.62,.1),.1,1.05,mat('#e8c890',.7),rot=(0,pi/2,0)) for s in(-1,1)];[b.cube((0,-.35+.18*i,.07),(.6,.03,.01),mat('#a08060',.8),bev=0) for i in range(5)]
    def fly(c):
        def f(b):
            for s in(-1,1):b.cube((s*.36,0,1.35),(.74,.85,.05),mat(c,.45),rot=(0,s*-.55,0),bev=.02);b.cube((s*.34,0,1.41),(.66,.76,.08),mat('#fff3d8',.7,.15),rot=(0,s*-.55,0),bev=.01)
        return T(f)
    def arch(b):
        m=mat('#a89ac8',.6)
        for x in(-1.3,1.3):b.cyl((x,0,1.4),.3,2.8,m,seg=20);b.cube((x,0,.1),(.85,.85,.25),m);b.cube((x,0,2.85),(.8,.8,.22),m)
        b.tor((0,0,2.85),1.3,.24,m,rot=(pi/2,0,0),seg=40);b.ball((0,-.1,4.15),.3,mat('#8affe8',.1,1.6),(1,1,1.4),seg=8);b.tor((0,0,1.6),.95,.05,mat('#c08aff',.3,2.0),rot=(pi/2,0,0))
    def crystal(b): b.cyl((0,0,.12),.4,.24,G_,seg=8);b.ball((0,0,.72),.44,mat('#9a7aff',.05,.55,coat=.8),seg=28);b.ball((-.14,-.3,.9),.08,mat('#ffffff',.2,1.5))
    def key(b): b.tor((0,-.3,.05),.2,.06,G_);b.cube((0,.25,.05),(.1,.8,.09),G_,bev=.02);b.cube((.14,.5,.05),(.22,.1,.09),G_,bev=.02);b.cube((.12,.32,.05),(.18,.09,.09),G_,bev=.02)
    def rune(c):
        def f(b): b.flat(star(.12,.4,4),-.1,.02,mat(c,.4,2.4),bev=0)
        return T(f)
    BO=[book(c) for c in BK[:4]];OP=[book(c,True) for c in(BK[0],BK[1],BK[3])];ST=[T(stack) for _ in range(3)];SH=[T(shelf) for _ in range(2)];CN=[candle(1),candle(3),candle(3)];GL=T(globe);IK=[ink(c) for c in('#3a6aff','#c83a9a','#2ab88a')];SC=T(scroll);FL=[fly(c) for c in(BK[0],BK[2],BK[4])];AR=T(arch);CB=T(crystal);KY=T(key);Z=[rune(c) for c in('#ffe27a','#c08aff','#7ae8ff')];S=[]
    for x,y,s,r,m,q in((-7.6,9.4,1.35,.12,SH[0],1.9),(-4.0,10.4,1.3,0,SH[1],1.8),(7.4,9.4,1.35,-.15,SH[1],1.9),(1.4,10.2,1.05,0,AR,1.9),(-8.4,1.8,1.3,.35,SH[1],1.8),(8.5,1.4,1.4,-.2,GL,1.0),(8.3,-4.4,1.35,-.3,ST[0],1.0),(-8.2,-4.4,1.4,.2,OP[0],1.3)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.05,.75,1) for m in BO]+[(m,1.05,.9,1) for m in OP]+[(m,1.05,.7,1.6) for m in ST]+[(m,1.2,.35,1.6) for m in CN]+[(GL,.95,.55,1),(SC,1,.75,1),(CB,1.05,.5,1.3),(KY,1,.6,.5),(SH[0],.8,1.3,.8)]+[(m,1.1,.4,1) for m in IK]+[(m,1,.8,1) for m in FL],160,seen=S);scatter(rnd,[(m,.45,.35,1) for m in BO]+[(CN[0],.8,.2,2),(SC,.45,.4,1)],80,seen=S);scatter(rnd,[(m,1,.12,1) for m in Z],240,seen=S,clear=(4.3,6.4))
    light('#ffe6c8',2.7,'#b8a4ff',.95)
    return dict(edge=mat('#d8a840',.35,.12,metal=.25),road=mat('#b8485e',.8,noise=.06),tiles=['#e8d6b8','#d6bd98','#f4e8d0','#c4a884'],small=[ST[0],ST[1],CN[1],GL,CB])
def honey(rnd):
    ground('#a9d45c',.14,.8);HN=mat('#ffab1c',.08,.12,coat=.8);WX=mat('#ffd873',.45)
    def hexs(n,c):
        def f(b):
            P=[(0,0)]+[(.86*math.cos(i*pi/3+pi/6),.86*math.sin(i*pi/3+pi/6)) for i in range(6)]
            for i,(x,y) in enumerate(P[:n]):
                h=.35+.18*((i*5)%3);b.cyl((x,y,h/2),.5,h,mat(c,.5),seg=6,bev=.03);b.cyl((x,y,h+.005),.38,.05,HN if i%3!=1 else mat('#c87a18',.6),seg=6,bev=0)
        return T(f)
    def hive(b):
        m=mat('#f0b040',.7)
        for i,(r,z) in enumerate(((.8,.25),(.95,.62),(.95,1.0),(.82,1.36),(.6,1.68),(.32,1.94))):b.tor((0,0,z),r*.72,r*.34,m,seg=30)
        b.ball((0,0,1.0),.85,m,(1,1,1.1));b.ball((0,-.93,.75),.3,mat('#5a3210',.8),(1,.5,1.15));b.tor((0,-1.02,.75),.29,.07,mat('#ffe08a',.5),rot=(pi/2,0,0))
    def pot(b):
        m=mat('#e8823a',.35);b.ball((0,0,.5),.58,m,(1,1,.9));b.cyl((0,0,.95),.42,.2,m,r2=.46);b.cyl((0,0,1.05),.38,.05,HN,bev=0);b.cube((0,-.52,.5),(.6,.12,.34),mat('#fff3d0',.6),bev=.05);[b.ball((x,-.44,.98-.16*i),.11-.01*i,HN,(1,.6,1.3)) for i,x in enumerate((-.2,-.2,-.19))];b.tube([(.1,0,1.0),(.3,0,1.6)],.05,'#a8703a');b.ball((.34,0,1.72),.17,mat('#c88a4a',.6),(1,1,1.1))
    def flower(c,h=1.2,n=8):
        def f(b):
            b.tube([(0,0,0),(.06,0,h*.5),(0,0,h)],.055,'#4aa844');[b.ball((s*.2,0,h*.4+.1*s),.17,mat('#5cc054',.6),(1.3,.6,.25),rot=(0,s*-.5,0)) for s in(-1,1)]
            for i in range(n):a=i*2*pi/n;b.ball((.32*math.cos(a),-.08+.32*math.sin(a)*.75,h+.1+.2*math.sin(a)),.21,mat(c,.45),(1.2,.75,.32),rot=(.6,0,a),seg=14)
            b.ball((0,-.12,h+.13),.2,mat('#ffb020',.6),(1,.8,.7))
        return T(f)
    def tulip(c):
        def f(b): b.tube([(0,0,0),(.03,0,.6)],.045,'#4aa844');[b.ball((.1*math.cos(a),.1*math.sin(a),.78),.17,mat(c,.4),(.75,.75,1.35),seg=14) for a in(0,1.57,3.14,4.71)];b.ball((.16,0,.28),.18,mat('#5cc054',.6),(.35,.5,1.4),rot=(0,.5,0))
        return T(f)
    def bee(b):
        m=mat('#ffd02a',.4);k=mat('#3a2418',.5);b.ball((0,.05,1.2),.36,m,(.95,1.25,.95))
        for y in(-.05,.22):b.tor((0,y+.05,1.2),.33,.055,k,rot=(pi/2,0,0),seg=24)
        b.ball((0,-.42,1.26),.27,m);[b.ball((s*.11,-.65,1.32),.05,k) for s in(-1,1)];[b.tube([(s*.08,-.5,1.5),(s*.16,-.62,1.72)],.02,k) for s in(-1,1)];[b.ball((s*.16,-.62,1.74),.045,k) for s in(-1,1)];[b.ball((s*.36,.1,1.58),.28,mat('#e8f8ff',.2,.25,alpha=.75),(1.15,.7,.16),rot=(0,s*-.5,0)) for s in(-1,1)]
    def drip(b):
        for i in range(5):b.ball((rnd.uniform(-.5,.5),rnd.uniform(-.4,.4),.0),rnd.uniform(.25,.5),HN,(1,1,.22))
    def dipper(b): b.tube([(-.7,0,.12),(.4,0,.2)],.06,'#b87a3e');[b.tor((.45+.1*i,0,.22),.1+.06*math.sin(i*.8),.05,mat('#d8a060',.5),rot=(0,pi/2,0),seg=18) for i in range(5)]
    def bush(b):
        for i in range(6):b.ball((rnd.uniform(-.4,.4),rnd.uniform(-.35,.35),rnd.uniform(.2,.5)),rnd.uniform(.26,.42),mat('#6cc456',.8),seg=14)
        for i in range(6):b.ball((rnd.uniform(-.55,.55),-.42,rnd.uniform(.2,.75)),.08,mat(pick(rnd,['#ffffff','#ff8ac0','#ffe04a']),.4),seg=8)
    def castle(b):
        for x,y,h,r in((0,0,2.6,.85),(-1.25,-.2,1.7,.6),(1.25,-.2,1.9,.6)):
            b.cyl((x,y,h/2),r,h,WX,seg=6,bev=.05);b.cyl((x,y,h+.45),r*1.2,.95,mat('#ff8a2a',.4),r2=.0,seg=6,bev=.02);b.ball((x,y,h+1.0),.12,mat('#fff2a0',.3,.8));[b.cyl((x+r*.88*math.cos(a),y+r*.88*math.sin(a),h*q),.2,.1,mat('#8a4a10',.6),rot=(0,pi/2,a),seg=6,bev=0) for a in(-pi/2-.52,-pi/2+.52) for q in(.45,.75)]
        b.cube((0,-.78,.45),(.62,.14,.9),mat('#8a4a10',.6),bev=.12)
    def petal(c):
        def f(b): b.ball((0,0,-.1),.09,mat(c,.5),(1.3,.8,.25),seg=10)
        return T(f)
    HX=[hexs(7,'#ffc23a'),hexs(4,'#ffb52a'),hexs(3,'#ffcf5a')];HV=T(hive);PT=T(pot);FL=[flower(c) for c in('#ff7ab0','#ffffff','#b07aff','#ff6a4a')]+[flower('#ffe25a',1.7,11)];TU=[tulip(c) for c in('#ff5a7a','#ffa030','#c87aff')];BE=T(bee);DR=[T(drip) for _ in range(3)];DP=T(dipper);BU=[T(bush) for _ in range(2)];CS_=T(castle);Z=[petal(c) for c in('#ffffff','#ff9ac8','#ffe98a')];S=[]
    for x,y,s,r,m,q in((-7.4,9.8,1.35,.15,CS_,2.4),(7.4,9.4,1.45,-.1,HV,1.7),(-8.2,1.4,1.4,.2,HV,1.6),(8.4,2.0,1.4,-.2,PT,1.1),(1.2,9.8,1.3,0,HX[0],1.7),(8.4,-4.4,1.25,.3,HX[0],1.7),(-8.3,-4.6,1.4,.3,PT,1.1)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.1,.5,1.6) for m in FL]+[(m,1.15,.35,1.4) for m in TU]+[(HX[1],.9,1.1,1),(HX[2],.9,1,1),(PT,.8,.6,1),(BE,1,.6,1.8),(DP,1,.7,.7),(BU[0],1.15,.6,1.5),(BU[1],1.15,.6,1.5),(HV,.75,1,.6)],165,seen=S);scatter(rnd,[(m,.6,.25,1) for m in TU]+[(m,1,.5,1.3) for m in DR],90,seen=S);scatter(rnd,[(m,1.1,.1,1) for m in Z],260,seen=S,clear=(4.3,6.4))
    light('#fff0c4',3.2,'#fff2d8',.85)
    return dict(edge=mat('#c87a18',.5),road=mat('#ffb734',.18,.06,noise=.05,coat=.6),tiles=['#ffedb0','#ffd978','#fff6d4','#ffc95c'],small=[TU[0],TU[1],HX[2],PT,BU[0]])
def rainbow(rnd):
    ground('#6fb6f5',.08,.9);W=mat('#ffffff',.85);G_=mat('#ffd24a',.25,.1,metal=.3);RB=['#ff5a6a','#ff9a3a','#ffe04a','#5ad06a','#4aa8ff','#8a6aff']
    def cloud(k=6,c='#ffffff'):
        def f(b): [b.ball((rnd.uniform(-.75,.75),rnd.uniform(-.35,.35),rnd.uniform(.05,.35)),rnd.uniform(.35,.6),mat(c,.9),(1,1,.8),seg=18) for _ in range(k)]
        return T(f)
    def bow(R=1.6):
        def f(b):
            for i,c in enumerate(RB):
                r=R-.16*i;b.tube([(r*math.cos(a),0,r*math.sin(a)) for a in np.linspace(0,pi,15)],.085,mat(c,.35,.15))
            for s in(-1,1):[b.ball((s*(R-.4)+rnd.uniform(-.4,.4),rnd.uniform(-.3,.3),.1),rnd.uniform(.28,.45),W,seg=16) for _ in range(5)]
        return T(f)
    def castle(b):
        m=mat('#fdf4ff',.45)
        for x,y,h,r,c in((0,.2,3.2,.8,0),(-1.4,-.1,2.1,.55,4),(1.4,-.1,2.3,.55,2),(-.7,-.6,1.4,.42,5),(.75,-.6,1.5,.42,1)):
            b.cyl((x,y,h/2),r,h,m,seg=24,bev=.04);b.tor((x,y,h),r*1.02,.07,G_,seg=28);b.cyl((x,y,h+r*.95),r*1.15,r*1.9,mat(RB[c],.35),r2=0,seg=24,bev=.02);b.ball((x,y,h+r*1.95),.09,G_);b.ball((x,y-r*.97,h*.68),.14,mat('#8ae0ff',.1,.8),(1,.4,1.5))
        b.cube((0,-.75,.5),(.7,.16,1.0),mat('#8a6aff',.4),bev=.14);[b.ball((rnd.uniform(-2.2,2.2),rnd.uniform(-1.1,-.4),.05),rnd.uniform(.35,.6),W,seg=16) for _ in range(9)]
    def ballo(c,c2):
        def f(b):
            b.ball((0,0,2.1),.8,mat(c,.35),(1,1,1.12),seg=28)
            for i in range(4):b.tor((0,0,2.1),.805,.05,mat(c2,.35),rot=(pi/2,0,i*pi/4),sc=(1,1.12,1),seg=36)
            b.cyl((0,0,.85),.26,.4,mat('#b87a44',.7),r2=.3);[b.tube([(sx*.22,sy*.22,1.0),(sx*.45,sy*.45,1.5)],.018,'#fff2dc') for sx in(-1,1) for sy in(-1,1)]
        return T(f)
    def star_(c):
        def f(b): b.flat(star(.42,.52),0,.2,mat(c,.25,.7),rot=(pi/2-.4,0,rnd.uniform(-.3,.3)),loc=(0,0,.55),bev=.08)
        return T(f)
    def cryst(c):
        def f(b):
            for a,h in((0,1.0),(.5,.65),(-.55,.7)):x=.22*math.sin(a*2);b.cyl((x,0,h/2),.17,h,mat(c,.1,.45),r2=.13,rot=(0,a*.7,0),seg=6,bev=0);b.cyl((x+math.sin(a*.7)*(h/2+.11),0,h/2+math.cos(a*.7)*(h/2+.11)),.13,.22,mat(c,.1,.45),r2=0,rot=(0,a*.7,0),seg=6,bev=0)
        return T(f)
    def pillar(b): m=mat('#fdf4ff',.45);b.cyl((0,0,1.0),.28,2.0,m,seg=16);b.cube((0,0,.1),(.8,.8,.2),m);b.cube((0,0,2.08),(.8,.8,.18),G_);b.ball((0,0,2.42),.26,mat('#ff9ad8',.1,.6));[b.ball((rnd.uniform(-.5,.5),rnd.uniform(-.4,.4),.02),.3,W,seg=14) for _ in range(4)]
    def kite(c,c2): 
        def f(b): b.flat([(0,.75),(.5,.1),(0,-.75),(-.5,.1)],0,.05,mat(c,.4),rot=(pi/2-.5,.2,0),loc=(0,0,1.5));b.flat([(0,.75),(.5,.1),(0,.1)],0,.07,mat(c2,.4),rot=(pi/2-.5,.2,0),loc=(0,0,1.5));b.tube([(-.1,.35,.85),(.2,.4,.55),(-.1,.45,.25)],.02,'#ffffff');[b.ball((x,.4,z),.09,mat(q,.4)) for x,z,q in((.1,.65,c2),(.1,.4,c))]
        return T(f)
    def bird(b): b.ball((0,0,.35),.3,W,(.85,1.15,.9));b.ball((0,-.28,.62),.2,W);b.ball((0,-.48,.6),.06,mat('#ff9a3a',.4),(1,1.4,.7));[b.ball((s*.08,-.44,.68),.035,'#22182a') for s in(-1,1)];[b.ball((s*.28,.05,.4),.2,mat('#d8ecff',.8),(.35,1.2,.7)) for s in(-1,1)]
    def drop(c):
        def f(b): b.ball((0,0,-.08),.07,mat(c,.3,.6),(1,1,.5),seg=10)
        return T(f)
    CL=[cloud(6),cloud(8),cloud(5,'#ffe6f4'),cloud(6,'#e2f0ff')];BW=[bow(1.7),bow(1.2)];CS_=T(castle);BA=[ballo('#ff5a7a','#fff2dc'),ballo('#5a8aff','#ffe04a'),ballo('#5ad0a0','#ffffff')];X=[star_('#ffd84a'),star_('#ffa8d8'),star_('#a8e8ff')];Y=[cryst(c) for c in('#ff8ac8','#8ae0ff','#c8a0ff','#a0f0b0')];PI=T(pillar);K=[kite('#ff5a6a','#ffe04a'),kite('#4aa8ff','#ffffff')];BI=T(bird);Z=[drop(c) for c in RB];S=[]
    for x,y,s,r,m,q in((-7.2,9.8,1.3,.12,CS_,2.9),(7.2,9.8,1.7,-.15,BW[0],2.7),(-8.2,1.4,1.35,.15,BA[0],1.3),(8.3,1.6,1.35,-.15,BA[1],1.3),(1.0,10.0,1.3,0,BW[1],1.8),(8.3,-4.7,1.35,-.2,BW[1],1.7),(-8.3,-4.6,1.3,.2,PI,.9)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(m,1.1,.95,1.8) for m in CL]+[(m,1.1,.5,1.1) for m in X]+[(m,1.15,.5,1.2) for m in Y]+[(PI,1,.6,1.2),(BA[2],.85,.8,.9),(BA[0],.7,.7,.6),(BI,1,.45,1.2),(BW[1],.7,1.1,.7)]+[(m,1,.6,.7) for m in K],160,seen=S);scatter(rnd,[(m,.45,.4,1) for m in CL]+[(m,.5,.25,1) for m in Y],90,seen=S);scatter(rnd,[(m,1,.08,1) for m in Z],260,seen=S,clear=(4.3,6.4))
    light('#fff4ec',3.0,'#dcecff',.95)
    return dict(edge=mat('#ffffff',.8),road=mat('#ff9fd0',.5,noise=.04),tiles=['#b9dbff','#97c6fb','#dccdff','#aee8de'],small=[CL[0],X[0],Y[0],Y[1],Y[2]])
themes.TH.update(toy=toy,library=library,honey=honey,rainbow=rainbow)
