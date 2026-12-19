const W=require('./wires.js'),C=require('../connected/circuit-model.js');
const test=require('node:test'),assert=require('node:assert/strict');
const copy=b=>JSON.parse(JSON.stringify(b));

test('one legal wiring for every three-digit deal and the four-digit example',()=>{
 let attempts=0;
 function check(board){
   const len=board.links.length;
   let winning=0;
   function visit(i){
     if(i===len){
       attempts++;
       if(W.complete(board)){
         assert.equal(board.links.reduce((n,x)=>n+x,0),board.n);
         assert.ok(board.links.every((v,j)=>Math.floor(Math.log10(v))===len-j-1));
         winning++;
       }
       return;
     }
     for(const n of board.labels){
       if(board.links.includes(n))continue;
       board.links[i]=n;visit(i+1);board.links[i]=null;
     }
   }
   visit(0);assert.equal(winning,1);
 }
 for(let n=123;n<=987;n++){
   const digits=[...String(n)].map(Number);
   if(digits.includes(0)||new Set(digits).size!==3)continue;
   check(W.board(n,digits.flatMap(d=>[d,10*d,100*d])));
 }
 check(W.challenge());assert.equal(attempts,504*504+12*11*10*9);
});
test('the same three values can be wrong, and undo keeps the third wire',()=>{
 const b=W.example();
 W.join(b,30,-1);W.join(b,-2,600);W.tap(b,-3);W.tap(b,4);
 assert.equal(W.match(b),1);
 W.test(b);assert.ok(!b.powered&&W.valid(copy(b)));
 b.helped=true;
 W.tap(b,600);W.tap(b,-1);
 assert.deepEqual(b.links,[null,null,4]);
 W.tap(b,30);assert.ok(W.valid(copy(b)));
 W.tap(b,-2);W.join(b,-1,600);W.test(b);
 assert.ok(b.powered&&W.valid(copy(b)));
 assert.deepEqual(b.attempts.map(a=>a.helped),[false,true]);
 const before=copy(b);W.tap(b,-1);W.join(b,-1,3);W.test(b);
 assert.deepEqual(b,before);
});
test('a busy terminal cannot be stolen. A second tap cancels a loose end',()=>{
 const b=W.example();
 W.tap(b,4);W.tap(b,4);assert.equal(b.pending,null);
 W.join(b,-3,4);W.join(b,-1,4);W.tap(b,-2);W.tap(b,4);
 assert.deepEqual(b.links,[null,null,4]);
 W.tap(b,-2);assert.equal(b.pending,null);
 assert.ok(!W.valid({...b,links:[4,null,4]}));
 assert.ok(!W.valid({...b,powered:true}));
 assert.ok(!W.valid({...b,pending:4}));
});
test('migrate the old completed row and keep unfinished selections with no guessed endpoint',()=>{
 const old=C.fresh();
 const [first,second]=old.boards;
 first.on=[...String(first.n)].map((n,i)=>Number(n)*10+i);
 C.test(old);second.on=second.order.slice(0,4);
 const original=copy(old);
 const got=C.bridge.restore(null,old);
 assert.deepEqual(old,original);
 assert.equal(got.solved,1);assert.ok(got.boards[0].powered);
 assert.deepEqual(got.boards[1].links,[null,null,null]);
 assert.deepEqual(got.boards[1].parked,got.boards[1].labels.slice(0,4));
 assert.deepEqual(C.bridge.restore(copy(got),null),got);
});
