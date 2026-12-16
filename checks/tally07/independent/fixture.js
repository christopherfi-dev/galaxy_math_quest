const clone=x=>JSON.parse(JSON.stringify(x));
const startState=clone(TS()),startCards=clone(S.cards),startLog=clone(S.log),baseApi=TALLY.api;
let info={},gui={},failures=[],passes=0,granted=[],frames=[],news=[];
const sEmpty=()=>({remove(){},value:'',innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}},style:{},dataset:{},setAttribute(k,v){this[k]=v},querySelectorAll(){return []},querySelector(id){return pick(id)}});
const pick=k=>gui[k]||(gui[k]=sEmpty());
const dom=document;
document=new Proxy({querySelectorAll:()=>[],getElementById:pick,querySelector:pick,body:sEmpty()},{get(o,k){return k in o?o[k]:dom[k]}});
const fail=(ok,s)=>{if(ok)passes++;else failures.push(s)};
const tap=k=>{let f=pick(k).onclick;if(!f)throw Error('No control '+k+' among '+Object.keys(gui));f()};
const fresh=(room='docking',seed=1)=>{
 S.tally=clone(startState);Object.assign(TS(),{seed,room,told:1});S.log=clone(startLog);S.cards=clone(startCards);
 info={};gui={};frames=[];news=[];widget=null;granted=[];return [TS(),TJ()];
};
const note=(w,b=[])=>{news.push(String(w));info={w:String(w),b};return true};
const reportTest=()=>console.log(JSON.stringify({passes,failures:failures.length,examples:failures.slice(0,14)}));
tSay=note;say=note;
tjOpen=(html,desk,kind)=>{gui={};frames.push({html,desk,kind});info={html,desk,kind};return pick('tjob')};
tjClose=(w)=>{gui={};if(w)note(w);else info={}};
card=()=>{granted.push(1)};save=()=>{};TALLY.api=null;
const fullState=(missing=[],room='hangar',seed=1)=>{
 const [t,J]=fresh(room,seed);
 Object.assign(t,{power:true,lit:true,chief:'free',metNok:true});
 Object.assign(J,{askedJ2:true,asked4:true,asked56:true,asked6:true,asked13:true,askedC:true,asked9:true,asked12:true,asked1011:true,story4:true,story5:true,diag:true});
 for(const key of ['j2','j3','j4','j5','j6','j7','j8','j9','j12','j13'])if(!missing.includes(key))J.done[key]=true;
 return [t,J];
};
const midState=(room='listening',seed=1)=>{
 const [t,J]=fresh(room,seed);
 Object.assign(t,{power:true,lit:true,chief:'stuck',metNok:true});
 Object.assign(J,{askedJ2:true,asked4:true,asked56:true,asked6:true,asked13:true,story4:true,story5:true,diag:true});
 for(const key of ['j2','j3','j4','j5','j6'])J.done[key]=true;
 return [t,J];
};
