from base import *
def T(f): b=B();f(b);return b.done(f.__name__)
def ground(c,noise=.1,rough=.8):
    bpy.ops.mesh.primitive_plane_add(size=80,location=(0,10,-.16));bpy.context.object.data.materials.append(mat(c,rough,noise=noise,coat=0))
def spiral(b,p,r,c,th=.03,turns=2.4,rot=(pi/2,0,0)):
    pts=[Vector((r*t/40*math.cos(t/40*turns*2*pi),r*t/40*math.sin(t/40*turns*2*pi),0)) for t in range(3,41)];R=Matrix.Rotation(rot[2],3,'Z')@Matrix.Rotation(rot[1],3,'Y')@Matrix.Rotation(rot[0],3,'X');b.tube([Vector(p)+R@q for q in pts],th,c)
def candy(rnd):
    ground('#f5a9cf',.09);W='#fff6f0'
    def lolly(c1,c2):
        def f(b):
            b.cyl((0,0,.7),.05,1.4,W);b.cyl((0,0,1.65),.52,.2,c1,rot=(pi/2-.35,0,0),bev=.09);R=(pi/2-.35,0,0);q=Matrix.Rotation(R[0],3,'X')@Vector((0,0,.115));spiral(b,Vector((0,0,1.65))+q,.44,c2,.035,2.3,R)
        return T(f)
    def cane(c):
        def f(b):
            pts=[(0,0,0),(0,0,.7),(0,0,1.25),(.2,0,1.55),(.45,0,1.5),(.55,0,1.25)];b.tube(pts,.12,W)
            for i in range(9):
                z=.1+i*.14
                b.tor((0,0,z),.095,.04,c,rot=(.5,0,0),seg=16)
            for x,z,a in((.06,1.38,.4),(.2,1.53,1),(.4,1.54,1.8),(.53,1.36,2.6)):b.tor((x,0,z),.095,.04,c,rot=(0,a,0),seg=16)
        return T(f)
    def gum(c):
        def f(b): b.ball((0,0,.16),.42,mat(c,.25,coat=.5),(1,1,.95));b.tor((0,0,.03),.4,.07,mat(c,.25,coat=.5))
        return T(f)
    def donut(c):
        def f(b):
            b.tor((0,0,.2),.5,.24,'#d99a5a');b.tor((0,0,.27),.5,.225,mat(c,.2,coat=.5),sc=(1,1,.85))
            for i in range(22):
                a=rnd.uniform(0,2*pi);r=rnd.uniform(.38,.62);b.cyl((r*math.cos(a),r*math.sin(a),.47-abs(r-.5)*.35),.022,.12,rnd.choice(['#ffe04a','#5ad0ff','#ffffff','#8af07a']),rot=(pi/2,0,rnd.uniform(0,3)),seg=8,bev=0)
        return T(f)
    def cup(c):
        def f(b):
            b.cyl((0,0,.28),.36,.56,'#c98a5a',r2=.52);
            for i in range(14):b.cyl((.45*math.cos(i*pi/7),.45*math.sin(i*pi/7),.28),.045,.56,'#b87848',rot=(0,.28*math.cos(i*pi/7),0) and (-.28*math.sin(i*pi/7),.28*math.cos(i*pi/7),0),seg=8,bev=0)
            for z,r in((.66,.52),(.88,.4),(1.06,.26)):b.tor((0,0,z),r*.62,r*.42,mat(c,.4),seg=28);b.ball((0,0,z),r*.7,mat(c,.4),(1,1,.6))
            b.ball((0,0,1.32),.15,mat('#ff3a5a',.15,coat=.6))
        return T(f)
    def cone(c,c2):
        def f(b):
            b.cyl((0,0,.62),.06,1.24,'#e8b06a',r2=.42);b.ball((0,0,1.36),.47,mat(c,.4));b.ball((0,0,1.86),.36,mat(c2,.4));b.tor((0,0,1.24),.4,.09,mat(c,.4))
        return T(f)
    def house(b):
        b.cube((0,0,.75),(2.0,1.6,1.5),mat('#b9703a',.7),bev=.06)
        for s in(-1,1):b.cube((s*.62,0,1.95),(1.75,2.0,.2),mat('#ffd9ea',.35),rot=(0,s*.72,0),bev=.08)
        b.flat([(-1,0),(1,0),(0,1.0)],0,1.55,mat('#b9703a',.7),rot=(pi/2,0,0),loc=(0,0,1.45));b.cube((0,-.82,.45),(.5,.08,.9),mat('#6e3a20',.6),bev=.1)
        for s in(-1,1):b.cube((s*.62,-.82,.85),(.42,.08,.42),mat('#ffe88a',.4,1.0));b.cube((s*.62,-.86,.85),(.05,.06,.46),W);b.cube((s*.62,-.86,.85),(.46,.06,.05),W)
        for i in range(6):
            t=i/5
            for s in(-1,1):b.ball((s*(1.28-1.24*t),-1.02,1.42+1.08*t),.12,mat(['#ff5a8a','#5ad0ff','#ffe04a'][i%3],.2))
        b.cube((.7,.3,2.4),(.3,.3,.8),mat('#e05a6a',.5));b.ball((0,-1.02,2.0),.16,mat('#ff3a5a',.2))
        for s in(-1,1):b.tube([(s*1.0,-.95,0),(s*1.0,-.95,1.0)],.1,W)
    def cook(b):
        b.cyl((0,0,.12),.5,.2,mat('#d49a5c',.75),bev=.08)
        for i in range(8):a=i*2.4;r=.1+.33*(i/8);b.ball((r*math.cos(a),r*math.sin(a),.22),.07,mat('#5a2e1c',.35),(1,1,.7))
    def wafer(b):
        for i in range(3):b.cube((i*.17-.17,0,.35+.1*i),(.14,.5,.7+.2*i),mat(['#f0b86a','#ff9ac0','#8a5030'][i],.6),rot=(0,.1*(i-1),0))
    def choco(b):
        b.cube((0,0,.1),(1.0,.7,.18),mat('#7a4428',.35),bev=.04)
        for i in range(3):
            for j in range(2):b.cube((-.31+i*.31,-.16+j*.32,.2),(.25,.26,.08),mat('#8f5432',.3),bev=.04)
    def bush(c):
        def f(b):
            for i in range(7):b.ball((rnd.uniform(-.4,.4),rnd.uniform(-.35,.35),rnd.uniform(.25,.6)),rnd.uniform(.28,.42),mat(c,.8))
            b.cyl((0,0,.1),.08,.4,W)
        return T(f)
    def sprk(b): b.cyl((0,0,.06),.05,.25,rnd.choice(['#ffe04a','#5ad0ff','#ffffff']),rot=(pi/2,0,.7),seg=10,bev=.03)
    L=[lolly('#ff5a9a','#ffffff'),lolly('#5ac8ff','#fff27a'),lolly('#9a6aff','#ffffff'),lolly('#ffb02a','#fff6d0')];C=[cane('#ff3a5a'),cane('#2ac08a')];G=[gum(c) for c in('#ff5a7a','#ffc83a','#6adf7a','#5ab8ff','#b07aff')];O=[donut('#ff7ab8'),donut('#7a4428'),donut('#8ae0d0')];U=[cup('#ffd0e6'),cup('#c8f0ff'),cup('#fff0b0')];I=[cone('#ffb0cc','#fff2d8'),cone('#a8f0d0','#8a5030')];H=T(house);K=T(cook);F=T(wafer);Q=T(choco);P=[bush('#ffd0ea'),bush('#c8b8ff'),bush('#b0f0e0')];Z=[T(sprk) for _ in range(4)]
    S=[];
    for x,y,s,r,m in((-8.4,9.0,1.45,.3,H),(6.9,9.8,1.2,-.3,H),(-6.9,2.2,1.5,.2,U[0]),(8.3,2.6,1.7,-.2,U[1]),(1.0,9.7,1.7,0,I[0]),(8.6,-4.2,1.6,-.3,U[2]),(-8.8,-3.6,1.5,.3,I[1]),(-2.6,10.2,1.5,0,L[1])):inst(m,x,y,0,s,r);S.append((x,y,s*1.15))
    scatter(rnd,[(m,1.25,.6,1.3) for m in L]+[(m,1.25,.5,1.4) for m in C]+[(m,1.15,.65,1.2) for m in O]+[(m,1.1,.5,1) for m in G]+[(m,1.15,.6,2) for m in P]+[(K,1.2,.55,1),(F,1,.45,1),(Q,1,.6,1)],150,seen=S);scatter(rnd,[(m,.75,.3,1) for m in G]+[(K,.6,.3,1)],90,seen=S);scatter(rnd,[(m,1,.12,1) for m in Z],220,seen=S,clear=(4.3,6.4))
    light('#fff0e0',3.0,'#ffe0f0',.85)
    return dict(edge=mat('#a8683e',.7),road=mat('#e9b877',.7,noise=.07),tiles=['#ffd3e6','#ffa9cf','#fff0e2','#b4ecdc'],small=[G[0],G[3],O[0],K,T(lambda b:(b.cyl((0,0,.35),.04,.7,W),b.cyl((0,0,.8),.28,.12,mat('#ff5a9a',.3),rot=(pi/2-.35,0,0),bev=.05)))])
def dino(rnd):
    ground('#7fb653',.16)
    def fern(c):
        def f(b):
            for i in range(9):
                a=i*2*pi/9+rnd.uniform(-.15,.15);l=rnd.uniform(.7,1.0);d=(math.cos(a),math.sin(a));n=8
                for k in range(1,n):
                    t=k/n;x=l*t;z=.75*math.sin(t*2.4)*.8+.05;w=.24*(1-t)+.04
                    b.ball((d[0]*x,d[1]*x,z),w,mat(c,.6),(.42,1,.12),seg=8,rot=(0,-.9+t*1.9,a))
        return T(f)
    def palm(b):
        b.tube([(0,0,0),(.1,0,.8),(.35,0,1.6),(.75,0,2.4)],.15,mat('#a9774a',.8),[1.3,1,.85,.7])
        for i in range(8):
            t=.15+i*.11;b.tor((.03+.62*t*t+.03,0,.1+t*2.25),.135-.05*t,.035,mat('#8a5c36',.8),rot=(0,.15+t*.4,0),seg=14)
        for i in range(9):
            a=i*2*pi/9
            for k in range(1,9):
                t=k/9;b.ball((.75+1.15*t*math.cos(a),1.15*t*math.sin(a),2.45+.42*math.sin(t*2.7)-.42*t),.25*(1-t)+.07,mat(['#3aa84a','#55c054'][i%2],.55),(.62,1,.14),seg=8,rot=(0,-.7+t*1.9,a))
        for a in(0,2,4):b.ball((.75+.16*math.cos(a),.16*math.sin(a),2.32),.11,mat('#7a4a26',.5))
    def egg(c,c2):
        def f(b):
            b.ball((0,0,.42),.36,mat(c,.4),(1,1,1.28))
            for i in range(11):
                a=i*2.4;h=-1+2*(i+.5)/11;r=math.sqrt(1-h*h)*.345;b.ball((r*math.cos(a),r*math.sin(a),.42+h*.44),.085,mat(c2,.4),(1,1,.9),seg=12)
        return T(f)
    def nest(b):
        for i in range(26):
            a=rnd.uniform(0,2*pi);b.tube([(.75*math.cos(a),.75*math.sin(a),.08+rnd.random()*.25),(.8*math.cos(a+.5),.8*math.sin(a+.5),.1+rnd.random()*.28),(.72*math.cos(a+1),.72*math.sin(a+1),.08+rnd.random()*.25)],.05,mat(rnd.choice(['#b98a52','#94683a','#d0a468']),.8))
        for x,y,c in((-.25,-.1,'#ffd0dc'),(.28,.02,'#c8ecff'),(.0,.32,'#fff0b8')):b.ball((x,y,.42),.29,mat(c,.35),(1,1,1.25))
    def bone(b):
        W=mat('#f6ecd8',.6);b.tube([(-.5,0,.14),(0,0,.17),(.5,0,.14)],.085,W)
        for s in(-1,1):
            for t in(-1,1):b.ball((s*.56,t*.1,.14),.125,W)
    def skull(b):
        W=mat('#f6ecd8',.6);b.ball((0,.25,.5),.55,W,(1,1,.85));b.ball((0,-.4,.36),.4,W,(.95,1.2,.68))
        for s in(-1,1):b.ball((s*.32,-.12,.62),.17,mat('#4a3428',.8));b.ball((s*.12,-.83,.48),.05,mat('#4a3428',.8));[b.cyl((s*(.1+.1*i),-.8+.1*i*i,.1),.045,.18,W,r2=.0,rot=(pi,0,0),seg=8,bev=0) for i in range(3)]
        b.cyl((0,-.45,.85),.1,.42,W,r2=0,rot=(.35,0,0))
    def ribs(b):
        W=mat('#f6ecd8',.6);b.tube([(-1.3,0,.75),(-.4,0,1.0),(.5,0,.95),(1.4,0,.5)],.1,W)
        for i in range(5):
            x=-.9+i*.45;h=.95-.08*abs(i-2)
            for s in(-1,1):b.tube([(x,0,h),(x,s*.5,h*.9),(x,s*.6,h*.4),(x,s*.42,0)],.06,W)
    def rock(c):
        def f(b):
            for i in range(4):b.ball((rnd.uniform(-.35,.35),rnd.uniform(-.3,.3),.18),rnd.uniform(.25,.45),mat(c,.85),(1,1,.8),seg=8)
        return T(f)
    def volcano(b):
        b.cyl((0,0,1.5),2.9,3.0,mat('#8a5a4a',.9,noise=.15),r2=.95,seg=22,bev=.15);b.tor((0,0,2.95),.92,.2,mat('#6e4438',.9),seg=22);b.cyl((0,0,2.95),.85,.12,mat('#ff7a1c',.4,2.2),bev=0)
        for a in(-1.9,-1.1,-2.6):
            b.tube([(.9*math.cos(a),.9*math.sin(a),3.0),(1.35*math.cos(a+.1),1.35*math.sin(a+.1),2.45),(1.95*math.cos(a-.08),1.95*math.sin(a-.08),1.5),(2.5*math.cos(a+.05),2.5*math.sin(a+.05),.75)],.17,mat('#ff7a1c',.4,2.0),[.9,1.2,1,.6])
        for i in range(5):b.ball((rnd.uniform(-.5,.5),rnd.uniform(-.3,.3),3.5+i*.42),.45+.13*i,mat('#e8dcd8',.95),seg=14)
    def longneck(c,c2):
        def f(b):
            m=mat(c,.5);b.ball((0,0,.95),.72,m,(1.35,.9,.9));b.tube([(.65,0,1.15),(1.05,0,1.7),(1.2,0,2.4),(1.35,0,2.85)],.25,m,[1.35,1,.8,.75]);b.ball((1.5,0,2.95),.33,m,(1.3,.9,.85));b.tube([(-.7,0,.95),(-1.3,0,.6),(-1.9,0,.35),(-2.4,0,.3)],.3,m,[1.5,.95,.5,.15])
            for x in(-.5,.5):
                for y in(-.38,.38):b.cyl((x,y,.33),.21,.66,m,bev=.06)
            for y in(-1,1):b.ball((1.58,y*.24,3.06),.085,'#241820');b.ball((1.61,y*.29,3.09),.03,mat('#ffffff',.3,.5))
            for i in range(7):b.ball((-.8+i*.26,rnd.uniform(-.3,.3),1.52-.35*abs(-.8+i*.26)**2*.6),.13,mat(c2,.5),(1,1,.45))
        return T(f)
    def flower(c):
        def f(b):
            b.tube([(0,0,0),(.03,0,.3)],.025,'#3a8a3a')
            for i in range(5):b.ball((.11*math.cos(i*1.257),.11*math.sin(i*1.257),.33),.08,mat(c,.5),(1,1,.4),seg=10)
            b.ball((0,0,.36),.06,'#ffe04a',seg=10)
        return T(f)
    def grass(b):
        for i in range(6):a=i*1.05;b.cyl((.07*math.cos(a),.07*math.sin(a),.14),.03,.32,mat('#5fa03c',.8),r2=0,rot=(.35*math.sin(a),-.35*math.cos(a) and .35*math.cos(a),0),seg=6,bev=0)
    def foot(b):
        m=mat('#5f9440',.9);b.ball((0,0,-.13),.42,m,(1,.9,.1));[b.ball((x,.5-abs(x)*.4,-.13),.2,m,(.8,1.2,.2)) for x in(-.38,0,.38)]
    F=[fern('#2f9a4a'),fern('#4ab84e')];P=T(palm);E=[egg('#ffe0ea','#ff7aa8'),egg('#d8f4ff','#4ab4e8'),egg('#fff2c0','#f0a030')];N=T(nest);O=T(bone);K=T(skull);R=T(ribs);C=[rock('#a89a86'),rock('#8f8a80')];V=T(volcano);D1=longneck('#5ac8b0','#2f9a88');D2=longneck('#ff9a6a','#e0603a');W=[flower(c) for c in('#ff6a9a','#ffffff','#b07aff')];G=T(grass);J=T(foot);S=[]
    for x,y,s,r,m,q in((-7.6,11.5,1.25,0,V,3.6),(6.8,9.4,1.15,2.9,D1,2.2),(-7.8,.8,1.05,.35,D2,2.1),(8.2,-3.6,1.3,-.2,N,1.3),(8.0,2.8,1.35,-.5,R,1.9),(-8.0,-5.0,1.3,.4,K,1.1),(1.2,9.7,1.25,0,N,1.2)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(P,1.15,.75,3.2),(F[0],1.25,.85,3),(F[1],1.15,.8,3),(E[0],1,.4,.8),(E[1],1,.4,.8),(E[2],1,.4,.8),(C[0],1.1,.55,1.4),(C[1],1.1,.55,1),(O,1,.55,.8)],170,seen=S);scatter(rnd,[(F[0],.65,.4,2),(C[0],.5,.25,1),(J,.9,.4,1)],80,seen=S);scatter(rnd,[(m,1.1,.12,1) for m in W]+[(G,1.3,.12,4)],330,seen=S,clear=(4.3,6.4))
    light('#fff0c8',3.6,'#d8f0ff',.85)
    return dict(edge=mat('#8f6a3c',.85),road=mat('#e6c98e',.85,noise=.1),tiles=['#cfe88a','#a9d468','#e9f2b8','#bfe07a'],small=[C[0],E[0],E[1],T(lambda b:[b.ball((rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),.22),.24,mat('#3aa84a',.7)) for _ in range(4)]),O])
def fair(rnd):
    ground('#4a2f72',.15)
    def tent(c,c2,h=1):
        def f(b):
            n=12
            for i in range(n):
                a,a2=i*2*pi/n,(i+1)*2*pi/n;m=mat([c,c2][i%2],.6)
                me=bpy.data.meshes.new('w');r,R=1.15,1.32
                P=[(r*math.cos(a),r*math.sin(a),0),(r*math.cos(a2),r*math.sin(a2),0),(R*math.cos(a2),R*math.sin(a2),1.15),(R*math.cos(a),R*math.sin(a),1.15),(.55*math.cos(a2),.55*math.sin(a2),1.75*h),(.55*math.cos(a),.55*math.sin(a),1.75*h),(0,0,2.55*h)]
                me.from_pydata(P,[],[(0,1,2,3),(3,2,4,5),(5,4,6)]);o=bpy.data.objects.new('w',me);bpy.context.collection.objects.link(o);b.add(o,m,False);b.ball((R*math.cos((a+a2)/2),R*math.sin((a+a2)/2),1.13),.2,m,(1,1,.75),seg=12)
            b.cube((0,-1.13,.45),(.6,.12,.95),mat('#1c0f38',.9),bev=.1);b.cyl((0,0,2.75*h),.03,.6,'#ffd24a');b.flat([(0,0),(.42,.13),(0,.28)],0,.02,mat('#ffd24a',.4,.4),rot=(pi/2,0,0),loc=(0,0,2.75*h))
        return T(f)
    def wheel(b):
        W=mat('#f0e6ff',.4)
        for y in(-.35,.35):
            b.tor((0,y,2.6),2.0,.07,W,rot=(pi/2,0,0),seg=48);b.tor((0,y,2.6),1.2,.04,mat('#ff7ad0',.4,.8),rot=(pi/2,0,0),seg=40)
            for i in range(6):a=i*pi/6;b.tube([(-2*math.cos(a),y,2.6-2*math.sin(a)),(2*math.cos(a),y,2.6+2*math.sin(a))],.03,W)
            for s in(-1,1):b.tube([(0,y,2.6),(s*1.2,y*1.6,0)],.09,mat('#8a5af0',.4))
        b.cyl((0,0,2.6),.25,1.0,mat('#ffd24a',.4,.5),rot=(pi/2,0,0))
        for i in range(12):
            a=i*pi/6+.13;x,z=2*math.cos(a),2.6+2*math.sin(a);c=['#ff5a7a','#ffc83a','#5ad0ff','#8af07a'][i%4];b.ball((x,0,z-.22),.3,mat(c,.35),(1,1,.8),seg=16);b.cyl((x,0,z+.12),.32,.16,mat('#ffffff',.4),r2=.04,seg=16,bev=0)
        for i in range(24):a=i*pi/12;b.ball((2*math.cos(a),-.42,2.6+2*math.sin(a)),.06,mat('#fff2a0',.4,4),seg=8)
    def pumpkin(b):
        m=mat('#ff8a2a',.4)
        for i in range(9):a=i*2*pi/9;b.ball((.2*math.cos(a),.2*math.sin(a),.34),.33,m,(.75,.75,1),seg=16)
        b.tube([(0,0,.62),(.03,0,.76),(.12,0,.84)],.05,'#4a8a3a');g=mat('#ffd83a',.4,1.1)
        for s in(-1,1):b.flat([(-.09,0),(.09,0),(0,.13)],0,.05,g,rot=(pi/2,0,s*.3),loc=(s*.16,-.5+.04,.38))
        b.flat([(-.2,.05),(-.1,.0),(0,.03),(.1,0),(.2,.05),(.12,-.08),(0,-.1),(-.12,-.08)],0,.05,g,rot=(pi/2,0,0),loc=(0,-.52,.27))
    def ballo(b):
        for i,(c,x,y,z) in enumerate((('#ff4a6a',0,0,1.9),('#ffc83a',-.32,.05,1.6),('#5ad0ff',.34,0,1.62),('#8af07a',.1,.2,2.25),('#c07aff',-.25,.1,2.15))):b.ball((x,y,z),.3,mat(c,.15,.15,coat=.6),(1,1,1.15),seg=18);b.tube([(x,y,z-.33),(x*.4,y*.4,.9),(0,0,.12)],.012,'#ffffff')
        b.cube((0,0,.1),(.28,.28,.2),'#ff7ab8')
    def ghost(b):
        m=mat('#eee8ff',.5,.35);b.ball((0,0,.75),.4,m,(1,1,1.05));b.cyl((0,0,.48),.42,.5,m,r2=.4,bev=0)
        for i in range(7):a=i*2*pi/7;b.ball((.32*math.cos(a),.32*math.sin(a),.24),.14,m,seg=12)
        for s in(-1,1):b.ball((s*.14,-.36,.82),.07,'#2a1450',(1,.6,1.4),seg=12);b.ball((s*.42,-.12,.62),.12,m,seg=12);b.ball((s*.24,-.35,.7),.045,'#ff9ac8',(1,.5,.7),seg=10)
        b.ball((0,-.39,.68),.05,'#2a1450',(1.2,.5,.9),seg=10)
    def lamp(b):
        b.tube([(0,0,0),(0,0,1.7)],.05,'#2c1c50');b.tube([(0,0,1.65),(.15,0,1.85),(.35,0,1.72)],.04,'#2c1c50');b.ball((.35,0,1.55),.17,mat('#ffd86a',.4,5));b.cyl((.35,0,1.73),.16,.08,'#2c1c50',r2=.05)
    def bulbs(b):
        for s in(-1.4,1.4):b.tube([(s,0,0),(s,0,1.7)],.05,'#8a5af0')
        P=[(-1.4,0,1.65),(-.7,0,1.33),(0,0,1.22),(.7,0,1.33),(1.4,0,1.65)];b.tube(P,.015,'#ffffff')
        for i in range(9):t=-1.25+i*.3125;b.ball((t,0,1.13+.22*t*t),.075,mat(['#ff6a8a','#ffe04a','#5ae0ff','#8aff8a'][i%4],.4,4),seg=10)
    def booth(c):
        def f(b):
            b.cube((0,0,.4),(1.5,.8,.8),mat('#7a4ac0',.5));b.cube((0,-.42,.4),(1.3,.06,.5),mat('#ffd24a',.4))
            for s in(-1,1):b.tube([(s*.7,-.35,.8),(s*.7,-.35,1.55)],.04,'#ffffff');b.tube([(s*.7,.35,.8),(s*.7,.35,1.8)],.04,'#ffffff')
            for i in range(6):b.cube((-.7+i*.28,0,1.7),(.28,1.1,.08),mat([c,'#ffffff'][i%2],.5),rot=(.28,0,0),bev=.02)
            for i,q in enumerate(('#ff7a9a','#5ad0ff','#ffe04a')):b.ball((-.4+i*.4,-.1,.93),.15,mat(q,.4),seg=12)
        return T(f)
    def carou(b):
        b.cyl((0,0,.12),1.5,.24,mat('#ff7ab8',.4),seg=36);b.cyl((0,0,1.0),.35,1.7,mat('#ffe9b0',.4));n=16
        for i in range(n):
            a,a2=i*2*pi/n,(i+1)*2*pi/n;me=bpy.data.meshes.new('w');me.from_pydata([(1.6*math.cos(a),1.6*math.sin(a),1.85),(1.6*math.cos(a2),1.6*math.sin(a2),1.85),(0,0,2.75)],[],[(0,1,2)]);o=bpy.data.objects.new('w',me);bpy.context.collection.objects.link(o);b.add(o,mat(['#ff5a7a','#fff2e0'][i%2],.5),False);b.ball((1.6*math.cos(a),1.6*math.sin(a),1.82),.08,mat('#fff2a0',.4,4),seg=8)
        b.ball((0,0,2.82),.14,mat('#ffd24a',.3,1))
        for i in range(6):
            a=i*pi/3;x,y=1.1*math.cos(a),1.1*math.sin(a);c=mat(['#ffffff','#8ad8ff','#ffc0dc'][i%3],.4);b.tube([(x,y,.2),(x,y,1.85)],.03,'#ffd24a');t=(-math.sin(a),math.cos(a));b.ball((x,y,.8),.22,c,(1,1,.85),seg=12);b.ball((x+t[0]*.25,y+t[1]*.25,1.02),.14,c,seg=12)
    def bones(b): b.ball((0,0,.08),.13,mat('#ffd24a',.3,.6),(1,1,.5),seg=10)
    def conf(c):
        def f(b): b.cube((0,0,-.11),(.13,.09,.02),mat(c,.5,.4),rot=(0,0,.6),bev=0)
        return T(f)
    def bush(b):
        for i in range(6):b.ball((rnd.uniform(-.35,.35),rnd.uniform(-.3,.3),rnd.uniform(.2,.5)),rnd.uniform(.25,.38),mat('#3a4fa0',.8),seg=14)
        for i in range(4):b.ball((rnd.uniform(-.4,.4),-.35,rnd.uniform(.3,.6)),.05,mat('#ffe04a',.4,3),seg=8)
    R=[tent('#ff4a5a','#fff2e8'),tent('#5a6aff','#ffe88a'),tent('#ff8a2a','#4a2a80',1.1)];W=T(wheel);P=T(pumpkin);L=T(ballo);G=T(ghost);A=T(lamp);U=T(bulbs);H=[booth('#ff5a7a'),booth('#3ac8a8')];C=T(carou);F=[conf(c) for c in('#ff6a9a','#ffe04a','#5ae0ff','#8af07a')];Q=T(bush);S=[]
    for x,y,s,r,m,q in((-7.4,9.9,1.3,.25,W,2.6),(7.6,9.4,1.6,0,R[0],2.3),(-8.2,1.6,1.45,0,R[1],2.1),(8.4,1.2,1.35,.3,C,2.3),(.6,9.9,1.3,0,R[2],1.8),(-8.2,-4.6,1.3,.35,H[0],1.4),(8.4,-4.8,1.3,-.35,H[1],1.4)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(P,1.15,.55,2.5),(L,1.1,.6,2),(G,1.05,.5,1.6),(A,1.15,.4,2.2),(U,1.1,1.4,1.2),(Q,1.25,.6,3),(H[0],1,1,.4),(R[1],.8,1.2,.5),(R[0],.8,1.2,.5)],130,seen=S);scatter(rnd,[(P,.55,.3,2),(Q,.6,.35,2)],60,seen=S);scatter(rnd,[(m,1.2,.1,1) for m in F],350,seen=S,clear=(4.3,6.4))
    light('#ffe0f0',2.5,'#a89cff',1.0)
    return dict(edge=mat('#2a1850',.7),road=mat('#d9a5e8',.6,noise=.08),tiles=['#8f6ad8','#7350c0','#b79af0','#6a48b4'],small=[P,G,Q,T(lambda b:(b.cube((0,0,.2),(.5,.5,.4),mat('#ff7ab8',.4)),b.cube((0,0,.22),(.12,.52,.42),'#ffe04a'),b.cube((0,0,.22),(.52,.12,.42),'#ffe04a'),b.ball((-.1,0,.47),.1,'#ffe04a'),b.ball((.1,0,.47),.1,'#ffe04a')))])
def station(rnd):
    ground('#141c40',.25,.6)
    def planet(c,c2,ring=None):
        def f(b):
            b.ball((0,0,1.0),.85,mat(c,.5,.12,noise=.1),seg=36)
            for z,r in((.75,.83),(1.25,.82)):b.tor((0,0,z),r*.985,.05,mat(c2,.5,.15),seg=40)
            if ring:b.tor((0,0,1.0),1.35,.1,mat(ring,.4,.5),rot=(.35,.25,0),sc=(1,1,.2),seg=48)
        return T(f)
    def dome(b):
        b.cyl((0,0,.15),1.25,.3,mat('#c8d4f0',.35,metal=.3),seg=36);b.ball((0,0,.3),1.05,mat('#6ae0ff',.1,.35),(1,1,.95),seg=32);
        for a in range(4):b.tor((0,0,.3),1.06,.035,mat('#e8f0ff',.3),rot=(pi/2,0,a*pi/4),seg=40)
        b.cube((0,-1.15,.32),(.6,.5,.6),mat('#e8f0ff',.35));b.cube((0,-1.42,.3),(.34,.04,.42),mat('#ffc84a',.4,1.6))
        for i in range(8):a=i*pi/4+.4;b.ball((1.2*math.cos(a),1.2*math.sin(a),.33),.06,mat('#5affe0',.4,5),seg=8)
    def panel(b):
        b.tube([(0,0,0),(0,0,.9)],.07,'#c8d4f0')
        for s in(-1,1):
            b.cube((s*.62,0,1.0),(1.1,.75,.06),mat('#2a5ae0',.15,.25),rot=(.6,0,0),bev=.01)
            for i in range(4):b.cube((s*(.2+i*.28),0,1.02),(.025,.77,.07),'#e8f0ff',rot=(.6,0,0),bev=0)
        b.ball((0,0,1.0),.16,'#ffc84a')
    def dish(b):
        b.cyl((0,0,.3),.3,.6,'#c8d4f0',r2=.14);b.ball((0,-.1,1.05),.62,mat('#f0f4ff',.4),(1,.35,1),rot=(.6,0,.3));b.tube([(0,-.2,1.15),(.05,-.75,1.5)],.03,'#c8d4f0');b.ball((.05,-.78,1.53),.09,mat('#ff5a8a',.3,3),seg=12)
    def rocket(b):
        W=mat('#f4f6ff',.3);b.cyl((0,0,1.5),.52,1.9,W,r2=.48,seg=32);b.ball((0,0,2.42),.49,mat('#ff5a6a',.3),(1,1,1.7));b.ball((0,-.46,1.8),.22,mat('#5ad8ff',.1,.8),(1,.45,1));b.tor((0,-.5,1.8),.22,.05,'#ffc84a',rot=(pi/2,0,0),seg=24);b.tor((0,0,1.05),.51,.05,mat('#5a6aff',.3))
        for i in range(4):
            a=i*pi/2+.78;b.flat([(0,0),(.55,-.55),(.55,-.2),(0,.7)],0,.1,mat('#ff5a6a',.3),rot=(pi/2,0,a),loc=(.45*math.cos(a),.45*math.sin(a),.9))
        b.cyl((0,0,.42),.3,.3,'#8a94b8',r2=.4);b.cyl((0,0,.06),1.1,.12,mat('#4a5a90',.4,metal=.4),seg=32);b.tor((0,0,.12),1.0,.04,mat('#5affe0',.4,4),seg=40)
    def neon(c):
        def f(b):
            b.cyl((0,0,.12),.24,.24,mat('#4a5a90',.4,metal=.4),seg=20);b.cyl((0,0,.75),.07,1.1,mat(c,.4,3.2),seg=14);b.cyl((0,0,1.35),.13,.12,mat('#c8d4f0',.35),seg=16)
        return T(f)
    def hexp(c):
        def f(b): b.cyl((0,0,-.1),.8,.1,mat('#26326a',.35,metal=.4),seg=6,bev=.03);b.tor((0,0,-.045),.6,.022,mat(c,.4,2.2),seg=6)
        return T(f)
    def star_(c):
        def f(b): b.flat(star(.42,.52),0,.2,mat(c,.3,1.2),rot=(pi/2-.4,0,rnd.uniform(-.3,.3)),loc=(0,0,.5),bev=.08)
        return T(f)
    def ufo(b):
        b.ball((0,0,1.0),.85,mat('#b0a0ff',.25,metal=.2),(1,1,.28),seg=36);b.ball((0,0,1.12),.42,mat('#8affe8',.1,.6),seg=24)
        for i in range(9):a=i*2*pi/9;b.ball((.68*math.cos(a),.68*math.sin(a),.98),.08,mat(['#ffe04a','#ff6ab8','#5ae0ff'][i%3],.4,4),seg=8)
        b.cyl((0,0,.45),.6,.9,mat('#8affe8',.4,.5,alpha=.18,coat=0),r2=.25,bev=0)
    def aster(c):
        def f(b):
            for i in range(4):b.ball((rnd.uniform(-.25,.25),rnd.uniform(-.25,.25),.22),rnd.uniform(.24,.4),mat(c,.8),seg=9)
        return T(f)
    def cryst(c):
        def f(b):
            for i,(a,h) in enumerate(((0,.95),(.5,.6),(-.55,.65),(.3,.45))):b.cyl((.18*math.sin(a*2),.1*(i-1),h/2),.15,h,mat(c,.12,.9),r2=.1,rot=(.1,a*.7,0),seg=6,bev=0);b.cyl((.18*math.sin(a*2)+math.sin(a*.7)*(h/2+.09),.1*(i-1),h/2+math.cos(a*.7)*(h/2+.09)),.1,.18,mat(c,.12,.9),r2=0,rot=(.1,a*.7,0),seg=6,bev=0)
        return T(f)
    def dot(c):
        def f(b): b.ball((0,0,-.1),.045,mat(c,.4,4),seg=8)
        return T(f)
    P=[planet('#ff8a5a','#ffd08a','#ffe0a0'),planet('#5a9aff','#a0e0ff'),planet('#c06aff','#ffb0f0','#a0ffe8'),planet('#4ad8a8','#c0ffd8')];D_=T(dome);S1=T(panel);S2=T(dish);R=T(rocket);N=[neon('#4affe0'),neon('#ff5ac8'),neon('#ffc84a')];H=[hexp('#4affe0'),hexp('#ff5ac8'),hexp('#7a8aff')];X=[star_('#ffd84a'),star_('#8ae8ff')];U=T(ufo);A=[aster('#6a74a8'),aster('#8a6ab0')];Y=[cryst('#5ae8ff'),cryst('#ff7ae0'),cryst('#ffe06a')];Z=[dot('#ffffff'),dot('#8ae8ff'),dot('#ffd0f0'),dot('#ffe88a')];S=[]
    for x,y,s,r,m,q in((-7.6,9.6,1.7,0,P[0],2.6),(7.8,9.2,1.35,-.2,R,1.8),(-8.2,1.2,1.3,.4,D_,1.9),(8.4,1.8,1.45,0,P[2],2.1),(.8,9.8,1.35,0,U,1.5),(8.2,-4.6,1.3,-.4,D_,1.9),(-8.3,-5.0,1.25,0,U,1.4)):inst(m,x,y,0,s,r);S.append((x,y,q))
    scatter(rnd,[(S1,1.1,1.05,1.4),(S2,1.15,.7,1.3),(P[1],.75,.8,1),(P[3],.7,.8,1),(P[0],.6,.9,.7),(X[0],1.1,.45,1.2),(X[1],1.1,.45,1),(A[0],1.1,.5,1.5),(A[1],1.1,.5,1.3)]+[(m,1.15,.3,1.4) for m in N]+[(m,1.15,.45,1.2) for m in Y],150,seen=S);scatter(rnd,[(m,1.1,.75,1) for m in H],70,seen=S);scatter(rnd,[(m,.5,.2,1) for m in Y+A],80,seen=S);scatter(rnd,[(m,1,.05,1) for m in Z],420,seen=S,clear=(4.3,6.4))
    light('#e8e4ff',2.9,'#8a9cff',.95)
    return dict(edge=mat('#3af0e0',.4,1.3),road=mat('#b9b4f0',.45,noise=.05),tiles=['#3f56a8','#32458f','#5a78cc','#2c3a80'],small=[Y[0],Y[1],A[0],X[0],T(lambda b:(b.ball((0,0,.35),.3,mat('#ff8a5a',.5,.15)),b.tor((0,0,.35),.45,.05,mat('#ffe0a0',.4,.6),rot=(.35,.2,0),sc=(1,1,.3))))])
TH={'candy':candy,'dino':dino,'fair':fair,'station':station}
