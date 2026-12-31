import sys,time,os;from themes3 import *
from PIL import Image
from themes import TH
L=json.load(open('eps.json'))
for E in L:
    out=f"/home/claude/kongtower/img/e{E['id']+1}.webp";n=E['id']%5
    if os.path.exists(out) and len(sys.argv)<2:continue
    if len(sys.argv)>1 and str(E['id']) not in sys.argv[1:]:continue
    t=time.time();bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();th=TH[E['theme']](random.Random(40+E['id']*7))
    if n%2:
        for o in bpy.data.objects:
            if o.type=='MESH' and o.location.y!=10:o.location.x*=-1;o.rotation_euler.z*=-1
    board(E,th);s=setup(1728,1637,11);s.cycles.adaptive_threshold=.05;p=f"/home/claude/art/m{E['id']}.png";s.render.filepath=p;bpy.ops.render.render(write_still=True)
    im=Image.open(p).convert('RGB');im.save(out,quality=82,method=5);print('MAP',E['id'],round(time.time()-t),os.path.getsize(out),flush=True)
