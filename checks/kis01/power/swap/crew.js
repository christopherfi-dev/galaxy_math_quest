// Five robots in one radio chain. The balance is derived from successful
// exchanges so changing order, leaving and retrying cannot spend power twice.
const GMQRadio=(()=>{
 const crew=[
   {name:'Zip',unit:1,large:1},
   {name:'Lux',unit:10,large:1},
   {name:'Kip',unit:1,large:2},
   {name:'Sol',unit:10,large:2},
   {name:'Echo',unit:1,large:3}
 ];
 function make(loose=[4,1,2,3,0]){
   return {v:1,loose,started:false,active:-1,reply:'',bots:crew.map(()=>({
     input:'',opened:false,checked:false,won:false,viewed:false,attempts:[]
   }))};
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
   const b=d.bots[d.active];
   if(b.won)return;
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
   b.checked=true;b.won=n===task(d).answer;
 }
 function note(d){
   const b=d.bots[d.active],{unit,answer,power,large,loose}=task(d);
   if(!b.checked)return b.opened?'Keep the same power.':'';
   const n=Number(b.input);
   if(n===power&&unit===10)return 'That’s the power. How many tens make it?';
   if(n===large+loose)return 'You counted packs. What is each one worth?';
   if(large>1&&n===answer-10)return 'Did you count every large pack?';
   if(n===10*large&&loose)return 'Remember the small batteries too.';
   return n*unit+' units is '+(n<answer?'too little':'too much')+' power. Try again.';
 }
 function restore(raw){
   if(!raw||raw.v!==1||!Array.isArray(raw.loose)||raw.loose.length!==5||
     raw.loose.slice(0,4).sort().join()!=='1,2,3,4'||!raw.loose.every(Number.isInteger)||raw.loose[4]!==0||
     !Array.isArray(raw.bots)||raw.bots.length!==5||!Number.isInteger(raw.active)||raw.active< -1||raw.active>4)return null;
   const d=make(raw.loose.slice());
   if(raw.started)act(d,'mission');
   for(let i=0;i<5;i++){
     const saved=raw.bots[i],b=d.bots[i];
     if(!saved||!Array.isArray(saved.attempts)||typeof saved.input!=='string'||!/^(0|[1-9][0-9]{0,2})?$/.test(saved.input))return null;
     act(d,'bot'+i);
     for(const a of saved.attempts){
       if(!a||!Number.isInteger(a.n)||a.n<0||a.n>999||b.won)return null;
       if(a.seen&&!b.viewed)act(d,'open');
       if(a.seen&&!saved.opened&&b.opened)act(d,'open');
       for(const k of String(a.n))act(d,k);
       act(d,'send');
     }
     if(!b.won){
       if(saved.viewed&&!b.viewed)act(d,'open');
       if(saved.opened!==b.opened)act(d,'open');
       if(!saved.checked&&d.started){
         b.input='';b.checked=false;
         for(const k of saved.input)act(d,k);
       }
     }
     act(d,'crew');
   }
   if(raw.reply==='taps'||raw.reply==='voice')act(d,raw.reply);
   if(raw.active>=0)act(d,'bot'+raw.active);
   return Object.keys(d).every(k=>JSON.stringify(d[k])===JSON.stringify(raw[k]))?d:null;
 }
 return {make,varied,crew,task,total,left,count,live,act,note,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQRadio;
