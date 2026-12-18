const TMPAIRS = [[6, 8], [6, 9], [6, 10]];
const tmGcd = (a, b) => b ? tmGcd(b, a % b) : a, tmLcm = (a, b) => a * b / tmGcd(a, b);
function tmBridgeJudge(a, b, t) { if (!(t >= 1)) return 'start'; if (t % a === 0 && t % b === 0) return t === tmLcm(a, b) ? 'first_match' : 'later_match'; return 'no_match'; }
const TMSTONE = [16, 16, 8, 4, 4, 2, 2, 1, 1];      /* [Source: the package, puzzle_cases.json] the nine weight stones */
const TMCARD = { id: 'TM-KEEPERS', n: 'The Lantern Keepers', kw: 'A keepsake card from Tamber', tx: 'The Oshari of Tamber shared their light through every Long Night. Found in the keepers\' locker in the Night Hall.' };      /* DRAFT */
const TMSH = { open: 5, high: [3, 2], flat: [4, 1] };

const gap=5, unitNames=['','¼ m','½ m','¾ m'];
const sum=a=>a.reduce((x,y)=>x+y,0);
function fit(pieces){const d=sum(pieces)-gap;return d<0?'short':d>0?'long':'fit'}
function runRoute(which,beats){
 const [stones,cost]=TMSH[which], time=stones*cost;
 return beats<time?'short':beats>time?'past':time>=TMSH.open?'late':'through'
}
function loadAt(s,zone){return sum(TMSTONE.map((v,i)=>s.stones[i]===zone?v:0))}
function lean(s){return loadAt(s,'bin')-12-20-loadAt(s,'bag')-(s.bag.includes('plug')?4:0)}
function canSwap(s){return TMSTONE.some((v,i)=>s.stones[i]==='bag'&&v===4)||loadAt(s,'bag')>=4&&sum(TMSTONE.map((v,i)=>v<4&&s.stones[i]==='bag'?v:0))>=4}
function fresh(){return {room:'ts02',seen:['ts02'],bag:['wrench'],left:{},found:{},sound:false,notes:[],water:false,laid:[],pair:0,miss:{water:0,bridge:0,shutter:0,lift:0},trained:{},locked:false,tries:[],shutter:false,stones:Array(9).fill('rack'),raised:false,door:false,bar:false,escaped:false,card:false,read:[]}}

