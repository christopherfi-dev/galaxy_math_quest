"""Cuts the characters out of the two magenta sheets, V2 and V7. make.py runs this.
V2 is cut in three columns of 832, each with its own row (866, 900 and 970): one straight cut across the middle would go through somebody.
The brows float above the heads. They are part of the drawing, so they stay."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
SRC=str(Path(__file__).resolve().parent/'originals')+'/'
OUT=(sys.argv[1] if len(sys.argv)>1 else '.').rstrip('/')+'/'
def dilate(m,n):
    for _ in range(n):
        q=m.copy(); q[1:]|=m[:-1]; q[:-1]|=m[1:]; q[:,1:]|=m[:,:-1]; q[:,:-1]|=m[:,1:]; m=q
    return m
def matte(a):
    a=a.astype(np.float32); R,G,B=a[...,0],a[...,1],a[...,2]
    m=(np.minimum(R,B)-G)/255.
    bg=m>.5
    near=dilate(bg,4)&~bg            # the painted edge, mixed with the magenta behind it
    solid=~bg&~near
    # what the figure's own colour is just inside the edge: the nearest solid pixel's magenta-ness, spread outwards
    m0=np.where(solid,m,np.nan); cur=m0.copy()
    for _ in range(7):
        s=np.zeros_like(m); c=np.zeros_like(m); ok=~np.isnan(cur); v=np.where(ok,cur,0)
        for dy in (-1,0,1):
            for dx in (-1,0,1):
                s+=np.roll(np.roll(v,dy,0),dx,1); c+=np.roll(np.roll(ok.astype(np.float32),dy,0),dx,1)
        cur=np.where(ok,cur,np.where(c>0,s/np.maximum(c,1),np.nan))
    own=np.clip(np.nan_to_num(cur,nan=.06),0,.3)
    ink=(G<62)&(m>.10)&near          # a thin stroke of ink: brows and outlines, mixed with the magenta
    own=np.where(ink,np.minimum(own,.05),own)
    al=np.ones_like(m); al[bg]=0
    e=1-(m-own)/(1-own); al[near]=np.clip(e,0,1)[near]
    al=np.where(al>.97,1,np.where(al<.03,0,al))
    M=np.array([255,0,255],np.float32)
    F=(a-(1-al[...,None])*M)/np.maximum(al[...,None],.05)
    F=np.clip(F,0,255)
    # no pink rim: near the edge the green may not lag behind red and blue by more than the figure's own colour does
    wide=dilate(bg,6)&~bg
    lag=np.minimum(F[...,0],F[...,2])-F[...,1]; over=np.where(wide,np.maximum(0,lag-own*255-6),0)
    F[...,0]-=over*.5; F[...,2]-=over*.5; F[...,1]+=over*.5
    return np.dstack([np.clip(F,0,255),al*255]).round().astype(np.uint8), m, bg
BROWS={'green':(100,0,270,86),'lumi':(160,0,320,96),'blue':(90,0,420,112),'lumi_jump':(200,0,370,70),'lumi_lean':(320,0,480,92),'lumi_rest':(80,0,240,90)}
INK={'green':(44,46,46),'blue':(22,26,44)}
def brows(t,name,m):
    # a brow is a few dry strokes of ink. Where the magenta shows between them, it becomes ink with the same strength.
    x0,y0,x1,y1=BROWS[name]; q=t[y0:y1,x0:x1]; k=m[y0:y1,x0:x1]; hit=(k>.12)&(q[...,3]>0)
    a=np.clip(1-(k-.05)/.86,0,1)*255; ink=np.array(INK.get(name,(58,32,34)),np.float32)
    q[hit,:3]=ink.astype(np.uint8); q[...,3]=np.where(hit,a.round(),q[...,3]).astype(np.uint8)
    return t
def tight(rgba,pad=6):
    al=rgba[...,3]>24; ys=np.where(al.any(1))[0]; xs=np.where(al.any(0))[0]
    y0,y1,x0,x1=max(0,ys[0]-pad),ys[-1]+pad+1,max(0,xs[0]-pad),xs[-1]+pad+1
    return rgba[y0:y1,x0:x1],(x0,y0,x1,y1)
if __name__=='__main__':
    im=np.array(Image.open(SRC+'V2-Council-and-Lumi-Poses.jpg').convert('RGB')); print(im.shape)
    cols=[(0,832,866),(832,1664,900),(1664,2496,970)]
    names=[('green','lumi_jump'),('lumi','lumi_lean'),('blue','lumi_rest')]
    for (x0,x1,cy),(top,bot) in zip(cols,names):
        for nm,(ya,yb) in ((top,(0,cy)),(bot,(cy,im.shape[0]))):
            part=im[ya:yb,x0:x1]; rgba,m,bg=matte(part); t,box=tight(rgba); brows(t,nm,m[box[1]:box[3],box[0]:box[2]])
            Image.fromarray(t,'RGBA').save(OUT+nm+'.png')
            edge=[int((rgba[0,:,3]>24).sum()),int((rgba[-1,:,3]>24).sum()),int((rgba[:,0,3]>24).sum()),int((rgba[:,-1,3]>24).sum())]
            print(nm,t.shape[1],'x',t.shape[0],'box',box,'of',part.shape[1],part.shape[0],'touching top/bottom/left/right:',edge,'own m p99: %.2f'%np.percentile(m[~bg],97))
    im=np.array(Image.open(SRC+'V7-Gumblefish-and-Butterfly.jpg').convert('RGB')); rgba,m,bg=matte(im); H,W=im.shape[:2]
    for nm,(x0,y0,x1,y1) in (('gumble_calm',(0,0,W//2,H//2)),('gumble_laugh',(W//2,0,W,H//2)),('butterfly_open',(0,H//2,W//2,H)),('butterfly_side',(W//2,H//2,W,H))):
        t,box=tight(rgba[y0:y1,x0:x1]); Image.fromarray(t,'RGBA').save(OUT+nm+'.png'); print(nm,t.shape[1],'x',t.shape[0])
