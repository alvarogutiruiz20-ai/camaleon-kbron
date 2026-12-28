import cv2,numpy as np
b=cv2.imread('arte/mesa_sinojos.png');o=cv2.imread('arte/mesa.png')[:,:,:3];s=cv2.imread('arte/sinpuro.png')[:,:,:3]
# alinear solo por la zona del hocico
sif=cv2.SIFT_create(6000);m1=np.zeros(o.shape[:2],'uint8');m1[640:1150,850:1330]=255
k1,d1=sif.detectAndCompute(cv2.cvtColor(o,cv2.COLOR_BGR2GRAY),m1);k2,d2=sif.detectAndCompute(cv2.cvtColor(s,cv2.COLOR_BGR2GRAY),None)
g=[a for a,c in cv2.BFMatcher().knnMatch(d1,d2,k=2) if a.distance<.75*c.distance]
A,inl=cv2.estimateAffine2D(np.float32([k2[x.trainIdx].pt for x in g]),np.float32([k1[x.queryIdx].pt for x in g]),ransacReprojThreshold=4)
print(len(g),int(inl.sum()),A)
w=cv2.warpAffine(s,A,(o.shape[1],o.shape[0]),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
cv2.imwrite('w.png',w);cv2.imwrite('o2.png',np.hstack([o[560:1160,820:1500],w[560:1160,820:1500]]))
k=np.zeros(o.shape[:2],'uint8')
cv2.fillPoly(k,[np.array([(1190,915),(1310,905),(1340,890),(1480,860),(1500,1080),(1330,1075),(1262,1040),(1225,985),(1180,950)])],255)
k=cv2.GaussianBlur(k,(0,0),9)[...,None]/255.
w2=np.clip(w[...].astype('float32')*1.06,0,255)
r=(b*(1-k)+w2*k).astype('uint8');cv2.imwrite('arte/mesa_familia.png',r)
cv2.imwrite('o2.png',np.hstack([r[560:1160,820:1500],b[560:1160,820:1500]]))
