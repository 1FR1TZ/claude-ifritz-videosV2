import sys, cv2, numpy as np
# uso: python3 tools/_mont.py saida.jpg colunas altura arq1 arq2 ...
o,c,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); F=[cv2.imread(f) for f in sys.argv[4:]]; F=[cv2.resize(x,(int(x.shape[1]*h/x.shape[0]),h),interpolation=cv2.INTER_AREA) for x in F]
for x,f in zip(F,sys.argv[4:]): cv2.putText(x,f.split('/')[-1][:-4],(6,18),0,.5,(0,255,255),1,cv2.LINE_AA)
while len(F)%c: F.append(np.zeros_like(F[0]))
cv2.imwrite(o,np.vstack([np.hstack(F[i:i+c]) for i in range(0,len(F),c)]),[1,90])
