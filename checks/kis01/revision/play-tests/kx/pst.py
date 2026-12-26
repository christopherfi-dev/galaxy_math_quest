"""Power Bay in every state, each after a true reload. pst.py PORT OUT DEV [old] [state letters ...]"""
import sys; sys.path.insert(0,sys.path[0]); from navkit import *
import os
_h=open('@WORK@/kx/old/Station.html').read()
def _code(n):
    a=_h.index('const '+n+'=(()=>{'); return 'window.'+n+_h[a+6+len(n):_h.index('\n})();',a)+6]
CODE='var module;'+'\n'.join(_code(n) for n in ('GMQWires','GMQSwap','GMQRadio','GMQAir','GMQCircuit','GMQBridge'))+r"""
window.KW=(s,rows)=>{const c=s.powerWires??=GMQBridge.create(GMQCircuit.fresh()),W=GMQWires;
  while(c.solved<rows){const b=c.boards[c.solved];W.values(b).forEach((v,i)=>{b.links[i]=v});b.pending=null;W.test(b);c.solved++}};
window.KR=(s,bots)=>{const p=s.powerSwap,W=GMQSwap,r=()=>s.radioCrew,R=GMQRadio;
  for(let i=0;i<9&&!p.done&&bots<0&&p.stage<-bots-1;i++){[...String(W.current(p).answer)].forEach(k=>W.act(p,k));W.act(p,'send');W.act(p,'next')}
  if(bots<0)return;
  for(let i=0;i<9&&!p.done;i++){[...String(W.current(p).answer)].forEach(k=>W.act(p,k));W.act(p,'send');if(!p.done)W.act(p,'next')}
  s.radioCrew=r()??R.varied();R.act(r(),'mission');
  for(let i=0;i<bots&&i<5;i++){if(r().bots[i].won)continue;R.act(r(),'bot'+i);const t=R.task(r());[...String(t.answer)].forEach(k=>R.act(r(),k));R.act(r(),'send');
    const b=r().bots[i];if(b.split){[...String(t.answer-b.split.light)].forEach(k=>R.act(r(),k));R.act(r(),'send')}R.act(r(),'crew')}
  if(bots>5)R.act(r(),'voice')};
window.KA=(s,sent)=>{const d=s.emergencyPower,A=GMQAir;for(let i=0;i<60&&d.sent.length<sent;i++){const t=A.prompt(d);
  if(t.step==='break'){A.act(d,t.r?'break100':'break10');continue}
  if(t.step==='load'){A.act(d,String((t.need-A.value(t.tray))/t.unit));A.act(d,'send');continue}
  [...String(t.step==='tray'?A.value(t.tray):A.value(t.store))].forEach(k=>A.act(d,k));A.act(d,'send')}return d.stage};
"""
IN="()=>{const s=rehearsal.story;s.loaded=true;s.load=[0,5,7,1,2,3,10]}"
STATES=[('a-new','()=>0'),
 ('b-part',"()=>{const s=rehearsal.story;KW(s,1);KR(s,2);KA(s,1);return s.emergencyPower.stage}"),
 ('c-fuse',"()=>{rehearsal.story.fuse=true;return 1}"),
 ('d-full',"()=>{const s=rehearsal.story;KW(s,2);KR(s,6);KA(s,2);s.taken.platechip=true;return [s.powerWires.solved,s.radioCrew.reply,s.emergencyPower.stage]}")]
def start(pw,port,out,dev,old=False):
    os.makedirs(out,exist_ok=True)
    g=Play.__new__(Play); g.dev=dev; g.out=out; g.errors=[]; w,h=SIZES[dev]; g.b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=g.b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,device_scale_factor=2 if dev!='land' else 1.4); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    if old: g.p.route('**/Station.html',lambda r:r.fulfill(path='@WORK@/kx/old/Station.html',content_type='text/html; charset=utf-8'))
    g.p.goto(f'http://127.0.0.1:{port}/Station.html',timeout=90000); g.w(1500); g.close(); go(g,'dock_nav')
    put(g,IN); go(g,'nav_power'); return g
def put(g,js):
    g.p.add_script_tag(content=CODE); r=g.ev(js); g.ev("()=>{kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}"); load(g)
    # Every message box first, then the new cards, until neither is left.
    for _ in range(4): g.close(); cards(g); g.close()
    return r
def skip(g):
    """Cards already taken, so a picture run needn't sit through them."""
if __name__=='__main__':
  port,out,dev=int(sys.argv[1]),*sys.argv[2:4]; want=[a for a in sys.argv[4:] if a!='old'] or [n[0] for n,_ in STATES]
  with sync_playwright() as pw:
    g=start(pw,port,out,dev,'old' in sys.argv)
    for i,(n,js) in enumerate(STATES):
        if n[0] in want:
            g.p.add_script_tag(content=CODE)
            r=[g.ev(j) for _,j in STATES[:i]]; r=put(g,js); print(n,r,P(g),flush=True); g.shot('p-'+n)
    print('errors',g.errors)
