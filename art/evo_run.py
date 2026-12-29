from evo import *
only=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
blob=b'';M={};Q={}
for name,f in [*RU.items(),*EV.items(),*TV.items()]:
    if only and not any(name.startswith(q) for q in only):continue
    bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();part=name in RU;parts=build(f);o,m,V=export(name,parts,part);m['o']=len(blob);m['p']={'10':[.07,.42,-.2],'11':[-.07,.42,-.2],'12':[0,0,0]} if part and any(k==12 for k,*_ in parts) else {};blob+=o;(Q if part else M)[name]=m
if not only:
    json.dump(dict(parts=Q,models=M,z=base64.b64encode(zlib.compress(blob,9)).decode()),open(D+'evo.json','w'),separators=(',',':'));import os;print('evo.json',os.path.getsize(D+'evo.json'),sum(m['n'] for m in [*Q.values(),*M.values()]))
