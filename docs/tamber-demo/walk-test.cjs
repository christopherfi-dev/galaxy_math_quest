const fs=require('fs'),vm=require('vm');
const src=f=>fs.readFileSync(f+'.js','utf8');
const mock={console,performance,document:{getElementById(){return {getContext(){return {}}}}},Image:class{},ResizeObserver:class{observe(){}},art:k=>k,requestAnimationFrame:()=>{}};
vm.runInNewContext(src('rooms')+src('rules')+src('play')+src('jobs')+src('terrain')+src('world').split('refresh();scene();tell(')[0]+`
let ntest=0,err=0;
for(let id of Object.keys(ROOMS)){
 s.room=id;grid();
 const [x,y]=where().start;let start=nearest({x,y});
 let q=[start],seen=new Set(q);for(let i=0;i<q.length;i++)for(let v of q[i].adj)if(!seen.has(v)){seen.add(v);q.push(v)}
 const pts=[...where().ways.map(w=>w[1]),...Object.values(where().things)];
 let longest=0;
 for(let [a,b,c,d] of pts){
 hero={x:start.x,y:start.y};let path=route({x:(a+c)/2,y:d});let end=path.at(-1);
 walking={t:0,phase:0,fn(){},path,end};
 let n=0;pan={};
 while(walking&&n<900){tick(20);if(!safe(hero.x,hero.y)){err++;break}n++}
 if(walking||dist(hero,end)>0.01)err++;longest=Math.max(longest,n*20);ntest++;
 }
 console.log(id,'unreachable',nodes.length-q.length,'start',start.x,start.y,'max ms',longest,'errors',err)
}
if(err)throw Error("Walk test failures: "+err);console.log(ntest,"walks passed");
`,mock)
