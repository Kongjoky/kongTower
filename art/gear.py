# 종족 부품, 장비 여섯 자리, 사는 탑. 좌표는 블렌더(x, -앞, 위)
import base
base.MIN,base.BR,base.RU=8,1,5
from base import *
import boss
from boss import matof,cam,G
WH='#ffffff'
def grey(): return ('#969696',.55)
def heart(r): return [(r*.062*16*math.sin(t)**3,r*.062*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in [i*2*pi/28 for i in range(28)]]
def moon(r): return [(r*math.cos(a),r*math.sin(a)) for a in np.linspace(.9,2*pi-.9,18)]+[(r*.35+r*.72*math.cos(a),r*.72*math.sin(a)) for a in np.linspace(2*pi-1.25,1.25,14)]
F=(pi/2,0,0) # 앞을 보게 세운다
# ── 종족 ──
def r_elf(P):
    b=P(2,1)
    for s in(-1,1):b.tube([(s*.2,.02,.63),(s*.31,.035,.68),(s*.4,.055,.735),(s*.485,.085,.805)],.07,mat(*grey()),[1.05,1,.62,.05])
    b=P(2,0)
    for s in(-1,1):b.tube([(s*.27,-.035,.655),(s*.34,-.02,.695),(s*.42,.018,.75)],.028,mat('#ff9f9a',.6),[.8,1,.1])
def r_orc(P):
    b=P(2,1)
    for s in(-1,1):b.tube([(s*.2,.0,.64),(s*.33,.02,.665),(s*.43,.045,.7)],.08,mat(*grey()),[1.1,1,.08])
    b.ball((0,-.222,.575),.034,mat(*grey()),(1.7,.8,.85),seg=12)
    b=P(2,0)
    for s in(-1,1):
        b.tube([(s*.062,-.19,.522),(s*.075,-.222,.545),(s*.078,-.224,.592)],.019,mat('#fff8e4',.3),[1.1,1,.1]);b.tube([(s*.26,-.035,.655),(s*.35,-.015,.678)],.032,mat('#5a3a3a',.7),[1,.2]);b.ball((s*.017,-.252,.568),.0075,mat('#2a2a1c',.6),seg=6)
    b.tor((.375,.005,.63),.034,.011,mat(G,.25,metal=.4),rot=(pi/2,0,.2),seg=16)
def r_girl(P):
    b=P(2,0,0);k=mat('#2a1826',.6)
    for s in(-1,1):
        for (x,z,X,Z) in((.124,.664,.147,.689),(.139,.652,.166,.668)):b.tube([(s*x,-.214+(x-.12)*.5,z),(s*(x+X)/2,-.206+(x-.12)*.6,(z+Z)/2-.002),(s*X,-.186+(X-.16)*.6,Z)],.0062,k,[1.3,1,.2])
        b.ball((s*.252,-.03,.565),.024,mat('#ff7ab0',.2,.25),seg=10)
        b.ball((s*.245,-.03,.592),.011,mat(G,.2,metal=.4),seg=8)
# ── 신발 ──
def feet(P):
    for s,k in((1,7),(-1,8)):yield s,P(k,0)
def s1(P):
    m=mat('#a8683a',.55);d=mat('#6a3c20',.6);t=mat('#ffe2b0',.6)
    for s,b in feet(P):x=s*.085;b.cyl((x,-.012,.115),.082,.15,m,r2=.088,seg=16,bev=.01);b.ball((x,-.052,.045),.085,m,(1,1.3,.72),seg=16);b.cyl((x,-.045,-.004),.088,.03,d,seg=16,bev=.006);b.tor((x,-.01,.195),.084,.024,t,seg=18);b.cube((x,-.1,.115),(.06,.012,.026),mat(G,.3,metal=.3),bev=.004)
def s2(P):
    m=mat('#2fd0b8',.4);w=mat(WH,.4)
    for s,b in feet(P):
        x=s*.085;b.ball((x,-.05,.055),.088,m,(1,1.35,.8),seg=16);b.cyl((x,-.0,.1),.078,.09,m,seg=16,bev=.01);b.cube((x,-.052,.0),(.165,.24,.036),w,bev=.016);b.tor((x,-.0,.145),.076,.02,w,seg=18)
        for i in range(3):b.tube([(s*.165,.02,.075+.03*i),(s*(.215+.022*i),.06,.105+.045*i),(s*(.225+.035*i),.115,.13+.055*i)],.019,w,[1,1,.15])
        for i in range(2):b.cube((x,-.128+.028*i,.1+.026*i),(.07,.012,.014),w,rot=(.7,0,0),bev=.003)
def s3(P):
    m=mat('#6a3ad8',.3);g=mat(G,.22,.12,metal=.35);e=mat('#7ff0ff',.2,1.1)
    for s,b in feet(P):x=s*.085;b.cyl((x,-.008,.13),.08,.18,m,r2=.094,seg=16,bev=.01);b.ball((x,-.055,.05),.09,m,(1,1.35,.78),seg=16);b.cyl((x,-.05,-.004),.092,.026,e,seg=16,bev=0);b.tor((x,-.008,.225),.092,.02,g,seg=18);b.ball((x,-.14,.052),.05,g,(1.25,.75,.8),seg=12);b.flat(star(.052,.5),0,.02,mat('#fff06a',.2,.9),rot=F,loc=(x,-.108,.15),bev=.004);b.cyl((s*.175,.02,.2),.03,.09,g,r2=0,rot=(0,s*.6,0),seg=8,bev=0)
# ── 갑옷 ──
def shell(b,prof,c,sx=.9,sy=1.0,y=0,n=26,cut=None):
    V=[];Fc=[]
    for r,z in prof:
        for i in range(n):a=i*2*pi/n;V.append((r*sx*math.cos(a),y+r*sy*math.sin(a),z))
    Fc=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    me=bpy.data.meshes.new('sh');me.from_pydata(V,[],Fc);o=bpy.data.objects.new('sh',me);bpy.context.collection.objects.link(o);m=o.modifiers.new('s','SOLIDIFY');m.thickness=.022;m.offset=1;b.add(o,c);return o
def pads(P,f):
    for s,k in((-1,4),(1,5)):f(P(k,0),s)
def a1(P):
    m=mat('#9a5c34',.6);d=mat('#5e3520',.65);t=mat('#ffd9a0',.55);b=P(1,0);shell(b,[(.262,.2),(.262,.27),(.255,.36),(.225,.43),(.18,.475)],m)
    b.tor((0,0,.215),.258,.022,d,sc=(.92,1.02,1),seg=26);b.tube([(-.17,-.17,.44),(-.03,-.268,.345),(.13,-.245,.25)],.024,d);b.cube((-.02,-.285,.335),(.055,.02,.055),mat(G,.25,metal=.35),rot=(0,-.7,0),bev=.008)
    for i in range(3):b.ball((.13,-.22+.004*i,.4-.055*i),.013,t,seg=8)
    pads(P,lambda b,s:(b.ball((s*.2,-.0,.445),.098,m,(1,1,.72),seg=16),b.tor((s*.215,-.0,.415),.094,.014,t,rot=(0,s*.25,0),seg=18)))
def a2(P):
    m=mat('#cfd8ea',.22,0,.35);d=mat('#7f8cb0',.3,0,.35);g=mat(G,.25,metal=.35);b=P(1,0);shell(b,[(.262,.2),(.268,.28),(.262,.37),(.23,.435),(.18,.478)],m)
    b.tor((0,0,.21),.262,.026,g,sc=(.92,1.02,1),seg=26);b.tube([(0,-.262,.44),(0,-.29,.34),(0,-.288,.22)],.014,g)
    for s in(-1,1):b.tube([(s*.17,-.17,.445),(s*.14,-.245,.36),(s*.03,-.288,.31)],.012,d)
    b.ball((0,-.285,.37),.042,mat('#3a9cff',.1,.55),(1,.5,1.15),seg=14);b.tor((0,-.283,.37),.044,.011,g,rot=F,sc=(1,1.12,1),seg=18)
    pads(P,lambda b,s:(b.ball((s*.205,-.0,.45),.112,m,(1,1.02,.74),seg=18),b.tor((s*.22,-.0,.415),.108,.016,g,rot=(0,s*.25,0),seg=20),b.ball((s*.225,-.0,.415),.108,d,(1,1,.42),seg=16)))
def a3(P):
    m=mat('#d8263c',.28,.05);d=mat('#8a1230',.35);g=mat(G,.2,.12,metal=.35);b=P(1,0);shell(b,[(.264,.2),(.27,.28),(.265,.37),(.232,.435),(.18,.48)],m)
    for j,(z,r,n) in enumerate(((.25,.272,7),(.315,.274,6),(.38,.262,7))):
        for i in range(n):a=-pi/2+(i-(n-1)/2)*.3;b.ball((r*.93*math.cos(a),r*1.03*math.sin(a),z),.042,[d,m][(i+j)%2],(1,.62,.95),seg=8)
    b.tor((0,0,.205),.264,.028,g,sc=(.92,1.02,1),seg=26);b.ball((0,-.302,.255),.04,mat('#ffb020',.08,.8),(1,.55,1.1),seg=12);b.tor((0,-.3,.255),.044,.011,g,rot=F,sc=(1,1.1,1),seg=16);b.tor((0,0,.478),.165,.02,g,seg=22)
    def pad(b,s):
        b.ball((s*.21,-.0,.455),.118,m,(1,1.02,.74),seg=18);b.tor((s*.225,-.0,.42),.114,.018,g,rot=(0,s*.25,0),seg=20)
        for y,l in((-.05,.1),(.0,.14),(.05,.1)):b.cyl((s*.245,y,.55),.03,l,g,r2=0,rot=(0,s*.55,0),seg=8,bev=0)
    pads(P,pad)
# ── 머리 ──
def h1(P):
    m=mat('#c08a4a',.65);d=mat('#7a4a26',.6);b=P(2,0);n=30;V=[];Fc=[]
    prof=[(.42,.845),(.36,.855),(.3,.87),(.288,.93),(.272,1.02),(.215,1.08),(.1,1.095),(.0,1.097)]
    for r,z in prof:
        for i in range(n):a=i*2*pi/n;w=max(0,(r-.3)/.12);V.append((r*math.cos(a),.02+r*.97*math.sin(a),z+w*.07*math.cos(2*a)))
    Fc=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)];me=bpy.data.meshes.new('h');me.from_pydata(V,[],Fc);o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.025;b.add(o,m)
    b.tor((0,.02,.905),.295,.024,d,sc=(1,.97,1.3),seg=30);b.tube([(.265,-.06,.92),(.33,.03,1.05),(.34,.12,1.19)],.04,mat('#5fc97a',.5),[.4,1,.1]);b.tube([(.255,-.1,.92),(.3,-.03,1.02),(.3,.05,1.12)],.029,mat('#ffd84a',.5),[.4,1,.1]);b.ball((.26,-.1,.915),.031,mat(G,.25,metal=.35),seg=10)
def dome(b,m,z0=.845,r=.33,h=1.115):
    prof=[(r,z0),(r*1.0,z0+.06),(r*.93,z0+.135),(r*.74,z0+.21),(r*.42,h-.012),(.001,h)];return shell(b,prof,m,1.0,.98,y=.02,n=28)
def h2(P):
    m=mat('#cfd8ea',.22,0,.35);g=mat(G,.25,metal=.35);b=P(2,0);dome(b,m);b.tor((0,.02,.85),.338,.026,g,sc=(1,.98,1),seg=32)
    for s in(-1,1):b.ball((s*.335,.02,.8),.088,m,(.4,.9,1.15),seg=14);b.ball((s*.365,.0,.815),.028,g,seg=10)
    b.cube((0,-.315,.885),(.08,.028,.1),g,rot=(-.15,0,0),bev=.012);b.ball((0,-.335,.892),.026,mat('#ff4a6a',.15,.5),seg=10)
    for i in range(7):t=i/6;b.ball((0,-.12+.4*t,1.135+.08*math.sin(t*2.6)-.09*t),.074-.005*i,mat('#ff3a55',.65),(.62,1,1.15),seg=12)
def h3(P):
    g=mat(G,.18,.14,metal=.38);w=mat(WH,.35,.12);r=mat('#e8344a',.3);b=P(2,0);dome(b,g);b.tor((0,.02,.853),.34,.029,r,sc=(1,.98,1),seg=32)
    for i in range(5):a=-pi/2+(i-2)*.42;z=.17 if i==2 else .1;b.cyl((.335*math.cos(a),.02+.335*math.sin(a),.9+z/2),.042,z+.05,g,r2=0,rot=(.16*math.sin(-a),0,0),seg=8,bev=0)
    b.flat(star(.058,.5),0,.026,mat('#7ff0ff',.1,1.1),rot=F,loc=(0,-.345,.905))
    for s in(-1,1):
        for i in range(4):b.tube([(s*.31,.05,.87+.03*i),(s*(.4+.024*i),.08,.94+.06*i),(s*(.425+.04*i),.14,1.02+.09*i)],.042,w,[.8,1,.08])
        b.ball((s*.33,.03,.88),.05,r,(.6,1,1),seg=12)
# ── 목걸이 ──
def chain(b,m,r,n=22,ball=0):
    pt=[(.2*math.cos(a),.02+.235*math.sin(a)-.03*max(0,-math.sin(a)),.485-.075*max(0,-math.sin(a))) for a in [i*2*pi/n for i in range(n)]]
    if ball:[b.ball(p,r,m[i%len(m)],seg=8) for i,p in enumerate(pt)]
    else:b.tube(pt,r,m,closed=True)
def n1(P):
    b=P(1,0);chain(b,[mat('#d8a060',.5),mat('#a8643a',.5),mat('#ffe0a8',.5)],.024,24,1);b.cyl((0,-.29,.365),.055,.024,mat('#c88a4a',.5),rot=F,seg=18,bev=.006);b.flat(star(.036,.5),0,.012,mat('#fff0c0',.4),rot=F,loc=(0,-.308,.365),bev=.003)
def n2(P):
    b=P(1,0);chain(b,mat('#e8eeff',.2,.1,metal=.35),.0125);b.flat(moon(.075),0,.03,mat('#bfe0ff',.15,.75),rot=(pi/2,.35,0),loc=(-.004,-.295,.355),bev=.008);b.ball((.025,-.3,.362),.022,mat('#ff9ae8',.15,.8),seg=10);[b.ball((s*.09,-.262,.425),.018,mat('#bfe0ff',.15,.6),seg=8) for s in(-1,1)]
def n3(P):
    g=mat(G,.18,.14,metal=.38);b=P(1,0);chain(b,g,.018)
    for i in range(10):a=i*2*pi/10;b.cyl((.083*math.cos(a),-.292,.35+.083*math.sin(a)),.02,.05,g,r2=0,rot=(0,pi/2-a,0),seg=6,bev=0)
    b.cyl((0,-.292,.35),.066,.026,g,rot=F,seg=20,bev=.006);b.flat(heart(.045),0,.03,mat('#ff3a5a',.12,1.1),rot=F,loc=(0,-.312,.35),bev=.006);[b.ball((s*.1,-.258,.42),.024,mat('#ff5a7a',.15,.6),seg=8) for s in(-1,1)]
# ── 반지: 왼손 위에 크게 ──
def band(P,m,gem,r,spark=0):
    b=P(4,0);c=(-.262,-.147,.262);b.tor(c,.058,.0165,m,rot=(.5,.25,0),seg=20);q=(-.285,-.21,.285);b.ball(q,r*1.18,m,(1,.7,1),seg=10);b.ball((q[0]-.004,q[1]-r*.55,q[2]+.006),r,gem,(1,.8,1),seg=12);return b,q
def g1(P): band(P,mat('#dfe6f4',.2,0,.35),mat('#bfe8ff',.1,.5),.026)
def g2(P):
    b,q=band(P,mat(G,.22,.08,metal=.35),mat('#2fe08a',.08,.8),.036)
    for s in(-1,1):b.ball((q[0]+s*.04,q[1]+.008,q[2]-.004),.014,mat('#eafff4',.1,.7),seg=8)
def g3(P):
    g=mat(G,.18,.14,metal=.38);b,q=band(P,g,mat('#ff7a1c',.06,1.2),.044);b.ball((q[0]-.006,q[1]-.052,q[2]+.008),.015,mat('#2a0a08',.2),(.45,.5,1.6),seg=8)
    for i in range(6):a=i*pi/3+.5;b.cyl((q[0]+.052*math.cos(a),q[1],q[2]+.052*math.sin(a)),.015,.05,g,r2=0,rot=(0,pi/2-a,0),seg=6,bev=0)
# ── 망토 ──
def cape(P,c,inn,trim=None,L=.45,w=1.0):
    b=P(9,0);n=16;h=9;V=[]
    f=lambda t,i:(lambda a,r:(r*math.cos(a)*1.06*w,.035+r*math.sin(a)*.95,.505-L*t))(.14+(pi-.28)*i/n,.185+.185*t+.02*math.sin(i*2.35)*t)
    V=[f(j/h,i) for j in range(h+1) for i in range(n+1)];Fc=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(h) for i in range(n)];me=bpy.data.meshes.new('cp');me.from_pydata(V,[],Fc);o=bpy.data.objects.new('cp',me);bpy.context.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.022;q.offset=0;b.add(o,c)
    if trim:b.tube([f(1,i) for i in range(n+1)],.03,trim)
    return b,f,n
def c1(P):
    m=mat('#3f9a5a',.7);b,f,n=cape(P,m,m,mat('#2c7040',.7));k=P(1,0);k.tor((0,.02,.492),.172,.04,m,sc=(1,1,.9),seg=22);k.ball((0,.19,.46),.12,m,(1.15,.7,.95),seg=14);k.ball((0,-.165,.475),.032,mat('#d8a060',.4),seg=10)
def c2(P):
    m=mat('#2a2f8f',.55,.05);b,f,n=cape(P,m,m,mat(G,.3,.15,metal=.3));y=mat('#ffe76a',.25,1.0)
    for t,i,r in((.3,8,.055),(.5,5,.04),(.55,11,.045),(.76,8.5,.035),(.8,3.5,.045),(.78,13,.04)):
        x,yy,z=f(t,i);a=math.atan2(yy-.035,x);b.flat(star(r,.48),0,.012,y,rot=(pi/2,0,a+pi/2),loc=(x+.02*math.cos(a),yy+.024*math.sin(a),z),bev=.003)
    k=P(1,0);k.tor((0,.02,.495),.17,.034,m,sc=(1,1,.9),seg=22);k.flat(moon(.045),0,.024,y,rot=F,loc=(0,-.175,.475),bev=.005)
def c3(P):
    m=mat('#c81e3c',.6);w=mat('#fffaf2',.8);b,f,n=cape(P,m,m,w,L=.47,w=1.08)
    for i in range(0,n+1,2):x,y,z=f(1,i);a=math.atan2(y-.035,x);b.ball((x+.03*math.cos(a),y+.03*math.sin(a),z+.004),.0135,mat('#2a2230',.6),seg=6)
    for i in(0,n):b.tube([f(j/5,i) for j in range(6)],.016,w)
    k=P(1,0);k.tor((0,.015,.497),.175,.052,w,sc=(1.02,1.02,.85),seg=22);[k.ball((.225*math.cos(a),.015+.225*math.sin(a),.505),.013,mat('#2a2230',.6),seg=6) for a in np.linspace(0,2*pi,11)[:-1]];k.ball((0,-.2,.475),.036,mat('#3affb0',.1,.6),seg=12);k.tor((0,-.2,.475),.038,.012,mat(G,.2,.1,metal=.35),rot=F,seg=16)
PARTS=dict(r_elf=r_elf,r_orc=r_orc,r_girl=r_girl,g_s1=s1,g_s2=s2,g_s3=s3,g_a1=a1,g_a2=a2,g_a3=a3,g_h1=h1,g_h2=h2,g_h3=h3,g_n1=n1,g_n2=n2,g_n3=n3,g_r1=g1,g_r2=g2,g_r3=g3,g_c1=c1,g_c2=c2,g_c3=c3)
# ── 탑: 맵 그림 속 별등대를 덮을 만큼 크다 (등대 높이 1.93) ──
def leg(b,c,d,n=10): b.cyl((0,0,.15),.68,.34,c,r2=.6,seg=n*2,bev=.03);b.tor((0,0,.32),.58,.05,d,seg=28)
def tw1(P):
    b=P(1,0);st=mat('#b8c4a0',.7);gr=mat('#4fae3c',.45);dk=mat('#2f7d2b',.5);wd=mat('#a8703c',.6);leg(b,st,dk)
    b.cyl((0,0,.75),.47,.9,wd,r2=.4,seg=20,bev=.02);[b.tor((0,0,z),r,.035,dk,seg=26) for z,r in((.5,.455),(1.05,.42))];[b.cube((.455*math.cos(a),.455*math.sin(a),.72),(.03,.03,.7),mat('#7a4c26',.6),rot=(0,0,a),bev=.008) for a in np.linspace(0,2*pi,9)[:-1]]
    b.cyl((0,0,1.22),.56,.12,gr,r2=.6,seg=24,bev=.03);b.ball((0,.03,1.62),.46,gr,(1,1,.92),seg=26);b.cyl((0,-.42,1.6),.2,.5,dk,r2=.23,rot=(pi/2-.12,0,0),seg=20,bev=.02);b.tor((0,-.66,1.63),.215,.055,mat('#ffd84a',.3,.15),rot=(pi/2-.12,0,0),seg=22);b.cyl((0,-.665,1.63),.17,.02,mat('#143a12',.6),rot=(pi/2-.12,0,0),seg=18,bev=0)
    for s in(-1,1):b.ball((s*.2,-.33,1.8),.075,mat(WH,.2),(1,.6,1.2),seg=12);b.ball((s*.2,-.375,1.8),.042,mat('#1c2a14',.2),(1,.5,1.2),seg=10);b.tube([(0,.05,2.0),(s*.14,.04,2.16),(s*.3,.02,2.2)],.06,mat('#8ae04a',.4),[.5,1.2,.1])
    for i in range(4):a=i*pi/2+.8;b.ball((.62*math.cos(a),.62*math.sin(a),.4),.12,mat('#8ae04a',.35),(1,1,.9),seg=12)
def tw2(P):
    b=P(1,0);ic=mat('#8fdcff',.12,.25);dp=mat('#3a94e0',.2,.1);sn=mat('#f4fbff',.6);leg(b,sn,ic);b.cyl((0,0,.75),.46,.9,dp,r2=.36,seg=8,bev=.03);b.cyl((0,0,1.2),.5,.12,sn,seg=8,bev=.03)
    def cr(x,y,z,r,h,rx=0,ry=0,m=ic):b.cyl((x,y,z),r,h,m,r2=r*.8,rot=(rx,ry,0),seg=6,bev=0);v=Matrix.Rotation(ry,3,'Y')@Matrix.Rotation(rx,3,'X') if 0 else None;b.cyl((x+math.sin(ry)*(h/2+h*.2),y-math.sin(rx)*math.cos(ry)*(h/2+h*.2),z+math.cos(rx)*math.cos(ry)*(h/2+h*.2)),r*.8,h*.4,m,r2=0,rot=(rx,ry,0),seg=6,bev=0)
    cr(0,0,1.62,.3,.8,m=mat('#bff0ff',.06,.6))
    for i in range(6):a=i*pi/3+.3;cr(.36*math.cos(a),.36*math.sin(a),1.4,.13,.38,-.5*math.sin(a)*-1*-1,.5*math.cos(a),[ic,dp][i%2])
    for i in range(7):a=i*2*pi/7;cr(.55*math.cos(a),.55*math.sin(a),.42,.11,.3,-.45*math.sin(a)*-1*-1,.45*math.cos(a),ic)
    b.tor((0,0,1.3),.62,.028,mat(WH,.2,1.0),rot=(.2,.1,0),seg=36)
def tw3(P):
    b=P(1,0);m=mat('#4a2a9a',.35);d=mat('#2c1868',.4);g=mat(G,.2,.12,metal=.38);e=mat('#c89aff',.1,1.3);leg(b,d,g);b.cyl((0,0,.78),.46,.95,m,r2=.34,seg=18,bev=.03)
    for i in range(5):b.tor((0,0,.45+.19*i),.47-.022*i,.045,g if i%2==0 else e,seg=26)
    b.cyl((0,0,1.32),.44,.14,g,seg=20,bev=.03);b.cyl((0,0,1.45),.2,.2,d,seg=14,bev=.01);b.ball((0,0,1.82),.34,e,seg=26);b.tor((0,0,1.82),.46,.034,g,rot=(.5,.3,0),seg=34);b.tor((0,0,1.82),.5,.03,g,rot=(-.7,.5,0),seg=34)
    for i in range(4):
        a=i*pi/2+pi/4;b.tube([(.42*math.cos(a),.42*math.sin(a),1.3),(.6*math.cos(a),.6*math.sin(a),1.52),(.52*math.cos(a),.52*math.sin(a),1.78)],.045,g,[1.2,1,.3]);b.ball((.52*math.cos(a),.52*math.sin(a),1.8),.055,e,seg=10)
    z=[(-.07,.16),(.05,.16),(.0,.04),(.08,.04),(-.05,-.17),(-.01,-.03),(-.09,-.03)];b.flat([(x*1.5,y*1.5) for x,y in z],0,.05,mat('#ffef5a',.2,1.1),rot=F,loc=(0,-.47,.76))
def tw4(P):
    b=P(1,0);w=mat('#f2f4ff',.45);bl=mat('#3a6ae0',.4);g=mat(G,.22,.1,metal=.35);leg(b,mat('#c8d0ec',.5),g);b.cyl((0,0,.78),.46,.95,w,r2=.41,seg=20,bev=.02);b.cyl((0,0,1.32),.56,.18,w,r2=.6,seg=22,bev=.03);b.tor((0,0,1.24),.52,.035,g,seg=28)
    for i in range(9):a=i*2*pi/9+.17;b.cube((.55*math.cos(a),.55*math.sin(a),1.49),(.12,.2,.18),w,rot=(0,0,a),bev=.02)
    b.cyl((0,0,1.58),.38,.36,w,seg=18,bev=.02);b.cyl((0,0,1.98),.47,.5,bl,r2=0,seg=20,bev=0);b.tor((0,0,1.75),.44,.035,g,seg=26);b.ball((0,0,2.24),.06,g,seg=12)
    sh=[(-.22,.2),(0,.25),(.22,.2),(.2,-.06),(0,-.27),(-.2,-.06)];b.flat([(x*1.25,y*1.25) for x,y in sh],0,.06,g,rot=F,loc=(0,-.5,.82));b.flat(sh,0,.09,bl,rot=F,loc=(0,-.5,.82));b.flat(star(.12,.5),0,.05,mat('#fff6b0',.2,.9),rot=F,loc=(0,-.57,.84))
    for s in(-1,1):
        for i in range(4):b.tube([(s*.42,.05,.95+.07*i),(s*(.68+.04*i),.1,1.05+.13*i),(s*(.76+.07*i),.16,1.12+.21*i)],.07,mat(WH,.4,.15),[.8,1,.1])
def tw5(P):
    b=P(1,0);g=mat(G,.18,.1,metal=.3);d=mat('#d8860f',.3,.05,metal=.25);r=mat('#d8263c',.35);leg(b,d,r)
    z=.36
    for i,(R,h) in enumerate(((.47,.42),(.42,.36),(.36,.32))):
        b.cyl((0,0,z+h/2),R,h,g,seg=8,bev=.02);b.cyl((0,0,z+h+.07),R+.2,.16,r,r2=R*.72,seg=8,bev=.02);b.tor((0,0,z+h+.005),R+.17,.028,g,seg=8)
        for k in range(8):a=k*pi/4+pi/8*0;b.ball(((R+.2)*math.cos(a),(R+.2)*math.sin(a),z+h+.02),.04,mat('#ffef9a',.2,.8),seg=8)
        z+=h+.14
    b.cyl((0,-.45,.56),.17,.04,mat('#ffef9a',.15,.5),rot=F,seg=22,bev=.01);b.flat(star(.1,.5),0,.03,d,rot=F,loc=(0,-.48,.56));b.cyl((0,-.4,1.12),.13,.04,mat('#ffef9a',.15,.5),rot=F,seg=20,bev=.01)
    b.ball((0,0,z+.12),.17,mat('#5affd0',.08,.9),(1,1,1.25),seg=8);b.tor((0,0,z+.03),.17,.03,g,seg=16);rn=random.Random(2)
    for i in range(16):a=rn.uniform(0,6.3);q=rn.uniform(.56,.72);b.cyl((q*math.cos(a),q*math.sin(a),.35+rn.uniform(0,.05)),.075,.028,g,rot=(rn.uniform(-.7,.7),rn.uniform(-.7,.7),0),seg=12,bev=.004)
TW=dict(tw1=tw1,tw2=tw2,tw3=tw3,tw4=tw4,tw5=tw5)
def build(f):
    parts=[]
    def P(k,ch=0,line=255): b=B();parts.append((k,ch,b,line));return b
    f(P);bpy.context.view_layer.update();return parts
def export(name,parts,ch=True):
    dg=bpy.context.evaluated_depsgraph_get();V=[];I=[];idx={}
    for k,c,b,ln in parts:
        for o in b.o:
            e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();M=o.matrix_world;N=M.to_3x3().inverted().transposed();col,mm=matof(o.data.materials[0]);cn=me.corner_normals;flip=M.determinant()<0;pos=[M@v.co for v in me.vertices]
            for t in me.loop_triangles:
                q=[]
                for l in t.loops:
                    p=pos[me.loops[l].vertex_index];n=(N@cn[l].vector).normalized();key=(round(p.x,3),round(p.y,3),round(p.z,3),round(n.x,1),round(n.y,1),round(n.z,1),tuple(col),k,c)
                    if key not in idx:idx[key]=len(V);V.append((p.x,p.z,-p.y,n.x,n.z,-n.y,*col,*mm[:3],ln,k,c))
                    q.append(idx[key])
                if len(set(q))==3:I+=q if not flip else q[::-1]
            e.to_mesh_clear()
    V=np.array(V,float);n=len(V);P=V[:,:3];s=float(abs(P).max());N=V[:,3:6];N=N/np.maximum(1e-6,abs(N).sum(1,keepdims=True));x,y,z=N.T;neg=z<0
    ox=np.where(neg,(1-abs(y))*np.where(x>=0,1,-1),x);oy=np.where(neg,(1-abs(x))*np.where(y>=0,1,-1),y)
    out=(np.round(P/s*4095)*8).astype('<i2').T.tobytes()+np.clip(np.round(np.stack([ox,oy])*42)*3,-126,126).astype('i1').tobytes()+V[:,6:9].astype('u1').T.tobytes()+V[:,9:13].astype('u1').T.tobytes()+np.stack([V[:,13],V[:,13]]).astype('u1').tobytes()+np.zeros(n,'u1').tobytes()+np.diff(np.array(I,int),prepend=0).astype('<i2').tobytes()
    if ch:out+=V[:,14].astype('u1').tobytes()
    if len(out)%2:out+=b'\0'
    assert n<32000;print(name,'verts',n,'tris',len(I)//3,'y %.2f~%.2f'%(P[:,1].min(),P[:,1].max()),flush=True)
    return out,dict(n=n,t=len(I)//3,s=round(s*32767/32760,5),h=round(float(P[:,1].max()),3),p={}),P
if __name__=='__main__':
    only=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [];blob=b'';M={};Q={}
    for name,f in [*PARTS.items(),*TW.items()]:
        if only and name not in only:continue
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();parts=build(f);o,m,V=export(name,parts,name in PARTS);m['o']=len(blob);blob+=o;(Q if name in PARTS else M)[name]=m
        if name[0]=='r' :continue
        lo,hi=V.min(0),V.max(0);yaw={'g_c1':2.6,'g_c2':2.6,'g_c3':2.6}.get(name,-.35);el=.32 if name[0]=='t' else .2;w=max(hi[0]-lo[0],hi[1]-lo[1],(hi[2]-lo[2])*.8)*1.16
        light('#fff2e0',3.0,'#dcd8ff',.85);s=cam((lo[1]+hi[1])/2,w,176,el=el,yaw=yaw);c=s.camera;c.location+=Vector(((lo[0]+hi[0])/2,-(lo[2]+hi[2])/2,0));s.render.filepath=f'/home/claude/art/i_{name}.png';bpy.ops.render.render(write_still=True)
    if not only:json.dump(dict(parts=Q,models=M,z=base64.b64encode(zlib.compress(blob,9)).decode()),open(D+'gear.json','w'),separators=(',',':'));import os;print('gear.json',os.path.getsize(D+'gear.json'))
