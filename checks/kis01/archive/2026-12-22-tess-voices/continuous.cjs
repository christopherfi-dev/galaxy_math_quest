const fs=require('fs'),vm=require('vm'),x={};
vm.runInNewContext(require('node:child_process').execFileSync('git',['show','3c554e0def2b9e87514ba49166b9103fdfef8ab9:checks/kis01/connected/tess.js'],{encoding:'utf8'}),x);
function route(path,room={},m={}){
 let id='home',p=x.tessTalk(m,id,room),lines=[p.words];
 for(const next of path.split(' ')){
   const choice=p.choices.find(c=>c[1]===next);
   if(!choice)throw Error(id+' to '+next);
   Object.assign(m,choice[2],{met:true});id=next;p=x.tessTalk(m,id,room);
   lines.push('You — '+choice[0],p.words);
 }
 return lines.join('\n');
}
for(const [k,paths] of Object.entries({
 flight:['two laugh squeak seats audience quiet ready count wait count wait count launch next cheese duck','two same hide seats together practice audience crew ready count launch next ocean whale bath home','two laugh together audience quiet ready audience crew ready count wait count launch next return brother','two same again seats practice together practice together audience crew ready count launch next cheese next'],
 paper:['fold duck homework captain name offer kept wind look home test inside note seats','fold letter brother miss earth name offer safe home offer kept wind look','fold learn short brother reply captain name offer kept home test nose inside learn tail light name test wind','fold duck stars helmet name offer kept wind look','fold letter note boot duck homework letter note reply seat name offer kept home'],
 sound:['noise echo moo ear plates knock code secret home code tell home code','noise monster pip bolts ear wall knock code tell home code secret','noise echo ear wall plates knock code tell','noise monster crumb knock code secret home code secret']
})){
 let lines=paths.map(path=>route(path));
 if(k==='paper')lines.push(route('test wind look',{ladder:true},{met:true,ship:true,name:'Little Comet'}));
 if(k==='sound')for(const code of ['monster','toast','friend'])lines.push(route('report moo ear plates knock sounds sneeze ear',{},{met:true,louReply:true,tell:true,code}));
 fs.writeFileSync('before/'+k+'-runs.txt',lines.join('\n\n'));
}
