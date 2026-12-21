# act.py port montage.png cols width step...   step: "x,y" | label | ~ms | >typed text | !Key | ?(print visible text only) ; '#' suffix none
import sys,json,urllib.request as U,urllib.parse as P,subprocess,time
U.install_opener(U.build_opener(U.ProxyHandler({})))
port,out,cols,w=sys.argv[1:5];steps=sys.argv[5:];B=f'http://127.0.0.1:{port}'
g=lambda p:U.urlopen(B+p,timeout=60).read().decode().strip()
ev=lambda s:json.loads(U.urlopen(B+'/eval',data=s.encode(),timeout=60).read().decode() or 'null')
VT='''(()=>{const o=[];const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(!b.width||b.bottom<0||b.top>innerHeight||b.right<0||b.left>innerWidth)continue;const cx=Math.min(innerWidth-1,Math.max(0,b.left+b.width/2)),cy=Math.min(innerHeight-1,Math.max(0,b.top+b.height/2));const h=document.elementFromPoint(cx,cy);if(getComputedStyle(e).visibility=="hidden")continue;if(h&&!(e.contains(h)||h.contains(e)))continue;o.push(t)}return o.join(" | ")})()'''
FB='''(l=>{const v=[...document.querySelectorAll("button,[role=button],a,input,select,summary,svg [data-n],label")].filter(b=>{const r=b.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return 0;const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return h&&(b.contains(h)||h.contains(b))});const n=b=>((b.innerText||"")+" "+(b.getAttribute("aria-label")||"")).replace(/\\s+/g," ").trim().toLowerCase();l=l.toLowerCase();const b=v.find(b=>n(b)==l||(b.innerText||"").trim().toLowerCase()==l||(b.getAttribute("aria-label")||"").toLowerCase()==l)||v.find(b=>n(b).startsWith(l))||(l.length>3&&v.find(b=>n(b).includes(l)));if(!b)return null;const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})'''
shots=[];last=''
for s in steps:
    if s[0]=='~': f=g('/wait?settle=1&ms='+s[1:])
    elif s[0]=='>': f=g('/type?settle=200&t='+P.quote(s[1:]))
    elif s[0]=='!': f=g('/key?settle=900&k='+s[1:])
    elif s=='?': f=g('/shot')
    elif s.replace(',','').replace('.','').isdigit() and ',' in s:
        x,y=s.split(',');f=g(f'/tap?x={x}&y={y}&settle=1100')
    else:
        xy=None;t=time.time()
        while xy is None and time.time()-t<4:
            xy=ev(FB+'('+json.dumps(s)+')')
            if xy is None: time.sleep(.25)
        if xy is None: print(f'[{s}] NOT FOUND - stop');shots.append(g('/shot'));break
        else: f=g(f'/tap?x={xy[0]}&y={xy[1]}&settle=700')
    v=ev(VT);keep=v!=last or s=='?';print(f'[{s}] {f[-7:]} ::',v if v!=last else '(same words)');last=v
    if keep: shots.append(f)
if out!='-' and shots: subprocess.run(['python3','m.py',out,cols,w]+shots)
