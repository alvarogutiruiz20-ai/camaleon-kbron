import cv2,numpy as np,sys
from PIL import Image,ImageFilter,ImageDraw
D=sys.argv[1]
b=cv2.imread('arte/mesa_sinojos.png')
# resto de humo junto a la punta
k=np.zeros(b.shape[:2],'uint8');cv2.fillPoly(k,[np.array([(1441,985),(1436,960),(1470,925),(1510,925),(1510,1010),(1452,1010)])],255)
q=cv2.inpaint(b[880:1060,1380:1560],k[880:1060,1380:1560],7,cv2.INPAINT_TELEA);b[880:1060,1380:1560]=cv2.GaussianBlur(q,(0,0),2)*(k[880:1060,1380:1560,None]>0)+b[880:1060,1380:1560]*(k[880:1060,1380:1560,None]==0)
cv2.imwrite('t.png',b);cv2.imwrite('o2.png',b[560:1160,820:1500])
Image.open('t.png').resize((1152,1524),Image.LANCZOS).save(D+'/mesa.webp',quality=86)
# atlas: iris (0,0,256,256) y hocico sin puro (0,256,340,240) que sale de 1170,850
at=Image.new('RGBA',(512,512),(0,0,0,0));at.paste(Image.open('iris.png').resize((256,256),Image.LANCZOS),(0,0))
f=Image.open('arte/mesa_familia.png').convert('RGB').crop((1170,850,1510,1090)).convert('RGBA')
m=Image.new('L',f.size,0);ImageDraw.Draw(m).rectangle((14,14,326,226),fill=255);f.putalpha(m.filter(ImageFilter.GaussianBlur(7)))
at.paste(f,(0,256));at.save(D+'/atlas.webp',quality=90,exact=True)
r=Image.open('arte/risa.png').convert('RGB');r.resize((820,1083),Image.LANCZOS).save(D+'/risa.webp',quality=82);print(r.size)
p=Image.open('arte/pie.png').convert('RGBA');p.resize((430,1038),Image.LANCZOS).save(D+'/pie.webp',quality=84)
Image.open('arte/puertas.png').crop((30,65,970,935)).resize((900,833),Image.LANCZOS).save(D+'/puertas.webp',quality=82)
# caras de relleno: sin foto y silueta
s=Image.open('arte/saloon.png').convert('RGB');S=s.crop((60,420,660,1020)).resize((240,240)).point(lambda v:min(255,int(v*1.5+20)))
bb=p.getbbox();print(p.size,bb)
c=p.crop((170,0,893,723)).resize((240,240),Image.LANCZOS)
a=S.convert('RGBA');a.alpha_composite(c);a.convert('RGB').save(D+'/sinfoto.webp',quality=84)
n=Image.new('RGBA',(240,240),(16,9,6,255));n.putalpha(c.getchannel('A'));z=Image.new('RGBA',(240,240),(176,140,92,255));gr=Image.radial_gradient('L').resize((240,240));z=Image.composite(Image.new('RGBA',(240,240),(94,64,36,255)),z,gr);z.alpha_composite(n);z.convert('RGB').save(D+'/silueta.webp',quality=84)
x=Image.new('RGB',(480,240));x.paste(a.convert('RGB'),(0,0));x.paste(z.convert('RGB'),(240,0));x.save('o.png')
