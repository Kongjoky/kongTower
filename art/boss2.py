import base
base.MIN,base.BR,base.RU=8,1,5
import boss
from boss import *
def bear(P):
    m=mat('#c98a52',.8);e=mat('#ffe2b4',.8);R=mat('#e8344a',.45);N=mat('#2a3a9a',.45);k=mat('#3a2418',.4)
    b=P(1);b.ball((0,.02,.52),.44,m,(1,.92,1),seg=22);b.ball((0,-.05,.54),.43,N,(1.02,.93,.82),seg=22);b.cyl((0,0,.3),.45,.07,mat(G,.3,.05,metal=.3),seg=24,bev=.01)
    for i in range(3):[b.ball((s*.13,-.43+.02*i,.45+.13*i),.034,mat(G,.25,.1,metal=.3),seg=8) for s in(-1,1)]
    b.flat(star(.1,.5),0,.03,mat(G,.25,.4),rot=(pi/2-.1,0,0),loc=(-.27,-.36,.68));[b.tube([(s*.2,-.32,.78),(s*.05,-.45,.7)],.028,R) for s in(-1,1)]
    for s in(-1,1):b.cyl((s*.38,0,.76),.13,.07,mat(G,.3,.05,metal=.3),rot=(0,s*.5,0),seg=16,bev=.01);[b.ball((s*(.38+.1*math.cos(a)),.1*math.sin(a),.7),.03,mat(G,.3,metal=.3),seg=6) for a in np.linspace(0,2*pi,7)[:-1]]
    b=P(2);b.ball((0,0,1.14),.43,m,(1.08,.98,.95),seg=24);b.ball((0,-.36,1.03),.19,e,(1.2,.75,.85),seg=16);b.ball((0,-.52,1.1),.065,k,(1.3,.8,.9),seg=10);b.tube([(0,-.5,1.05),(0,-.5,.98),(-.08,-.49,.95)],.014,k);b.tube([(0,-.5,.98),(.08,-.49,.95)],.014,k)
    for s in(-1,1):b.ball((s*.37,.02,1.42),.15,m,(1,.7,1),seg=14);b.ball((s*.37,-.06,1.42),.085,e,(1,.6,1),seg=10)
    b.ball((-.17,-.4,1.2),.07,k,(1,.5,1.2),seg=12);b.ball((-.15,-.435,1.225),.022,mat('#ffffff',.2,.8),seg=6);b.cyl((.17,-.4,1.2),.085,.03,mat('#ffd84a',.35),rot=(pi/2-.1,0,.3),seg=16,bev=.008);[b.ball((.17+x*.03,-.425,1.2+z*.03),.011,k,seg=6) for x in(-1,1) for z in(-1,1)]
    for s in(-1,1):b.tube([(s*.3,-.32,1.36),(s*.08,-.4,1.3)],.026,k)
    b.cyl((0,.02,1.5),.33,.12,N,seg=24,bev=.02);b.cyl((0,.02,1.62),.36,.16,N,r2=.42,seg=24,bev=.02);b.cyl((0,-.26,1.46),.27,.03,k,seg=22,bev=.005);b.tor((0,.02,1.5),.335,.026,mat(G,.3,.1,metal=.3),seg=26);b.flat(star(.12,.5),0,.03,mat(G,.25,.5),rot=(pi/2,0,0),loc=(0,-.385,1.62));b.ball((0,.02,1.76),.09,R,seg=12)
    b.tube([(-.36,-.2,.98),(-.3,-.36,.99)],.012,k)
    for s,q in((-1,4),(1,5)):b=P(q);b.ball((s*.5,-.08,.62),.16,m,(.95,1,1.45),rot=(0,s*-.5,0),seg=14);b.ball((s*.58,-.16,.46),.13,e,seg=12);b.tor((s*.55,-.12,.53),.115,.035,R,rot=(.3,s*-.5,0),seg=14)
    b=P(5);b.tube([(.62,-.26,.3),(.66,-.34,1.05)],.03,mat('#b87a3e',.5));b.cyl((.665,-.35,1.14),.09,.26,mat('#e8344a',.4),r2=.12,rot=(.12,0,0),seg=14,bev=.02);b.ball((.67,-.37,1.32),.09,mat('#ffd84a',.3,.3),seg=10)
    for s,q in((1,7),(-1,8)):b=P(q);b.ball((s*.22,-.02,.2),.19,m,(1,1.05,1.1),seg=14);b.ball((s*.23,-.2,.13),.12,e,(1,.5,1),seg=12);b.tor((s*.22,-.0,.3),.16,.035,R,seg=16)
    b=P(9);b.cyl((0,.46,.62),.05,.2,mat('#d8d8e8',.25,metal=.4),rot=(pi/2,0,0),seg=10,bev=0);[b.tor((x,.6,.62),.11,.035,mat('#d8d8e8',.25,metal=.4),rot=(pi/2,0,0),seg=16) for x in(-.12,.12)]
    return {1:(0,0,.12),2:(0,0,.86),4:(-.4,0,.76),5:(.4,0,.76),7:(.2,0,.32),8:(-.2,0,.32),9:(0,.46,.62)}
def worm(P):
    m=mat('#8fd05a',.45);d=mat('#e8f8b0',.5);k=mat('#2a2038',.5);PU=mat('#6a3ac0',.5);g=mat(G,.25,.1,metal=.35)
    b=P(1)
    for i,(x,y,z,r) in enumerate(((0,.62,.2,.2),(.03,.38,.25,.26),(0,.1,.36,.33),(0,-.02,.66,.33))):b.ball((x,y,z),r,m if i%2 else mat('#a6e06a',.45),seg=20);b.ball((x,y-r*.4,z-.02),r*.72,d,(1,1,1),seg=14)
    b.tor((0,0,.86),.27,.075,PU,seg=22);[b.tube([(s*.06,-.28,.84),(s*.1,-.34,.62),(s*.13,-.32,.42)],.06,PU,[1,1.1,.6]) for s in(-1,1)];b.ball((0,-.31,.83),.05,g,seg=10)
    b=P(2);b.ball((0,0,1.17),.42,mat('#a6e06a',.45),(1.05,1,.95),seg=24);b.ball((0,-.38,1.02),.07,mat('#ff9aa0',.5),(1.8,.5,.7),seg=10);b.tube([(-.14,-.4,.97),(0,-.44,.93),(.14,-.4,.97)],.018,k)
    for s in(-1,1):b.ball((s*.18,-.36,1.2),.13,mat('#ffffff',.25),(1,.5,1.1),seg=14);b.ball((s*.165,-.425,1.19),.065,k,(1,.5,1.2),seg=10);b.ball((s*.19,-.455,1.23),.02,mat('#ffffff',.2,.8),seg=6);b.tor((s*.18,-.42,1.2),.155,.02,g,rot=(pi/2,0,0),seg=22);b.tube([(s*.33,-.4,1.22),(s*.42,-.1,1.24)],.014,g);b.tube([(s*.3,-.38,1.44),(s*.08,-.42,1.4)],.03,mat('#ffffff',.7));b.tube([(s*.05,-.44,1.03),(s*.18,-.46,1.0),(s*.28,-.42,1.06)],.035,mat('#ffffff',.7),[1,1,.2])
    b.tube([(.155*-.2,-.42,1.21),(.155*.2,-.42,1.21)],.016,g);b.cyl((0,0,1.52),.24,.14,k,seg=20,bev=.02);b.cube((0,0,1.62),(.78,.78,.05),k,rot=(0,0,pi/4),bev=.012);b.ball((0,0,1.66),.04,g,seg=8);b.tube([(0,0,1.66),(.3,-.22,1.67),(.36,-.27,1.5)],.014,g);b.cyl((.365,-.275,1.42),.03,.13,g,r2=.045,seg=8,bev=0)
    for s,q in((-1,4),(1,5)):b=P(q);b.tube([(s*.28,-.05,.72),(s*.44,-.18,.66),(s*.48,-.32,.72)],.055,m);b.ball((s*.48,-.35,.73),.08,d,seg=10)
    b=P(4)
    for s in(-1,1):b.cube((-.5+s*.13,-.47,.78),(.27,.05,.36),mat('#c8374a',.45),rot=(-.35,0,s*.25),bev=.01);b.cube((-.5+s*.125,-.5,.795),(.23,.05,.32),mat('#fff3d8',.8),rot=(-.35,0,s*.25),bev=.006)
    b=P(5);b.tube([(.5,-.38,.45),(.52,-.46,1.0)],.022,mat('#7a4a2c',.5));b.ball((.525,-.475,1.08),.085,mat('#ff9a3a',.1,1.0),seg=10);b.tor((.523,-.47,1.03),.05,.018,g,seg=12)
    b=P(9);b.tube([(0,.72,.2),(0,.9,.26),(0,1.0,.42)],.09,mat('#a6e06a',.45),[1.3,.8,.1])
    return {1:(0,.1,.1),2:(0,0,.92),4:(-.26,0,.74),5:(.26,0,.74),9:(0,.7,.2)}
def bee(P):
    y=mat('#ffc628',.4);k=mat('#3a2418',.5);W=mat('#fffaf0',.7);g=mat(G,.22,.12,metal=.35);PK=mat('#ff6a9a',.4)
    b=P(1);b.ball((0,.05,.58),.38,y,(1,1.0,1.1),seg=24);[b.tor((0,.05,z),r,.05,k,seg=26) for z,r in((.38,.33),(.56,.38),(.74,.34))];b.cyl((0,.1,.14),.05,.16,k,r2=0,rot=(pi,0,0),seg=8,bev=0)
    for i in range(12):a=i*2*pi/12;b.ball((.27*math.cos(a),.02+.25*math.sin(a),.93),.1,W,seg=10)
    for i in range(14):a=i*2*pi/14;b.ball((.4*math.cos(a),.05+.4*math.sin(a),.26),.075,mat('#ff9ac0',.5),(1,1,1.3),seg=8)
    b.flat([(.012*16*math.sin(t)**3,.012*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in [i*2*pi/24 for i in range(24)]],0,.05,mat('#ffe04a',.2,.9),rot=(pi/2,0,0),loc=(0,-.36,.82))
    b=P(2);b.ball((0,0,1.28),.4,y,(1.06,1,.96),seg=24);b.ball((0,-.36,1.1),.045,mat('#c83a5a',.4),(1.6,.6,.8),seg=8)
    for s in(-1,1):b.ball((s*.17,-.34,1.28),.125,mat('#ffffff',.25),(.9,.5,1.25),seg=14);b.ball((s*.155,-.4,1.27),.075,mat('#7a2a8a',.15),(.9,.5,1.3),seg=10);b.ball((s*.18,-.44,1.32),.024,mat('#ffffff',.2,.9),seg=6);b.ball((s*.3,-.31,1.13),.06,mat('#ff9aa8',.5),(1,.4,.7),seg=10);[b.tube([(s*(.26+.02*i),-.33,1.36+.03*i),(s*(.34+.02*i),-.34,1.42+.035*i)],.011,k) for i in range(2)];b.tube([(s*.14,-.05,1.62),(s*.22,-.16,1.82),(s*.34,-.2,1.9)],.024,k);b.ball((s*.35,-.2,1.91),.055,PK,seg=10)
    b.ball((0,.28,1.38),.3,mat('#ffe9a0',.6),(1.1,.7,1),seg=16);crown(b,1.62,.21,gem=('#ff6a9a','#8ae0ff','#b0ff8a'),n=6,h=.2)
    for s,q in((1,10),(-1,11)):b=P(q);b.ball((s*.52,.24,.98),.4,mat('#dff4ff',.15,.3),(1.15,.14,.62),rot=(0,s*-.5,0),seg=18);b.ball((s*.46,.24,.62),.26,mat('#dff4ff',.15,.3),(1.15,.16,.6),rot=(0,s*.35,0),seg=16);b.tor((s*.52,.24,.98),.38,.018,g,rot=(pi/2,0,0),sc=(1.15,.62,1),seg=24)
    for s,q in((-1,4),(1,5)):b=P(q);b.tube([(s*.3,-.05,.78),(s*.46,-.18,.7),(s*.5,-.3,.76)],.045,k);b.ball((s*.5,-.32,.77),.075,W,seg=10)
    b=P(5);b.tube([(.5,-.36,.35),(.5,-.38,1.12)],.024,g);[b.tor((.5,-.38,1.18+.075*i),.075+.045*math.sin(i*1.05),.036,mat('#d8a060',.45),seg=14) for i in range(4)];b.ball((.5,-.38,1.36),.07,mat('#ffb01c',.1,.6),seg=10)
    return {1:(0,0,.2),2:(0,0,.96),4:(-.3,0,.78),5:(.3,0,.78),10:(.12,.22,.85),11:(-.12,.22,.85)}
def storm(P):
    c1=mat('#6a7490',.85);c2=mat('#8b95b4',.85);c3=mat('#4a5270',.85);Y=mat('#ffe04a',.2,1.1);RB=['#ff5a6a','#ff9a3a','#ffe04a','#5ad06a','#4aa8ff','#8a6aff'];r=random.Random(5)
    b=P(1);b.ball((0,0,.78),.5,c1,(1.15,.85,.9),seg=24)
    for i,(x,y,z,q) in enumerate(((-.5,.02,.68,.32),(.5,.02,.68,.32),(-.3,.05,1.08,.34),(.3,.05,1.08,.34),(0,.08,1.24,.36),(-.28,-.18,.5,.27),(.28,-.18,.5,.27),(0,-.16,.44,.3),(0,.34,.8,.4))):b.ball((x,y,z),q,[c1,c2][i%2],seg=18)
    for s in(-1,1):b.ball((s*.2,-.42,.86),.13,mat('#ffffff',.25,.15),(1,.5,1.15),seg=14);b.ball((s*.185,-.485,.85),.07,mat('#3a2a7a',.15,.1),(1,.5,1.2),seg=10);b.ball((s*.21,-.515,.9),.024,mat('#ffffff',.2,.9),seg=6);b.tube([(s*.36,-.42,1.1),(s*.08,-.47,.98)],.045,c3);b.ball((s*.34,-.42,.7),.06,mat('#ff9ab8',.5),(1,.4,.7),seg=8)
    b.tube([(-.13,-.46,.62),(0,-.5,.68),(.13,-.46,.62)],.024,mat('#2a2448',.5));b.ball((.24,-.46,.7),.035,mat('#8ae0ff',.1,.6),(1,.7,1.5),seg=8)
    crown(b,1.56,.22,c='#c8d0ea',gem=('#ff5a6a','#5ad8ff','#ffe04a'),n=6,h=.22)
    for s,q in((-1,4),(1,5)):
        b=P(q);b.ball((s*.8,-.12,.62),.17,c2,seg=14);b.ball((s*.9,-.2,.56),.12,c1,seg=12)
        z=[(-.05,.2),(.09,.2),(.02,.05),(.11,.05),(-.06,-.24),(-.01,-.03),(-.1,-.03)];b.flat([(x*1.25,yy*1.25) for x,yy in z],0,.06,Y,rot=(pi/2,s*.35,0),loc=(s*.96,-.3,.42),bev=.01)
    b=P(9)
    for i,c in enumerate(RB):
        rr=.98-.075*i;b.tube([(rr*math.cos(a),.3,.72+rr*math.sin(a)) for a in np.linspace(.18,pi-.18,11)],.04,mat(c if i%2 else '#a8aec0',.4,.12))
    b=P(12)
    for i in range(7):a=i*2*pi/7;b.ball((.55*math.cos(a),.38*math.sin(a),.12+.05*(i%2)),.055,mat('#7ac8ff',.1,.5),(1,1,1.7),seg=8)
    return {1:(0,0,.3),4:(-.62,0,.66),5:(.62,0,.66),9:(0,.3,.72),12:(0,0,.12)}
BOSS={'boss17':bear,'boss18':worm,'boss19':bee,'boss20':storm};boss.BOSS=BOSS
if __name__=='__main__':
    P0=json.load(open(D+'boss.json'));B0=zlib.decompress(base64.b64decode(P0['z']));M={k:v for k,v in P0['models'].items() if k not in BOSS};end=max(m['o'] for m in M.values());
    # 예전 두목 넷은 그대로 두고 뒤에 붙인다
    OLD=['boss13','boss14','boss15','boss16'];sz=lambda m:(lambda n:n+n%2)(m['n']*18+m['t']*6);L=max(M[k]['o']+sz(M[k]) for k in OLD);blob=B0[:L]
    for name in BOSS:
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();parts,piv=boss.build(name);o,m=boss.export(name,parts,piv);m['o']=len(blob);blob+=o;M[name]=m
        light('#fff2e0',3.0,'#dcd8ff',.75);w,z,yw={'boss17':(2.1,.92,-.2),'boss18':(2.0,.88,-.28),'boss19':(2.12,1.0,-.2),'boss20':(2.4,.9,-.12)}[name];s=cam(z,w,300,yaw=yw);s.render.filepath=f'/home/claude/art/f_{name}.png';bpy.ops.render.render(write_still=True)
    json.dump(dict(models=M,z=base64.b64encode(zlib.compress(blob,9)).decode()),open(D+'boss.json','w'),separators=(',',':'));print(len(blob),len(B0),L)
    def but(b):
        m=mat('#ffb84a',.3,.05,coat=.6);R=(pi/2,0,0);b.cyl((0,0,.6),.5,.16,m,rot=R,seg=40,bev=.05);b.tor((0,-.08,.6),.42,.06,mat('#e88a1c',.3),rot=R,seg=36);[b.cyl((x,-.09,.6+z),.07,.05,mat('#6a3410',.5),rot=R,seg=14,bev=.01) for x in(-.13,.13) for z in(-.13,.13)];[b.tube([(s*.13,-.13,.73),(-s*.13,-.13,.47)],.028,mat('#e8344a',.5)) for s in(-1,1)];b.ball((.38,-.1,1.0),.17,mat('#c98a52',.8));[b.ball((.38+s*.12,-.08,1.14),.07,mat('#c98a52',.8)) for s in(-1,1)];[b.ball((.38+s*.055,-.25,1.03),.02,'#2a1a14',seg=8) for s in(-1,1)];b.ball((.38,-.25,.96),.06,mat('#ffe2b4',.8),(1,.6,.8))
    def mark(b):
        b.flat([(-.28,.0),(.28,.0),(.28,1.25),(-.28,1.25)],0,.05,mat('#7a3ad8',.4,.05),rot=(pi/2,0,0),loc=(0,0,.05));b.flat([(-.28,.0),(0,.2),(.28,.0),(.28,-.16),(-.28,-.16)],0,.05,mat('#7a3ad8',.4,.05),rot=(pi/2,0,0),loc=(0,0,.05));b.flat([[(-.28,.0),(.28,.0),(.28,1.25),(-.28,1.25)],[(-.23,.05),(-.23,1.2),(.23,1.2),(.23,.05)]],0,.07,mat(G,.25,.1,metal=.3),rot=(pi/2,0,0),loc=(0,0,.05));b.flat(star(.17,.45),0,.05,mat('#ffe76a',.2,1.0),rot=(pi/2,0,0),loc=(0,-.05,.82));b.flat(boss_moon(.13),0,.05,mat('#8ae8ff',.2,.9),rot=(pi/2,0,0),loc=(0,-.05,.4));b.tube([(0,0,1.3),(.12,0,1.5),(.3,0,1.45)],.022,mat('#ff6a9a',.4));b.cyl((.34,0,1.32),.05,.26,mat('#ff6a9a',.4),r2=.08,seg=12)
    def boss_moon(r): return [(r*math.cos(a),r*math.sin(a)) for a in np.linspace(.9,2*pi-.9,18)]+[(r*.35+r*.72*math.cos(a),r*.72*math.sin(a)) for a in np.linspace(2*pi-1.25,1.25,14)]
    def hpot(b):
        m=mat('#e8823a',.3,coat=.4);H=mat('#ffab1c',.06,.2,coat=.8);b.ball((0,0,.5),.5,m,(1,1,.92));b.cyl((0,0,.9),.36,.18,m,r2=.41,seg=32);b.cyl((0,0,1.0),.34,.05,H,bev=0,seg=30);[b.ball((x,-.36,.9-.14*i),.1-.008*i,H,(1,.6,1.4)) for i,x in enumerate((-.14,-.14,-.13))];b.tube([(.08,0,.95),(.3,0,1.5)],.045,'#a8703a');[b.tor((.33+.02*i,0,1.52+.06*i),.1+.05*math.sin(i*1.05),.04,mat('#d8a060',.45),rot=(0,.35,0),seg=16) for i in range(4)];b.flat([(.2*math.cos(a*pi/3),.2*math.sin(a*pi/3)) for a in range(6)],0,.04,mat('#ffe08a',.4,.1),rot=(pi/2,0,0),loc=(.08,-.5,.46))
    def rcrown(b):
        RB=['#ff5a6a','#ff9a3a','#ffe04a','#5ad06a','#4aa8ff','#8a6aff'];g=mat(G,.2,.1,metal=.35);b.cyl((0,0,.32),.5,.2,g,seg=36,bev=.03)
        for i in range(6):a=i*pi/3-pi/2;x,y=.47*math.cos(a),.47*math.sin(a);b.cyl((x,y,.62),.13,.46,mat(RB[i],.12,.35,coat=.6),r2=0,seg=6,bev=0);b.ball((x,y,.9),.05,mat('#ffffff',.2,.8),seg=8);b.ball((.52*math.cos(a+.52),.52*math.sin(a+.52),.32),.055,mat(RB[(i+3)%6],.1,.5),seg=10)
        for i,c in enumerate(RB):r=.42-.05*i;b.tube([(r*math.cos(t),0,.5+r*math.sin(t)*1.6) for t in np.linspace(0,pi,11)],.028,mat(c,.3,.3))
    for i,(f,z,w) in enumerate(((but,.66,1.42),(mark,.72,1.8),(hpot,.92,2.0),(rcrown,.68,1.42))):
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();b=B();f(b);light('#fff2e0',3.0,'#dcd8ff',.8);s=cam(z,w,176,yaw=-.25,el=.24);s.render.filepath=f'/home/claude/art/r_{16+i}.png';bpy.ops.render.render(write_still=True)
