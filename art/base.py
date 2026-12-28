import bpy,json,zlib,base64,math,random,bmesh,sys,numpy as np
from mathutils import Vector,Matrix
from shapely.geometry import LineString,Polygon,box
from shapely.ops import unary_union
D='/home/claude/kongtower/data/'
pi=math.pi;MIN,BR,RU=12,4,10
def hx(c,a=1):
    c=c.lstrip('#');v=[int(c[i:i+2],16)/255 for i in(0,2,4)];return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in v)+(a,)
MC={}
def mat(c,rough=.45,emit=0,metal=0,noise=0,coat=.15,alpha=1):
    k=(c,rough,emit,metal,noise,coat,alpha)
    if k in MC:return MC[k]
    m=bpy.data.materials.new(c);m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;p=N['Principled BSDF'];p.inputs['Base Color'].default_value=hx(c);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;p.inputs['Coat Weight'].default_value=coat;p.inputs['Alpha'].default_value=alpha
    if emit:p.inputs['Emission Color'].default_value=hx(c);p.inputs['Emission Strength'].default_value=emit
    if noise:
        t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=1.1;t.inputs['Detail'].default_value=5;g=N.new('ShaderNodeNewGeometry');L.new(g.outputs['Position'],t.inputs['Vector']);h=N.new('ShaderNodeHueSaturation');h.inputs['Color'].default_value=hx(c);r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;r.inputs[3].default_value=1-noise;r.inputs[4].default_value=1+noise;L.new(t.outputs[0],r.inputs[0]);L.new(r.outputs[0],h.inputs['Value']);L.new(h.outputs[0],p.inputs['Base Color'])
    MC[k]=m;return m
def M_(c): return mat(c) if isinstance(c,str) else c
class B:
    """작은 조각들을 모아 물건 하나를 만든다"""
    def __init__(s): s.o=[]
    def add(s,o,c,smooth=True):
        o.data.materials.append(M_(c))
        if smooth and o.type=='MESH':o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
        s.o.append(o);return o
    def ball(s,p,r,c,sc=(1,1,1),seg=24,rot=(0,0,0)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=p,rotation=rot);o=bpy.context.object;o.scale=sc;return s.add(o,c)
    def cyl(s,p,r,h,c,r2=None,seg=28,rot=(0,0,0),bev=.03):
        bpy.ops.mesh.primitive_cone_add(vertices=seg,radius1=r,radius2=r if r2 is None else r2,depth=h,location=p,rotation=rot);o=bpy.context.object
        if bev:
            m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=2;m.limit_method='ANGLE'
        s.add(o,c);sm=o.modifiers.new('n','WEIGHTED_NORMAL');return o
    def cube(s,p,sz,c,rot=(0,0,0),bev=.05):
        bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot);o=bpy.context.object;o.scale=sz;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=3;s.add(o,c);o.modifiers.new('n','WEIGHTED_NORMAL');return o
    def tor(s,p,R,r,c,rot=(0,0,0),sc=(1,1,1),seg=36):
        bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=seg,minor_segments=MIN,location=p,rotation=rot);o=bpy.context.object;o.scale=sc;return s.add(o,c)
    def tube(s,pts,r,c,rs=None,closed=False):
        cu=bpy.data.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=BR;cu.resolution_u=RU;cu.use_fill_caps=True;q=cu.splines.new('BEZIER');q.bezier_points.add(len(pts)-1);q.use_cyclic_u=closed
        for i,p in enumerate(pts):
            b=q.bezier_points[i];b.co=p;b.handle_left_type=b.handle_right_type='AUTO';b.radius=rs[i] if rs else 1
        o=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(o);return s.add(o,c,False)
    def flat(s,pts,z,h,c,rot=None,loc=(0,0,0),bev=.02):
        """2차원 모양을 두껍게"""
        cu=bpy.data.curves.new('f','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=h/2;cu.bevel_depth=bev;cu.bevel_resolution=2
        for ring in (pts if isinstance(pts[0][0],(list,tuple)) else [pts]):
            q=cu.splines.new('POLY');q.points.add(len(ring)-1);q.use_cyclic_u=True
            for i,p in enumerate(ring):q.points[i].co=(p[0],p[1],0,1)
        o=bpy.data.objects.new('f',cu);o.location=(loc[0],loc[1],loc[2]+z);o.rotation_euler=rot or (0,0,0);bpy.context.collection.objects.link(o);return s.add(o,c,False)
    def done(s,name='x'):
        dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new(name);bm=bmesh.new();mats=[]
        for o in s.o:
            e=o.evaluated_get(dg);t=bpy.data.meshes.new_from_object(e);t.transform(o.matrix_world);m=o.data.materials[0]
            if m not in mats:mats.append(m)
            k=mats.index(m);n0=len(bm.faces);bm.from_mesh(t);bm.faces.ensure_lookup_table()
            for f in bm.faces[n0:]:f.material_index=k
            bpy.data.meshes.remove(t)
        bm.to_mesh(me);bm.free()
        for m in mats:me.materials.append(m)
        for o in s.o:bpy.data.objects.remove(o)
        s.o=[];return me
def star(r,k=.45,n=5,a=pi/2): return [((r if i%2==0 else r*k)*math.cos(a+i*pi/n),(r if i%2==0 else r*k)*math.sin(a+i*pi/n)) for i in range(2*n)]
def inst(me,x,y,z=0,s=1,rz=0,rx=0,ry=0):
    o=bpy.data.objects.new(me.name,me);o.location=(x,y,z);o.scale=(s,)*3 if not isinstance(s,tuple) else s;o.rotation_euler=(rx,ry,rz);bpy.context.collection.objects.link(o);return o
_P=json.load(open(D+'models.json'));_B=zlib.decompress(base64.b64decode(_P['z']))
def prop(i,colf):
    """게임에 든 성문(2), 등대(3) 모양에 색을 입힌다"""
    m=_P['props'][i];P=np.frombuffer(_B,'<i2',m['n']*3,m['o']).reshape(-1,3)/32767*m['s'];I=np.frombuffer(_B,'<u2',m['t']*3,m['o']+m['n']*6).reshape(-1,3)
    V=np.stack([P[:,0],-P[:,2],P[:,1]],1);me=bpy.data.meshes.new('p%d'%i);me.from_pydata(V.tolist(),[],I.tolist());cs=[]
    for f in me.polygons:
        c=colf(*f.center)
        if c not in cs:cs.append(c);me.materials.append(M_(c))
        f.material_index=cs.index(c);f.use_smooth=False
    return me
FOV=2*math.atan(9/24);PITCH=52*pi/180
def setup(W,H,spp):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=spp;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.04;s.cycles.use_denoising=True;s.cycles.max_bounces=3;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=2;s.render.resolution_x=W;s.render.resolution_y=H;s.view_settings.view_transform='Standard';s.render.use_persistent_data=True
    c=bpy.data.cameras.new('c');c.sensor_fit='VERTICAL';c.angle=FOV;o=bpy.data.objects.new('c',c);o.location=(0,-math.cos(PITCH)*24,math.sin(PITCH)*24);o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);s.camera=o;return s
def light(sun,si,sky,ss,size=.12):
    l=bpy.data.lights.new('s','SUN');l.energy=si;l.color=hx(sun)[:3];l.angle=size;o=bpy.data.objects.new('s',l);o.rotation_euler=(-Vector((-5,-4.5,9))).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o)
    w=bpy.data.worlds.new('w');w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=hx(sky);b.inputs[1].default_value=ss;bpy.context.scene.world=w
def rings(g):
    out=[]
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        out.append(list(p.exterior.coords)[:-1]);out+= [list(r.coords)[:-1] for r in p.interiors]
    return out
def board(E,th):
    """칸, 길, 장치, 성문, 등대. E: 편 자료 (cols, rows, paths, blocked, tiles, pads)"""
    rnd=random.Random(E['id']);cx,cz=(E['cols']-1)/2,(E['rows']-1)/2;wx=lambda x:x-cx;wy=lambda z:-(z-cz);keep=[]
    on=set();lines=[]
    for P in E['paths']:
        for (a,b),(c,d) in zip(P,P[1:]):
            n=max(abs(c-a),abs(d-b));on|={(a+(c-a)//n*i,b+(d-b)//n*i) for i in range(n+1)}
        q=[(wx(x),wy(z)) for x,z in P];r=[q[0]]
        for a,b,c in zip(q,q[1:],q[2:]):
            u=Vector((a[0]-b[0],a[1]-b[1])).normalized();v=Vector((c[0]-b[0],c[1]-b[1])).normalized()
            for t in np.linspace(0,1,7):
                A=Vector(b)+u*.42;C=Vector(b)+v*.42;r.append(tuple((1-t)**2*A+2*t*(1-t)*Vector(b)+t*t*C))
        r.append(q[-1]);lines.append(LineString(r))
    road=unary_union([l.buffer(.44,quad_segs=8) for l in lines]);edge=unary_union([l.buffer(.5,quad_segs=8) for l in lines])
    b=B();b.flat(rings(edge),-.05,.05,th['edge'],bev=0);keep.append(inst(b.done('edge'),0,0))
    b=B();b.flat(rings(road),-.012,.03,th['road'],bev=0);keep.append(inst(b.done('road'),0,0))
    if th.get('deco'):keep+=th['deco'](lines,rnd)
    pads={(x,z):k for k,x,z in E['pads']};blk={tuple(q) for q in E['blocked']};tm={}
    for c in th['tiles']:
        b=B();b.cube((0,0,-.09),(.91,.91,.18),mat(c,.42),bev=.035);tm[c]=b.done('tile')
    for x in range(E['cols']):
        for z in range(E['rows']):
            if (x,z) in on:continue
            k=pads.get((x,z));X,Y=wx(x),wy(z)
            if k:
                b=B()
                if k=='H':
                    b.cube((0,0,-.02),(.94,.94,.2),mat('#b89a78',.6));b.cube((0,0,.05),(.86,.86,.16),mat('#f6d9a8',.5));b.flat([(-.2,-.08),(0,.12),(.2,-.08),(.2,.02),(0,.22),(-.2,.02)],.137,.02,mat('#ff7a1c',.5,.5),loc=(0,-.05,0),bev=.004)
                elif k=='P':
                    b.cube((0,0,-.07),(.93,.93,.18),mat('#3a34c8',.35));b.tor((0,0,.022),.31,.022,mat('#ffffff',.4,.6));b.flat(star(.25,.5),.028,.012,mat('#ffffff',.4,.6),bev=.004)
                else:
                    b.cube((0,0,-.08),(.93,.93,.18),mat('#4a332c',.6));[b.ball((dx,dy,.0),r,mat('#6e4d42',.2),(1,.8,.35)) for dx,dy,r in((-.2,.15,.12),(.15,-.1,.16),(.22,.24,.08))]
                keep.append(inst(b.done('pad'),X,Y));continue
            c=th['tiles'][(x+z)%2] if rnd.random()<.72 else rnd.choice(th['tiles']);keep.append(inst(tm[c],X,Y,rnd.uniform(-.012,.012)))
            if (x,z) in blk:
                q=rnd.choice(th['small']);rr=max(math.hypot(v.co.x,v.co.y) for v in q.vertices);keep.append(inst(q,X,Y,0,min(1.15,.44/rr),rnd.uniform(-.5,.5)))
    for t in E['tiles']:
        k,x,z=t[:3];X,Y=wx(x),wy(z);hor=(x-1,z) in on and (x+1,z) in on and not((x,z-1) in on and (x,z+1) in on);b=B()
        if k=='m':
            b.flat(rings(box(-.36,-.36,.36,.36).buffer(.14)),.008,.012,mat('#5a3a28',.3,noise=.15),bev=0);[b.ball((rnd.uniform(-.3,.3),rnd.uniform(-.3,.3),.012),rnd.uniform(.04,.09),mat('#7a5640',.15),(1,.8,.25),seg=12) for _ in range(4)]
            cl=[inst(b.done('mud'),X,Y)];keep+=cl
        elif k=='b':
            b.cube((0,0,.0),(1.0,.8,.05),mat('#2c3450',.5),bev=.004)
            for i in range(9):b.cube((-.44+i*.11,0,.026),(.015,.78,.006),mat('#404a6c',.5),bev=0)
            for s in(-1,1):b.cube((0,s*.41,.02),(1.0,.045,.05),mat('#ff9a2a',.4,.5),bev=.004)
            keep.append(inst(b.done('belt'),X,Y,0,1,0 if hor else pi/2))
        elif k=='h':
            b.cyl((0,0,.0),.42,.05,mat('#e8f8ee',.4),bev=.01);b.cyl((0,0,.02),.35,.03,mat('#3fe08a',.15,1.1),bev=0);keep.append(inst(b.done('heal'),X,Y))
        elif k=='g':
            b.cube((0,0,.004),(.94,.94,.03),mat('#5a8ae8',.35,.25),bev=.004);b.tor((0,0,.022),.3,.028,mat('#fff06a',.4,.9));keep.append(inst(b.done('gate'),X,Y))
        elif k=='p':
            for a,c in((t[1:3],'#8a3aff'),(t[3:5],'#ff5ac8')):
                b=B();b.cyl((0,0,.0),.38,.04,mat('#2a1450',.2),bev=0);b.tor((0,0,.022),.37,.045,mat(c,.3,.9));keep.append(inst(b.done('warp'),wx(a[0]),wy(a[1])))
    def gc(x,y,z):
        if z>1.0 or abs(x)>.56:return '#b9a2e8'
        return '#5a2fb0' if (int(z*7)+int(math.atan2(z-.5,x)*3))%2 else '#4a249a'
    def lc(x,y,z):
        if z>1.36:return '#6a3af0'
        if z>1.2:return '#a98ae0'
        return '#cdb4f4' if z>.25 else '#b496e6'
    g,l=prop(2,gc),prop(3,lc);seen=set()
    eye=B();eye.ball((0,-.22,1.13),.085,mat('#ff5ab8',.3,1.2));eye=eye.done('eye')
    for P in E['paths']:
        a,b_=P[0],P[1];s=(np.sign(b_[0]-a[0]),np.sign(b_[1]-a[1]));k=tuple(a)
        if k not in seen:
            seen.add(k);X,Y=wx(a[0])+s[0]*.42,wy(a[1])-s[1]*.42;r=0 if s[1]>0 else pi if s[1]<0 else (pi/2 if s[0]>0 else -pi/2)
            for q in(g,eye):keep.append(inst(q,X,Y,0,1.12,r))
            b=B();b.cube((0,.12,.45),(.62,.04,.95),mat('#160a30',.9),bev=.2);keep.append(inst(b.done('dark'),X,Y,0,1.0,r))
        e=tuple(P[-1])
        if e not in seen:
            seen.add(e);keep.append(inst(l,wx(e[0]),wy(e[1])));b=B();y_=mat('#ffe76a',.4,.55);b.ball((0,-.42,.36),.13,y_,(1,.35,1.25),rot=(-.35,0,0));b.ball((.17,-.31,.68),.055,y_,(1,.5,1.3));b.ball((-.14,-.3,.86),.05,y_,(1,.5,1.3));keep.append(inst(b.done('win'),wx(e[0]),wy(e[1])))
    return keep
def scatter(rnd,items,n,mind=.5,area=(-14,14,-9,15),clear=(5.0,7.1),seen=None):
    """맵 둘레에 물건을 흩뿌린다. items: [(mesh, 크기, 반지름, 비중)]"""
    S=seen if seen is not None else [];W=[i[3] for i in items]
    for _ in range(n):
        me,s,r,_w=rnd.choices(items,W)[0]
        for _t in range(12):
            x,y=rnd.uniform(area[0],area[1]),rnd.uniform(area[2],area[3]);q=s*rnd.uniform(.8,1.25)
            if abs(x)<clear[0]+r*q and abs(y)<clear[1]+r*q:continue
            if y<-6 and r*q>1.0 and abs(x)<6:continue
            if any((x-a)**2+(y-b)**2<(r*q+c)**2 for a,b,c in S):continue
            S.append((x,y,r*q));inst(me,x,y,0,q,rnd.uniform(-.6,.6));break
    return S
