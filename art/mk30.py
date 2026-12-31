import sys,json;sys.path.insert(0,'/home/claude/t')
from ch30 import C
G={e['i']:e for e in json.load(open('/home/claude/t/gen30.json'))};L=json.load(open('eps.json'));L=[e for e in L if e['id']<100]
for c,(_,th,_b,E) in enumerate(C):
    for k in range(5):
        i=100+c*5+k;g=G[i];L.append(dict(id=i,cols=8,rows=12,paths=g['paths'],blocked=g['blocked'],tiles=g['tiles'],pads=g['pads'],theme=th))
json.dump(L,open('eps.json','w'),separators=(',',':'));print(len(L))
