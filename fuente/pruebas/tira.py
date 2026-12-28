import sys
from PIL import Image
D='/tmp/kb/';n=sys.argv[2:];I=[Image.open(D+x+'.jpg').convert('RGB') for x in n];h=int(sys.argv[1]);I=[i.resize((int(i.width*h/i.height),h)) for i in I]
v=Image.new('RGB',(sum(i.width+8 for i in I),h),'#888');x=0
for i in I:v.paste(i,(x,0));x+=i.width+8
v.save('/tmp/kb/tira.png')
