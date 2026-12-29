# 그림에서 빈 곳을 자르고 176칸에 꽉 채운다. 무기는 비스듬히 눕힌다
import glob,re
from PIL import Image
for f in glob.glob('i_g_*.png')+glob.glob('i_tw*.png'):
    n=f[2:-4];im=Image.open(f).convert('RGBA')
    if n[:3]=='g_w':im=im.rotate(-40,Image.BICUBIC,expand=True)
    a=im.getchannel('A').point(lambda v:255 if v>16 else 0);x0,y0,x1,y1=a.getbbox();im=im.crop((x0,y0,x1,y1));k=166/max(im.size);im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.LANCZOS);S=Image.new('RGBA',(176,176));S.paste(im,((176-im.width)//2,(176-im.height)//2));S.save(f'/home/claude/kongtower/img/{f[:-4]}.webp',quality=86,method=6);S.save('t_'+n+'.png')
