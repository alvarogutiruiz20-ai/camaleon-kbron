import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
f=TTFont('node_modules/@fontsource/rye/files/rye-latin-400-normal.woff2');f.flavor=None;f.save('rye.ttf')
# 1. camaleón sin el humo pintado
m=Image.open('arte/mesa.png').convert('RGB');box=(1380,380,1760,1010)
z=m.crop(box);s=z.resize((95,158)).filter(ImageFilter.MinFilter(3))
for _ in range(9):s=s.filter(ImageFilter.MinFilter(3))
s=s.filter(ImageFilter.GaussianBlur(9)).resize(z.size,Image.BICUBIC)
k=Image.new('L',z.size,0);d=ImageDraw.Draw(k)
d.polygon([(66,60),(340,60),(340,560),(92,590),(66,606),(62,560),(20,500),(20,460),(52,330)],fill=255)
k=k.filter(ImageFilter.GaussianBlur(9));z.paste(s,(0,0),k);m.paste(z,box[:2]);m.crop((900,300,1900,1300)).save('g3.png')
m.resize((1152,1524),Image.LANCZOS).save('demo/mesa.webp',quality=86)
# 2. seta: tapa aparte y ¡MIENTE! grabado a fuego en la caja
a=Image.open('arte/seta.png').convert('RGBA');W,H=a.size;A=np.asarray(a).astype(float)
S=4;e=Image.new('L',(W*S//2,H*S//2),0);q=S/2;ImageDraw.Draw(e).ellipse((168*q,-1*q,702*q,378*q),fill=255)
e=np.asarray(e.resize((W,H),Image.LANCZOS)).astype(float)/255
e2=Image.new('L',(W*S//2,H*S//2),0);ImageDraw.Draw(e2).ellipse((174*q,5*q,696*q,371*q),fill=255)
e2=np.asarray(e2.resize((W,H),Image.LANCZOS)).astype(float)/255
tapa=A.copy();tapa[...,3]*=e
base=A.copy();yy,xx=np.mgrid[0:H,0:W];den=e2>.5
base[(e>.02)&(yy<200),3]=0
hueco=den&(yy>=205);base[hueco]=[24,17,12,255]
R=170;t=Image.new('L',(W,H),0);dr=ImageDraw.Draw(t);n=40
while True:
    F=ImageFont.truetype('rye.ttf',n+2);b=dr.textbbox((0,0),'¡MIENTE!',font=F)
    if b[2]-b[0]>464:break
    n+=2
F=ImageFont.truetype('rye.ttf',n);b=dr.textbbox((0,0),'¡MIENTE!',font=F);cx=442;cy=800
u=Image.new('L',(b[2]-b[0]+8,b[3]-b[1]+8),0);ImageDraw.Draw(u).text((4-b[0],4-b[1]),'¡MIENTE!',font=F,fill=255)
u=u.resize((474,140),Image.LANCZOS).filter(ImageFilter.MaxFilter(3));t.paste(u,(cx-237,cy-70))
L=A[...,:3].mean(2)/255
g=lambda im,r:np.asarray(im.filter(ImageFilter.GaussianBlur(r))).astype(float)/255
T=g(t,1.1);ab=np.roll(T,-5,0);ar=np.roll(T,6,0)
quem=g(t.filter(ImageFilter.MaxFilter(9)),9)
c=base[...,:3]
cara=g(Image.fromarray((((xx>200)&(xx<684)&(yy>712)&(yy<884))*255).astype('uint8')),10)
c*=(1+1.5*cara)[...,None]
c*=(1-.42*quem*(1-T))[...,None]
fondo=c*np.array([.10,.07,.06])+L[...,None]*np.array([12,6,3])
c=c*(1-T[...,None])+fondo*T[...,None]
som=np.clip(T-ar,0,1);c*=(1-.75*som)[...,None]
luz=np.clip(np.roll(T,4,0)-T,0,1)*g(t.filter(ImageFilter.MaxFilter(9)),1)
c+=luz[...,None]*np.array([196,140,82])*(.8+.9*L[...,None])
base[...,:3]=np.clip(c,0,255)
Image.fromarray(base.astype('uint8')).save('demo/caja.webp',quality=88);Image.fromarray(tapa.astype('uint8')).crop((160,0,712,384)).save('demo/tapa.webp',quality=88)
Image.open('arte/poli.png').save('demo/poli.webp',quality=86)
Image.open('arte/saloon.png').resize((780,1376)).save('demo/saloon.webp',quality=78)
Image.open('arte/papel.png').resize((720,957)).save('demo/papel.webp',quality=78)
Image.open('arte/tabla.png').resize((700,188)).save('demo/tabla.webp',quality=82)
B=np.zeros((H,W,4));B[...,:3]=[255,120,30];B[...,3]=255*np.clip(T*(.75+.5*g(t,7))+.55*g(t.filter(ImageFilter.MaxFilter(9)),12),0,1)
Br=B.copy();Br[...,:3]=np.array([255,96,20])*(1-(T*g(t,5)))[...,None]+np.array([255,225,140])*(T*g(t,5))[...,None]
Image.fromarray(np.clip(Br,0,255).astype('uint8')).save('demo/brasa.webp',quality=80)
v=Image.new('RGB',(W*2,H),'#456')
for i,p in enumerate((0,30)):
    v.paste(Image.fromarray(base.astype('uint8')),(W*i,0),Image.fromarray(base.astype('uint8')));x=Image.fromarray(tapa.astype('uint8'));v.paste(x,(W*i,p),x)
v.save('g4.png')
