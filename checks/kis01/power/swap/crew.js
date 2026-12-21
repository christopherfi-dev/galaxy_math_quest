// Five robots in one radio chain. The balance is derived from successful
// exchanges so changing order, leaving and retrying cannot spend power twice.
const GMQRadio=(()=>{
 const swap=typeof module==='object'&&module.exports?require('./model.js'):GMQSwap;
 const crew=[
   {name:'Zip',unit:1,large:1},
   {name:'Lux',unit:10,large:1},
   {name:'Kip',unit:1,large:2},
   {name:'Sol',unit:10,large:2},
   {name:'Echo',unit:1,large:3}
 ];
 const entry=(show=false)=>({input:'',opened:show,checked:false,won:false,viewed:show,attempts:[]});
 function make(loose=[4,1,2,3,0]){
   return {v:2,loose,started:false,active:-1,reply:'',order:[],carried:0,bots:crew.map(()=>entry())};
 }
 function varied(rng=Math.random){
   const pool=[1,2,3,4],pick=()=>pool.splice(Math.floor(rng()*pool.length),1)[0];
   return make([pick(),pick(),pick(),pick(),0]);
 }
 function task(d,i=d.active){
   const bot=crew[i],loose=d.loose[i],answer=10*bot.large+loose;
   return {...bot,size:10*bot.unit,loose,answer,power:answer*bot.unit};
 }
 const total=d=>d.bots.reduce((n,b,i)=>n+task(d,i).power,0);
 const left=d=>d.bots.reduce((n,b,i)=>n+(b.won?0:task(d,i).power),0);
 const count=d=>d.bots.filter(b=>b.won).length;
 const live=d=>count(d)===crew.length;
 function act(d,key){
   if(key==='mission'){d.started=true;return}
   if(!d.started)return;
   if(key==='crew'){d.active=-1;return}
   if(d.active===-1){
     if(/^bot[0-4]$/.test(key))d.active=Number(key.slice(-1));
     if((key==='voice'||key==='taps')&&live(d)&&!d.reply)d.reply=key;
     return;
   }
   const robot=d.bots[d.active];
   if(robot.won)return;
   const b=robot.split||robot;
   if(key==='open'){b.opened=!b.opened;b.viewed=true;return}
   if(key==='erase'){b.input=b.input.slice(0,-1);b.checked=false;return}
   if(typeof key==='string'&&/^[0-9]$/.test(key)){
     if(b.checked||b.input==='0')b.input='';
     if(b.input.length<3)b.input+=key;
     b.checked=false;return;
   }
   if(key!=='send'||!b.input||b.checked)return;
   const n=Number(b.input);
   b.attempts.push({n,seen:b.viewed});
   b.checked=true;
   if(robot.split){
     robot.won=b.won=n===task(d).answer-b.light;
     return;
   }
   if(n!==task(d).answer)return;
   // Rank by checked totals. Leaving one split half done cannot change either job.
   d.order.push(d.active);
   const rank=d.order.length;
   if(rank<=3||rank<=d.carried)robot.won=true;
   else robot.split={...entry(rank===4),light:rank===4?5:7};

 }
 function note(d){
   const b=d.bots[d.active],{unit,answer,power,large,loose}=task(d);
   if(b.split){
     const q=b.split,word=unit===1?'ones':'tens',n=Number(q.input);
     if(!q.checked)return q.opened?'The gold batteries are for the light.':'';
     if(unit===10&&n===power)return n+' is the power in units. How many tens are left for the radio?';
     if(n===answer)return 'That’s every battery. How many go to the light?';
     if(n===q.light)return 'That’s for the light. What is left?';
     return n+' + '+q.light+' = '+(n+q.light)+'. You have '+answer+' '+word+' in all.';
   }
   if(!b.checked)return b.opened?'Keep the same power.':'';
   const n=Number(b.input);
   if(n===power&&unit===10)return 'That’s the power. How many tens make it?';
   if(n===large+loose)return b.opened?'Count the batteries in each group.'+(loose?' Are there more beside them?':''):
     'How many '+(unit===10?'tens':'ones')+' is each big battery worth?';
   if(large>1&&n===answer-10)return 'Did you count every group of ten?';
   if(n===10*large&&loose)return b.opened?'Did you count the batteries beside the groups too?':'Did you count the small batteries too?';
   return swap.comparison(n,unit,answer);
 }
 // Replay actual inputs. Only completed totals from the earlier, single-step
 // build may skip a split. Their order was never stored.
 function restore(raw){
   if(!raw||![1,2].includes(raw.v)||!Array.isArray(raw.loose)||raw.loose.length!==5||
     raw.loose.slice(0,4).sort().join()!=='1,2,3,4'||!raw.loose.every(Number.isInteger)||raw.loose[4]!==0||
     !Array.isArray(raw.bots)||raw.bots.length!==5||!Number.isInteger(raw.active)||raw.active< -1||raw.active>4)return null;
   const d=make(raw.loose.slice()),ids=crew.map((_,i)=>i);
   const order=raw.v===1?ids.filter(i=>raw.bots[i]?.won):raw.order;
   if(!Array.isArray(order)||order.some(i=>!ids.includes(i))||new Set(order).size!==order.length)return null;
   d.carried=raw.v===1?order.length:raw.carried;
   if(!Number.isInteger(d.carried)||d.carried<0||d.carried>order.length)return null;
   if(raw.started)act(d,'mission');
   function replay(saved,b){
     if(!saved||!Array.isArray(saved.attempts)||typeof saved.input!=='string'||!/^(0|[1-9][0-9]{0,2})?$/.test(saved.input))return false;
     for(const a of saved.attempts){
       if(!a||!Number.isInteger(a.n)||a.n<0||a.n>999||b.won||b.split)return false;
       if(a.seen&&!b.viewed)act(d,'open');
       if(a.seen&&!saved.opened&&b.opened)act(d,'open');
       for(const k of String(a.n))act(d,k);
       act(d,'send');
     }
     if(!b.won&&!b.split){
       if(saved.viewed&&!b.viewed)act(d,'open');
       if(saved.opened!==b.opened)act(d,'open');
       if(!saved.checked&&d.started){
         b.input='';b.checked=false;
         for(const k of saved.input)act(d,k);
       }
     }
     return true;
   }
   for(const i of [...order,...ids.filter(i=>!order.includes(i))]){
     const saved=raw.bots[i],b=d.bots[i];
     act(d,'bot'+i);
     if(!replay(saved,b))return null;
     if(b.split&&!replay(saved.split,b.split))return null;
     act(d,'crew');
   }
   if(raw.reply==='taps'||raw.reply==='voice')act(d,raw.reply);
   if(raw.active>=0)act(d,'bot'+raw.active);
   const expected=raw.v===1?{...raw,v:2,order,carried:order.length}:raw;
   return Object.keys(d).every(k=>JSON.stringify(d[k])===JSON.stringify(expected[k]))?d:null;
 }
 return {make,varied,crew,task,total,left,count,live,act,note,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQRadio;
