(()=>{
const sets={},counts={},table={},waterKeys=new Map();
const add=(k,x)=>{(sets[k]||(sets[k]=new Set())).add(x)},hit=(k,x=true)=>{if(x)counts[k]=(counts[k]||0)+1},assert=(ok,label)=>{if(!ok)throw Error(label)};
for(let i=1;i<=2000;i++){
 TS().seed=i;
 const f=tjNums(),w=tjWarm(),s=tjNums3(),p=tjNums2(),{j,rate,limit}=tjCheckFresh(s);
 const {day,stored,add:need}=tjWaterPlan(w);
 assert(s.months[j]<3&&limit===5*rate*s.months[j]&&limit<s.stock[j],'label');
 add('date',s.stock[j]+' / '+s.months[j]+' / '+rate+' / '+limit);hit('stockOnly',limit===Math.floor((s.stock[j]-1)/5)*5);
 assert(f.fuel.length===f.dist.length&&f.fuel.length<=6,'flight length');
 const high=Math.max(...f.fuel), low=Math.min(...f.dist);
 assert(f.fuel.filter((x,k)=>x===high&&f.dist[k]===low).length===1&&f.fuel[f.pull]===high&&f.dist[f.pull]===low,'selection');
 assert(f.fuel.filter(x=>x===high).length>1&&f.dist.filter(x=>x===low).length>1,'ties');
 hit('laterShortest',f.dist.lastIndexOf(low)===f.pull);hit('laterHighest',f.fuel.lastIndexOf(high)===f.pull);
 hit('thirdFromLast',f.pull===f.fuel.length-3);hit('prevNoFuel',f.pull===f.fuel.indexOf(0)-1);
 add('logs',f.fuel.length);add('pairs',high+'/'+low);
 assert(Number.isInteger(stored)&&stored>0&&stored<2*day&&need===2*day-stored,'water');
 hit('old shortcut',need===day+w.each);
 const key=[w.beds,w.each,w.can].join(',');if(!waterKeys.has(key))waterKeys.set(key,new Set());waterKeys.get(key).add(stored);
 const answers=p.power.map((x,j)=>[x,j]).sort((a,b)=>b[0]-a[0]),cfg=p.power.slice();cfg[answers[0][1]]=30;cfg[answers[1][1]]=30;
 const valid=tjDialCheck(p,cfg);assert(valid.moved===2&&valid.freed===answers[0][0]+answers[1][0]-60&&valid.freed>=p.need,'pair');
 cfg[answers[2][1]]=30;assert(tjDialCheck(p,cfg)===null,'three');
 const expected=tNums(i);TJ().done.j3=true;assert(JSON.stringify(tjNums())===JSON.stringify(expected),'legacy');TJ().flightDataVersion=2;assert(JSON.stringify(tjNums())===JSON.stringify(f),'new saved log');
 delete TJ().done.j3;delete TJ().flightDataVersion;
}
console.log(counts,sets,'water keys',waterKeys.size,'smallest number of fills',Math.min(...[...waterKeys.values()].map(s=>s.size)));
})()
