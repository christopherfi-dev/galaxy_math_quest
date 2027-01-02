"""The lights of Voltara, made from the paintings themselves, so that no second painting is needed. make.py runs this.
For each place: NAME_lit, which is only what shines, in the painting's own brush marks. lights.json says where every light is, in the painting's own pixels:
R, C and I are the far windows of Home Street, Market Street and Factory Row, T is the tower's great ball, L the street lamps, the hall's door and the hall's
windows, W the plaza's other windows. The game switches them on one by one and makes the soft light round them itself."""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
IN=str(Path(__file__).resolve().parent/'originals')+'/'; OUT=sys.argv[1].rstrip('/')+'/'
W,H=2720,1530
def load(n): return np.asarray(Image.open(IN+n).convert('RGB')).astype(np.float32)
def blur(m,r): return np.asarray(Image.fromarray((np.clip(m,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)/255
def grow(m,n): return np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(2*n+1)))>127
def shrink(m,n): return np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(2*n+1)))>127
def shape(draw):
    k=4; im=Image.new('L',(W,H),0); draw(ImageDraw.Draw(im)); return np.asarray(im).astype(np.float32)/255
def warm(a,m,lo=(238,150,52),hi=(255,238,170),r=9):
    """Warm light in the shape m: deeper at the edges, pale in the middle, with the painting's own brush marks."""
    L=a.mean(2); soft=blur(L,14); mark=np.clip(1+(L-soft)/150,.8,1.25)
    deep=np.clip(blur(m,r)*1.7-.75,0,1)[...,None]
    c=(np.array(lo)*(1-deep)+np.array(hi)*deep)*mark[...,None]
    return np.clip(c,0,255)
def save(name,rgb,al,q=86):
    s=(2360,1328); im=Image.fromarray(np.dstack([rgb,np.clip(al,0,1)*255]).astype(np.uint8),'RGBA')
    # no dark rim when it is made smaller: the colour goes on under the clear part
    im=im.resize(s,Image.LANCZOS); im.save(OUT+f'voltara_{name}.webp',quality=q,method=6,alpha_quality=90); return im
BOX={}
def panes(quads):
    """Panes of glass by their corners, with soft edges."""
    m=np.zeros((H,W),np.float32); k=8
    for q in quads:
        x0,y0=int(min(x for x,_ in q))-2,int(min(y for _,y in q))-2; w,h=int(max(x for x,_ in q))+3-x0,int(max(y for _,y in q))+3-y0
        im=Image.new('L',(w*k,h*k),0); ImageDraw.Draw(im).polygon([((x-x0)*k,(y-y0)*k) for x,y in q],fill=255); m[y0:y0+h,x0:x0+w]=np.maximum(m[y0:y0+h,x0:x0+w],np.asarray(im.resize((w,h),Image.BOX)).astype(np.float32)/255)
    return m

def plaza():
    a=load('V5-Power-Plaza.jpg'); R,G,B=a[...,0],a[...,1],a[...,2]; L=.3*R+.6*G+.1*B; yy,xx=np.mgrid[0:H,0:W]
    def box(x0,y0,x1,y1): return (xx>=x0)&(xx<x1)&(yy>=y0)&(yy<y1)
    BIG=[(0,655,272,820),(272,800,672,882),(1516,752,1850,1000),(1900,700,2010,985),(2120,500,2230,760),(2374,690,2486,985),(2580,715,2652,985)]; big=sum(box(*b) for b in BIG)>0
    t=(G>R+6)&(B>R+4)&(abs(G-B)<38)&(L<186)&big
    t=shrink(grow(t,3),3); m=blur(t,1.1)
    # the small windows, by where they are
    SMALL=[(672,684,712,746),(744,690,784,752),(744,784,784,848),(840,820,900,862),(338,480,432,586),(350,596,420,706),(1380,640,1412,770),(1446,640,1470,690),(1470,750,1500,815),(1276,832,1420,880)]; small=sum(box(*b) for b in SMALL)>0
    d=(G>R+2)&(B>R-2)&(L<170)&small; d=shrink(grow(d,2),2); m=np.maximum(m,blur(d,1.0))
    col=warm(a,m)
    # the four street lamps: two panes of glass each, between the dark bars
    LAMPS=[((218.4,816.6),(233.4,816.6),(232.8,851.6),(226.2,851)),((236.8,816.6),(250.9,817),(244.2,851),(236.8,851.6)),((702.2,850.8),(712.2,850.8),(712,874.1),(707,873.9)),((714.5,850.8),(724.5,851),(719.9,873.9),(714.3,874.1)),
           ((1441.6,854.5),(1450.4,854.5),(1450.4,876),(1445.4,875.5)),((1452.9,854.5),(1461.9,854.5),(1457.9,875.5),(1452.9,876)),((1738.8,836.1),(1750,836),(1750,862.4),(1744.1,861.8)),((1753.3,835.5),(1763.5,835.3),(1759.8,861.8),(1753.3,862.4))]
    q=panes(LAMPS); col=np.where((q>.02)[...,None],np.array([255,240,184],np.float32)*np.clip(1+(L-blur(L,12))/260,.92,1.06)[...,None],col); m=np.maximum(m,q)
    # the great ball: a small sun inside, the copper claws stay in front
    cx,cy,rr=1049,261,124; dd=np.hypot(xx-cx,yy-cy); ball=dd<rr
    copper=(R>G+18)&(R>B+26)&box(cx-140,cy-60,cx+140,cy+140); copper=grow(shrink(copper,1),3)
    inky=(L<60)&copper; q=blur(ball&~copper,1.2); u=np.clip(dd/rr,0,1)[...,None]
    sun=np.array([255,250,222])*(1-u)+np.array([255,206,96])*u; sun=sun*np.clip(1+(L-blur(L,20))/210,.86,1.12)[...,None]
    col=np.where((q>.02)[...,None],sun,col); m=np.maximum(m,q)
    # the hall is lit inside: its open door
    door=box(2110,845,2250,1062)&(L>96)&(abs(R-B)<46)&(xx>2160)
    door=shrink(grow(door,2),2); q=blur(door,1.4)*.78; col=np.where((q>.02)[...,None]&(m<.05)[...,None],np.clip(a*.35+np.array([255,206,120])*.66,0,255),col); m=np.maximum(m,q)
    lamps=[(217,815,252,853),(701,849,726,876),(1440,853,1463,878),(1737,834,1765,864)]; hall=BIG[3:]; far=sorted(BIG[:2]+SMALL)+[BIG[2]]
    BOX['plaza']={'T':[(915,125,1185,405)],'L':lamps+[(2150,845,2250,1062)]+hall,'W':far}; save('plaza_lit',np.clip(col,0,255),m)
    return a,col,m

def dots(name,src,wins,balls=()):
    """A far city: small painted windows, each where the painter's buildings have room for one. wins: [street,x,y,w,h,kind]"""
    a=load(src); yy,xx=np.mgrid[0:H,0:W]; L=a.mean(2)
    im=Image.new('L',(W*2,H*2),0); d=ImageDraw.Draw(im)
    for k,x,y,w,h,kind in wins:
        b=[2*(x-w/2),2*(y-h/2),2*(x+w/2),2*(y+h/2)]
        if kind=='o': d.ellipse(b,fill=255)
        elif kind=='a': d.pieslice([b[0],b[1],b[2],b[1]+2*w],180,360,fill=255); d.rectangle([b[0],b[1]+w,b[2],b[3]],fill=255)
        else: d.rounded_rectangle(b,3,fill=255)
    m=np.asarray(im.resize((W,H),Image.LANCZOS)).astype(np.float32)/255
    col=warm(a,m,(246,168,60),(255,236,160),3)
    for cx,cy,rr in balls:
        dd=np.hypot(xx-cx,yy-cy); R,G,B=a[...,0],a[...,1],a[...,2]; copper=(R>G+18)&(R>B+26)&(dd<rr*1.2); copper=grow(shrink(copper,1),2)
        q=blur((dd<rr)&~copper,1); u=np.clip(dd/rr,0,1)[...,None]; sun=np.array([255,250,220])*(1-u)+np.array([255,204,92])*u
        col=np.where((q>.02)[...,None],sun,col); m=np.maximum(m,q)
    BOX[name]={k:[(int(x-w/2-4),int(y-h/2-4),int(x+w/2+4),int(y+h/2+4)) for q,x,y,w,h,_ in wins if q==k] for k in 'RCI'}
    if balls: BOX[name]['T']=[(cx-rr-8,cy-rr-8,cx+rr+8,cy+rr+8) for cx,cy,rr in balls]
    save(name+'_lit',col,m)
    return a,col,m

# the far city from the Landing Meadow: Home Street on the left, Market Street in the middle, Factory Row's low roofs on the right
MEADOW=[]
def put(k,pts,w,h,kind='r'): MEADOW.extend([k,x,y,w,h,kind] for x,y in pts)
put('R',[(329,600),(346,599),(370,598),(396,599),(410,600),(424,600),(438,601)],10,16,'o'); put('R',[(331,637),(348,637),(396,634),(410,635),(424,636),(438,636)],10,16,'o')
put('R',[(340,682),(364,684),(402,684),(426,682)],11,17,'o')
put('R',[(437,798),(457,798),(481,798),(513,798),(536,798),(557,797)],11,13,'o')
put('R',[(212,655),(212,692),(212,729),(240,660),(240,697),(240,734)],9,18,'a'); put('R',[(532,668),(532,705),(572,705),(572,735)],9,18,'a')
put('R',[(240,812),(262,814),(286,814),(240,844)],12,16,'a'); put('R',[(28,690),(58,690),(28,724),(58,724)],12,14)
put('C',[(997,826),(1020,826),(1050,826),(1081,826),(1100,826),(1122,826)],12,13,'o')
put('C',[(1086,640),(1086,682),(1086,724),(1108,640),(1108,682),(1108,724)],10,20,'a'); put('C',[(1172,690),(1172,730),(1172,770)],10,20,'a')
put('C',[(936,735),(936,770),(992,735)],11,19,'a'); put('C',[(1268,720),(1268,760),(1296,725),(1296,765)],10,20,'a')
put('C',[(1260,897),(1305,900),(1355,900)],15,26,'a'); put('C',[(1383,765),(1383,792),(1408,765),(1408,792)],9,14,'o')
put('I',[(1458,858),(1478,858),(1458,886),(1478,886)],9,14,'a'); put('I',[(1755,770),(1755,800),(1755,830),(1772,785),(1772,815)],7,11); put('I',[(1715,832),(1802,850),(1877,828),(1877,848),(1943,870)],8,9)
put('I',[(1335,797),(1346,815),(1452,802),(1500,830),(1520,830)],7,9)
RIVER=[]
def rput(k,pts,w,h,kind='r'): RIVER.extend([k,x,y,w,h,kind] for x,y in pts)
rput('R',[(1684,838),(1728,838),(1750,838)],11,13); rput('R',[(1848,842),(1888,842),(1912,842)],11,13); rput('R',[(1806,786),(1806,812)],9,13,'a')
rput('C',[(1912,722),(1938,722),(1912,750),(1938,750),(1912,778)],9,14); rput('I',[(2022,754),(2044,754),(2022,782)],9,14,'a'); rput('I',[(2104,786),(2124,786)],9,10)

def hall():
    """The Council Hall: the evening stands in its three windows and its open door (hall_eve), and the little tower on the plan table shines (hall_lit)."""
    a=load('V6-Energy-Council-Hall.jpg'); R,G,B=a[...,0],a[...,1],a[...,2]; L=.3*R+.6*G+.1*B; yy,xx=np.mgrid[0:H,0:W]
    def glass(x0,x1,top,cy,bot):
        r=(x1-x0)/2
        return shape(lambda d:(d.pieslice([x0,cy-r,x1,cy+r],180,360,fill=255),d.rectangle([x0,cy,x1,bot],fill=255)))>.5
    g=glass(1382,1548,410,493,877)|glass(1676,1877,335,435,876)|glass(2005,2172,410,493,877)
    door=shape(lambda d:d.polygon([(80+x,360+y) for x,y in ((130,78),(100,120),(80,190),(72,240),(72,965),(205,858),(207,470),(200,200),(178,130),(155,92))],fill=255))>.5
    bars=(R>G+22)&(L<150); bars=grow(bars,2); g=g&~bars
    m=blur(shrink(grow(g,2),2)|door,1.3)
    y=np.clip((yy-335)/(877-335),0,1); stops=[(0,(80,66,136)),(.45,(150,98,152)),(.8,(206,132,142)),(1,(150,104,150))]
    tint=np.stack([np.interp(y,[q[0] for q in stops],[q[1][i] for q in stops]) for i in range(3)],-1)
    col=a*tint/255*1.06
    s2=(2360,1328); im=Image.fromarray(np.dstack([np.clip(col,0,255),m*255]).astype(np.uint8),'RGBA').resize(s2,Image.LANCZOS); im.save(OUT+'voltara_hall_eve.webp',quality=84,method=6,alpha_quality=90)
    cx,cy,rr=1058,830,36; dd=np.hypot(xx-cx,yy-cy); copper=(R>G+18)&(R>B+26)&(dd<rr*1.25); copper=grow(shrink(copper,1),1)
    q=blur((dd<rr)&~copper,1); u=np.clip(dd/rr,0,1)[...,None]; sun=np.array([255,250,220])*(1-u)+np.array([255,206,96])*u; col=np.where((q>.02)[...,None],sun,a*0)
    BOX['hall']={'T':[(cx-rr-8,cy-rr-8,cx+rr+8,cy+rr+8)]}; save('hall_lit',col,q)
if __name__=='__main__':
    plaza(); dots('meadow','V3-Landing-Meadow.jpg',MEADOW,[(1635,508,47)]); dots('river','V4-Sparkling-River.jpg',RIVER); hall()
    json.dump(BOX,open(OUT+'lights.json','w'),separators=(',',':')); print({k:{g:len(b) for g,b in v.items()} for k,v in BOX.items()})
