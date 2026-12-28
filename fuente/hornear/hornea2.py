import cv2,numpy as np
m=cv2.imread('arte/mesa.png')[:,:,:3]
# humo pintado fuera (igual que antes)
def humo(m):
    y0,y1,x0,x1=380,1010,1380,1760;z=m[y0:y1,x0:x1].copy();s=cv2.resize(z,(95,158),interpolation=cv2.INTER_AREA)
    s=cv2.erode(s,np.ones((3,3)),iterations=10);s=cv2.resize(cv2.GaussianBlur(s,(0,0),9),(z.shape[1],z.shape[0]),interpolation=cv2.INTER_CUBIC)
    k=np.zeros(z.shape[:2],'uint8');cv2.fillPoly(k,[np.array([(66,60),(340,60),(340,560),(92,590),(66,606),(62,560),(20,500),(20,460),(52,330)])],255)
    k=cv2.GaussianBlur(k,(0,0),9)[...,None]/255.;m[y0:y1,x0:x1]=(z*(1-k)+s*k).astype('uint8')
humo(m)
src=m.copy()
def clona(dst,org,cx,cy,rx,ry,dx,dy,ang=0,flip=False):
    pad=14;w,h=rx+pad,ry+pad
    p=org[cy+dy-h:cy+dy+h,cx+dx-w:cx+dx+w].copy()
    if flip:p=p[::-1].copy()
    k=np.zeros(p.shape[:2],'uint8');cv2.ellipse(k,(w,h),(rx,ry),ang,0,360,255,-1)
    return cv2.seamlessClone(p,dst,k,(cx,cy),cv2.NORMAL_CLONE)
# ojo A: borrar iris; se rellena con piel de más abajo
b=clona(m,src,949,613,36,29,14,66,-8)
b=clona(b,src,1360,769,34,34,-20,64)
ojos=np.hstack([cv2.resize(b[540:820,840:1120],(840,840),interpolation=cv2.INTER_CUBIC),cv2.resize(b[640:920,1200:1480],(840,840),interpolation=cv2.INTER_CUBIC)])
cv2.imwrite('o.png',ojos)
cv2.imwrite('arte/mesa_sinojos.png',b)
# iris: del ojo B, recortado con su borde amarillo
c=src[769-40:769+40,1360-40:1360+40].copy()
yy,xx=np.mgrid[0:80,0:80];r=np.hypot((xx-39.5)/1.0,(yy-39.5)/1.03)
a=np.clip((36-r)/9,0,1);a=a*a*(3-2*a)
cv2.imwrite('iris.png',cv2.resize(np.dstack([c,(a*255).astype('uint8')]),(320,320),interpolation=cv2.INTER_CUBIC))
# sin puro (modo familia): primero la boca y la barbilla, luego el fondo
s=b.copy();X,Y=1020,820
k=np.zeros(b.shape[:2],'uint8')
def P(l):return np.array([(X+x/3,Y+y/3) for x,y in l]).astype('int32')
cv2.fillPoly(k,[P([(700,372),(800,318),(850,330),(862,362),(1230,498),(1300,560),(1290,660),(1220,690),(1140,668),(800,528),(735,470),(700,430)])],255)
k=cv2.dilate(k,np.ones((7,7)))
fondo=cv2.inpaint(b[780:1120,1180:1500],k[780:1120,1180:1500],9,cv2.INPAINT_TELEA)
s[780:1120,1180:1500]=fondo
cv2.imwrite('o2.png',cv2.resize(s[800:1100,1130:1500],(1110,900),interpolation=cv2.INTER_CUBIC))
