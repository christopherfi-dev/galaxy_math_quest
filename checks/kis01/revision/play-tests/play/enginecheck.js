// The battle's new sentence against the engine, computer against computer. The result of every battle must match the class game's engine.
const fs=require('fs'),R='@REPO@/';
function engine(file){const h=fs.readFileSync(file,'utf8');const i=h.indexOf('/*PAGE-BEGIN*/')+14;let q=i+1;while(h[q]!=='"'||h[q-1]==='\\')q++;const page=JSON.parse(h.slice(i,q+1));
  const D=JSON.parse(page.match(/<script id="carddata" type="application\/json">([\s\S]*?)<\/script>/)[1]);const B=new Function(page.match(/\/\* ENGINE-BEGIN[\s\S]*?\/\* ENGINE-END \*\//)[0]+'\nreturn GMQBattle;')();B.load(D);return B}
const N=engine(process.argv[2]),O=engine(R+'docs/index.html');let stops=0,whole=0,exact=0,bad=0;const K=['standard','guardian','striker','lucky'];
function play(B,k,j,s,look){const S=B.newBattle(B.defaults(),Array(5).fill(K[k]),Array(5).fill(K[j]),s);let n=0;while(!S.over&&n++<300){const a0=B.cpuPick;let a,b;if(S.leader===0||S.opts.guard!=='lead'){a=B.cpuPick(S,0,null);b=B.cpuPick(S,1,S.opts.guard==='lead'?S.P[0].hand[a]:null)}else{b=B.cpuPick(S,1,null);a=B.cpuPick(S,0,S.P[1].hand[b])}
  B.startRound(S,a,b);B.swapBoth(S,null);B.steps(S).forEach(st=>{const r=B.need(S,st),c=r?B.cpuChoose(S,r):null;const hp=S.P.map(p=>p.parts.reduce((t,q)=>t+q.hp,0));const x=B.run(S,st,c);if(S.cur)S.cur.lines=S.cur.lines.concat(x.lines);
   if(look)x.sums.forEach(m=>{if(m.kind!=='stop')return;stops++;const lost=hp[m.side]-S.P[m.side].parts.reduce((t,q)=>t+q.hp,0);if(m.whole){whole++;if(m.answer===0)exact++}if(!!m.whole!==(lost===0)){bad++;if(bad<4)console.log('BAD',s,m,x.lines,lost)}})})}
 return JSON.stringify([S.over,S.log.length,S.P.map(p=>[p.shield,p.parts.map(q=>q.hp),p.hand])])}
let diff=0,T=0;for(let s=1;s<=2500;s++){const k=s%4,j=(s>>2)%4;T++;if(play(N,k,j,s,1)!==play(O,k,j,s,0))diff++}
console.log(T,'battles, different results:',diff,'| shield stops:',stops,'nothing through:',whole,'of them broken exactly:',exact,'wrong words:',bad);process.exit(diff||bad||!exact?1:0);
