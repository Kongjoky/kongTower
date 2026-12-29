# 루리(물)의 옷과 머리, 별이 오를 때 붙는 진화 장식(ev_*), 탑의 진화 장식(tv*), 날씨 그림
from gear2 import *
_flat=B.flat
def flat0(s,*a,**k): o=_flat(s,*a,**k);o.data.bevel_resolution=0;return o
B.flat=flat0
KEY='#ff00ff' # 게임에서 탑마다 제 색으로 바뀌는 자리
def place(b,pts,p,a,l,m,th=.03,yaw=0,w=1,bev=.008): b.flat([(x*l,y*l*w) for x,y in pts],0,th,m,rot=(pi/2,-a,yaw),loc=p,bev=bev)
LEAF=[(0,0),(.2,.13),(.5,.2),(.82,.11),(1,0),(.82,-.11),(.5,-.2),(.2,-.13)]
FLM=[(0,-.09),(0,.09),(.25,.21),(.46,.13),(.56,.27),(.76,.12),(1.05,.17),(.96,-.02),(.74,-.11),(.5,-.21),(.22,-.17)]
CRY=[(0,-.06),(0,.06),(.5,.13),(.76,.1),(1,0),(.76,-.1),(.5,-.13)]
FEA=[(0,-.05),(0,.05),(.3,.13),(.7,.145),(.94,.06),(1,-.02),(.88,-.1),(.6,-.12),(.25,-.1)]
BLT=[(0,-.1),(0,.1),(.45,.16),(.38,.045),(1,.02),(.5,-.17),(.57,-.05)]
RCK=[(0,-.13),(0,.13),(.35,.2),(.7,.15),(1,.03),(.82,-.12),(.4,-.18)]
PET=[(0,-.03),(0,.03),(.3,.15),(.62,.21),(.88,.16),(1,0),(.88,-.16),(.62,-.21),(.3,-.15)]
FIN=[(0,-.05),(0,.05),(.4,.17),(.75,.22),(1.02,.2),(.93,.06),(1.03,-.05),(.82,-.1),(.5,-.15)]
# 속성마다: 모양, 겉색, 안쪽 색, 빛나는 색, 두께
ELM=dict(kong=(LEAF,'#58c23a','#a8ee5a','#ffe04a',.028),ria=(FLM,'#ff4a1c','#ffb52a','#fff08a',.035),jumi=(CRY,'#7ed2ff','#e4faff','#4aa8ff',.05),kaun=(FEA,'#fff6dc','#ffc93a','#ffe27a',.028),rua=(BLT,'#8a4af0','#ffe04a','#d8a8ff',.032),geon=(RCK,'#9a6a40','#ffb04a','#ffd070',.09),mira=(PET,'#ff8ad4','#ffd8f4','#ffe98a',.028),soon=(FIN,'#3fd8c0','#e4fff8','#ff9aa8',.026),ruri=(FIN,'#2a6af0','#8ae8ff','#ffe08a',.03),star=(FEA,'#8f7bff','#fff2b0','#ffd84a',.03))
def piece(b,k,p,a,l,yaw=0,w=1,ink=1):
    sh,c,c2,g,th=ELM[k];em={'ria':.7,'rua':.7,'jumi':.25,'kaun':.2,'mira':.25,'star':.35,'ruri':.2,'soon':.15}.get(k,0)
    place(b,sh,p,a,l,mt(c,.3 if k!='geon' else .75,em,0,.4 if k!='geon' else 0),th,yaw,w)
    if ink:place(b,sh,(p[0]+math.cos(a)*l*.06*math.cos(yaw),p[1]+math.cos(a)*l*.06*math.sin(yaw),p[2]+math.sin(a)*l*.06),a,l*.68,mt(c2,.25,em+.35),th+.022,yaw,w*.62,.004)
def charm(b,k,p,r):
    """떠다니는 작은 것"""
    g=ELM[k][3];c2=ELM[k][2]
    if k=='kong':b.ball(p,r,mt('#a4f04a',.2,.4),seg=8);piece(b,k,(p[0],p[1],p[2]+r*.6),1.2,r*2,ink=0)
    elif k=='ria':b.ball(p,r,mt('#ff7a1c',.2,1.2),seg=8);b.cyl((p[0],p[1],p[2]+r*1.2),r*.85,r*1.9,mt('#ffb52a',.2,1.2),r2=0,seg=8,bev=0)
    elif k in('jumi',):cr(b,(p[0],p[1],p[2]-r),r*.7,r*3,IC(.7))
    elif k=='kaun':b.ball(p,r*.8,mt('#fff2b0',.15,1.2),seg=8);b.tor(p,r*1.4,r*.22,GO(),rot=(.6,.4,0),seg=14)
    elif k=='rua':b.ball(p,r,mt('#c89aff',.1,1.4),seg=8);piece(b,k,(p[0],p[1],p[2]+r*.7),1.3,r*2.2,ink=0)
    elif k=='geon':b.cube(p,(r*2,r*1.7,r*1.8),mt('#8a5e38',.8),rot=(.5,.4,.3),bev=r*.35);b.ball((p[0],p[1]-r*.7,p[2]+r*.2),r*.5,mt('#ffb04a',.1,1.0),seg=6)
    elif k in('mira','star'):[b.flat(star(r*1.7,.5),0,r*.5,mt(g,.2,1.0),rot=(pi/2,0,q),loc=p,bev=r*.15) for q in(0,pi/2)]
    elif k=='soon':b.tor(p,r,r*.36,mt('#8af0dc',.3,.5),rot=(.9,0,0),seg=12);b.tor((p[0],p[1],p[2]+r*.8),r*.6,r*.3,mt('#e4fff8',.3,.5),rot=(.9,0,0),seg=10)
    elif k=='ruri':b.ball(p,r,mt('#6ad8ff',.05,.45,0,.9),seg=10);b.cyl((p[0],p[1],p[2]+r*1.15),r*.62,r*1.3,mt('#6ad8ff',.05,.45,0,.9),r2=0,seg=10,bev=0)
def wings(P,k,n,l,spread=(1.15,-.35),y=.17,z=.42,x=.07,yaw=.45):
    for s,bn in((1,10),(-1,11)):
        b=P(bn)
        for i in range(n):
            t=i/max(1,n-1);a=spread[0]+(spread[1]-spread[0])*t;q=l*(1-.42*t**1.3)*(1 if i%2==0 or n<5 else .93);A=a if s>0 else pi-a
            piece(b,k,(s*(x+.02*i),y+.018*i,z-.035*i),A,q,s*yaw)
def curlwings(P,k,n,l):
    for s,bn in((1,10),(-1,11)):
        b=P(bn)
        for i in range(n):
            t=i/max(1,n-1);a=1.1-1.5*t;q=l*(1-.38*t);d=lambda u,v:(s*(.07+math.cos(a)*q*u-math.sin(a)*q*v),.18+.02*i+.28*q*u,.42-.03*i+math.sin(a)*q*u+math.cos(a)*q*v)
            b.tube([d(0,0),d(.45,.16),d(.85,.1),d(1,-.1),d(.86,-.22),d(.74,-.1)],.05*(1-.25*t),mt('#3fd8c0' if i%2==0 else '#e4fff8',.3,.25),[.7,1.2,1,.8,.5,.15])
def pads2(P,k,n,l):
    if k=='rua':return
    for s,bn in((-1,4),(1,5)):
        b=P(bn);b.ball((s*.2,0,.445),.092,mt(ELM[k][1],.35 if k!='geon' else .75,.05),(1,1,.62),seg=14);b.tor((s*.212,0,.418),.09,.013,GO(),rot=(0,s*.25,0),seg=16)
        for i in range(n):
            a=.95-.5*i;piece(b,k,(s*(.2+.018*i),(-.02,.035,-.055)[i%3],.475-.02*i),a if s>0 else pi-a,l*(1-.12*i),s*.1,1.1,0)
def halo(P,k,R,n,l,z=.76,y=.24,bn=1):
    b=P(bn);b.tor((0,y,z),R,.02,mt(ELM[k][3],.2,.7,.2),rot=F,seg=36)
    for i in range(n):
        a=pi/2+i*2*pi/n;piece(b,k,(R*math.cos(a),y,z+R*math.sin(a)),a,l*(1.35 if i==0 else 1 if i%2==0 else .72),0,1.15,0)
def orbit(P,k,n,R,z,r,dz=.12):
    b=P(12)
    for i in range(n):a=i*2*pi/n+.5;charm(b,k,(R*math.cos(a),R*math.sin(a),z+dz*(i%2)),r)
def rune(P,k,R,n,l):
    b=P(12);b.tor((0,0,.03),R,.014,mt(ELM[k][3],.2,.9),seg=40)
    for i in range(n):
        a=i*2*pi/n;sh,c,c2,g,th=ELM[k];b.flat([(x*l,w*l*1.2) for x,w in sh],0,.02,mt(c2,.25,.6),rot=(0,-.45,a),loc=(R*math.cos(a),R*math.sin(a),.035),bev=.004)
def crest(P,k,l):
    """가슴의 문장"""
    b=P(1);b.ball((0,-.275,.405),.036,mt(ELM[k][3],.1,.8),(1,.6,1),seg=10);b.tor((0,-.275,.405),.04,.01,GO(),rot=F,seg=14)
def ev(k,t):
    def f(P):
        wg=(lambda n,l:curlwings(P,k,n,l)) if k=='soon' else (lambda n,l:None) if k=='rua' and t>3 else (lambda n,l:wings(P,k,n,l))
        if t==2:pads2(P,k,2,.17);wg(2,.27);(k=='rua') and orbit(P,k,2,.42,.4,.045)
        if t==3:pads2(P,k,3,.2);wg(3,.42);orbit(P,k,2,.5,.36,.045);crest(P,k,1)
        if t==4:pads2(P,k,3,.23);wg(5,.62);orbit(P,k,3,.56,.34,.05);crest(P,k,1);halo(P,k,.3,7,.1,.8,.2) if k in('rua','geon') else None
        if t==5:pads2(P,k,3,.27);wg(6,.82);halo(P,k,.4 if k!='rua' else .46,9,.17,.8,.27);orbit(P,k,4,.6,.32,.055);rune(P,k,.52,10,.13);crest(P,k,1)
    return f
EV={f'ev_{k}{t}':ev(k,t) for k in ELM for t in(2,3,4,5)}
# ── 루리 ──
DB,MB,AQ,WT='#2038b8','#2f62ea','#6ad4ff','#f4fbff'
def o_ruri(P):
    w=mt(WT,.45);d=mt(DB,.35,.03);m=mt(MB,.35,.03);a=mt(AQ,.25,.15);g=GO();b=P(1)
    shell(b,[(.215,.3),(.232,.36),(.215,.42),(.175,.478)],d,.92,1.0)
    wave=lambda r,an:.018*math.sin(an*6)*max(0,(r-.22)/.13)
    lathe(b,[(.2,.325),(.235,.26),(.262,.19),(.285,.12)],w,36,y=0,sy=1,wave=wave);lathe(b,[(.206,.332),(.242,.275),(.268,.215)],m,36,y=0,sy=1.03,wave=wave);b.tube([(.288*math.cos(t),.288*math.sin(t),.118+.012*math.sin(t*6)) for t in np.linspace(0,2*pi,25)[:-1]],.013,a,closed=True)
    b.tor((0,0,.325),.216,.022,g,sc=(.94,1.02,1),seg=24);b.ball((0,-.225,.325),.036,mt('#3ad0ff',.05,.6),(1,.6,1.1),seg=10)
    for i in range(12):t=i*2*pi/12;b.ball((.178*math.cos(t),.02+.2*math.sin(t),.478-.03*max(0,-math.sin(t))),.022,mt('#fff8fa',.15,.12,0,.8),seg=8)
    b.flat([(-.06,.03),(-.075,-.03),(0,-.075),(.075,-.03),(.06,.03),(0,.012)],0,.026,w,rot=F,loc=(0,-.232,.425));b.ball((0,-.25,.42),.026,mt('#ffd84a',.15,.4),seg=8)
    for s,k in((-1,4),(1,5)):
        q=P(k);q.ball((s*.19,0,.435),.082,w,(1,1,.85),seg=14);q.tor((s*.235,-.045,.36),.052,.018,a,rot=(.5,s*.6,0),seg=14)
    for s,q in feet(P):x=s*.085;boot(q,x,m,w,.12,sole=.024);q.tor((x,-.01,.165),.08,.02,w,seg=16);q.ball((x,-.13,.1),.022,mt('#ffd84a',.15,.4),seg=8)
def sphere_cut(b,c,r,sc,m,keep,n=30):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=n,ring_count=n//2,radius=r,location=c);o=bpy.context.object;o.scale=sc;bpy.ops.object.transform_apply(location=True,rotation=False,scale=True);bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.delete(bm,geom=[f for f in bm.faces if not keep(*f.calc_center_median())],context='FACES');bm.to_mesh(o.data);bm.free();q=o.modifiers.new('s','SOLIDIFY');q.thickness=.03;q.offset=1;return b.add(o,m)
def h_ruri(P):
    d=mt('#2446c8',.42,.02);m=mt('#3a78f0',.4,.03);a=mt('#6ad4ff',.35,.1);b=P(2)
    sphere_cut(b,(0,.03,.69),.272,(1,1,1),d,lambda x,y,z:(y>-.06 or z>.8) and z>.55)
    for i,x in enumerate((-.2,-.125,-.05,.03,.11,.19)): # 앞머리
        s=1 if x>0 else -1;b.tube([(x*.45,-.09,.955),(x*.85,-.235,.875),(x*1.08,-.262,.76-.02*abs(x)*5+(.02 if i%2 else 0))],.062,[d,m][i%2],[.7,1.15,.12])
    for s in(-1,1):
        b.tube([(s*.23,-.09,.84),(s*.285,-.15,.68),(s*.272,-.165,.53),(s*.31,-.15,.45),(s*.355,-.165,.475)],.05,m,[1,1.15,.9,.7,.12]);b.tube([(s*.285,-.16,.5),(s*.31,-.15,.45),(s*.355,-.165,.475)],.036,a,[.9,.95,.1])
    P3=P(3)
    for i in range(7): # 물결치는 뒷머리
        t=(i-3)/3;x=.25*t;y=.2+.075*(1-t*t);l=.32+.05*(1-abs(t));z=.62-l;o=.05 if t>=0 else -.05
        P3.tube([(x*.8,y*.8,.78),(x*1.1,y*1.12,.62),(x*1.05,y*1.05,.46),(x*1.25,y*1.25,z+.06),(x*1.25+o*1.4,y*1.35,z+.02),(x*1.25+o*1.5,y*1.3,z+.08)],.072,[d,m][i%2],[.8,1.2,1.1,.95,.55,.1]);P3.tube([(x*1.15,y*1.17,z+.12),(x*1.25,y*1.27,z+.055),(x*1.25+o*1.4,y*1.37,z+.015),(x*1.25+o*1.5,y*1.31,z+.08)],.052,a,[.6,1.05,.75,.1])
    b.tube([(.13,.05,.94),(.25,.09,1.06),(.38,.14,1.02),(.43,.17,.86),(.385,.18,.72),(.43,.17,.66),(.48,.17,.7)],.085,m,[.45,1,1.2,1.1,.8,.45,.08]);b.tube([(.42,.17,.8),(.39,.18,.71),(.43,.17,.655),(.485,.17,.7)],.058,a,[.9,1.0,.65,.08]) # 옆으로 묶은 물결 꼬리
    b.tor((.165,.06,.965),.055,.022,GO(),rot=(.3,.8,0),seg=16);b.ball((.15,.0,1.0),.042,mt('#fff4f8',.15,.2,0,.8),seg=10)
    b.tube([(0,.0,.96),(-.02,-.02,1.06),(-.075,-.05,1.12)],.03,m,[1,.8,.15]);b.ball((-.09,-.055,1.115),.034,mt('#6ad8ff',.05,.5,0,.9),(1,1,1.2),seg=10)
def t_ruri2(P):
    b=P(2);sh=mt('#fff0d8',.3,.08);g=GO()
    for i in range(5):a=pi/2+(i-2)*.42;b.tube([(-.17,-.2,.86),(-.17+.05*math.cos(a),-.215,.86+.05*math.sin(a)),(-.17+.095*math.cos(a),-.2,.86+.1*math.sin(a))],.026,sh if i%2==0 else mt('#ffc8d8',.3,.08),[.5,1.05,.8])
    b.ball((-.17,-.232,.855),.026,mt('#fff8fa',.1,.3,0,.8),seg=8)
def t_ruri3(P):
    b=P(2);g=GO();t_ruri2(P);b.tor((0,.02,.9),.292,.02,g,rot=(-.16,0,0),sc=(1,.98,1),seg=30)
    for i in range(5):a=-pi/2+(i-2)*.36;z=(.2,.14,.1)[abs(i-2)];q=(.296*math.cos(a),.02+.3*math.sin(a),.955-.0*z);b.ball((q[0],q[1],q[2]),.036 if i==2 else .027,mt('#3ad0ff',.05,.7,0,.9),(1,.7,1),seg=10);b.cyl((q[0],q[1],q[2]+z*.45),.026 if i==2 else .018,z*.7,mt('#8ae8ff',.05,.6,0,.9),r2=0,seg=8,bev=0)
def wand(P,big):
    b=P(6);g=GO();pole(b,mt('#e8f4ff',.3,.03),.04,.66,.016);b.ball((WX,WY,.04),.028,mt('#3a78f0',.2),seg=8);[b.tor((WX,WY,z),.024,.01,g,seg=12) for z in(.17,.34)];R=.105 if not big else .14;z=.68+R
    b.tor((WX,WY,z),R,.02,g,rot=F,seg=26);b.ball((WX,WY,z),R*.82,mt('#9ae8ff',.03,.35,0,1),seg=16);b.ball((WX-R*.3,WY-R*.7,z+R*.35),R*.2,mt('#ffffff',.05,1.0),seg=8)
    for s in(-1,1):place(b,FIN,(WX+s*R*.9,WY,z-.02),.55 if s>0 else pi-.55,.13 if not big else .2,mt('#3a78f0',.3,.15),.022,0,1.1,.005)
    if big:b.ball((WX,WY,z+R+.035),.032,mt('#3ad0ff',.05,.7),seg=8);b.cyl((WX,WY,z+R+.085),.022,.07,mt('#3ad0ff',.05,.7),r2=0,seg=8,bev=0);[b.ball((WX+x,WY-.05,z+q),r,mt('#c8f4ff',.03,.4,0,1),seg=8) for x,q,r in((.2,.12,.03),(-.2,.06,.024),(.17,-.16,.02))]
def b_ruri2(P):
    b=P(1);m=mt(MB,.4,.03);a=mt(AQ,.3,.15)
    for s in(-1,1):b.flat([(0,0),(.09,.075),(.17,.07),(.18,-.02),(.12,-.075),(.03,-.04)] if s>0 else [(0,0),(-.09,.075),(-.17,.07),(-.18,-.02),(-.12,-.075),(-.03,-.04)],0,.05,m,rot=F,loc=(0,.235,.36),bev=.014)
    b.ball((0,.245,.355),.04,mt('#ffd84a',.15,.3),seg=10);c=P(9)
    for s in(-1,1):c.tube([(s*.02,.24,.34),(s*.07,.3,.24),(s*.1,.34,.12),(s*.15,.36,.07)],.04,a,[.8,1.2,1,.2])
def b_ruri3(P):
    b_ruri2(P);b=P(12) # 몸을 도는 물줄기
    for q in(0,pi):b.tube([(.46*math.cos(t+q),.46*math.sin(t+q),.2+.2*(t/2.4)) for t in np.linspace(0,2.4,9)],.026,mt('#7adcff',.05,.45,0,.9),[.1,.6,1,1.15,1.2,1.1,.9,.6,.1])
    for i in range(3):a=i*2.1+.4;b.ball((.5*math.cos(a),.5*math.sin(a),.52+.07*i),.036,mt('#c8f4ff',.03,.4,0,1),seg=8)
RU={'o_ruri':o_ruri,'h_ruri':h_ruri,'t_ruri2':t_ruri2,'t_ruri3':t_ruri3,'w_ruri1':lambda P:wand(P,0),'w_ruri3':lambda P:wand(P,1),'b_ruri2':b_ruri2,'b_ruri3':b_ruri3}
# ── 탑 진화: 별이 오를 때마다 더해진다 ──
def tv(t):
    def f(P):
        b=P(1);g=GO();k=mt(KEY,.12,.8);w=mt('#fff6e4',.45)
        b.cyl((0,0,.09),.8,.16,w,r2=.77,seg=30,bev=.03);b.tor((0,0,.17),.76,.045,g,seg=36);[b.ball((.8*math.cos(a),.8*math.sin(a),.11),.065,k,(1,1,.9),seg=10) for a in np.linspace(0,2*pi,9)[:-1]]
        if t>2:
            for i in range(4):
                a=pi/4+i*pi/2;x,y=.72*math.cos(a),.72*math.sin(a);b.cyl((x,y,.42),.075,.55,w,r2=.06,seg=12,bev=.012);b.tor((x,y,.69),.075,.022,g,seg=14);b.ball((x,y,.79),.085,k,seg=12);b.cyl((x,y,.91),.03,.1,g,r2=0,seg=8,bev=0)
            b.tube([(.72*math.cos(a),.72*math.sin(a),.6-.13*abs(math.sin(2*(a-pi/4)))) for a in np.linspace(0,2*pi,17)[:-1]],.022,g,closed=True)
        if t>3:
            c=P(12);c.tor((0,0,1.06),.86,.024,g,rot=(.1,0,0),seg=40)
            for i in range(6):a=i*pi/3;x,y=.86*math.cos(a),.86*math.sin(a);cr(c,(x,y,.93),.055,.3,k)
        if t>4:
            for s in(-1,1):
                for i in range(5):
                    a=1.15-.36*i;place(b,FEA,(s*(.42+.03*i),.22+.03*i,1.05-.06*i),a if s>0 else pi-a,.95-.1*i,mt('#fff2c8',.3,.35),.045,s*.35,1.25,.012);place(b,FEA,(s*(.46+.03*i),.215+.03*i,1.07-.06*i),a if s>0 else pi-a,.6-.07*i,k,.075,s*.35,.75,.008)
            b.tor((0,.16,1.95),.62,.035,g,rot=F,seg=44)
            for i in range(9):a=-.25+i*(pi+.5)/8;l=.34 if i%2==0 else .2;b.cyl(((.64+l/2)*math.cos(a),.16,1.95+(.64+l/2)*math.sin(a)),.055,l,g if i%2 else k,r2=0,rot=(0,pi/2-a,0),seg=8,bev=0)
    return f
TV={f'tv{t}':tv(t) for t in(2,3,4,5)}
