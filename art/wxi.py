# 날씨와 물방울 그림
from gear2 import *
Y='#ffc93a'
def cloud(b,x=0,z=0,s=1,c='#ffffff',c2='#dfe8ff',y=0):
    m=mt(c,.5,.12)
    for a,d,r in((-.34,0,.24),(0,.14,.33),(.33,.02,.25),(-.13,-.06,.26),(.16,-.07,.25)):b.ball((x+a*s,y,z+d*s),r*s,m,seg=26)
def star5(r,q=.48): return [(r*(1 if i%2==0 else q)*math.sin(i*pi/5),r*(1 if i%2==0 else q)*math.cos(i*pi/5)) for i in range(10)]
def drop(b,x,z,s,m,rot=0): b.ball((x,-.1,z),.09*s,m,seg=18);b.cyl((x,-.1,z+.12*s),.0804*s,.16*s,m,r2=.002,seg=18,bev=0)
def sun(P):
    b=P(1);b.ball((0,0,0),.36,mt('#ffd040',.4,.35),seg=32)
    for i in range(10):
        a=i*2*pi/10;r=.53 if i%2 else .56;b.cyl((math.sin(a)*r,0,math.cos(a)*r),.1,.24 if i%2 else .32,mt('#ff9a24',.4,.25),r2=.004,rot=(0,a,0),seg=12,bev=0)
def rain(P):
    b=P(1);cloud(b,0,.16,1,'#cdd9f6');m=mt('#3f9cff',.15,.45)
    for x,z,s in((-.3,-.34,1.05),(0,-.47,1.25),(.3,-.33,1.05)):drop(b,x,z,s,m,.5)
def snow(P):
    b=P(1);cloud(b,0,.2,1,'#f2f7ff');i=IC(.7)
    for x,z,s in((-.28,-.28,.16),(.06,-.42,.2),(.34,-.24,.14)):flake(b,(x,-.12,z),s,i)
def night(P):
    b=P(1);b.flat(moon(.46),0,.16,mt('#ffe27a',.4,.4),rot=(pi/2,0,0),loc=(-.02,.08,0),bev=.05)
    for x,z,r in((.27,.12,.17),(.05,-.0,.1),(.36,-.24,.1)):b.flat(star5(r),0,.08,mt('#fff6c8',.3,.7),rot=(pi/2,0,0),loc=(x,-.12,z),bev=.02)
def wind(P):
    b=P(1);m=mt('#ffffff',.4,.25);t=mt('#6fe6d2',.4,.25)
    for z,L,c,r,mm in((.2,.34,.34,.15,m),(.0,.46,.46,.17,t),(-.24,.3,.12,.12,m)):
        up=1 if z>=0.1 else -1
        if z==0:up=-1
        pts=[(-L-.12+i*(L+c)/8,0,z) for i in range(9)];cx,cz=pts[-1][0],z+up*r
        pts+=[(cx+math.sin(a)*r,0,cz-up*math.cos(a)*r) for a in np.linspace(.35,4.4,14)]
        b.tube(pts,.05,mm,rs=[.4]+[1]*(len(pts)-4)+[.9,.7,.4])
def heat(P):
    b=P(1);b.ball((0,0,.2),.3,mt('#ff7a2a',.4,.5),seg=32)
    for i in range(8):a=i*pi/4;b.cyl((math.sin(a)*.44,0,.2+math.cos(a)*.44),.075,.19,mt('#ffc02a',.4,.4),r2=.004,rot=(0,a,0),seg=12,bev=0)
    for j,x in enumerate((-.3,0,.3)):b.tube([(x+.06*math.sin(k*1.05),-.1,-.6+k*.055) for k in range(8)],.036,mt('#ffd9a0',.4,.4),rs=[.4,.8,1,1,1,1,.8,.4])
def bow(P):
    b=P(1)
    for i,c in enumerate(['#ff5a6a','#ff9a3a','#ffe04a','#5ae07a','#3fa8ff','#a06aff']):r=.56-i*.07;b.tube([(math.cos(a)*r,0,math.sin(a)*r-.12) for a in np.linspace(0,pi,26)],.037,mt(c,.35,.35))
    cloud(b,-.4,-.2,.5,y=-.1);cloud(b,.4,-.2,.5,y=-.1)
def drp(P):
    b=P(1);m=mt('#3fa4ff',.12,.35);n=22;b.ball((0,0,-.12),.33,m,seg=32);b.cyl((0,0,.296),.287,.5075,m,r2=.004,seg=32,bev=0);b.ball((-.13,-.25,-.02),.055,mt('#ffffff',.2,.9),seg=14)
L={'wx_sun':sun,'wx_rain':rain,'wx_snow':snow,'wx_night':night,'wx_wind':wind,'wx_heat':heat,'wx_bow':bow,'drop':drp}
if __name__=='__main__':
    for k,f in L.items():
        bpy.ops.wm.read_factory_settings(use_empty=True);MC.clear();parts=build(f);o,m,V=export('w',parts,False);lo,hi=V.min(0),V.max(0);w=max(hi[0]-lo[0],hi[1]-lo[1])*1.12
        light('#fff2e0',3.0,'#dcd8ff',.95);s=cam((lo[1]+hi[1])/2,w,220,el=.1,yaw=-.2);s.camera.location+=Vector(((lo[0]+hi[0])/2,-(lo[2]+hi[2])/2,0));s.render.filepath=f'/home/claude/art/i_{k}.png';bpy.ops.render.render(write_still=True)
    from PIL import Image
    S=Image.new('RGB',(152*8,152),'#4a3a90')
    for i,k in enumerate(L):
        im=Image.open(f'/home/claude/art/i_{k}.png').convert('RGBA');a=im.getchannel('A').point(lambda v:255 if v>16 else 0);im=im.crop(a.getbbox());q=140/max(im.size);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS);T=Image.new('RGBA',(144,144));T.paste(im,((144-im.width)//2,(144-im.height)//2));T.save(f'/home/claude/kongtower/img/i_{k}.webp',quality=88,method=6);S.paste(T,(i*152+4,4),T)
    S.save('/home/claude/t/ic.png')
