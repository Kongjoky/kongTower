# 장비 둘째 묶음: 해적, 얼음, 숲, 사탕, 로봇, 용, 은하 세트와 무기, 귀걸이, 팔찌, 새 탑 열둘
from gear import *
import gear
def mt(c,r=.4,e=0,m=0,coat=.15): return mat(c,r,e,m,0,coat)
GO=lambda:mt(G,.2,.12,.36);SI=lambda:mt('#dfe6f4',.2,.02,.35);IC=lambda e=.35:mt('#a8ecff',.08,e,0,.7);RB=['#ff5a6a','#ff9a3a','#ffe04a','#5ad06a','#4aa8ff','#8a6aff']
def lathe(b,prof,c,n=30,y=.02,sy=.97,wave=None,th=.025):
    V=[]
    for r,z in prof:
        for i in range(n):a=i*2*pi/n;V.append((r*math.cos(a),y+r*sy*math.sin(a),z+(wave(r,a) if wave else 0)))
    Fc=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)];me=bpy.data.meshes.new('h');me.from_pydata(V,[],Fc);o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o)
    if th:q=o.modifiers.new('s','SOLIDIFY');q.thickness=th
    return b.add(o,c)
def cr(b,p,r,h,m,rot=(0,0,0),seg=6):
    """뾰족한 수정"""
    R=Euler(rot).to_matrix();a=R@Vector((0,0,h*.35));c=R@Vector((0,0,h*.85));p=Vector(p);b.cyl(p+a,r*.8,h*.7,m,r2=r,rot=rot,seg=seg,bev=0);b.cyl(p+c,r,h*.3,m,r2=0,rot=rot,seg=seg,bev=0)
from mathutils import Euler
def flake(b,p,r,m,rot=F):
    R=Euler(rot).to_matrix()
    for i in range(3):b.cube(p,(r*2,r*.2,r*.2),m,rot=(R@Euler((0,0,i*pi/3)).to_matrix()).to_euler(),bev=.002)
    for i in range(6):a=i*pi/3;q=Vector(p)+R@Vector((math.cos(a)*r*.98,math.sin(a)*r*.98,0));b.ball(q,r*.2,m,seg=6)
def flower(b,p,r,c,mid='#ffd84a',n=6,rot=F,th=.45):
    if r<.05:
        R=Euler(rot).to_matrix()
        for i in range(n):a=i*2*pi/n+.3;b.ball(Vector(p)+R@Vector((math.cos(a)*r*.62,math.sin(a)*r*.62,0)),r*.5,mt(c,.5),(1,1,.5),rot=rot,seg=6)
        b.ball(Vector(p)+R@Vector((0,0,r*.2)),r*.4,mt(mid,.5,.1),(1,1,.7),rot=rot,seg=6);return
    R=Euler(rot).to_matrix()
    for i in range(n):a=i*2*pi/n+.3;q=Vector(p)+R@Vector((math.cos(a)*r*.62,math.sin(a)*r*.62,0));b.ball(q,r*.46,mt(c,.5),(1,1,th),rot=rot,seg=10)
    b.ball(Vector(p)+R@Vector((0,0,r*.18)),r*.36,mt(mid,.5,.1),(1,1,.7),rot=rot,seg=10)
# ── 모자 ──
def h4(P):
    b=P(2);k=mt('#2c2a3e',.55);g=GO();lathe(b,[(.45,.93),(.4,.9),(.31,.868),(.292,.93),(.272,1.02),(.21,1.075),(.1,1.09),(0,1.092)],k,36,wave=lambda r,a:max(0,(r-.31)/.14)*.13*(.5-.5*math.cos(3*(a-pi/2)))+0)
    b.tube([(.455*math.cos(a),.02+.455*.97*math.sin(a),.935+.13*(.5-.5*math.cos(3*(a-pi/2)))) for a in [i*2*pi/30 for i in range(30)]],.018,g,closed=True);w=mt('#fffaf0',.4);b.ball((0,-.355,.985),.062,w,(1,.5,1),seg=12);b.cube((0,-.36,.945),(.06,.03,.035),w,bev=.01)
    for s in(-1,1):b.ball((s*.022,-.388,.985),.015,k,seg=6);b.tube([(s*.1,-.345,.93),(-s*.1,-.345,1.03)],.012,w)
    b.tube([(.2,.12,1.0),(.33,.2,1.17),(.42,.3,1.2)],.05,mt('#ff4a5e',.5),[.5,1.1,.1])
def h5(P):
    b=P(2);b.tor((0,.02,.86),.315,.034,IC(),sc=(1,.98,1),seg=30);b.cyl((0,.02,.89),.318,.06,mt('#5aa8ea',.15,.15),seg=24,bev=.01)
    for i in range(9):
        a=-pi/2+(i-4)*.62;h=(.36,.2,.27,.17,.22)[abs(i-4)];cr(b,(.31*math.cos(a),.02+.3*math.sin(a),.88),.05 if i==4 else .04,h,IC(.5),rot=(-.2*math.sin(a),.2*math.cos(a),0))
    b.ball((0,-.325,.9),.04,mt('#ff9ae0',.08,.7),(1,.6,1.2),seg=10)
def h6(P):
    b=P(2);r=mt('#e8404a',.35);w=mt('#fff6e6',.6);lathe(b,[(.0,.875),(.3,.865),(.43,.87),(.455,.9),(.43,.98),(.35,1.08),(.22,1.15),(.08,1.18),(0,1.182)],r,28,th=0);b.cyl((0,.02,.868),.4,.016,w,seg=26,bev=0)
    for a,t in((-1.57,.5),(-.75,.75),(-2.4,.72),(0,.45),(3.1,.5),(.9,.7),(2.2,.72),(-1.2,1.15),(1.57,1.1)):b.ball((.45*math.cos(a)*math.cos(t),.02+.44*math.sin(a)*math.cos(t),.89+.285*math.sin(t)),.062,w,(1,1,.75),seg=10)
    b.tube([(.18,-.3,.93),(.27,-.36,1.02),(.3,-.36,1.12)],.03,mt('#5cc054',.5),[.6,1.4,.1]);flower(b,(-.24,-.335,.93),.07,'#ffffff')
def h7(P):
    b=P(2);wf=mt('#e8b070',.6);pk=mt('#ff9cc8',.3,.03);b.cyl((0,.02,.9),.3,.13,wf,r2=.36,seg=20,bev=.01)
    for i in range(20):a=i*2*pi/20;b.cube((.335*math.cos(a),.02+.335*math.sin(a),.9),(.02,.02,.13),mt('#c8864a',.6),rot=(0,.42,a),bev=0)
    for z,R,r in((.985,.27,.105),(1.07,.18,.095),(1.15,.09,.08)):b.tor((0,.02,z),R,r,pk,seg=26)
    b.ball((0,.02,1.28),.075,mt('#ff2a4a',.12,.1,0,.8),seg=14);b.tube([(0,.02,1.34),(.04,.02,1.42),(.1,.03,1.45)],.011,'#5a8a3a');rn=random.Random(4)
    for i in range(22):a=rn.uniform(0,6.3);k=rn.choice(((.985,.37),(1.07,.27),(1.15,.165)));b.cube((k[1]*math.cos(a),.02+k[1]*math.sin(a),k[0]+.03),(.045,.016,.016),mt(rn.choice(RB+['#ffffff']),.3),rot=(rn.uniform(-1,1),rn.uniform(-1,1),a),bev=.006)
def h8(P):
    b=P(2);m=mt('#eef2fa',.25,0,.2);d=mt('#5a6a8a',.35,0,.3);c=mt('#4af0ff',.1,1.2);dome(b,m,r=.335);b.tor((0,.02,.85),.34,.024,d,sc=(1,.98,1),seg=30)
    b.tube([(.29*math.sin(a),.02-.335*math.cos(a),.915) for a in np.linspace(-.95,.95,9)],.042,d);b.tube([(.3*math.sin(a),.02-.36*math.cos(a),.915) for a in np.linspace(-.85,.85,9)],.026,c)
    for s in(-1,1):b.cyl((s*.35,.02,.82),.085,.06,d,rot=(0,pi/2,0),seg=18,bev=.012);b.cyl((s*.385,.02,.82),.05,.02,c,rot=(0,pi/2,0),seg=16,bev=0)
    b.cyl((.0,.02,1.12),.05,.05,d,seg=12);b.tube([(0,.02,1.12),(0,.02,1.27)],.013,d);b.ball((0,.02,1.3),.042,mt('#ff4a6a',.15,1.0),seg=12);b.cube((0,.02,1.0),(.05,.62,.03),d,bev=.01)
def h9(P):
    b=P(2);r=mt('#c8203a',.28,.04);g=GO();dk=mt('#7a1028',.35);dome(b,r,r=.335);b.tor((0,.02,.85),.34,.028,g,sc=(1,.98,1),seg=32)
    for s in(-1,1):
        b.tube([(s*.25,.04,.96),(s*.43,.07,1.04),(s*.5,.05,1.2),(s*.42,-.03,1.34)],.068,mt('#fff0cc',.35),[1,.85,.55,.05]);b.tor((s*.28,.045,.975),.062,.018,g,rot=(0,s*1.1,0),seg=14)
        for i in range(3):b.cyl((s*.33,-.02+.1*i,.86),.035,.13,dk,r2=0,rot=(0,s*1.9,0),seg=6,bev=0)
    for i in range(5):t=i/4;b.cyl((0,-.25+.5*t,1.06+.09*math.sin(t*3.1)),.045,.16,g,r2=0,rot=(.7-1.4*t,0,0),seg=6,bev=0)
    b.ball((0,-.33,.92),.05,mt('#ffb020',.06,1.0),(1,.6,1.15),seg=12);b.tor((0,-.335,.92),.055,.012,g,rot=F,seg=16)
def h10(P):
    b=P(2);v=mt('#5a34c8',.3,.08);g=GO();b.cyl((0,.02,.9),.31,.1,v,r2=.33,seg=30,bev=.015);[b.tor((0,.02,z),r,.018,g,seg=32) for z,r in((.85,.315),(.955,.332))]
    for i in range(7):a=-pi/2+i*2*pi/7;b.cyl((.32*math.cos(a),.02+.32*math.sin(a),1.0),.04,.14 if i else .2,g,r2=0,seg=6,bev=0);b.ball((.33*math.cos(a+.45),.02+.33*math.sin(a+.45),.9),.028,mt(['#7af0ff','#ff8ad8','#ffe76a'][i%3],.1,.9),seg=8)
    b.tor((0,.02,1.17),.33,.022,mt('#b08aff',.15,1.0),rot=(.28,.16,0),seg=40);b.ball((0,.02,1.17),.1,mt('#ff9ad8',.2,.5),seg=16);b.ball((.32,-.03,1.12),.05,mt('#7af0ff',.15,.8),seg=10);b.ball((-.3,.09,1.23),.036,mt('#ffe76a',.15,1.0),seg=10);b.flat(star(.06,.48),0,.025,mt('#fff6b0',.15,1.2),rot=F,loc=(0,-.325,.91),bev=.004)
# ── 목걸이 ──
def n4(P):
    b=P(1);g=GO();chain(b,mt('#8a5a34',.6),.015);b.cyl((0,-.293,.36),.072,.026,g,rot=F,seg=22,bev=.006);b.tor((0,-.308,.36),.056,.009,g,rot=F,seg=20);b.flat(star(.038,.48),0,.014,mt('#fff2b0',.2,.5),rot=F,loc=(0,-.312,.36),bev=.003);[b.cyl((s*.1,-.262,.42),.034,.016,g,rot=(pi/2,0,s*.4),seg=14,bev=.003) for s in(-1,1)]
def n5(P): b=P(1);chain(b,SI(),.0125);flake(b,(0,-.3,.355),.08,IC(.8));b.ball((0,-.315,.355),.022,mt('#ffffff',.1,.9),seg=8);[b.ball((s*.095,-.262,.425),.02,IC(.6),seg=8) for s in(-1,1)]
def n6(P):
    b=P(1);chain(b,mt('#6ab04a',.6),.016);b.ball((0,-.292,.345),.05,mt('#c8803a',.4),(1,.8,1.25),seg=14);b.ball((0,-.292,.388),.057,mt('#7a4a26',.7),(1,.85,.55),seg=14);b.cyl((0,-.292,.425),.01,.04,mt('#7a4a26',.7),seg=6,bev=0)
    for s in(-1,1):b.ball((s*.075,-.275,.4),.045,mt('#5cc054',.5),(1.2,.35,.6),rot=(0,s*.6,0),seg=10)
def n7(P):
    b=P(1);chain(b,[mt(c,.2,.05,0,.6) for c in('#ff7ab8','#ffffff','#7ad8ff','#ffe04a')],.027,20,1);b.ball((0,-.3,.36),.056,mt('#ff5a9a',.15,.1,0,.7),(1,.8,1),seg=14)
    for s in(-1,1):b.cyl((s*.077,-.3,.36),.045,.05,mt('#ffd0e6',.3),r2=.012,rot=(0,s*-pi/2,0),seg=10,bev=0)
    b.tor((0,-.303,.36),.05,.01,mt('#ffffff',.3),rot=(0,.6,0),seg=16)
def n8(P):
    b=P(1);d=mt('#5a6a8a',.3,0,.35);chain(b,d,.016);b.cyl((0,-.29,.36),.08,.03,d,rot=(pi/2,0,0),seg=6,bev=.006);b.cyl((0,-.306,.36),.052,.02,mt('#4af0ff',.1,1.4),rot=F,seg=18,bev=0);b.tor((0,-.31,.36),.056,.009,SI(),rot=F,seg=18)
    for s in(-1,1):b.cube((s*.1,-.265,.42),(.05,.02,.026),d,rot=(0,s*.6,s*.3),bev=.005);b.ball((s*.1,-.28,.42),.012,mt('#4af0ff',.1,1.2),seg=6)
def n9(P):
    b=P(1);chain(b,mt('#6a3424',.6),.017);w=mt('#fff4d8',.3)
    for x,l in((0,.14),(-.065,.11),(.065,.11),(-.125,.08),(.125,.08)):b.cyl((x,-.285+abs(x)*.28,.375+abs(x)*.38-l*.35),.026,l,w,r2=0,rot=(pi+.1,0,0),seg=8,bev=0);b.ball((x,-.285+abs(x)*.28,.385+abs(x)*.38),.026,mt('#e8304a',.25,.15),seg=8)
def n10(P):
    b=P(1);chain(b,GO(),.013);b.ball((0,-.3,.36),.06,mt('#ff9a5a',.25,.3),seg=16);b.tor((0,-.3,.36),.088,.012,mt('#ffe0a0',.2,.6),rot=(.45,.35,0),seg=26);b.ball((-.095,-.262,.42),.026,mt('#7af0ff',.15,.7),seg=8);b.ball((.095,-.262,.42),.026,mt('#c08aff',.15,.7),seg=8)
# ── 반지 ──
def g4(P): g=GO();b,q=band(P,g,mt('#ff2a4a',.06,.8),.04);b.cube((q[0]-.004,q[1]-.012,q[2]+.004),(.1,.04,.1),g,rot=(0,pi/4,0),bev=.01);b.cube((q[0]-.004,q[1]-.032,q[2]+.005),(.062,.03,.062),mt('#ff2a4a',.06,.8),rot=(0,pi/4,0),bev=.01)
def g5(P): b,q=band(P,SI(),IC(.8),.028);[cr(b,(q[0]+x,q[1]-.01,q[2]+.01),.017,h,IC(.7),rot=(.3,x*9,0)) for x,h in((0,.1),(-.03,.07),(.03,.07))]
def g6(P): b,q=band(P,mt('#5cb04a',.5),mt('#ffd84a',.4),.02);flower(b,(q[0],q[1]-.02,q[2]),.062,'#ff8ac8');b.ball((q[0]+.06,q[1]+.02,q[2]-.03),.03,mt('#5cc054',.5),(1.3,.4,.7),seg=8)
def g7(P):
    b=P(4);c=(-.262,-.147,.262);b.tor(c,.068,.036,mt('#e8b070',.6),rot=(.5,.25,0),seg=22);b.tor((c[0]-.006,c[1]-.014,c[2]+.012),.068,.034,mt('#ff8ac0',.2,.04,0,.7),rot=(.5,.25,0),seg=22);rn=random.Random(3);R=Euler((.5,.25,0)).to_matrix()
    for i in range(12):a=i*pi/6;v=Vector(c)+R@Vector((.07*math.cos(a),.07*math.sin(a),.042));b.cube(v,(.024,.009,.009),mt(RB[i%6],.3),rot=(rn.uniform(-1,1),rn.uniform(-1,1),a),bev=.003)
def g8(P):
    b=P(4);d=mt('#8a98b8',.3,0,.35);c=(-.262,-.147,.262);b.tor(c,.06,.02,d,rot=(.5,.25,0),seg=20);q=(-.285,-.215,.285)
    for i in range(8):a=i*pi/4;b.cube((q[0]+.052*math.cos(a),q[1],q[2]+.052*math.sin(a)),(.026,.024,.022),d,rot=(0,-a,0),bev=.003)
    b.cyl(q,.05,.026,d,rot=F,seg=16,bev=.004);b.cyl((q[0],q[1]-.016,q[2]),.028,.014,mt('#4af0ff',.1,1.4),rot=F,seg=14,bev=0)
def g9(P): b,q=band(P,GO(),mt('#b07aff',.1,.7),.044);b.tor((q[0]-.004,q[1]-.024,q[2]+.006),.07,.01,mt('#ffe0a0',.2,.8),rot=(.5,.4,0),seg=22);b.ball((q[0]+.065,q[1]-.03,q[2]+.05),.013,mt('#7af0ff',.1,1.2),seg=6)
# ── 갑옷 ──
A0=[(.264,.2),(.268,.28),(.262,.37),(.23,.435),(.18,.478)]
def belt(b,c,z=.21,r=.024): b.tor((0,0,z),.262,r,c,sc=(.92,1.02,1),seg=26)
def a4(P):
    m=mt('#2a4a9a',.55);g=GO();w=mt('#fffaf0',.7);b=P(1);shell(b,[(.285,.17),(.275,.26),(.262,.37),(.23,.435),(.18,.478)],m);b.flat([(-.07,.2),(.07,.2),(.045,.0),(-.045,.0)],0,.03,w,rot=(pi/2-.16,0,0),loc=(0,-.268,.245));[b.ball((s*.1,-.268+.012*i,.4-.065*i),.018,g,seg=8) for s in(-1,1) for i in range(3)]
    b.tor((0,0,.235),.27,.036,mt('#d8283e',.5),sc=(.93,1.02,1),seg=26);b.tube([(.14,-.24,.24),(.18,-.28,.15),(.16,-.27,.06)],.035,mt('#d8283e',.5),[1,1.2,.6]);b.cube((0,-.292,.235),(.085,.02,.07),g,bev=.01);[b.tube([(s*.055,-.268,.45),(s*.085,-.29,.36),(s*.06,-.28,.29)],.02,g) for s in(-1,1)]
    pads(P,lambda b,s:(b.ball((s*.205,-0,.45),.105,m,(1,1,.7),seg=16),b.cyl((s*.215,0,.478),.1,.03,g,rot=(0,s*.35,0),seg=18,bev=.008),[b.ball((s*(.225+.1*abs(math.cos(a))),.1*math.sin(a),.425),.02,g,seg=6) for a in(-1.3,-.65,0,.65,1.3)]))
def a5(P):
    m=mt('#d8f4ff',.15,.08,0,.6);d=mt('#6ab8f0',.15,.15);b=P(1);shell(b,A0,m);belt(b,d);[b.flat([(-.05,.07),(.05,.07),(0,-.09)],0,.03,d,rot=(pi/2-.05,0,0),loc=(x,-.262+abs(x)*.35,z),bev=.006) for x,z in((-.11,.3),(.11,.3))];cr(b,(0,-.27,.27),.045,.17,IC(.8),rot=(.12,0,0))
    pads(P,lambda b,s:(b.ball((s*.205,0,.45),.105,m,(1,1.02,.72),seg=16),[cr(b,(s*(.2+.03*i),y,.47),.036,h,IC(.5),rot=(-y*4,s*(.3+.35*i),0)) for i,(y,h) in enumerate(((-.04,.2),(.045,.17),(-.02,.13)))]))
def a6(P):
    g1_=mt('#5cb848',.55);g2_=mt('#3f9a3a',.55);g3_=mt('#8ad85a',.55);b=P(1);shell(b,A0,mt('#357a30',.6))
    for j,(z,r,n) in enumerate(((.245,.275,9),(.32,.276,9),(.395,.262,8))):
        for i in range(n):a=i*2*pi/n+j*.35;b.ball((r*.93*math.cos(a),r*1.03*math.sin(a),z),.062,[g1_,g2_,g3_][(i+j)%3],(.72,.34,1.25),rot=(-.25*math.sin(a),.25*math.cos(a),a-pi/2),seg=8)
    b.tube([(-.2,-.17,.24),(-.05,-.29,.3),(.1,-.27,.4),(.16,-.17,.46)],.014,mt('#7a5a34',.7));flower(b,(.0,-.31,.33),.07,'#ffffff');flower(b,(.12,-.275,.41),.045,'#ff9ac8')
    pads(P,lambda b,s:([b.ball((s*(.2+.045*i),y,.46-.022*i),.085,[g1_,g3_,g2_][i],(1.3,.8,.35),rot=(0,s*(.25+.22*i),y*6),seg=12) for i,y in((0,0),(1,-.04),(2,.045))],b.ball((s*.2,-.05,.51),.03,mt('#ff4a5e',.3),seg=8)))
def a7(P):
    c=mt('#d8984e',.7);ch=mt('#5a2e1c',.4);pk=mt('#ff9cc8',.25,.03,0,.5);b=P(1);shell(b,A0,c);rn=random.Random(8)
    for i in range(13):a=rn.uniform(0,6.28);z=rn.uniform(.25,.42);r=.272 if z<.36 else .255;b.ball((r*.93*math.cos(a),r*1.03*math.sin(a),z),.024,ch,(1,1,1),seg=8)
    b.tor((0,0,.21),.262,.034,pk,sc=(.92,1.02,1),seg=26);b.tor((0,0,.475),.17,.034,pk,seg=22)
    for i in range(3):b.ball((0,-.285+.012*i,.27+.07*i),.03,mt(['#ff4a6a','#4ac8ff','#ffe04a'][i],.15,.1,0,.7),(1,.6,1),seg=10)
    pads(P,lambda b,s:(b.ball((s*.205,0,.45),.105,c,(1,1,.72),seg=16),b.ball((s*.2,0,.478),.098,pk,(1,1,.66),seg=16),b.ball((s*.2,0,.555),.038,mt('#ff2a4a',.12,.1,0,.8),seg=10)))
def a8(P):
    m=mt('#eef2fa',.25,0,.2);d=mt('#5a6a8a',.35,0,.3);c=mt('#4af0ff',.1,1.3);b=P(1);shell(b,A0,m);belt(b,d,.21,.028);b.cyl((0,-.275,.345),.082,.04,d,rot=(pi/2-.05,0,0),seg=20,bev=.008);b.cyl((0,-.296,.345),.055,.02,c,rot=(pi/2-.05,0,0),seg=18,bev=0);b.tor((0,-.3,.345),.06,.011,SI(),rot=F,seg=20)
    for s in(-1,1):b.cube((s*.145,-.225,.29),(.09,.03,.05),d,rot=(0,0,s*.62),bev=.008);[b.cube((s*(.125+.03*i),-.25+.02*i,.292),(.014,.02,.03),c,rot=(0,0,s*.62),bev=0) for i in range(2)];b.tube([(s*.16,-.17,.45),(s*.12,-.235,.4)],.016,d)
    pads(P,lambda b,s:(b.cube((s*.225,0,.455),(.16,.2,.12),m,rot=(0,s*.3,0),bev=.035),b.cube((s*.225,-.0,.5),(.1,.14,.05),d,rot=(0,s*.3,0),bev=.012),b.cyl((s*.255,-.105,.45),.03,.02,c,rot=F,seg=12,bev=0)))
def a9(P):
    m=mt('#3a2494',.3,.06);g=GO();b=P(1);shell(b,A0,m);belt(b,g,.205,.026);b.tor((0,0,.478),.166,.02,g,seg=22);rn=random.Random(12)
    for i in range(18):a=rn.uniform(0,6.28);z=rn.uniform(.24,.43);r=.274 if z<.36 else .255;b.ball((r*.93*math.cos(a),r*1.03*math.sin(a),z),rn.uniform(.008,.015),mt(rn.choice(['#fff6b0','#7af0ff','#ff9ad8']),.1,1.5),seg=6)
    b.ball((0,-.275,.34),.062,mt('#ff8ad0',.2,.45),(1,.6,1),seg=16);b.tor((0,-.29,.34),.092,.012,mt('#ffe0a0',.2,.8),rot=(pi/2-.5,.35,0),seg=26)
    pads(P,lambda b,s:(b.ball((s*.205,0,.45),.108,m,(1,1.02,.74),seg=18),b.tor((s*.22,0,.418),.106,.016,g,rot=(0,s*.25,0),seg=20),b.flat(moon(.085),0,.03,mt('#ffe76a',.2,.9),rot=(pi/2,s*.4-(pi if s<0 else 0),0),loc=(s*.25,-.0,.56),bev=.006)))
# ── 망토 ──
def cape2(P,cols,trim=None,L=.45,w=1.0,saw=0):
    """세로 줄마다 색이 다른 망토"""
    b=P(9);n=16;h=9;f=lambda t,i:(lambda a,r:(r*math.cos(a)*1.06*w,.035+r*math.sin(a)*.95,.505-(L-saw*(i%2))*t))(.14+(pi-.28)*i/n,.185+.185*t+.02*math.sin(i*2.35)*t);k=len(cols)
    for c in dict.fromkeys(cols):
        V=[f(j/h,i) for j in range(h+1) for i in range(n+1)];Fc=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(h) for i in range(n) if cols[(i*k//n)%k if k>4 else i%k]==c]
        me=bpy.data.meshes.new('cp');me.from_pydata(V,[],Fc);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('cp',me);bpy.context.collection.objects.link(o);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.022;q.offset=0;b.add(o,mt(c,.55,.04))
    if trim:b.tube([f(1,i) for i in range(n+1)],.026,trim)
    return b,f,n
def on(b,f,t,i,fn,d=.022): x,y,z=f(t,i);a=math.atan2(y-.035,x);fn((x+d*math.cos(a),y+d*1.15*math.sin(a),z),(pi/2,0,a+pi/2))
def clasp(P,c,gem,fur=.036): k=P(1);k.tor((0,.02,.495),.17,fur,c,sc=(1,1,.9),seg=22);k.ball((0,-.18,.475),.034,gem,seg=10);k.tor((0,-.18,.475),.036,.01,GO(),rot=F,seg=14)
def c4(P):
    b,f,n=cape2(P,['#26243a'],None,L=.47,saw=.05);w=mt('#fffaf0',.4,.1);on(b,f,.5,8,lambda p,r:(b.ball(p,.075,w,(1,.45,1),seg=14),b.cube((p[0],p[1]+.004,p[2]-.06),(.075,.04,.04),w,bev=.01),[b.ball((p[0]+s*.028,p[1]+.034,p[2]+.0),.02,mt('#26243a',.5),seg=6) for s in(-1,1)]))
    for s in(-1,1):b.tube([(s*.13,.335,.2),(-s*.13,.335,.37)],.016,w)
    clasp(P,mt('#d8283e',.55),GO())
def c5(P):
    b,f,n=cape2(P,['#dff6ff','#b8e4fb'],None);[cr(b,(f(1,i)[0],f(1,i)[1],f(1,i)[2]+.02),.024,.1 if i%2 else .07,IC(.4),rot=(pi,0,0)) for i in range(n+1)]
    for t,i,r in((.42,8,.075),(.62,4.5,.05),(.62,11.5,.05),(.8,8,.045)):on(b,f,t,i,lambda p,q:flake(b,p,r,mt('#5ab4f4',.2,.4),q))
    clasp(P,mt('#ffffff',.9),IC(.8),.05)
def c6(P):
    b=P(9);C=[mt(c,.55) for c in('#5cb848','#3f9a3a','#8ad85a','#c8d84a')];n=16;f=lambda t,i:(lambda a,r:(r*math.cos(a)*1.06,.035+r*math.sin(a)*.95,.505-.43*t))(.14+(pi-.28)*i/n,.185+.17*t)
    for j in range(5):
        k=5+j
        for i in range(k):
            t=.12+.19*j;u=(i+.5)*16/k;x,y,z=f(t,u);a=math.atan2(y-.035,x);b.ball((x,y,z),.085,C[(i*2+j)%4],(.72,.22,1.15),rot=(.22,0,a-pi/2),seg=8)
    flower(b,(0,.33,.33),.075,'#ff9ac8',rot=(-pi/2,0,0));flower(b,(.15,.3,.22),.055,'#ffffff',rot=(-pi/2,0,-.5));clasp(P,mt('#7a5a34',.7),mt('#ff4a5e',.3),.03)
def c7(P): b,f,n=cape2(P,['#ff6aa8','#ffffff'],mt('#ffd0e6',.3));clasp(P,mt('#ff9cc8',.4),mt('#4ac8ff',.12,.2,0,.8));[on(b,f,.97,i,lambda p,q:b.ball(p,.03,mt(RB[i%6],.2,.1,0,.6),seg=8)) for i in range(0,17,2)]
def c8(P):
    b=P(1);m=mt('#eef2fa',.25,0,.2);d=mt('#5a6a8a',.35,0,.3);r=mt('#ff4a5e',.3);b.cube((0,.25,.34),(.2,.08,.22),d,bev=.02)
    for s in(-1,1):b.cyl((s*.12,.32,.34),.082,.26,m,seg=18,bev=.015);b.cyl((s*.12,.32,.52),.08,.1,r,r2=.012,seg=18,bev=0);b.cyl((s*.12,.32,.19),.055,.05,d,r2=.075,rot=(pi,0,0),seg=16,bev=.005);b.tor((s*.12,.32,.4),.084,.012,mt('#4af0ff',.1,1.2),seg=18);b.flat([(0,.09),(.1,-.05),(0,-.09)],0,.02,r,rot=(pi/2,0,0 if s>0 else pi),loc=(s*.19,.32,.3));b.tube([(s*.12,-.2,.42),(s*.17,-.02,.5),(s*.12,.22,.44)],.024,d)
    b=P(9)
    for s in(-1,1):b.ball((s*.12,.32,.12),.05,mt('#ffb02a',.2,1.4),(1,1,1.7),seg=10);b.ball((s*.12,.32,.14),.03,mt('#fff6c0',.2,1.8),(1,1,1.6),seg=8)
def c9(P):
    r=mt('#d8263c',.45,.04);d=mt('#8a1230',.45);g=GO()
    for s,k in((1,10),(-1,11)):
        b=P(k);pts=[(.0,.0),(.16,.3),(.44,.42),(.6,.2),(.5,.14),(.47,-.02),(.36,.04),(.3,-.12),(.2,-.02),(.12,-.14)];b.flat([(s*x,z) for x,z in pts],0,.02,r,rot=(pi/2,0,s*.35),loc=(s*.07,.2,.42),bev=.008);R=Euler((0,0,s*.35)).to_matrix();q=lambda x,z:Vector((s*.07,.2,.42))+R@Vector((s*x,0,z));b.tube([q(0,0),q(.17,.31),q(.44,.43),q(.6,.2)],.026,d,[1.2,1,.8,.2]);[b.tube([q(.17,.3),q(x*.7+.05,(z+.3)*.5),q(x,z)],.014,d,[1.1,.8,.3]) for x,z in((.47,-.02),(.3,-.12))];b.cyl(q(.18,.36),.03,.1,g,r2=0,seg=6,bev=0)
    clasp(P,d,mt('#ffb020',.06,1.0),.03)
def c10(P):
    b,f,n=cape2(P,['#2a1a7a','#3a2494','#5a34c8','#8a4ae0','#c05ae8','#8a4ae0','#5a34c8','#3a2494','#2a1a7a'],GO(),L=.48,w=1.05);rn=random.Random(21)
    for i in range(26):on(b,f,rn.uniform(.15,.92),rn.uniform(1,15),lambda p,q:b.ball(p,rn.uniform(.008,.017),mt(rn.choice(['#fff6b0','#ffffff','#7af0ff']),.1,1.6),seg=6),.016)
    on(b,f,.45,8,lambda p,q:(b.ball(p,.062,mt('#ff9ad8',.2,.5),(1,.6,1),seg=14),b.tor((p[0],p[1]+.012,p[2]),.095,.011,mt('#ffe0a0',.2,.9),rot=(pi/2+.5,.4,0),seg=24)));clasp(P,mt('#5a34c8',.4,.1),mt('#7af0ff',.1,1.0),.034)
# ── 신발 ──
def boot(b,x,m,d,h=.15,toe=(1,1.3,.74),r=.088,sole=.03): b.cyl((x,-.01,.04+h/2),r*.93,h,m,r2=r,seg=16,bev=.01);b.ball((x,-.053,.048),r,m,toe,seg=16);b.cyl((x,-.046,-.004),r+.004,sole,d,seg=16,bev=.005)
def s4(P):
    m=mt('#2c2a3e',.5);r=mt('#d8283e',.5);g=GO()
    for s,b in feet(P):x=s*.085;boot(b,x,m,mt('#5a3a22',.6),.17);b.cyl((x,-.01,.205),.104,.06,r,r2=.094,seg=18,bev=.01);b.cube((x,-.118,.1),(.07,.02,.05),g,bev=.008);b.cube((x,-.126,.1),(.036,.02,.024),m,bev=.004)
def s5(P):
    m=mt('#f4fbff',.35);d=mt('#6ab8f0',.2,.1)
    for s,b in feet(P):x=s*.085;boot(b,x,m,d,.16,sole=.024);b.tor((x,-.01,.2),.088,.03,mt('#ffffff',.9),seg=18);b.cube((x,-.05,-.03),(.022,.27,.035),IC(.5),bev=.006);b.tube([(x,-.18,-.035),(x,-.21,-.015),(x,-.2,.015)],.012,IC(.5));flake(b,(x,-.108,.12),.04,d)
def s6(P):
    m=mt('#5cb848',.5);d=mt('#3f8a34',.55)
    for s,b in feet(P):x=s*.085;boot(b,x,m,d,.11);b.tube([(x,-.13,.04),(x,-.2,.055),(x,-.215,.115),(x,-.175,.13)],.04,m,[1.3,.9,.5,.2]);b.ball((x,-.168,.135),.026,GO(),seg=8);[b.ball((x+.088*math.cos(a),-.01+.088*math.sin(a),.155),.04,mt('#8ad85a',.5),(.8,.4,1.1),rot=(-.5*math.sin(a),.5*math.cos(a),a-pi/2),seg=8) for a in np.linspace(0,2*pi,8)[:-1]]
def s7(P):
    m=mt('#ff8ac0',.08,.12,0,.9);w=mt('#ffffff',.3)
    for s,b in feet(P):
        x=s*.085;boot(b,x,m,w,.1,sole=.036);b.tor((x,-.01,.15),.08,.022,w,seg=18)
        for i in range(8):a=i*pi/4;b.cube((x+.088*math.cos(a),-.046+.088*math.sin(a),-.004),(.03,.03,.034),mt('#ff4a7a',.3),rot=(0,0,a),bev=.004)
        for q in(-1,1):b.ball((x+q*.034,-.135,.095),.032,mt('#ffe04a',.25,.1),(1.1,.6,.9),rot=(0,q*.4,0),seg=8)
        b.ball((x,-.142,.095),.018,mt('#ff9a3a',.25,.1),seg=8)
def s8(P):
    m=mt('#eef2fa',.25,0,.2);d=mt('#5a6a8a',.35,0,.3);c=mt('#4af0ff',.1,1.3)
    for s,b in feet(P):x=s*.085;boot(b,x,m,d,.17,sole=.04);b.tor((x,-.01,.2),.09,.018,d,seg=18);b.tor((x,-.01,.13),.088,.012,c,seg=18);b.cube((x,-.13,.06),(.1,.05,.05),d,bev=.012);b.cyl((x+s*.088,.03,.1),.036,.1,d,r2=.028,seg=12,bev=.005);b.ball((x+s*.088,.03,.03),.03,mt('#ffb02a',.2,1.5),(1,1,1.6),seg=8)
def s9(P):
    m=mt('#c8203a',.35,.03);d=mt('#7a1028',.4);w=mt('#fff0cc',.35)
    for s,b in feet(P):x=s*.085;boot(b,x,m,d,.15);b.tor((x,-.01,.195),.088,.022,GO(),seg=18);[b.cyl((x+q*.045,-.165+abs(q)*.018,.03),.024,.08,w,r2=0,rot=(pi/2+.25,0,0),seg=8,bev=0) for q in(-1,0,1)];[b.cyl((x+s*.075,.0-.0,.08+.05*i),.022,.07,GO(),r2=0,rot=(0,s*1.3,0),seg=6,bev=0) for i in range(2)]
def s10(P):
    m=mt('#5a34c8',.3,.08);w=mt('#ffffff',.9,.05)
    for s,b in feet(P):
        x=s*.085;boot(b,x,m,GO(),.13);[b.ball((x+.082*math.cos(a),-.01+.082*math.sin(a),.175),.038,w,seg=8) for a in np.linspace(0,2*pi,8)[:-1]];b.flat(star(.05,.48),0,.02,mt('#ffe76a',.2,1.1),rot=(pi/2-.6,0,0),loc=(x,-.135,.1),bev=.004)
        for i in range(2):b.tube([(s*.165,.03,.09+.05*i),(s*(.22+.02*i),.075,.12+.06*i),(s*(.235+.03*i),.13,.15+.07*i)],.018,mt('#b08aff',.2,.8),[1,1,.1])
# ── 무기: 오른손에 곧게 쥔다 ──
WX,WY=.262,-.147
def pole(b,m,z0=.06,z1=.62,r=.017): b.cyl((WX,WY,(z0+z1)/2),r,z1-z0,m,seg=10,bev=0)
def grip(b,m=None,g=None,z=.36): m=m or mt('#7a4a2c',.6);g=g or GO();b.cyl((WX,WY,.25),.022,.17,m,seg=12,bev=0);b.ball((WX,WY,.155),.032,g,seg=10);b.cube((WX,WY,z),(.17,.045,.036),g,bev=.012)
def blade(b,m,z0,z1,w=.045,t=.018,edge=None): b.flat([(-w,0),(w,0),(w*1.05,(z1-z0)*.72),(0,z1-z0),(-w*1.05,(z1-z0)*.72)],0,t,m,rot=F,loc=(WX,WY,z0),bev=.006);b.cube((WX,WY,(z0*1.3+z1)/2.3),(.014,t+.018,(z1-z0)*.62),edge or m,bev=.003)
def w1(P):
    b=P(6);m=mt('#b8783e',.65);d=mt('#7a4a26',.7);b.cyl((WX,WY,.27),.024,.28,m,r2=.032,seg=12,bev=0);b.cyl((WX,WY,.6),.04,.4,m,r2=.088,seg=16,bev=.02);b.ball((WX,WY,.8),.088,m,(1,1,.45),seg=16);[b.tor((WX,WY,.17+.035*i),.026,.012,mt('#e8344a',.5),seg=12) for i in range(4)];[b.ball((WX+.07*math.cos(a),WY+.07*math.sin(a),z),.024,d,seg=8) for a,z in((-1.6,.66),(-.4,.74),(-2.6,.76),(-1,.55),(.9,.68),(2.3,.6))]
def w2(P): b=P(6);grip(b);blade(b,SI(),.375,.92,.05,.02,mt('#a8b8d8',.25,0,.35));b.ball((WX,WY-.03,.36),.024,mt('#3a9cff',.1,.6),seg=8)
def w3(P):
    b=P(6);g=GO();b.cyl((WX,WY,.25),.022,.16,mt('#2c2a3e',.6),seg=12,bev=0);b.tube([(WX,WY,.33),(WX+.08,WY,.29),(WX+.07,WY,.19),(WX,WY,.165)],.016,g);b.cyl((WX,WY,.345),.062,.02,g,seg=16,bev=.004)
    b.flat([(-.03,0),(.035,0),(.055,.2),(.045,.38),(-.03,.56),(-.115,.64),(-.07,.5),(-.03,.34),(-.02,.18)],0,.018,SI(),rot=F,loc=(WX,WY,.35),bev=.006);b.tube([(WX,WY-.012,.4),(WX+.018,WY-.012,.58),(WX-.02,WY-.012,.8)],.008,mt('#9aa8c8',.3,0,.35))
def w4(P):
    b=P(6);pole(b,mt('#7ab8ea',.25,.05),.03,.74,.018);[b.tor((WX,WY,z),.026,.012,SI(),seg=12) for z in(.18,.33,.68)];cr(b,(WX,WY,.7),.062,.34,IC(.7));[cr(b,(WX+s*.03,WY,.72),.034,.17,IC(.5),rot=(0,s*.7,0)) for s in(-1,1)];b.ball((WX,WY,.03),.03,IC(.6),seg=8);flake(b,(WX,WY-.05,.7),.05,mt('#ffffff',.2,.8))
def w5(P):
    b=P(6);b.tube([(WX,WY,.03),(WX+.02,WY,.25),(WX-.015,WY,.5),(WX+.01,WY,.76)],.021,mt('#8a5a34',.7));b.tube([(WX+.04*math.cos(t*9),WY+.04*math.sin(t*9),.12+.6*t) for t in np.linspace(0,1,12)],.011,mt('#5cb848',.5));flower(b,(WX+.01,WY-.02,.86),.15,'#ff7ab8',n=7);[b.ball((WX+x,WY-.02,z),.045,mt('#5cc054',.5),(1.3,.4,.7),rot=(0,-x*8,0),seg=8) for x,z in((.07,.6),(-.06,.44),(.06,.3))];[b.ball((WX+x,WY-.05,z),.016,mt('#fff6a0',.1,1.4),seg=6) for x,z in((.17,.95),(-.15,.98),(.13,.72))]
def w6(P):
    b=P(6);path=[(0,.05),(0,.7)]+[(-.09+.09*math.cos(a),.7+.1*math.sin(a)) for a in np.linspace(.4,pi+.25,7)];n=26;L=[0]
    for p,q in zip(path,path[1:]):L.append(L[-1]+math.hypot(q[0]-p[0],q[1]-p[1]))
    at=lambda d:next(((p[0]+(q[0]-p[0])*(d-a)/(c-a),p[1]+(q[1]-p[1])*(d-a)/(c-a)) for p,q,a,c in zip(path,path[1:],L,L[1:]) if d<=c+1e-9),path[-1])
    for i in range(n):p,q=at(L[-1]*i/n),at(L[-1]*(i+1)/n);b.tube([(WX+p[0],WY,p[1]),(WX+q[0],WY,q[1])],.036,mt(['#ffffff','#ff3a5a'][i%2],.15,.05,0,.7))
    b.ball((WX+path[-1][0],WY,path[-1][1]),.036,mt('#ffffff',.2),seg=10)
    for s in(-1,1):b.ball((WX+s*.055,WY-.03,.5),.05,mt('#5ad06a',.3),(1.15,.55,.85),rot=(0,s*.4,0),seg=10)
    b.ball((WX,WY-.045,.5),.026,mt('#ffe04a',.3,.1),seg=8)
def w7(P): b=P(6);d=mt('#5a6a8a',.3,0,.35);b.cyl((WX,WY,.25),.028,.22,d,seg=14,bev=.004);[b.tor((WX,WY,z),.029,.008,SI(),seg=14) for z in(.17,.21,.29)];b.cyl((WX,WY,.375),.038,.04,SI(),seg=14,bev=.005);b.ball((WX,WY-.03,.31),.014,mt('#ff4a5e',.1,1.2),seg=6);b.cyl((WX,WY,.68),.03,.58,mt('#4af0ff',.05,1.8),seg=14,bev=.01);b.ball((WX,WY,.97),.03,mt('#4af0ff',.05,1.8),seg=12)
def w8(P):
    b=P(6);g=GO();grip(b,mt('#7a1028',.5),g);[b.cyl((WX+s*.09,WY,.39),.026,.1,g,r2=0,rot=(0,s*.5,0),seg=8,bev=0) for s in(-1,1)];b.ball((WX,WY-.032,.36),.028,mt('#ffb020',.06,1.2),seg=10)
    b.flat([(-.05,0),(.05,0),(.085,.13),(.055,.2),(.09,.33),(.05,.4),(.05,.5),(0,.62),(-.03,.5),(-.075,.44),(-.045,.32),(-.085,.2),(-.05,.13)],0,.024,mt('#ff4a2a',.2,.6),rot=F,loc=(WX,WY,.375),bev=.008);b.flat([(-.022,0),(.022,0),(.04,.16),(.03,.32),(0,.47),(-.025,.3),(-.035,.16)],0,.04,mt('#ffd23a',.15,1.3),rot=F,loc=(WX,WY,.4),bev=.004)
def w9(P):
    b=P(6);pole(b,mt('#4a2ab0',.3,.08),.02,.95,.018);[b.tor((WX,WY,z),.025,.011,GO(),seg=12) for z in(.17,.33,.84)]
    a=np.linspace(1.35,-.75,12);o=[(.34*math.cos(t),.34*math.sin(t)) for t in a];i_=[(-.02+.27*math.cos(t),-.05+.29*math.sin(t)) for t in a[::-1]];b.flat([(x-.05,z) for x,z in o+i_],0,.022,mt('#b08aff',.12,.8),rot=F,loc=(WX,WY,.62),bev=.008);b.ball((WX,WY,.95),.055,mt('#ff9ad8',.15,.7),seg=14);b.tor((WX,WY,.95),.085,.01,mt('#ffe0a0',.2,1.0),rot=(.5,.4,0),seg=22);[b.flat(star(r,.45),0,.02,mt('#fff6a0',.1,1.4),rot=F,loc=(WX+x,WY-.02,z),bev=.003) for x,z,r in((.17,.8,.045),(.23,.62,.035),(-.08,.72,.03))]
def w10(P):
    b=P(6);g=GO();pole(b,mt('#7a3a2a',.55),.05,.88,.021);[b.tor((WX,WY,z),.028,.012,g,seg=12) for z in(.16,.34,.6)]
    for s in(-1,1):b.flat([(s*x,z) for x,z in((.01,.07),(.09,.09),(.2,.19),(.24,.02),(.2,-.17),(.09,-.07),(.01,-.07))],0,.034,g,rot=F,loc=(WX,WY,.76),bev=.01);b.flat([(s*x,z) for x,z in((.2,.19),(.255,.02),(.2,-.17),(.185,-.12),(.215,.02),(.185,.14))],0,.03,mt('#fff6d0',.12,.5),rot=F,loc=(WX,WY,.76),bev=.004)
    b.ball((WX,WY-.03,.76),.042,mt('#ff2a5a',.08,.7),seg=12);b.cyl((WX,WY,.92),.03,.1,g,r2=0,seg=8,bev=0)
def w11(P):
    b=P(6);d=mt('#5a688c',.3,0,.35);g=GO();y=mt('#7ae0ff',.1,1.4);pole(b,mt('#3a2a5a',.5),.05,.72,.022);b.cube((WX,WY,.78),(.34,.17,.18),d,bev=.03);[b.cube((WX+s*.14,WY,.78),(.05,.19,.2),g,bev=.012) for s in(-1,1)];z=[(-.05,.16),(.09,.16),(.02,.04),(.1,.04),(-.05,-.17),(-.01,-.02),(-.09,-.02)];b.flat([(x*.55,q*.55) for x,q in z],0,.02,y,rot=F,loc=(WX,WY-.092,.78),bev=.002)
    b.tube([(WX-.16,WY-.03,.9),(WX-.1,WY-.03,.97),(WX-.04,WY-.03,.91),(WX+.04,WY-.03,.98),(WX+.12,WY-.03,.92)],.012,y);b.tor((WX,WY,.12),.03,.012,g,seg=12);b.tor((WX,WY,.36),.03,.012,g,seg=12)
def w12(P):
    b=P(6);pole(b,mt('#fff0d8',.4),.02,.62,.022);b.cyl((WX,WY,.66),.036,.12,GO(),r2=.05,seg=14,bev=.005)
    for i,c in enumerate(RB):b.tube([(WX+(i-2.5)*.018,WY,.7),(WX+(i-2.5)*.034,WY,.82),(WX+(i-2.5)*.012+.02,WY,.99-.012*abs(i-3))],.026,mt(c,.25,.35),[1,1.35,.15])
    [b.ball((WX+x,WY-.04,z),r,mt(c,.2,.6),seg=8) for x,z,r,c in((.15,.95,.026,'#ff5a6a'),(-.13,.9,.022,'#4aa8ff'),(.17,.8,.018,'#ffe04a'),(-.15,.76,.016,'#5ad06a'))]
# ── 귀걸이 ──
def ears(P):
    b=P(2)
    for s in(-1,1):yield s,b,(s*.3,-.1,.51)
def drop(b,p,g): b.ball((p[0]*.92,p[1]+.01,p[2]+.07),.016,g,seg=8);b.tube([(p[0]*.92,p[1]+.01,p[2]+.07),(p[0],p[1],p[2]+.02)],.007,g)
def e1(P): [(drop(b,p,SI()),b.ball(p,.036,mt('#fff6fa',.1,.15,0,.9),seg=12)) for s,b,p in ears(P)]
def e2(P): [(drop(b,p,GO()),b.ball(p,.036,mt('#ff2a4a',.06,.7,0,.8),(.85,.85,1.25),seg=10),b.tor((p[0],p[1],p[2]+.03),.02,.008,GO(),seg=12)) for s,b,p in ears(P)]
def e3(P): [(b.tor((p[0],p[1],p[2]+.01),.055,.013,GO(),rot=(pi/2,0,s*.4),seg=20),b.ball((p[0],p[1]-.0,p[2]-.045),.018,mt('#ff4a5e',.2,.4),seg=8)) for s,b,p in ears(P)]
def e4(P): [(drop(b,p,SI()),flake(b,p,.05,IC(.9))) for s,b,p in ears(P)]
def e5(P):
    for s,b,p in ears(P):
        drop(b,p,mt('#5cb848',.5));b.ball(p,.042,mt('#ff3a4e',.25,.08),(1,1,1.15),seg=12);[b.ball((p[0]+.024*math.cos(a),p[1]+.024*math.sin(a),p[2]+.042),.018,mt('#5cc054',.5),(1.2,1.2,.5),seg=6) for a in(0,2.1,4.2)];[b.ball((p[0]+x,p[1]-.038,p[2]+z),.005,'#fff0a0',seg=5) for x,z in((-.014,.01),(.014,.012),(0,-.014))]
def e6(P):
    for s,b,p in ears(P):drop(b,p,mt('#ffffff',.3));b.ball(p,.034,mt(['#ff7ab8','#4ac8ff'][s>0],.12,.15,0,.8),seg=10);[b.cyl((p[0],p[1],p[2]+q*.045),.03,.03,mt('#ffe0ee',.3),r2=.008,rot=(0 if q<0 else pi,0,0),seg=8,bev=0) for q in(-1,1)]
def e7(P): [(b.cyl((p[0]*.95,p[1]+.02,p[2]+.05),.036,.024,mt('#5a6a8a',.3,0,.35),rot=(0,pi/2,s*-.4),seg=6,bev=.003),b.cube((p[0],p[1],p[2]-.005),(.03,.03,.075),SI(),bev=.006),b.cube((p[0],p[1]-.005,p[2]-.01),(.034,.034,.02),mt('#4af0ff',.1,1.6),bev=.002)) for s,b,p in ears(P)]
def e8(P): [(drop(b,p,GO()),b.cyl((p[0],p[1],p[2]-.015),.024,.095,mt('#fff4d8',.3),r2=0,rot=(pi,0,0),seg=8,bev=0),b.ball((p[0],p[1],p[2]+.035),.024,mt('#e8304a',.2,.4),seg=8)) for s,b,p in ears(P)]
def e9(P): [(drop(b,p,GO()),b.flat(star(.055,.48) if s<0 else moon(.05),0,.02,mt('#ffe76a',.15,1.1),rot=F,loc=p,bev=.004),b.ball((p[0],p[1],p[2]-.07),.013,mt('#7af0ff',.1,1.2),seg=6)) for s,b,p in ears(P)]
# ── 팔찌: 두 손목 ──
def wrists(P):
    for s,k in((-1,4),(1,5)):yield s,P(k),(s*.252,-.105,.305),(.62,s*.3,0)
def around(c,r,n,R): M=Euler(R).to_matrix();return [Vector(c)+M@Vector((r*math.cos(a),r*math.sin(a),0)) for a in [i*2*pi/n for i in range(n)]]
def b1(P): [(b.tor(c,.064,.024,mt('#8a5a34',.65),rot=R,sc=(1,1,1.4),seg=18),[b.ball(q,.011,GO(),seg=6) for q in around(c,.088,8,R)]) for s,b,c,R in wrists(P)]
def b2(P): [(b.tor(c,.066,.02,SI(),rot=R,seg=20),b.ball((c[0]+s*.03,c[1]-.066,c[2]+.03),.024,mt('#3a9cff',.08,.7),seg=10)) for s,b,c,R in wrists(P)]
def b3(P): [([b.tube([q for q in around((c[0],c[1],c[2]+d),.066,10,R)],.013,mt(k,.7),closed=True) for d,k in((-.014,'#e8d0a0'),(.012,'#c8a870'))],b.cyl((c[0]+s*.025,c[1]-.075,c[2]+.035),.032,.016,GO(),rot=(1.1,0,s*.4),seg=14,bev=.003)) for s,b,c,R in wrists(P)]
def b4(P): [(b.tor(c,.064,.018,mt('#6ab8f0',.12,.25),rot=R,seg=18),[cr(b,q,.014,.055,IC(.7),rot=((q[1]-c[1])*-12,(q[0]-c[0])*12,0)) for q in around(c,.07,7,R)]) for s,b,c,R in wrists(P)]
def b5(P): [(b.tor(c,.064,.015,mt('#5cb848',.6),rot=R,seg=18),[flower(b,q,.036,['#ffffff','#ff9ac8','#ffe04a'][i%3],n=5,rot=(pi/2-.4,0,math.atan2(q[1]-c[1],q[0]-c[0])+pi/2)) for i,q in enumerate(around(c,.074,6,R))]) for s,b,c,R in wrists(P)]
def b6(P): [[b.ball(q,.025,mt(RB[i%6],.12,.12,0,.8),seg=8) for i,q in enumerate(around(c,.068,10,R))] for s,b,c,R in wrists(P)]
def b7(P):
    d=mt('#5a6a8a',.3,0,.35)
    for s,b,c,R in wrists(P):b.tor(c,.066,.024,d,rot=R,sc=(1,1,1.35),seg=18);p=(c[0]+s*.022,c[1]-.076,c[2]+.032);b.cube(p,(.09,.03,.075),SI(),rot=(-.45,0,s*.3),bev=.012);b.cube((p[0]+s*.004,p[1]-.012,p[2]+.007),(.066,.022,.052),mt('#4af0ff',.1,1.5),rot=(-.45,0,s*.3),bev=.004)
def b8(P): [(b.tor(c,.066,.026,mt('#c8203a',.35,.04),rot=R,sc=(1,1,1.4),seg=18),[b.cyl(q,.02,.07,GO(),r2=0,rot=(0,pi/2,math.atan2(q[1]-c[1],q[0]-c[0])),seg=6,bev=0) for q in around(c,.098,7,R)]) for s,b,c,R in wrists(P)]
def b9(P): [(b.tor(c,.064,.012,GO(),rot=R,seg=20),[b.flat(star(.03,.48),0,.014,mt(['#fff06a','#7af0ff','#ff9ad8'][i%3],.1,1.3),rot=(pi/2-.3,0,math.atan2(q[1]-c[1],q[0]-c[0])+pi/2),loc=q,bev=.003) for i,q in enumerate(around(c,.074,7,R))]) for s,b,c,R in wrists(P)]
PARTS2={**{f'g_h{i}':globals()[f'h{i}'] for i in range(4,11)},**{f'g_n{i}':globals()[f'n{i}'] for i in range(4,11)},**{f'g_r{i}':globals()[f'g{i}'] for i in range(4,10)},**{f'g_a{i}':globals()[f'a{i}'] for i in range(4,10)},**{f'g_c{i}':globals()[f'c{i}'] for i in range(4,11)},**{f'g_s{i}':globals()[f's{i}'] for i in range(4,11)},**{f'g_w{i}':globals()[f'w{i}'] for i in range(1,13)},**{f'g_e{i}':globals()[f'e{i}'] for i in range(1,10)},**{f'g_b{i}':globals()[f'b{i}'] for i in range(1,10)}}
