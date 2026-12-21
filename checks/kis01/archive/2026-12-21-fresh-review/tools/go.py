# go.py out.png cols width "port::step::step" ...   runs players at once, one montage
import sys,subprocess,re,os
from concurrent.futures import ThreadPoolExecutor as T
out,cols,w=sys.argv[1:4];D={'9110':'grid-9110','9111':'grid-9111','9112':'grid-9112','9113':'grid-9113','9102':'kis-tour','9103':'tally-tour','9104':'kis-phone','9105':'kis-nav','9106':'kis-eng','9107':'kis-wpn'}
def run(a):
    p,*st=a.split('::');r=subprocess.run(['python3','act.py',p,'-','1','1']+st,capture_output=True,text=True);return p,r.stdout+r.stderr[-300:]
fs=[]
with T(6) as ex:
    for p,o in ex.map(run,sys.argv[4:]):
        ls=[l for l in o.split('\n') if '(same words)' not in l and l];N=int(os.environ.get('N','2'));ls=[l[:22]+'…' if i<len(ls)-N-1 else l for i,l in enumerate(ls)];print('##',p);print('\n'.join(ls))
        fs+=[f'../{D[p]}/{m}' for m in re.findall(r'\] (\d{3}\.png)',o)][-N:] if 0 else [f'../{D[p]}/{m}' for l in ls[-N:] for m in re.findall(r'\] (\d{3}\.png)',l)]
if fs: subprocess.run(['python3','m.py',out,cols,w]+fs)
