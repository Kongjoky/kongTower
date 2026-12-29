# 새 탑 열둘. 맵 그림 속 별등대를 덮을 만큼 크다 (등대 높이 1.93)
from gear2 import *
def tw6(P):
    b=P(1);k=mt('#4a3a4a',.7);l=mt('#ff7a1c',.2,1.4);leg(b,k,l);b.cyl((0,0,.75),.48,.9,mt('#5e4a5a',.7),r2=.4,seg=9,bev=.04);rn=random.Random(3)
    for i in range(7):a=i*.9;b.tube([(.475*math.cos(a),.475*math.sin(a),.4),(.47*math.cos(a+.12),.47*math.sin(a+.12),.65),(.44*math.cos(a-.03),.44*math.sin(a-.03),.95)],.022,l,[1,1.4,.3])
    b.cyl((0,0,1.27),.42,.2,k,r2=.62,seg=20,bev=.03);b.tor((0,0,1.37),.6,.05,GO(),seg=28);b.cyl((0,0,1.37),.55,.04,l,seg=22,bev=0)
    for x,y,r,h,c in((0,0,.4,1.15,'#ff5a1c'),(.24,-.1,.24,.75,'#ff7a1c'),(-.25,-.08,.24,.8,'#ff7a1c'),(0,-.28,.24,.7,'#ffb02a'),(.05,-.36,.14,.42,'#fff0a0')):b.ball((x,y,1.4+h*.2),r,mt(c,.25,1.3),(1,1,.95),seg=16);b.cyl((x,y,1.4+h*.62),r*.93,h*.7,mt(c,.25,1.3),r2=0,seg=16,bev=0)
def tw7(P):
    b=P(1);w=mt('#fff6fa',.25,.03,0,.5);p=mt('#ff6aa8',.25,.05,0,.5);leg(b,mt('#ffd0e6',.4),p)
    for i in range(9):b.cyl((0,0,.4+.095*i),.46-.007*i,.1,[p,w][i%2],seg=24,bev=.02)
    b.cyl((0,0,1.27),.52,.1,mt('#e8b070',.6),r2=.56,seg=24,bev=.03);b.cyl((0,.05,1.85),.58,.3,w,rot=F,seg=36,bev=.08)
    for k,c in enumerate(('#ff5a9a','#4ac8ff','#ffe04a')):b.tube([((.06+.075*t)*math.cos(t+k*2.094),-.13,1.85+(.06+.075*t)*math.sin(t+k*2.094)) for t in np.linspace(0,6,14)],.045,mt(c,.2,.12,0,.6))
    b.tor((0,-.02,1.85),.57,.07,p,rot=F,seg=36)
    for i in range(6):a=i*pi/3+.3;b.ball((.6*math.cos(a),.6*math.sin(a),.42),.12,mt(RB[i],.15,.08,0,.7),seg=12)
    for s in(-1,1):b.ball((s*.13,-.54,1.12),.13,mt('#5ad06a',.3),(1.2,.6,.85),rot=(0,s*.35,0),seg=12)
    b.ball((0,-.58,1.12),.07,mt('#ffe04a',.3,.1),seg=10)
def tw8(P):
    b=P(1);w=mt('#fff8ee',.5);t=mt('#2fc0b0',.4);leg(b,mt('#d8c8a8',.7),t);b.cyl((0,0,.78),.48,.95,w,r2=.38,seg=20,bev=.02);[b.tor((0,0,z),r,.03,t,seg=26) for z,r in((.55,.47),(.95,.425))];b.cyl((0,0,1.5),.42,.55,w,r2=.4,seg=20,bev=.03);b.cyl((0,0,2.0),.52,.5,t,r2=.04,seg=20,bev=.01);b.cube((0,-.47,.5),(.24,.06,.36),mt('#7a4a2a',.6),bev=.06)
    c=(0,-.52,1.6);b.cyl((0,-.46,1.6),.09,.2,GO(),rot=F,seg=14,bev=.01)
    for i in range(4):a=i*pi/2+.35;x,z=math.cos(a),math.sin(a);b.flat([(0,-.02),(.16,.05),(.6,.17),(.66,-.0),(.5,-.05),(.12,-.05)],0,.05,mt(RB[(0,2,3,4)[i]],.35),rot=(pi/2,-a,0),loc=c,bev=.012)
    b.ball((0,-.56,1.6),.085,mt('#ff5a7a',.25),seg=12)
def tw9(P):
    b=P(1);n=mt('#2a3490',.35,.05);y=mt('#ffe76a',.2,1.0);leg(b,mt('#4a5ac8',.4),y);b.cyl((0,0,.78),.47,.95,n,r2=.39,seg=20,bev=.02);rn=random.Random(6)
    for i in range(16):a=rn.uniform(0,6.28);z=rn.uniform(.45,1.15);r=.485-.1*(z-.35);b.ball((r*math.cos(a),r*math.sin(a),z),rn.uniform(.018,.035),y,seg=6)
    b.cyl((0,0,1.3),.55,.12,mt('#4a5ac8',.4),seg=24,bev=.03);b.ball((0,.08,1.75),.4,mt('#3a44b0',.35,.06),seg=24);b.flat(moon(.56),0,.22,mt('#ffe98a',.25,.7),rot=(pi/2,.35,0),loc=(-.02,-.2,1.82),bev=.05);b.flat(star(.17,.48),0,.08,y,rot=F,loc=(.2,-.38,1.86),bev=.02)
    for i in range(5):a=i*2*pi/5;b.ball((.58*math.cos(a),.58*math.sin(a),1.38),.09,mt('#c8d4ff',.3,.4),seg=10)
def tw10(P):
    b=P(1);o=mt('#ff9a2a',.4);y=mt('#ffd23a',.25,.4);leg(b,mt('#ffcf8a',.5),o);b.cyl((0,0,.78),.47,.95,mt('#ffb84a',.4),r2=.4,seg=20,bev=.02);[b.flat([(-.09,0),(.09,0),(0,.42)],0,.05,mt('#ff7a2a',.4),rot=(pi/2,0,a+pi/2),loc=(.46*math.cos(a),.46*math.sin(a),.45),bev=.01) for a in np.linspace(0,2*pi,9)[:-1]];b.cyl((0,0,1.3),.52,.12,o,seg=24,bev=.03)
    b.ball((0,0,1.86),.42,mt('#ffd84a',.25,.7),seg=28)
    for i in range(12):a=i*pi/6;l=.3 if i%2==0 else .2;b.cyl(((.42+l/2)*math.cos(a),0,1.86+(.42+l/2)*math.sin(a)),.1,l,mt(['#ff9a2a','#ffc23a'][i%2],.3,.7),r2=0,rot=(0,pi/2-a,0),seg=10,bev=0)
    for s in(-1,1):b.ball((s*.14,-.385,1.93),.05,mt('#5a2a10',.3),(1,.5,1.35),seg=10);b.ball((s*.23,-.355,1.8),.065,mt('#ff8a5a',.5,.2),(1,.4,.7),seg=8)
    b.tube([(-.1,-.405,1.8),(0,-.43,1.76),(.1,-.405,1.8)],.022,mt('#8a3a10',.4))
def tw11(P):
    b=P(1);r=mt('#b85a4a',.7);st=mt('#e8dcc8',.6);d=mt('#4a5a8a',.4);leg(b,st,mt('#8a7a6a',.6));b.cube((0,0,.82),(.8,.8,1.0),r,bev=.04);[b.cube((sx*.4,sy*.4,.82),(.14,.14,1.04),st,bev=.02) for sx in(-1,1) for sy in(-1,1)];rn=random.Random(2)
    for i in range(12):x=rn.uniform(-.28,.28);b.cube((x,-.405,rn.uniform(.42,1.2)),(.13,.02,.06),mt('#d87a62',.7),bev=.006)
    b.cube((0,0,1.36),(1.0,1.0,.12),st,bev=.03);b.cube((0,0,1.68),(.82,.82,.6),r,bev=.03)
    for a,p in((0,(0,-.42,1.68)),(pi/2,(.42,0,1.68)),(-pi/2,(-.42,0,1.68))):R=(pi/2,0,a);b.cyl(p,.29,.06,GO(),rot=R,seg=28,bev=.01);q=Vector(p)*1;v=Vector((math.sin(a),-math.cos(a),0));b.cyl(q+v*.03,.24,.03,mt('#fffaf0',.4,.25),rot=R,seg=26,bev=0);u=Vector((math.cos(a),math.sin(a),0));[b.ball(q+v*.05+u*(.19*math.cos(t))+Vector((0,0,.19*math.sin(t))),.018,d,seg=6) for t in np.linspace(0,2*pi,13)[:-1]];b.tube([q+v*.055,q+v*.055+Vector((0,0,.17))],.018,d);b.tube([q+v*.055,q+v*.055+u*.11+Vector((0,0,.05))],.022,mt('#e8344a',.4))
    b.cyl((0,0,2.24),.66,.56,d,r2=.03,rot=(0,0,pi/4),seg=4,bev=.02);b.ball((0,0,2.54),.06,GO(),seg=10)
def tw12(P):
    b=P(1);g1_=mt('#5cb848',.5);g2_=mt('#3f9a3a',.55);leg(b,mt('#a8784a',.7),g1_);b.cyl((0,0,.78),.44,.95,g2_,r2=.38,seg=18,bev=.03)
    for k in(0,pi):b.tube([(.46*math.cos(t*7+k),.46*math.sin(t*7+k),.38+.85*t) for t in np.linspace(0,1,14)],.045,g1_)
    for i in range(8):a=i*.95;b.ball((.52*math.cos(a),.52*math.sin(a),.5+.09*i),.13,mt('#8ad85a',.5),(1.2,1.2,.3),rot=(-.5*math.sin(a),.5*math.cos(a),0),seg=8)
    b.ball((0,0,1.4),.42,g1_,(1,1,.6),seg=20)
    for j,(n,R,r,c) in enumerate(((10,.5,.25,'#ff8ac8'),(8,.34,.2,'#ffb0dc'))):
        for i in range(n):a=i*2*pi/n+j*.3;b.ball((R*math.cos(a),-.1-.12*j,1.84+R*math.sin(a)),r,mt(c,.45,.05),(1.15,.5,.8),rot=(0,-a,0),seg=10)
    b.ball((0,-.2,1.84),.29,mt('#ffd23a',.5,.1),(1,.75,1),seg=20)
    for s in(-1,1):b.ball((s*.1,-.405,1.89),.036,mt('#5a3010',.3),(1,.5,1.3),seg=8);b.ball((s*.17,-.375,1.8),.045,mt('#ff8a6a',.5),(1,.4,.7),seg=8)
    b.tube([(-.07,-.42,1.8),(0,-.43,1.765),(.07,-.42,1.8)],.016,mt('#8a4a10',.4));[flower(b,(.62*math.cos(a),.62*math.sin(a),.42),.12,c,rot=(.5,0,a+pi/2)) for a,c in((-1.9,'#ffffff'),(-.9,'#ffe04a'),(.6,'#b08aff'),(2.4,'#ff9a6a'))]
def tw13(P):
    b=P(1);w=mt('#eef2ff',.4);bl=mt('#4a6ae0',.35,.05);leg(b,mt('#8a98c8',.5),GO());b.cyl((0,0,.78),.47,.95,w,r2=.42,seg=22,bev=.02);b.cyl((0,0,1.28),.58,.12,bl,seg=26,bev=.03);b.tor((0,0,1.35),.55,.035,GO(),seg=30);b.ball((0,.04,1.4),.54,bl,(1,1,1.05),seg=30)
    b.cyl((0,-.36,1.72),.15,.72,w,r2=.19,rot=(pi/2-.6,0,0),seg=20,bev=.02);b.tor((0,-.655,1.925),.19,.04,GO(),rot=(pi/2-.6,0,0),seg=22);b.cyl((0,-.665,1.93),.17,.02,mt('#8ae8ff',.05,.9),rot=(pi/2-.6,0,0),seg=20,bev=0);b.flat(star(.24,.48),0,.1,mt('#ffe76a',.2,1.0),rot=F,loc=(0,.05,2.2),bev=.03)
    for i in range(6):a=i*pi/3+.4;b.flat(star(.08,.48),0,.03,mt('#ffe76a',.2,.9),rot=(pi/2,0,a+pi/2),loc=(.47*math.cos(a),.47*math.sin(a),.62+.2*(i%2)),bev=.006)
def tw14(P):
    b=P(1);m=mt('#dfe6f4',.28,0,.25);d=mt('#5a6a8a',.35,0,.3);c=mt('#4af0ff',.1,1.3);leg(b,d,c);b.cyl((0,0,.78),.46,.95,m,r2=.4,seg=16,bev=.03);[b.tor((0,0,z),r,.03,d,seg=26) for z,r in((.45,.47),(1.12,.43))];b.cyl((0,-.43,.8),.17,.08,d,rot=F,seg=20,bev=.01);b.cyl((0,-.475,.8),.12,.03,c,rot=F,seg=18,bev=0)
    b.cyl((0,0,1.3),.2,.16,d,seg=14,bev=.01);b.cube((0,0,1.72),(.98,.8,.68),m,bev=.13);b.cube((0,-.38,1.75),(.76,.1,.36),mt('#26304a',.2),bev=.06);[b.ball((s*.18,-.44,1.76),.09,c,(1,.4,1.25),seg=14) for s in(-1,1)];b.tube([(-.1,-.44,1.62),(0,-.445,1.6),(.1,-.44,1.62)],.016,c)
    for s in(-1,1):b.cyl((s*.53,0,1.72),.15,.12,d,rot=(0,pi/2,0),seg=18,bev=.02);b.cyl((s*.6,0,1.72),.09,.04,mt('#ff5a6a',.2,.8),rot=(0,pi/2,0),seg=14,bev=0);b.tube([(s*.2,0,2.05),(s*.3,0,2.28)],.022,d);b.ball((s*.3,0,2.3),.06,mt('#ffe04a',.15,1.2),seg=10)
def tw15(P):
    b=P(1);w=mt('#fff0d8',.7);r=mt('#e8404a',.35);leg(b,mt('#8ac85a',.8),mt('#5ca03a',.7));b.cyl((0,0,.8),.5,1.0,w,r2=.4,seg=22,bev=.04);b.cube((0,-.46,.6),(.28,.08,.46),mt('#8a5a34',.6),bev=.12);b.ball((.08,-.51,.6),.025,GO(),seg=8);b.cyl((.0,-.42,1.08),.11,.05,mt('#ffe98a',.2,.9),rot=F,seg=18,bev=0);b.tor((0,-.435,1.08),.11,.022,mt('#8a5a34',.6),rot=F,seg=20)
    lathe(b,[(0,1.26),(.45,1.24),(.78,1.27),(.83,1.36),(.76,1.6),(.58,1.86),(.33,2.05),(.1,2.13),(0,2.135)],r,34,y=0,sy=1,th=0);b.cyl((0,0,1.255),.72,.02,mt('#ffe0c0',.7),seg=30,bev=0)
    for a,t,q in((-1.57,.55,.15),(-.7,.85,.12),(-2.45,.85,.12),(0,.45,.13),(3.14,.45,.13),(1.57,.6,.15),(-1.15,1.2,.09),(-2.0,1.22,.1),(.8,1.0,.12),(-.45,.3,.09),(-2.7,.3,.09)):b.ball((.8*math.cos(a)*math.cos(t),.8*math.sin(a)*math.cos(t),1.33+.78*math.sin(t)),q,mt('#fffaf0',.5),(1,1,.7),seg=12)
    for a,s in((-2.2,1),(-.75,.8),(1.9,.9)):x,y=.62*math.cos(a),.62*math.sin(a);b.cyl((x,y,.42),.05*s,.22*s,w,seg=10,bev=.01);b.ball((x,y,.53),.13*s,mt('#ffb04a',.4),(1,1,.6),seg=12)
def tw16(P):
    b=P(1);k=mt('#6a5a78',.7);r=mt('#d8263c',.35,.04);d=mt('#8a1230',.4);g=GO();leg(b,k,g);b.cyl((0,0,.78),.48,.95,mt('#7e6e90',.7),r2=.43,seg=10,bev=.04);b.cyl((0,0,1.28),.58,.14,k,seg=10,bev=.03);[b.cube((.54*math.cos(a),.54*math.sin(a),1.41),(.13,.2,.16),k,rot=(0,0,a),bev=.02) for a in np.linspace(0,2*pi,9)[:-1]]
    b.tube([(0,.3,1.3),(0,.2,1.62),(0,-.02,1.86)],.27,r,[1.1,1,1]);b.ball((0,-.12,1.95),.36,r,(1,1.1,.9),seg=24);b.ball((0,-.46,1.86),.23,r,(1.05,1.05,.75),seg=18);b.ball((0,-.42,1.74),.2,mt('#ffcf8a',.5),(1,1.1,.5),seg=16)
    for s in(-1,1):b.ball((s*.09,-.67,1.92),.03,d,seg=8);b.ball((s*.19,-.36,2.1),.1,mt('#fff6d0',.2,.3),(.8,.8,1.1),seg=12);b.ball((s*.2,-.445,2.1),.05,mt('#2a1018',.2),(.55,.5,1.3),seg=8);b.tube([(s*.18,.02,2.18),(s*.32,.14,2.36),(s*.3,.24,2.54)],.07,mt('#fff0cc',.35),[1,.7,.08]);b.flat([(0,0),(s*.2,.36),(s*.62,.5),(s*.7,.2),(s*.52,.16),(s*.46,-.04),(s*.3,.04)],0,.05,d,rot=(pi/2,0,s*.3),loc=(s*.2,.25,1.5),bev=.015);[b.cyl((s*(.05+.09*i),-.62+.05*i*i,1.77),.024,.09,mt('#ffffff',.3),r2=0,rot=(pi,0,0),seg=6,bev=0) for i in range(2)]
    for i in range(4):b.cyl((0,.08+.09*i,2.28-.14*i),.06,.18,g,r2=0,rot=(-.5-.2*i,0,0),seg=6,bev=0)
    [b.ball((x,y,z),q,mt(c,.2,1.4),seg=10) for x,y,z,q,c in((0,-.72,1.78,.09,'#ffb02a'),(.05,-.86,1.72,.07,'#ff7a1c'),(-.05,-.95,1.7,.05,'#ffe04a'))]
def tw17(P):
    b=P(1);w=mt('#ffffff',.85,.03);rn=random.Random(9);leg(b,mt('#eaf2ff',.6),GO())
    for i in range(12):a=i*pi/6;b.ball((.58*math.cos(a),.58*math.sin(a),.22+.08*(i%2)),.2,w,seg=9)
    for i,c in enumerate(RB):b.tor((0,0,.42+.15*i),.36,.13-.004*i,mt(c,.25,.18,0,.5),seg=22);b.cyl((0,0,.42+.15*i),.36,.15,mt(c,.25,.18),seg=20,bev=0)
    b.cyl((0,0,1.36),.58,.12,mt('#fff6ff',.4),seg=26,bev=.03);[b.ball((.54*math.cos(a),.54*math.sin(a),1.42),.15,w,seg=8) for a in np.linspace(0,2*pi,11)[:-1]]
    for i,c in enumerate(RB):R=.56-.07*i;b.tube([(R*math.cos(t),0,1.5+R*1.12*math.sin(t)) for t in np.linspace(0,pi,13)],.042,mt(c,.25,.5))
    b.ball((0,.02,1.62),.3,mt('#fff0fa',.3,.2),seg=20);b.flat(star(.26,.5),0,.12,mt('#ffe04a',.15,1.1),rot=F,loc=(0,-.2,1.68),bev=.035);b.ball((0,0,2.2),.09,mt('#ff9ad8',.1,.9),seg=12)
TW2={f'tw{i}':globals()[f'tw{i}'] for i in range(6,18)}
