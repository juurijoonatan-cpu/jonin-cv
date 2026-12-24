import os; os.environ["OPENCV_IO_ENABLE_OPENEXR"]="1"
import numpy as np, cv2, sys
def read(p): return np.nan_to_num(np.load(p).astype(np.float32))
def smooth(x,a,b):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def grade(im, exposure=1.0, dim=.0):
    h,w,_=im.shape; s=w/720
    im=im*exposure
    # halation: the lens, not a filter
    hot=np.minimum(im,14.)
    b1=cv2.GaussianBlur(hot,(0,0),7*s); b2=cv2.GaussianBlur(hot,(0,0),26*s); b3=cv2.GaussianBlur(hot,(0,0),80*s)
    im=im*.90+b1*.045+b2*.032*np.array([1,.8,.62])+b3*.024*np.array([1,.66,.42])
    y=np.linspace(0,1,h)[:,None,None]
    im=im*(1-dim*smooth(y,.56,.74))
    # filmic shoulder per channel with some shared luminance, so ember goes to cream and never to pink
    def tm(x): 
        a,b,c,d,e=2.51,.03,2.43,.59,.14
        x=x*.6; return np.clip((x*(a*x+b))/(x*(c*x+d)+e),0,1)
    L=(im*np.array([.2126,.7152,.0722])).sum(2,keepdims=True)
    t=tm(im); tl=im/np.maximum(L,1e-6)*tm(L)
    o=np.clip(.72*t+.28*np.clip(tl,0,1),0,1)
    o=np.where(o<=.0031308,12.92*o,1.055*np.power(np.maximum(o,1e-9),1/2.4)-.055)
    return o.astype(np.float32)
if __name__=='__main__':
    out=sys.argv[1]; ims=[grade(read(p)) for p in sys.argv[2:]]
    im=np.concatenate(ims,1); cv2.imwrite(out,(im[...,::-1]*255+.5).astype(np.uint8))
