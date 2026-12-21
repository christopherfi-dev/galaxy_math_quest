// One independent exchange at a time. No inventory is carried to the next robot.
const GMQSwap=(()=>{
 const robots=[
   {name:'Lamp Bot',part:'lamp',win:'Lamp Bot’s lamp is on!',unit:1,large:1},
   {name:'Bo',part:'fan',win:'Bo’s fan is spinning!',unit:10,large:1},
   {name:'Dot',part:'radio',win:'Dot’s radio is on!',unit:10,large:2}
 ];
 const current=d=>{
   const i=d.stage,bot=robots[i],loose=d.loose[i],size=bot.unit*10;
   return {...bot,loose,size,answer:bot.large*10+loose,power:bot.large*size+bot.unit*loose};
 };
 const make=loose=>({v:1,loose,stage:0,input:'',opened:false,checked:false,won:false,done:false,
   attempts:[[],[],[]],viewed:[false,false,false]});
 const example=()=>make([3,2,1]);
 function fresh(random=Math.random){
   const choices=[1,2,3,4],pick=()=>choices.splice(Math.floor(random()*choices.length),1)[0];
   return make([pick(),pick(),pick()]);
 }
 function act(d,key){
   if(d.done)return;
   if(d.won){
     if(key==='next'){
       d.stage++;d.input='';d.checked=false;d.opened=false;d.won=false;
     }
     return;
   }
   if(key==='open'){
     d.opened=!d.opened;d.viewed[d.stage]=true;return;
   }
   if(key==='clear'){d.input='';d.checked=false;return}
   if(key==='erase'){d.input=d.input.slice(0,-1);d.checked=false;return}
   if(typeof key==='string'&&/^[0-9]$/.test(key)){
     if(d.checked||d.input==='0')d.input='';
     if(d.input.length<3)d.input+=key;
     d.checked=false;return;
   }
   if(key!=='send'||d.input===''||d.checked)return;
   const {answer}=current(d),n=Number(d.input);
   d.attempts[d.stage].push({n,seen:d.viewed[d.stage]});
   d.checked=true;d.won=n===answer;d.done=d.won&&d.stage===2;
 }
 function comparison(n,unit,answer){
   const worth=n===1?'One battery gives '+unit+' unit'+(unit===1?'':'s'):
     n+(unit===1?' ones':' tens')+' give '+(n*unit)+' units';
   return worth+'. That’s '+(n<answer?'too little':'too much')+' power.';
 }
 function note(d){
   const {unit,large,loose,size,power,answer}=current(d),n=Number(d.input);
   if(d.won)return n+' × '+unit+' = '+power+' units of power.';
   const word=unit===1?'ones':'tens';
   if(!d.checked)return d.opened?'Each '+size+' gives you 10 '+word+'.':d.stage===0?'Swap the 10. Keep the other ones.':'Include the tens the robot already has.';
   if(unit>1&&n===power)return 'That’s the power. How many tens make it?';
   if(n===large+loose)return d.opened?'Each pack gives 10 '+word+'.':'The batteries come in two sizes. Try “Break apart”.';
   if(n===loose)return 'How many more '+word+' can you get from '+(large===2?'both 100s':'the '+size)+'?';
   if(large===2&&n===10+loose)return 'There are two 100s. Did you use both?';
   if(n===10*large)return 'Now add the '+word+' beside the pack'+(large===2?'s.':'.');
   return comparison(n,unit,answer);
 }
 function restore(s){
   if(!s||s.v!==1||!Array.isArray(s.loose)||s.loose.length!==3||new Set(s.loose).size!==3||
     !s.loose.every(x=>Number.isInteger(x)&&x>=1&&x<=4)||!Array.isArray(s.attempts)||s.attempts.length!==3||
     !Array.isArray(s.viewed)||s.viewed.length!==3||typeof s.input!=='string'||!/^(0|[1-9][0-9]{0,2})?$/.test(s.input))return null;
   const d=make(s.loose.slice());
   for(let i=0;i<3;i++){
     const list=s.attempts[i];
     if(!Array.isArray(list))return null;
     for(const a of list){
       if(!a||!Number.isInteger(a.n)||a.n<0||a.n>999||d.stage!==i||d.won)return null;
       if(a.seen&&!d.viewed[i])act(d,'open');
       for(const digit of String(a.n))act(d,digit);
       act(d,'send');
     }
     if(d.stage!==i)continue;
     if(s.viewed[i]&&!d.viewed[i]&&!d.won)act(d,'open');
     if(!d.won&&d.opened!==s.opened&&i===s.stage)act(d,'open');
     // Once solved the window is only a record of the child's choice.
     if(d.won&&i===s.stage&&d.viewed[i]&&typeof s.opened==='boolean')d.opened=s.opened;
     if(i<s.stage)act(d,'next');
   }
   if(!s.checked&&!d.won){act(d,'clear');for(const digit of s.input)act(d,digit)}
   return Object.keys(d).every(k=>JSON.stringify(d[k])===JSON.stringify(s[k]))?d:null;
 }
 return {robots,current,example,fresh,act,note,comparison,restore};
})();
if(typeof module==='object'&&module.exports)module.exports=GMQSwap;
