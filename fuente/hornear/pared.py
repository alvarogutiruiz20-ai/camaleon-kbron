"""Hornea los papeles y las cosas que los clavan a la pared. Uso: python pared.py carpeta_de_salida"""
import sys,numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageEnhance
D=sys.argv[1]
def trozo(im,x0,y0,x1,y1):
    c=im.crop((x0,y0,x1,y1));return c.crop(c.getchannel('A').point(lambda v:255*(v>40)).getbbox())
c=Image.open('arte/clavos.png').convert('RGBA');W,H=c.size;print(c.size)
C=[trozo(c,int(W*(i%4)/4),int(H*(i//4)/2),int(W*(i%4+1)/4),int(H*(i//4+1)/2)) for i in range(8)]
A,B=240,300;hoja=Image.new('RGBA',(A*8,B),(0,0,0,0))
# (pieza, giro, alto, aplastado, punto de entrada x en 0..1 de la pieza, cuánto se esconde por abajo)
G=[(0,-12,235,.86,.5,.02),(1,4,158,.8,.52,.05),(2,-68,235,1,.2,.06),(3,8,240,.9,.2,.03),(4,-8,146,.72,.5,.12),(5,9,150,1,.5,None),(6,14,215,.84,.5,.2),(7,-7,200,1,.5,None)]
for i,(k,g,al,ap,ex,co) in enumerate(G):
    p=C[k]
    if co: p=p.crop((0,0,p.width,int(p.height*(1-co)))) if k!=2 else p
    p=p.rotate(-g,Image.BICUBIC,expand=True);p=p.crop(p.getbbox());s=al/p.height
    if p.width*s>A-16: s=(A-16)/p.width
    p=p.resize((int(p.width*s),int(p.height*s*ap)),Image.LANCZOS);p=ImageEnhance.Brightness(p).enhance(1.12)
    cel=Image.new('RGBA',(A,B),(0,0,0,0))
    if co is None: x,y=(A-p.width)//2,int(B*.62-p.height/2)
    else:
        a=np.array(p.getchannel('A'));fila=np.where(a[-6:].max(0)>90)[0];ex=int(fila.mean()) if len(fila) else int(p.width*ex)
        x=max(6,min(A-p.width-6,A//2-ex));y=250-p.height;ex=x+ex;an=(len(fila)or 20)
        r=Image.new('L',(A,B),0);w=max(9,an*.62);ImageDraw.Draw(r).ellipse((ex-w,243,ex+w,257),fill=235);r=r.filter(ImageFilter.GaussianBlur(2.2));cel.paste((18,8,3,255),(0,0),r)
    so=Image.new('L',(A,B),0);so.paste(p.getchannel('A'),(x+9,y+9));so=so.filter(ImageFilter.GaussianBlur(6)).point(lambda v:int(v*.62))
    if co is not None:
        q=np.array(so).astype(float);q*=np.clip((262-np.arange(B))/14,0,1)[:,None];so=Image.fromarray(q.astype('uint8'))
    z=Image.new('RGBA',(A,B),(8,3,0,0));z.putalpha(so);cel=Image.alpha_composite(cel,z);cel.alpha_composite(p,(x,y));hoja.paste(cel,(A*i,0))
hoja.save(D+'/clavos.webp',quality=86)
q=Image.open('arte/papeles.png').convert('RGBA');W,H=q.size;print(q.size)
S=Image.new('RGBA',(330*5,460),(0,0,0,0))
for i,(a,b) in enumerate([(0,0),(1,0),(2,0),(0,1),(1,1)]):
    p=trozo(q,W*a//3,int(H*b/2),W*(a+1)//3,int(H*(b+1)/2));print(p.size);p=p.resize((318,448),Image.LANCZOS);S.paste(p,(330*i+6,6))
S.save(D+'/papeles.webp',quality=80)
f=Image.open('arte/saloon.png').convert('RGB').resize((1650,1100)).crop((0,0,1650,800)).convert('RGBA');f.alpha_composite(S,(0,60))
h=hoja.resize((A*8*3//4,B*3//4))
for i in range(5):f.alpha_composite(h.crop((180*i,0,180*i+180,225)),(330*i+75,0))
for i in range(5,8):f.alpha_composite(h.crop((180*i,0,180*i+180,225)),(330*(i-5)+75,540))
f.convert('RGB').save('o.png')
