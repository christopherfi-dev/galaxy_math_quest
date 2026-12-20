// Two jobs, one physical reserve. Pip loads original batteries. The cadet
// supplies the missing part from the single pack they choose to break apart.
const GMQAir=(()=>{
 const stages=['read','break','load','read','break','load','done'];
 // Number of tens, ones, missing ones, singles in the pump tray, missing tens.
 const runs=[[3,2,3,4,5],[2,3,4,2,3],[4,1,5,3,6],[3,1,2,3,4],[2,2,5,1,7],[3,3,3,2,6]];
 const value=a=>a[0]*100+a[1]*10+a[2];
 const size=a=>a.reduce((s,n)=>s+n,0);
 const minus=(a,b)=>a.map((n,i)=>n-b[i]);
 const fresh=(run=0)=>({v:1,run,stage:0,input:'',checked:false,help:false,seen:false,
   history:[],sent:[]});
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
 function act(d,key){
   const t=task(d);
   if(t.step==='done')return;
   if(key==='help'){d.help=!d.help;d.seen=true;return}
   if(t.step==='read'){
     if(key==='erase'){d.input=d.input.slice(0,-1);d.checked=false;return}
     if(typeof key==='string'&&/^[0-9]$/.test(key)){
       if(d.checked||d.input==='0')d.input='';
       if(d.input.length<3)d.input+=key;
       d.checked=false;return;
     }
   }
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
   const t=task(d),n=Number(d.input);
   if(d.checked&&!d.help){
     if(t.step==='read'){
       if(n===size(t.store))return 'You counted batteries. How much power is in each one?';
       return 'That’s too '+(n<value(t.store)?'low.':'high.')+' Check the numbers on the batteries.';
     }
     if(t.step==='break')return t.r?'That makes ones. We need more tens.':'That makes tens. We need more ones.';
     return value(load(t,n))<t.need?'Too little power. Try more '+t.word+'.':'Too much power. Count Pip’s batteries too.';
   }
   if(!d.help)return '';
   if(t.step==='read')return 'Start with the 100s. Then count the tens and ones.';
   if(t.step==='break')return t.r?'Which pack holds ten 10s?':'Which pack holds ten 1s?';
   return 'Count what Pip put in. Count on in '+t.word+' until you reach '+t.need+'.';
 }
 function restore(raw){
   if(!raw||raw.v!==1||!Number.isInteger(raw.run)||!runs[raw.run]||!Array.isArray(raw.history)||
      !Array.isArray(raw.sent)||typeof raw.input!=='string'||!/^(0|[1-9][0-9]{0,2})?$/.test(raw.input))return null;
   const d=fresh(raw.run);
   const enter=v=>{
     if(task(d).step==='read')for(const k of v)act(d,k);
     else act(d,v);
   };
   for(const a of raw.history){
     if(!a||a.step!==d.stage||d.stage>=6||!Number.isInteger(a.n)||a.n<0||a.n>999)return null;
     if(a.seen&&!d.seen)act(d,'help');
     if(task(d).step==='break')act(d,'break'+a.n);
     else{enter(String(a.n));act(d,'send')}
   }
   if(raw.seen&&!d.seen)act(d,'help');
   if(raw.help!==d.help)act(d,'help');
   if(!raw.checked&&d.stage<6&&task(d).step!=='break'){
     d.input='';d.checked=false;enter(raw.input);
   }
   return Object.keys(d).every(k=>JSON.stringify(raw[k])===JSON.stringify(d[k]))?d:null;
 }
 return {runs,fresh,task,value,exchange,load,correct,act,clue,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQAir;
