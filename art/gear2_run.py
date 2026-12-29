from gear2 import *
from towers2 import TW2
import os
only=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [];blob=b'';M={};Q={}
for name,f in [*PARTS2.items(),*TW2.items()]:
    if only and name not in only:continue
    bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();part=name[0]=='g';parts=build(f);o,m,V=export(name,parts,part);m['o']=len(blob);m['p']={'10':[.07,.42,-.2],'11':[-.07,.42,-.2]} if name=='g_c9' else {};blob+=o;(Q if part else M)[name]=m
    lo,hi=V.min(0),V.max(0);yaw=2.6 if name[:3]=='g_c' else -.35;el=.32 if name[0]=='t' else .2;
    if name[:3] in('g_e','g_b'):q=V[V[:,0]>0] if name[:3]=='g_b' else V[V[:,0]<0];lo,hi=q.min(0),q.max(0) # 한 짝만 크게
    w=max(hi[0]-lo[0],hi[1]-lo[1],(hi[2]-lo[2])*.8)*1.16
    light('#fff2e0',3.0,'#dcd8ff',.85);s=cam((lo[1]+hi[1])/2,w,300 if name[:3] in('g_w','g_n') else 200,el=el,yaw=yaw);c=s.camera;c.location+=Vector(((lo[0]+hi[0])/2,-(lo[2]+hi[2])/2,0));s.render.filepath=f'/home/claude/art/i_{name}.png';bpy.ops.render.render(write_still=True)
if not only:json.dump(dict(parts=Q,models=M,z=base64.b64encode(zlib.compress(blob,9)).decode()),open(D+'gear2.json','w'),separators=(',',':'));print('gear2.json',os.path.getsize(D+'gear2.json'))
