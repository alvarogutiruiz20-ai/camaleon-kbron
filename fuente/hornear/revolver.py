"""Corta el revólver en tres piezas (cuerpo, martillo y gatillo) para poder moverlas.  Uso: python revolver.py r.png carpeta_arte"""
import sys
from PIL import Image, ImageDraw, ImageFilter
ent, sal = sys.argv[1:3]
im = Image.open(ent).convert('RGBA'); W, H = im.size
def masc(p, f, dx, dy, blur=1.1):
    m = Image.new('L', (W*2, H*2), 0); ImageDraw.Draw(m).polygon([((x/f+dx)*2, (y/f+dy)*2) for x, y in p], fill=255)
    return m.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))
mar = masc([(296,172),(520,268),(610,190),(690,100),(810,100),(810,170),(730,240),(700,340),(618,428),(655,500),(662,580),(642,664),(530,622),(560,545),(525,430),(440,318),(330,266)], 3, 900, 130)
gat = masc([(418,268),(522,284),(566,430),(556,505),(495,622),(455,612),(510,500),(510,400),(474,322)], 3, 820, 420, .7)
a = im.getchannel('A')
def pieza(m):
    o = im.copy(); o.putalpha(Image.composite(a, Image.new('L', (W, H), 0), m)); return o
martillo, gatillo = pieza(mar), pieza(gat)
cuerpo = im.copy(); n = Image.composite(Image.new('L', (W, H), 0), a, mar); n = Image.composite(Image.new('L', (W, H), 0), n, gat); cuerpo.putalpha(n)
# detrás del martillo queda la ranura, en negro
ran = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(ran).polygon([(x/3+900, y/3+130) for x, y in [(430,320),(500,350),(570,430),(600,520),(625,640),(530,622),(560,545),(525,430)]], fill=(14, 10, 8, 255))
cuerpo = Image.alpha_composite(ran.filter(ImageFilter.GaussianBlur(1)), cuerpo)
C = (12, 150, 1488, 872); K = 1060/(C[2]-C[0])
def pct(b): return 'left:%.3f%%;top:%.3f%%;width:%.3f%%' % ((b[0]-C[0])/(C[2]-C[0])*100, (b[1]-C[1])/(C[3]-C[1])*100, (b[2]-b[0])/(C[2]-C[0])*100)
for n, o, piv in [('revolver', cuerpo, None), ('martillo', martillo, (1087, 363)), ('gatillo', gatillo, (980, 508))]:
    b = C if n == 'revolver' else o.getbbox(); r = o.crop(b); r = r.resize((round(r.width*K), round(r.height*K)), Image.LANCZOS); r.save(f'{sal}/{n}.webp', quality=86, method=6)
    print(n, r.size, pct(b), 'eje %.1f%% %.1f%%' % ((piv[0]-b[0])/(b[2]-b[0])*100, (piv[1]-b[1])/(b[3]-b[1])*100) if piv else '')
