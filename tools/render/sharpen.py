"""Sharpens a picture: Real-ESRGAN general x4v3 (BSD-3) without torch, run in onnxruntime (pip onnx onnxruntime). The two weight files
realesr-general-x4v3.pth and realesr-general-wdn-x4v3.pth come from the releases of github.com/xinntao/Real-ESRGAN, into $SR"""
import os,zipfile,pickle,numpy as np,onnx,onnxruntime as ort,io
from onnx import helper as H,TensorProto as T,numpy_helper as NH
SR=os.environ.get('SR','/home/claude/sr')
def load(p):
    z=zipfile.ZipFile(p); base=[n for n in z.namelist() if n.endswith('data.pkl')][0][:-8]
    class S:                                   # storage marker
        def __init__(s,k): s.k=k
    def rebuild(st,off,size,stride,*a):
        n=int(np.prod(size)); d=np.frombuffer(z.read(base+'data/'+st.k),np.float32); return d[off:off+n].reshape(size).copy()
    class U(pickle.Unpickler):
        def find_class(s,m,n):
            if (m,n)==('collections','OrderedDict'): import collections; return collections.OrderedDict
            if n=='_rebuild_tensor_v2': return rebuild
            if n=='FloatStorage': return 'f'
            raise pickle.UnpicklingError(m+'.'+n)
        def persistent_load(s,i): return S(i[2])
    d=U(io.BytesIO(z.read(base+'data.pkl'))).load(); return d.get('params_ema',d.get('params',d))
def session(w=.0,threads=2):
    a=load(SR+'/realesr-general-x4v3.pth'); b=load(SR+'/realesr-general-wdn-x4v3.pth'); P={k:a[k]*(1-w)+b[k]*w for k in a}
    nodes,init,x=[],[],'in'; ks=sorted({int(k.split('.')[1]) for k in P})
    for i in ks:
        W=P[f'body.{i}.weight']
        if W.ndim==4:
            init+= [NH.from_array(W,f'w{i}'),NH.from_array(P[f'body.{i}.bias'],f'b{i}')]; nodes.append(H.make_node('Conv',[x,f'w{i}',f'b{i}'],[f'x{i}'],pads=[1,1,1,1]))
        else: init.append(NH.from_array(W.reshape(-1,1,1),f'w{i}')); nodes.append(H.make_node('PRelu',[x,f'w{i}'],[f'x{i}']))
        x=f'x{i}'
    nodes.append(H.make_node('DepthToSpace',[x],['ps'],blocksize=4,mode='CRD')); init.append(NH.from_array(np.array([1,1,4,4],np.float32),'sc'))
    nodes.append(H.make_node('Resize',['in','','sc'],['up'],mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor')); nodes.append(H.make_node('Add',['ps','up'],['out']))
    m=H.make_model(H.make_graph(nodes,'g',[H.make_tensor_value_info('in',T.FLOAT,[1,3,None,None])],[H.make_tensor_value_info('out',T.FLOAT,None)],init),opset_imports=[H.make_opsetid('',17)]); m.ir_version=8
    o=ort.SessionOptions(); o.intra_op_num_threads=threads; return ort.InferenceSession(m.SerializeToString(),o)
def up(s,bgr):
    x=bgr[...,::-1].astype(np.float32).transpose(2,0,1)[None]/255; y=s.run(None,{'in':x})[0][0].transpose(1,2,0)[...,::-1]; return y.clip(0,1)
