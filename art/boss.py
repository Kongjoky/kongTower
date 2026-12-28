import base
base.MIN,base.BR,base.RU=8,1,5
from base import *
G='#ffc83a'
def eyes(b,x,y,z,r,c='#241433',ang=0,white=True,brow=None):
    for s in(-1,1):
        if white:b.ball((s*x,y,z),r,mat('#ffffff',.25),(1,.55,1.15),seg=14)
        b.ball((s*x*.92,y-r*.42,z-.01),r*.62,mat(c,.15),(1,.45,1.2),seg=12);b.ball((s*x*.92+r*.18,y-r*.68,z+r*.28),r*.2,mat('#ffffff',.2,.8),seg=8)
        if brow:b.tube([(s*(x+r*1.1),y-r*.35,z+r*1.75),(s*(x-r*.95),y-r*.6,z+r*1.05)],r*.24,mat(brow,.6))
def crown(b,z,r,c=G,gem=('#ff5a8a','#5ad8ff','#8af07a'),y=0,n=7,h=.2):
    b.cyl((0,y,z),r,.12,mat(c,.25,metal=.3),seg=20,bev=.015)
    for i in range(n):a=i*2*pi/n-pi/2;b.cyl((r*.92*math.cos(a),y+r*.92*math.sin(a),z+.05+h/2),.075,h,mat(c,.25,metal=.3),r2=0,seg=8,bev=0);b.ball((r*.95*math.cos(a),y+r*.95*math.sin(a),z+.07+h),.04,mat(gem[i%3],.2,.3),seg=8)
def cookie(P):
    C=mat('#d99a54',.7);D=mat('#5a2e1c',.35);W='#fff6f0'
    b=P(1);b.cyl((0,0,.78),.56,.3,C,rot=(pi/2,0,0),seg=36,bev=.09)
    for x,z in((-.38,1.02),(.4,.98),(-.42,.62),(.36,.52),(.02,.32),(.06,1.2),(-.16,.42)):b.ball((x,-.15,z),.075,D,(1,.6,1),seg=10)
    for i in range(10):a=i*2.4;b.ball((.42*math.cos(a)*((i%3+1)/3),.16,.78+.42*math.sin(a)*((i%3+1)/3)),.06,D,(1,.5,1),seg=8)
    eyes(b,.19,-.17,.86,.125,brow='#5a2e1c');b.flat([(-.2,.05),(-.1,.02),(0,.01),(.1,.02),(.2,.05),(.13,-.09),(0,-.13),(-.13,-.09)],0,.04,mat('#5a1c24',.5),rot=(pi/2,0,0),loc=(0,-.17,.62))
    for x in(-.09,.03,.12):b.cube((x,-.2,.645),(.055,.03,.05),W,bev=.008)
    for s in(-1,1):b.ball((s*.36,-.15,.74),.07,mat('#ff8a9a',.5),(1,.35,.7),seg=10)
    m=mat('#ff7ab8',.25,coat=.5);b.tor((0,0,1.28),.26,.09,m,sc=(1,.62,1),seg=24);b.ball((0,0,1.29),.27,m,(1,.62,.5),seg=20)
    for x,l in((-.24,.16),(-.08,.1),(.1,.18),(.25,.1)):b.ball((x,-.15,1.24-l*.3),.055,m,(1,.7,1.7),seg=10)
    crown(b,1.36,.2)
    for s,k in((-1,4),(1,5)):
        b=P(k);b.tube([(s*.52,0,.8),(s*.72,-.05,.72),(s*.8,-.2,.6)],.065,W)
        for t,x,z,y in((0,.6,.78,-.01),(1,.71,.72,-.05),(2,.78,.65,-.14)):b.tor((s*x,y,z),.055,.022,mat('#ff3a5a',.3),rot=(0,s*(1.0+.4*t),0),seg=12)
        b.ball((s*.81,-.26,.56),.12,W,seg=14)
    b=P(5);b.tube([(.81,-.3,.2),(.81,-.3,1.15)],.028,W);b.cyl((.81,-.3,1.3),.2,.09,mat('#5ac8ff',.3),rot=(pi/2,0,0),seg=24,bev=.03);pts=[(.81+.17*t/22*math.cos(t/22*12.5),-.35,1.3+.17*t/22*math.sin(t/22*12.5)) for t in range(3,23)];b.tube(pts,.018,'#ffffff')
    for s,k in((1,7),(-1,8)):b=P(k);b.cyl((s*.2,0,.2),.085,.24,D,seg=14,bev=.02);b.ball((s*.2,-.07,.08),.14,mat('#7a4428',.35),(1,1.35,.65),seg=14)
    return {1:(0,0,.1),4:(-.52,0,.8),5:(.52,0,.8),7:(.2,0,.3),8:(-.2,0,.3)}
def rex(P):
    m=mat('#4fbf6a',.5);d=mat('#2f8f50',.5);c=mat('#ffe9b0',.55);W=mat('#fffaf0',.3)
    b=P(1);b.ball((0,.05,.56),.42,m,(1,.95,1.05),seg=22);b.ball((0,-.1,.52),.36,c,(.85,.9,1),seg=18)
    for i in range(4):b.cyl((0,.42-.02*i-.05*(i-1)**2*.4,.36+.2*i),.09,.2,mat('#ff9a3a',.45),r2=.0,rot=(-1.25+.25*i,0,0),seg=8,bev=0)
    b.tor((0,-.02,.86),.27,.07,mat('#ff4a5a',.6),seg=20);b.ball((0,-.32,.8),.09,mat('#ff4a5a',.6),(1.4,.6,1),seg=10)
    b=P(2);b.ball((0,0,1.12),.37,m,(1.05,1,.92),seg=22);b.ball((0,-.34,1.04),.29,m,(1.08,1.1,.72),seg=20);b.ball((0,-.3,.93),.27,c,(1.02,1.05,.5),seg=18)
    b.tube([(-.27,-.44,.97),(-.12,-.61,.98),(.12,-.61,.98),(.27,-.44,.97)],.02,'#5a1c24')
    for i in range(6):a=-1.05+i*.42;b.cyl((.28*math.sin(a),-.33-.3*math.cos(a),.935),.036,.1,W,r2=0,rot=(pi,0,0),seg=6,bev=0)
    for s in(-1,1):b.ball((s*.09,-.62,1.13),.026,'#1f5a34',seg=8);b.ball((s*.33,-.32,1.03),.06,mat('#ff9aa0',.5),(.5,1,.7),seg=8)
    eyes(b,.19,-.23,1.33,.12,brow='#1f5a34')
    for i in range(3):b.cyl((0,.16+.13*i,1.44-.1*i),.075,.17,mat('#ff9a3a',.45),r2=0,rot=(-.4-.4*i,0,0),seg=8,bev=0)
    b.cyl((0,.02,1.5),.25,.1,mat('#2a3a8a',.4),seg=20,bev=.02);b.ball((0,.02,1.55),.3,mat('#2a3a8a',.4),(1,1,.38),seg=18);b.cyl((0,-.2,1.47),.22,.03,mat('#141c40',.25),seg=18,bev=0);b.flat(star(.09,.5),0,.03,mat(G,.3,.3),rot=(pi/2-.2,0,0),loc=(0,-.24,1.56))
    for s,k in((-1,4),(1,5)):
        b=P(k);b.tube([(s*.36,-.18,.72),(s*.46,-.34,.66),(s*.4,-.46,.68)],.065,m,[1.2,1,.9]);[b.cyl((s*(.36+.05*j),-.53,.7),.022,.08,W,r2=0,rot=(pi/2,0,0),seg=6,bev=0) for j in range(3)]
    for s,k in((1,7),(-1,8)):
        b=P(k);b.ball((s*.28,.05,.34),.21,m,(.9,1.1,1.15),seg=16);b.ball((s*.3,-.08,.09),.17,d,(1,1.45,.6),seg=14);[b.cyl((s*.3+j*.09,-.32,.07),.04,.1,W,r2=0,rot=(pi/2,0,0),seg=6,bev=0) for j in(-1,0,1)]
    b=P(9);b.tube([(0,.32,.45),(0,.62,.34),(.05,.92,.3),(.12,1.18,.42)],.2,m,[1.25,.9,.55,.15])
    for i in range(3):b.cyl((.02*i,.6+.18*i,.52-.03*i),.055,.13,mat('#ff9a3a',.45),r2=0,seg=6,bev=0)
    return {1:(0,0,.15),2:(0,-.02,.85),4:(-.36,-.18,.72),5:(.36,-.18,.72),7:(.28,0,.45),8:(-.28,0,.45),9:(0,.32,.5)}
def pumpkin(P):
    o=mat('#ff8a2a',.4);g=mat('#ffd83a',.4,.9);p=mat('#5a2fa0',.55);k=mat('#241440',.5);W=mat('#ffffff',.4)
    b=P(1);b.cyl((0,0,.42),.36,.56,p,r2=.2,seg=22,bev=.05);b.cyl((0,-.03,.45),.2,.5,mat('#fff2e0',.5),r2=.13,seg=16,bev=0);[b.ball((0,-.27+.09*i*.6,.3+.13*i),.03,mat(G,.3,.2),seg=8) for i in range(3)]
    for s in(-1,1):b.cyl((s*.1,-.17,.7),.09,.17,mat('#ff3a6a',.4),r2=.02,rot=(0,s*-pi/2,0),seg=10,bev=0)
    b.ball((0,-.2,.7),.045,mat('#ff3a6a',.4),seg=8)
    b=P(2)
    for i in range(10):a=i*2*pi/10;b.ball((.22*math.cos(a),.2*math.sin(a),1.02),.3,o,(.75,.75,1),seg=14)
    for s in(-1,1):b.flat([(-.12,-.02),(.1,.07),(.12,-.05),(0,-.09)] if s>0 else [(.12,-.02),(-.1,.07),(-.12,-.05),(0,-.09)],0,.05,g,rot=(pi/2,0,s*.38),loc=(s*.17,-.41,1.1),bev=.01)
    b.flat([(-.03,0),(.03,0),(0,.05)],0,.05,g,rot=(pi/2,0,0),loc=(0,-.44,.98),bev=.005)
    b.flat([(-.26,.06),(-.17,.0),(-.13,.04),(-.05,-.02),(0,.03),(.05,-.02),(.13,.04),(.17,0),(.26,.06),(.17,-.08),(.1,-.12),(.05,-.07),(0,-.13),(-.05,-.07),(-.1,-.12),(-.17,-.08)],0,.05,g,rot=(pi/2,0,0),loc=(0,-.435,.9),bev=.005)
    b.cyl((0,0,1.3),.38,.05,k,seg=26,bev=.015);b.cyl((0.02,0,1.53),.21,.44,k,r2=.26,rot=(0,.08,0),seg=22,bev=.02);b.cyl((0,0,1.37),.225,.09,mat('#ff3a6a',.4),seg=22,bev=0);b.flat(star(.09,.5),0,.03,mat(G,.3,.4),rot=(pi/2,0,0),loc=(.12,-.23,1.38));b.tube([(.24,-.02,1.3),(.4,-.02,1.45),(.42,.02,1.56)],.025,'#4a9a3a')
    for s,q in((-1,4),(1,5)):b=P(q);b.tube([(s*.22,0,.62),(s*.42,-.06,.55),(s*.52,-.22,.6)],.075,p,[1,1,1.1]);b.ball((s*.54,-.3,.62),.1,W,seg=12);b.tor((s*.52,-.23,.6),.085,.025,mat(G,.3,metal=.3),rot=(1.2,0,s*.3),seg=12)
    b=P(5);b.tube([(.54,-.32,.42),(.6,-.36,1.0)],.024,k);b.ball((.605,-.365,1.04),.03,W,seg=8);b.flat(star(.12,.5),0,.04,mat('#ffe76a',.3,1.1),rot=(pi/2,0,0),loc=(.61,-.37,1.14))
    b=P(9)
    me=bpy.data.meshes.new('cape');V=[];F=[];n=14;h=7
    for j in range(h+1):
        t=j/h
        for i in range(n+1):a=-.45+(pi+.9)*i/n;r=.2+.42*t+.03*math.sin(i*2.6)*t;V.append((r*math.cos(a)*1.05,.03+r*math.sin(a)*.8,.74-.66*t+.05*(i%2)*(j==h)))
    F=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(h) for i in range(n)];me.from_pydata(V,[],F);ob=bpy.data.objects.new('cape',me);bpy.context.collection.objects.link(ob);q=ob.modifiers.new('s','SOLIDIFY');q.thickness=.035;b.add(ob,mat('#a02a6a',.6))
    b.tube([(-.3,0,.78),(-.2,.16,.9),(.2,.16,.9),(.3,0,.78)],.05,mat('#a02a6a',.6))
    for s,q in((1,7),(-1,8)):b=P(q);b.cyl((s*.12,0,.13),.07,.2,k,seg=12,bev=0);b.ball((s*.13,-.07,.06),.11,k,(1,1.5,.6),seg=12);b.cyl((s*.13,-.24,.09),.035,.1,k,r2=.01,rot=(1.0,0,0),seg=8,bev=0)
    return {1:(0,0,.1),2:(0,0,.76),4:(-.22,0,.62),5:(.22,0,.62),7:(.12,0,.22),8:(-.12,0,.22),9:(0,.1,.74)}
def hole(P):
    k=mat('#1c1240',.3);v=mat('#6a3af0',.4,.35);c=mat('#5ae8ff',.3,1.0);pk=mat('#ff6ad8',.3,.8)
    b=P(1);b.ball((0,0,.72),.5,k,seg=28)
    for i,(q,r) in enumerate(((v,.47),(mat('#3a24a0',.4,.1),.44))):b.tor((0,.06+.06*i,.72),r,.09,q,rot=(pi/2,0,0),seg=30)
    for s in(-1,1):b.ball((s*.18,-.43,.8),.12,mat('#eafcff',.2,.6),(1,.45,1.25),seg=14);b.ball((s*.165,-.485,.79),.065,mat('#1c1240',.2),(1,.5,1.3),seg=10);b.ball((s*.19,-.515,.84),.022,mat('#ffffff',.2,1),seg=6);b.tube([(s*.33,-.37,1.0),(s*.08,-.47,.93)],.03,v)
    b.flat([(-.17,.06),(-.08,.02),(0,.01),(.08,.02),(.17,.06),(.1,-.06),(0,-.09),(-.1,-.06)],0,.04,pk,rot=(pi/2-.15,0,0),loc=(0,-.485,.57),bev=.008)
    for i in range(13):
        a=i*2*pi/13;b.tube([(.3*math.cos(a),.3*math.sin(a),.32),(.42*math.cos(a+.25),.42*math.sin(a+.25),.14),(.34*math.cos(a+.6),.34*math.sin(a+.6),.0)],.085,[v,k][i%2],[1.2,.9,.2])
    crown(b,1.21,.24,gem=('#5ae8ff','#ff6ad8','#ffffff'),n=6,h=.26)
    for i in range(9):a=i*2.4;h=-.5+i*.12;r=math.sqrt(max(0,1-h*h))*.5;y=r*math.sin(a);b.ball((r*math.cos(a),abs(y),.72+h*.5),.028,mat('#ffffff',.3,1),seg=6)
    b=P(12);b.tor((0,0,.42),.86,.075,c,sc=(1,1,.28),seg=44);b.tor((0,0,.42),.99,.045,pk,sc=(1,1,.3),seg=44);b.tor((0,0,.42),.76,.03,mat('#ffe76a',.3,1),sc=(1,1,.3),seg=40)
    for i in range(5):a=i*2*pi/5;b.flat(star(.09,.5),0,.04,mat('#ffe04a',.3,1),rot=(pi/2,0,a),loc=(1.0*math.cos(a),1.0*math.sin(a),.5))
    for s,q in((-1,4),(1,5)):
        b=P(q);b.ball((s*.72,-.3,.55),.12,v,seg=14)
        for j in range(3):b.ball((s*(.66+.07*j),-.42,.56+.05*(j%2)),.048,v,(1,1.5,1),seg=8)
        b.tor((s*.7,-.22,.55),.1,.03,mat(G,.3,metal=.3),rot=(1.3,0,0),seg=14)
    return {1:(0,0,.2),4:(-.6,-.2,.6),5:(.6,-.2,.6),12:(0,0,.42)}
BOSS={'boss13':cookie,'boss14':rex,'boss15':pumpkin,'boss16':hole}
def matof(m):
    p=m.node_tree.nodes['Principled BSDF'];c=p.inputs['Base Color'].default_value;sr=[(12.92*x if x<=.0031308 else 1.055*x**(1/2.4)-.055) for x in c[:3]];return [round(x*255) for x in sr],[round(min(1,p.inputs['Emission Strength'].default_value*.35)*255),round(max(.25,p.inputs['Roughness'].default_value)*255),round(p.inputs['Metallic'].default_value*255),255]
def build(name):
    parts=[]
    def P(k): b=B();parts.append((k,b));return b
    piv=BOSS[name](P);bpy.context.view_layer.update();return parts,piv
def export(name,parts,piv):
    dg=bpy.context.evaluated_depsgraph_get();V=[];I=[];idx={}
    for k,b in parts:
        for o in b.o:
            e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();M=o.matrix_world;N=M.to_3x3().inverted().transposed();col,mm=matof(o.data.materials[0]);cn=me.corner_normals;flip=M.determinant()<0
            pos=[M@v.co for v in me.vertices]
            for t in me.loop_triangles:
                q=[]
                for l in t.loops:
                    p=pos[me.loops[l].vertex_index];n=(N@cn[l].vector).normalized();key=(round(p.x,3),round(p.y,3),round(p.z,3),round(n.x,1),round(n.y,1),round(n.z,1),tuple(col),k)
                    if key not in idx:idx[key]=len(V);V.append((p.x,p.z,-p.y,n.x,n.z,-n.y,*col,*mm,k))
                    q.append(idx[key])
                if len(set(q))==3:I+=q if not flip else q[::-1]
            e.to_mesh_clear()
    V=np.array(V,float);n=len(V);P=V[:,:3];s=float(abs(P).max());N=V[:,3:6];N=N/np.maximum(1e-6,abs(N).sum(1,keepdims=True));x,y,z=N.T;neg=z<0
    ox=np.where(neg,(1-abs(y))*np.where(x>=0,1,-1),x);oy=np.where(neg,(1-abs(x))*np.where(y>=0,1,-1),y)
    out=np.round(P/s*32767).astype('<i2').T.tobytes()+np.round(np.stack([ox,oy])*127).astype('i1').tobytes()+V[:,6:9].astype('u1').T.tobytes()+V[:,9:13].astype('u1').T.tobytes()+np.stack([V[:,13],V[:,13]]).astype('u1').tobytes()+np.zeros(n,'u1').tobytes()+np.array(I,'<u2').tobytes()
    if len(out)%2:out+=b'\0'
    assert n<65000;print(name,'verts',n,'tris',len(I)//3,'h',P[:,1].max())
    return out,dict(n=n,t=len(I)//3,s=round(s,5),raw=1,h=round(float(P[:,1].max()),3),p={str(k):[round(a,3),round(c,3),round(-b,3)] for k,(a,b,c) in piv.items()})
def cam(z,scale,res,el=.14,yaw=0):
    s=setup(res,res,48);s.render.film_transparent=True;s.cycles.max_bounces=5;c=s.camera;c.data.type='ORTHO';c.data.ortho_scale=scale;d=Vector((math.sin(yaw)*math.cos(el),-math.cos(yaw)*math.cos(el),math.sin(el)));c.location=Vector((0,0,z))+d*8;c.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();return s
if __name__=='__main__':
    blob=b'';M={}
    for name in BOSS:
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();parts,piv=build(name);o,m=export(name,parts,piv);m['o']=len(blob);blob+=o;M[name]=m
        light('#fff2e0',3.0,'#dcd8ff',.75);w,z,yw={'boss13':(2.12,.8,-.2),'boss14':(1.86,.82,-.25),'boss15':(1.98,.88,-.22),'boss16':(2.3,.78,-.15)}[name];s=cam(z,w,300,yaw=yw);s.render.filepath=f'/home/claude/art/f_{name}.png';bpy.ops.render.render(write_still=True)
    json.dump(dict(models=M,z=base64.b64encode(zlib.compress(blob,9)).decode()),open('/home/claude/art/new.json','w'),separators=(',',':'));print(len(blob),len(open('/home/claude/art/new.json').read()))

    # 유물 그림
    def jar(b):
        b.cyl((0,0,.5),.45,.85,mat('#d8f4ff',.05,0,0,0,.5,.32),seg=32,bev=.12);b.cyl((0,0,1.0),.36,.16,mat('#ff7ab8',.35),seg=28);r=random.Random(3)
        for i in range(46):b.flat(star(.1,.55),0,.09,mat(r.choice(['#ff6a9a','#ffd84a','#5ad0ff','#8af07a','#c08aff']),.3,.15),rot=(r.uniform(0,3),r.uniform(0,3),0),loc=(r.uniform(-.27,.27),r.uniform(-.27,.27),r.uniform(.14,.72)))
        b.flat(star(.17,.5),0,.05,mat(G,.3,.3),rot=(pi/2,0,0),loc=(0,-.47,.5))
    def degg(b):
        b.ball((0,0,.6),.46,mat('#fff0c8',.35),(1,1,1.25),seg=36)
        for i in range(12):a=i*2.4;h=-1+2*(i+.5)/12;r=math.sqrt(1-h*h)*.445;b.ball((r*math.cos(a),r*math.sin(a),.6+h*.55),.1,mat('#4fbf6a',.35),seg=14)
        for i in range(9):a=i*2*pi/9;b.tube([(.5*math.cos(a),.5*math.sin(a),.08),(.55*math.cos(a+.4),.55*math.sin(a+.4),.16),(.5*math.cos(a+.9),.5*math.sin(a+.9),.07)],.07,mat('#c89a5a',.7))
    def ball3(b):
        for c,x,y,z in(('#ff4a6a',0,-.1,1.0),('#ffc83a',-.32,.05,.82),('#5ad0ff',.33,0,.84)):b.ball((x,y,z),.29,mat(c,.12,.1,coat=.7),(1,1,1.16),seg=28);b.cyl((x,y,z-.36),.05,.07,mat(c,.2),r2=.02,seg=10,bev=0);b.tube([(x,y,z-.36),(x*.4,y*.4,.35),(0,0,.12)],.014,'#fff6e0')
        b.tube([(0,0,.14),(-.16,-.02,.2),(-.2,0,.08),(0,0,.13)],.035,mat('#ff7ab8',.4));b.tube([(0,0,.14),(.16,-.02,.2),(.2,0,.08),(0,0,.13)],.035,mat('#ff7ab8',.4))
    def comp(b):
        R=(pi/2,0,0);b.cyl((0,0,.62),.52,.16,mat(G,.25,metal=.35),rot=R,seg=44,bev=.05);b.cyl((0,-.08,.62),.42,.05,mat('#2a1c70',.2,.12),rot=R,seg=40,bev=.01);b.tor((0,0,1.2),.09,.03,mat(G,.25,metal=.35),rot=R)
        r=random.Random(4)
        for i in range(16):a=r.uniform(0,6.3);q=r.uniform(.12,.37);b.ball((q*math.cos(a),-.115,.62+q*math.sin(a)),r.uniform(.012,.024),mat('#ffffff',.3,1.2),seg=8)
        b.flat([(-.075,0),(0,-.06),(.075,0),(0,.36)],0,.03,mat('#ff6ab8',.3,.4),rot=(pi/2,.5,0),loc=(0,-.14,.62));b.flat([(-.075,0),(0,.06),(.075,0),(0,-.36)],0,.03,mat('#8ae8ff',.3,.4),rot=(pi/2,.5,0),loc=(0,-.14,.62));b.ball((0,-.16,.62),.05,mat(G,.2),seg=14)
    for i,(f,z,w) in enumerate(((jar,.56,1.3),(degg,.6,1.42),(ball3,.72,1.6),(comp,.66,1.32))):
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();b=B();f(b);light('#fff2e0',3.0,'#dcd8ff',.8);s=cam(z,w,176,yaw=-.25);s.render.filepath=f'/home/claude/art/r_{12+i}.png';bpy.ops.render.render(write_still=True)
