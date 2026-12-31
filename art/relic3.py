import base
base.MIN,base.BR,base.RU=8,1,5
from boss import *
import boss
GD=lambda:mat(G,.22,.12,metal=.35)
def safe(b):
    m=mat('#4a5a8a',.35,metal=.3);b.cube((0,0,.55),(1.0,.75,.95),m,bev=.1);b.cube((0,-.36,.55),(.82,.08,.78),mat('#6a7cb8',.35,metal=.3),bev=.06);b.cyl((.05,-.43,.58),.22,.08,GD(),rot=(pi/2,0,0),seg=26);[b.tube([(.05,-.48,.58),(.05+.27*math.cos(a),-.5,.58+.27*math.sin(a))],.03,GD()) for a in(.5,2.6,4.7)];b.ball((.05,-.5,.58),.07,mat('#e8384c',.3),seg=12);b.ball((-.05,-.42,.88),.07,mat('#ffffff',.4),(1,.4,.9),seg=10)
    for i,(x,y) in enumerate(((-.55,-.5),(-.35,-.58),(-.62,-.34),(.6,-.5),(-.48,-.5))):b.cyl((x,y,.04+(.07 if i==4 else 0)),.13,.06,GD(),seg=18,bev=.01)
    [b.cyl((s*.36,0,.05),.09,.1,mat('#2c3454',.4),seg=12) for s in(-1,1)]
def bfan(b):
    n=11
    for i in range(n):
        a=.32+i*(pi-.64)/(n-1);c=['#ffb3d1','#fff0f6'][i%2];d=(math.cos(a),math.sin(a));b.tube([(0,.0,.18),(d[0]*.95,0,.18+d[1]*.95)],.115,mat(c,.5),[.25,1.15]);b.tube([(0,-.06,.18),(d[0]*.6,-.1,.18+d[1]*.6)],.018,mat('#a8623a',.5))
    b.ball((0,-.06,.18),.09,GD(),seg=12);[(([b.ball((x+.075*math.cos(q),-.14,z+.075*math.sin(q)),.055,mat('#ff7ab0',.4),(1,.5,1),seg=8) for q in np.linspace(0,2*pi,6)[:-1]]),b.ball((x,-.17,z),.035,mat('#ffe04a',.3),seg=8)) for x,z in((-.38,.78),(.1,.95),(.48,.66))];b.tube([(0,-.05,.12),(.1,-.05,-.05),(.04,-.05,-.18)],.025,mat('#e8504e',.4))
def bneck(b):
    P=[(.52*math.cos(a),0,.72+.52*math.sin(a)) for a in np.linspace(-.25,pi+.25,16)];b.tube(P,.03,mat('#a8683a',.6));[b.ball(P[i],.075,mat(['#5cc85a','#ff8a4a'][i%2],.35),seg=10) for i in range(0,16,1)];Y=mat('#ffd52e',.3,.05,coat=.5)
    for x,a in((-.28,-.35),(0,0),(.28,.35)):b.tube([(x*.45,-.05,.5),(x*1.15,-.14,.3),(x*1.5,-.1,.0)],.105,Y,[.45,1.2,.35]);b.ball((x*1.5,-.1,.0),.04,mat('#6a4a26',.5),seg=8)
    b.ball((0,-.05,.54),.11,mat('#7a4a26',.5),seg=10)
def scrown(b):
    I=mat('#9ae4ff',.08,.4,coat=.6);b.cyl((0,0,.3),.5,.2,mat('#e4ecff',.25,.05,metal=.3),seg=36,bev=.03)
    for i in range(6):
        a=i*pi/3-pi/2;x,y=.47*math.cos(a),.47*math.sin(a);h=.62 if i%2==0 else .42;b.cyl((x,y,.38+h/2),.1,h,I,r2=0,seg=6,bev=0);b.ball((x,y,.42+h),.05,mat('#ffffff',.2,.9),seg=8)
    z=.62
    for i in range(3):a=i*pi/3+pi/6;b.tube([(-.24*math.cos(a),-.52,z-.24*math.sin(a)),(.24*math.cos(a),-.52,z+.24*math.sin(a))],.035,mat('#ffffff',.15,.7))
    b.ball((0,-.54,z),.075,I,seg=10);[b.ball((.51*math.cos(a),.51*math.sin(a),.3),.055,mat('#5a8aff',.1,.4),seg=8) for a in np.linspace(0,2*pi,9)[:-1]]
def hphone(b):
    d=mat('#5a48c8',.3);M=mat('#ff4ad0',.3,1.3);C=mat('#3af0ff',.3,1.3);b.tube([(.55*math.cos(a),0,.55+.62*math.sin(a)) for a in np.linspace(0,pi,11)],.085,d);b.tube([(.45*math.cos(a),-.02,.6+.5*math.sin(a)) for a in np.linspace(.35,pi-.35,9)],.05,mat('#c8b8ff',.6))
    for s in(-1,1):b.cyl((s*.55,0,.48),.32,.2,d,rot=(0,pi/2,0),seg=28,bev=.04);b.cyl((s*.41,0,.48),.28,.14,mat('#2c2458',.7),rot=(0,pi/2,0),seg=26,bev=.05);b.tor((s*.66,0,.48),.2,.035,M if s<0 else C,rot=(0,pi/2,0),seg=26)
    for x,z,c in((-.12,.42,C),(.2,.62,mat('#ffe03a',.3,1.2))):b.ball((x,-.2,z),.075,c,(1.25,.7,.9),seg=10);b.tube([(x+.07,-.2,z),(x+.07,-.2,z+.28),(x+.18,-.2,z+.2)],.022,c)
def chat(b):
    w=mat('#fffaf0',.8);b.cyl((0,0,.38),.42,.5,w,seg=30,bev=.04);[b.ball((.36*math.cos(a),.34*math.sin(a),.78),.29,w,seg=18) for a in np.linspace(0,2*pi,8)[:-1]];b.ball((0,0,.98),.36,w,seg=18);b.tor((0,0,.2),.425,.05,mat('#ff5a3a',.4),seg=30);r=mat('#ee3030',.2,coat=.6);b.tube([(-.12,-.45,.5),(.02,-.48,.38),(.2,-.44,.36)],.075,r,[1.3,1,.15]);b.tube([(-.12,-.45,.5),(-.18,-.45,.6)],.03,mat('#4aae48',.5))
def mlamp(b):
    s_=mat('#fff0dc',.6);b.cyl((0,0,.08),.42,.14,mat('#7a4a2e',.6),seg=26);b.tube([(0,0,.1),(.03,0,.4),(0,0,.7)],.15,s_,[1.4,1,.9]);c=mat('#5ae8d0',.3,.9,coat=.4);b.ball((0,0,.74),.52,c,(1,1,.68),seg=30);b.cyl((0,0,.7),.51,.1,mat('#d8fff4',.6,.7),r2=.25,rot=(pi,0,0),seg=28,bev=0)
    for i in range(9):a=i*2.4-1.2;q=.25+.6*(i/9);b.ball((.52*q*math.cos(a),.52*q*math.sin(a),.74+.352*math.sqrt(1-q*q)),.075,mat('#ffffff',.4,.5),(1,1,.5),seg=10)
    b.tube([(-.42,0,.1),(-.72,0,.6),(-.45,0,1.15),(0,0,1.3),(.45,0,1.15),(.72,0,.6),(.42,0,.1)],.03,GD());b.tor((0,0,1.36),.08,.025,GD(),rot=(pi/2,0,0),seg=16);[b.ball((x,-.35,z),.035,mat('#ffe86a',.3,2.5),seg=8) for x,z in((-.5,.35),(.42,.4),(.3,.2))]
def beetle(b):
    T_=mat('#2ec4b6',.2,.05,coat=.6);b.ball((0,0,.55),.4,GD(),(1,.55,1.2),seg=28);[b.ball((s*.17,-.12,.5),.3,T_,(.72,.55,1.35),rot=(0,s*-.12,0),seg=18) for s in(-1,1)];b.tube([(0,-.27,.85),(0,-.29,.5),(0,-.2,.12)],.022,GD());b.ball((0,-.06,1.02),.2,GD(),(1.25,.8,.8),seg=16);[b.ball((s*.13,-.2,1.06),.045,mat('#241838',.3),seg=8) for s in(-1,1)];b.ball((0,-.12,1.28),.15,mat('#ff7a3a',.2,.7),seg=16)
    for s in(-1,1):[b.tube([(s*.3,-.02,.85-.28*i),(s*.58,-.08,.92-.3*i),(s*.68,-.08,.76-.3*i)],.035,GD()) for i in range(3)];b.flat([(0,0),(.5,.22),(.62,.5),(.2,.35)] if s>0 else [(0,0),(-.5,.22),(-.62,.5),(-.2,.35)],0,.04,mat('#4a8af0',.3,.1),rot=(pi/2,0,0),loc=(s*.18,.1,.92))
def watch(b):
    z=.58;b.cyl((0,0,z),.52,.14,GD(),rot=(pi/2,0,0),seg=40,bev=.04);b.cyl((0,-.08,z),.43,.04,mat('#fffaf0',.4,.12),rot=(pi/2,0,0),seg=36,bev=0);[b.ball((.35*math.cos(a),-.11,z+.35*math.sin(a)),.035 if i%3 else .05,mat('#7a3ad8' if i%3 else '#ff5a8a',.4),(1,.5,1),seg=8) for i,a in enumerate(np.linspace(0,2*pi,13)[:-1])];k=mat('#2a1c40',.5);b.tube([(0,-.12,z),(-.12,-.12,z+.16)],.032,k);b.tube([(0,-.12,z),(.2,-.12,z+.2)],.024,k);b.ball((0,-.13,z),.05,GD(),seg=10);b.cyl((0,0,1.14),.07,.12,GD(),seg=12);b.tor((0,0,1.3),.11,.03,GD(),rot=(pi/2,0,0),seg=20)
    for s in(-1,1):b.tube([(s*.2,0,1.05),(s*.3,0,1.28),(s*.36,0,1.46)],.08,mat('#f6f0ff',.6),[1,1.1,.4]);b.tube([(s*.21,-.06,1.1),(s*.3,-.065,1.28),(s*.35,-.05,1.4)],.04,mat('#ff9ac0',.5),[1,1.1,.4])
def flight(b):
    b.flat(star(.52,.5),0,.18,mat('#ffe05a',.25,.8),rot=(pi/2,0,0),loc=(0,0,.68),bev=.08);b.flat(star(.24,.5),0,.08,mat('#ffffff',.2,1.6),rot=(pi/2,0,0),loc=(0,-.14,.68),bev=.03);b.tor((0,0,.68),.68,.025,mat('#8ac8ff',.2,1.2),rot=(pi/2-.35,.35,0),seg=44)
    for i,c in enumerate(('#ff6a6a','#ffb04a','#ffe04a','#6ae07a','#5ad8ff','#6a8aff','#c07aff','#ff8ad0','#ffffff')):a=i*2*pi/9;b.ball((.68*math.cos(a),.18*math.sin(a)-.1,.68+.62*math.sin(a)),.07,mat(c,.2,1.2),seg=10)
if __name__=='__main__':
    for i,(f,z,w,yw) in enumerate(((safe,.5,1.7,-.2),(bfan,.55,2.1,-.1),(bneck,.56,1.62,-.12),(scrown,.62,1.45,-.2),(hphone,.62,1.65,-.3),(chat,.64,1.45,-.2),(mlamp,.68,1.75,-.15),(beetle,.72,1.7,-.15),(watch,.74,1.72,-.2),(flight,.68,1.75,-.12))):
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();b=B();f(b);light('#fff2e0',3.0,'#dcd8ff',.8);s=cam(z,w,176,yaw=yw,el=.24);s.render.filepath=f'/home/claude/art/r_{20+i}.png';bpy.ops.render.render(write_still=True)
