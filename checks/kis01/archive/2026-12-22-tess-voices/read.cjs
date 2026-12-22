const vm=require('vm'),fs=require('fs');
const x={};
const src=require('node:child_process').execFileSync('git',['show','3c554e0def2b9e87514ba49166b9103fdfef8ab9:checks/kis01/connected/tess.js'],{encoding:'utf8'});
vm.runInNewContext(src,x);
const groups={paper:'fold duck moon homework stars learn short tail brother letter note boot miss reply joke spell trick circle flag light earth seat helmet captain name offer safe kept test nose inside wind look',sound:'sounds splash diver sneeze noise monster crumb pip bolts echo moo ear wall plates knock code tell secret report',flight:'two same laugh again hide squeak seats practice together audience quiet crew ready count wait launch next cheese ocean whale bath return'};
const map={},results={};
for(const [k,v] of Object.entries(groups)){
 results[k]=[];for(const node of v.split(' '))map[node]=k;
}
let queue=[[{},'home',[]]],seen=new Set,edges=new Set;
const extras=[
 {name:'Little Comet',ship:true},{name:'Little Comet'},{code:'friend',tell:false},{code:'monster',tell:true},{code:'toast',louReply:true,tell:true,reported:true},{code:'friend',louReply:true,tell:true},{code:'monster',louReply:true,tell:true},{code:'toast',louReply:true,tell:true},{flight:'quiet',signal:'wave',place:'Earth'},{flight:'crew',mouse:true},{flight:'quiet',signal:'tap',ship:true,name:'Star Duck'},{noise:true},{met:true}];
for(const e of extras)queue.push([{...e,met:true},'home',[]]);
for(const audience of ['crew','quiet'])for(const duet of [true,false])for(const signal of ['tap','wave'])queue.push([{audience,duet,signal},'ready',[]]);
while(queue.length){
 const [m,id,path]=queue.shift(),p=x.tessTalk(m,id);
 const key=[id,p.words,...p.choices.map(c=>c[0])].join('|');
 if(seen.has(key))continue;seen.add(key);
 for(const [line,to,patch] of p.choices){
  const n={...m,...patch,met:true},reply=x.tessTalk(n,to);
  const seq=[...path,p.words,'You — '+line];
  const branch=id==='home'?map[to]:map[id];
  if(!branch)throw Error(id);
  const edge=[id,line,reply.words].join('|');
  if(!edges.has(edge))results[branch].push([...seq.slice(-4),reply.words].join('\n'));
  edges.add(edge);
  if(to!=='home')queue.push([n,to,seq]);
 }
}
for(let k of Object.keys(results)){
 let end=fs.existsSync('extra-'+k+'.txt')?fs.readFileSync('extra-'+k+'.txt','utf8'):'';
 fs.writeFileSync(process.argv[2]+'/'+k+'.txt',results[k].join('\n\n')+'\n\n'+end);
 console.log(k,results[k].length);
}
