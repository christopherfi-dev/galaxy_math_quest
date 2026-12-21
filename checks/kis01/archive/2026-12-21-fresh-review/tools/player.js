// screen-only player: node player.js <port> <outdir> <url> <w> <h>
const {chromium}=require('playwright');const http=require('http');const fs=require('fs');
const [,,port,out,url,w,h]=process.argv;fs.mkdirSync(out,{recursive:true});
(async()=>{
 const px=process.env.HTTPS_PROXY||process.env.https_proxy;
 const local=/^http:\/\/(127|localhost)/.test(url);
 const b=await chromium.launch(px&&!local?{proxy:{server:px}}:{});
 let c=await b.newContext({viewport:{width:+w,height:+h},hasTouch:true,isMobile:true,ignoreHTTPSErrors:false});
 let p=await c.newPage();let n=0;const errs=[];
 const hook=p=>{p.on('pageerror',e=>errs.push(String(e)));p.on('dialog',d=>{errs.push('dialog: '+d.message());d.accept()})};hook(p);
 await p.goto(url,{waitUntil:'load',timeout:180000});
 const log=l=>fs.appendFileSync(out+'/actions.log',new Date().toISOString()+' '+l+'\n');
 const shot=async()=>{const f=`${out}/${String(++n).padStart(3,'0')}.png`;await p.screenshot({path:f});return f};
 http.createServer(async(q,r)=>{const u=new URL(q.url,'http://x');const a=k=>u.searchParams.get(k);let o='';
  try{switch(u.pathname){
   case'/shot':break;
   case'/tap':await p.touchscreen.tap(+a('x'),+a('y'));break;
   case'/hold':{await p.mouse.move(+a('x'),+a('y'));await p.mouse.down();await p.waitForTimeout(+(a('ms')||800));await p.mouse.up();break}
   case'/drag':{await p.mouse.move(+a('x'),+a('y'));await p.mouse.down();await p.mouse.move(+a('x2'),+a('y2'),{steps:15});await p.mouse.up();break}
   case'/scroll':await p.mouse.move(+a('x'),+a('y'));await p.mouse.wheel(0,+a('dy'));break;
   case'/type':await p.keyboard.type(a('t'),{delay:20});break;
   case'/key':await p.keyboard.press(a('k'));break;
   case'/wait':await p.waitForTimeout(+a('ms'));break;
   case'/reload':await p.reload({waitUntil:'load',timeout:180000});break;
   case'/size':await p.setViewportSize({width:+a('w'),height:+a('h')});break;
   case'/text':o=await p.evaluate(()=>document.body.innerText);r.end(o);return;
   case'/errors':r.end(JSON.stringify(errs));return;
   case'/eval':if(process.env.BLIND){r.end('not available');return}{let s='';for await(const d of q)s+=d;o=JSON.stringify(await p.evaluate(s));r.end(String(o));return}
   case'/quit':r.end('bye');await b.close();process.exit();
   default:r.end('unknown');return}
   log(q.url);if(a('t')===null||1)await p.waitForTimeout(+(a('settle')||700));r.end(await shot()+'\n')
  }catch(e){r.end('ERR '+e.message)}}).listen(+port,()=>console.log('ready'));
})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
