// Two jobs, one physical reserve. Lamp Bot loads original batteries. The cadet
// supplies the missing part from the single pack they choose to break apart.
const GMQAir=(()=>{
 const stages=['read','break','load','read','break','load','done'];
 // Number of tens, ones, missing ones, singles in the pump tray, missing tens.
 const runs=[[3,2,3,4,5],[2,3,4,2,3],[4,1,5,3,6],[3,1,2,3,4],[2,2,5,1,7],[3,3,3,2,6]];
 const value=a=>a[0]*100+a[1]*10+a[2];
 const size=a=>a.reduce((s,n)=>s+n,0);
 const minus=(a,b)=>a.map((n,i)=>n-b[i]);
 const fresh=(run=0)=>({v:2,run,stage:0,input:'',checked:false,help:false,seen:false,
   history:[],sent:[],trays:[null,null],carried:0});
 function task(d){
   const [t,o,first,small,last]=runs[d.run];
   const r=d.stage>=3?1:0,step=stages[d.stage],unit=r?10:1;
   const base=[2,t,o],store=d.sent.reduce((a,record)=>minus(exchange(a,record.unit),record.load),base);
   const tray=r?[0,1,small]:[1,t-2,o];
   const need=value(tray)+(r?last:first)*unit;
   return {r,step,unit,need,base,store,tray,word:r?'tens':'ones',part:r?'Air pumps':'Life support'};
 }
 function exchange(a,unit){
   const b=a.slice(),k=unit===1?1:0;
   b[k]--;b[k+1]+=10;return b;
 }
 function load(t,n){
   const tray=t.tray.slice();
   tray[t.r?1:2]+=n;return tray;
 }
 function correct(t,n){
   if(t.step==='read')return n===value(t.store);
   if(t.step==='break')return n===t.unit*10;
   return t.step==='load'&&n>=1&&n<=10&&value(load(t,n))===t.need;
 }
 // Keep the two new tray readings separate from the earlier supply and
 // transfer records. An old pending transfer can wait behind its tray reading.
 const blank=()=>({input:'',checked:false,help:false,seen:false,attempts:[],confirmed:false});
 function prompt(d){
   const t=task(d),check=d.trays[t.r];
   if(t.step==='load'&&!check?.confirmed)return {...t,step:'tray',field:check||blank()};
   return {...t,field:d,packed:check?.confirmed?Number(check.input):null};
 }
 function edit(field,key){
   if(key==='erase'){field.input=field.input.slice(0,-1);field.checked=false;return}
   if(typeof key==='string'&&/^[0-9]$/.test(key)){
     if(field.checked||field.input==='0')field.input='';
     if(field.input.length<3)field.input+=key;
     field.checked=false;
   }
 }
 function trayAct(t,b,key){
   if(b.confirmed)return;
   if(key==='help'){b.help=!b.help;b.seen=true;return}
   if(key!=='send'){edit(b,key);return}
   if(!b.input||b.checked)return;
   const n=Number(b.input);
   b.attempts.push({n,seen:b.seen});
   b.help=false;b.checked=true;b.confirmed=n===value(t.tray);
 }
 function act(d,key){
   const t=prompt(d);
   if(t.step==='tray'){
     d.trays[t.r]=t.field;trayAct(t,t.field,key);return;
   }
   advance(d,key);
 }
 function advance(d,key){
   const t=task(d);
   if(t.step==='done')return;
   if(key==='help'){d.help=!d.help;d.seen=true;return}
   if(t.step==='read'&&key!=='send'){edit(d,key);return}
   if(t.step==='load'&&typeof key==='string'&&/^([1-9]|10)$/.test(key)){
     d.input=key;d.checked=false;return;
   }
   if(t.step==='break'){
     if(!['break10','break100'].includes(key))return;
     d.input=key.slice(5);
   }else if(key!=='send'||!d.input||d.checked)return;
   const n=Number(d.input);
   d.history.push({step:d.stage,n,seen:d.seen});
   d.help=false;
   if(!correct(t,n)){d.checked=true;return}
   if(t.step==='load')d.sent.push({unit:t.unit,load:load(t,n)});
   d.stage++;d.input='';d.checked=d.help=d.seen=false;
 }
 function clue(d){
   const t=prompt(d),b=t.field,n=Number(b.input),tray=t.step==='tray';
   const countOn='Start at '+t.packed+'. Count by '+t.word+' to '+t.need+'.';
   if(b.checked&&!b.help){
     if(t.step==='read'||tray){
       const cells=tray?t.tray:t.store;
       if(n===size(cells))return 'That’s how many batteries there are. How much power does each one give?';
       if(!tray&&t.r)return 'Add the batteries shown. Life support’s batteries are already gone.';
       return 'That’s too '+(n<value(cells)?'low.':'high.')+' Add the numbers on the batteries.';
     }
     if(t.step==='break')return t.r?'10 is one ten. We need exactly 10 tens.':'100 is worth 100 ones. We need exactly 10 ones.';
     return (value(load(t,n))<t.need?'Too few. ':'Too many. ')+countOn;
   }
   if(!b.help)return '';
   if(t.step==='read')return t.r?'Subtract '+value(d.sent[0].load)+' from '+value(t.base)+', or add the hundreds, tens and ones shown.':'Start with the hundreds. Then count the tens and ones.';
   if(tray)return t.r?'Start at 10. Count the ones in Lamp Bot’s tray.':'Start with 100. Add the numbers on the other batteries in the tray.';
   if(t.step==='break')return t.r?'Count by tens. Each row has five batteries.':'Count by ones. Each row has five batteries.';
   return countOn;
 }
 function restoreTray(t,s){
   if(!s||!Array.isArray(s.attempts)||typeof s.input!=='string'||!/^(0|[1-9][0-9]{0,2})?$/.test(s.input))return null;
   const b=blank();
   for(const a of s.attempts){
     if(!a||!Number.isInteger(a.n)||a.n<0||a.n>999||b.confirmed)return null;
     if(a.seen&&!b.seen)trayAct(t,b,'help');
     for(const k of String(a.n))trayAct(t,b,k);
     trayAct(t,b,'send');
   }
   if(s.seen&&!b.seen)trayAct(t,b,'help');
   if(s.help!==b.help)trayAct(t,b,'help');
   if(!s.checked&&!b.confirmed){b.input='';b.checked=false;for(const k of s.input)edit(b,k)}
   return JSON.stringify(s)===JSON.stringify(b)?b:null;
 }
 function restore(raw){
   if(!raw||![1,2].includes(raw.v)||!Number.isInteger(raw.run)||!runs[raw.run]||!Array.isArray(raw.history)||
      !Array.isArray(raw.sent)||typeof raw.input!=='string'||!/^(0|[1-9][0-9]{0,2})?$/.test(raw.input))return null;
   const d=fresh(raw.run);
   const enter=v=>{
     if(task(d).step==='read')for(const k of v)advance(d,k);
     else advance(d,v);
   };
   for(const a of raw.history){
     if(!a||a.step!==d.stage||d.stage>=6||!Number.isInteger(a.n)||a.n<0||a.n>999)return null;
     if(a.seen&&!d.seen)advance(d,'help');
     if(task(d).step==='break')advance(d,'break'+a.n);
     else{enter(String(a.n));advance(d,'send')}
   }
   if(raw.seen&&!d.seen)advance(d,'help');
   if(raw.help!==d.help)advance(d,'help');
   if(!raw.checked&&d.stage<6&&task(d).step!=='break'){
     d.input='';d.checked=false;enter(raw.input);
   }
   const old=raw.v===1;
   if(!old&&(!Array.isArray(raw.trays)||raw.trays.length!==2||!Number.isInteger(raw.carried)||
     raw.carried<0||raw.carried>d.sent.length))return null;
   d.carried=old?d.sent.length:raw.carried;
   for(let i=0;i<2;i++){
     if(!old&&raw.trays[i]!==null){
       if(d.stage<2+3*i||i<d.carried)return null;
       const restored=restoreTray(task({...d,stage:2+3*i}),raw.trays[i]);
       if(!restored)return null;
       d.trays[i]=restored;
     }
     if(i>=d.carried&&i<d.sent.length&&!d.trays[i]?.confirmed)return null;
   }
   if(old)raw={...raw,v:2,carried:d.carried,trays:[null,null]};
   return Object.keys(d).every(k=>JSON.stringify(raw[k])===JSON.stringify(d[k]))?d:null;
 }
 return {runs,fresh,task,prompt,value,exchange,load,correct,act,clue,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQAir;
