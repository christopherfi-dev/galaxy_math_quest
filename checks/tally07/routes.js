(()=>{
let A=GMQRooms, C=A.ROOMS, rec={count:0,doors:0,side:0,miss:[],blocked:[],bad:[],clips:[],stand:[],rooms:{}};
for(let k of TROOMS){
 let R=C[k], exits=R.spots.filter(s=>s.exit);
 let spots=R.spots.filter(s=>s.stand).map(s=>[s.id,s.stand]);
 rec.rooms[k]={floor:R.floor,blocks:R.blocks,fronts:R.fronts,furniture:R.furniture,depth:R.depth,doors:exits.map(s=>[s.id,s.stand,s.exit.enter,s.exit.walkIn])};
 if(k==='observatory')spots.push(['rear',[1188,612]],['left',[559,649]]);
 for(let s of exits){
  let e=s.exit,d=C[e.to],b=d.spots.find(t=>t.exit?.to===k);
  rec.doors++;if(e.dx)rec.side++;
  if(!b||b.stand.join()!=e.enter.join()||!A.walkable(d,...e.enter)||!A.walkable(d,...e.walkIn)||!A.findPath(d,e.enter,e.walkIn)) rec.bad.push([k,s.id]);
  for(let [id,end] of spots){
   let start=s.stand, path=A.findPath(R,start,end);rec.count++;
   if(!A.walkable(R,...end))rec.blocked.push([k,id]);
   if(!path||!path.length) {rec.miss.push([k,s.id,id]);continue;}
   let a=start;
   for(let b of path){
    let n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.75);
    for(let i=1;i<=n;i++)if(!A.walkable(R,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)){rec.clips.push([k,s.id,id,a,b]);break}
    a=b;
   }
  }
 }
}
rec.walk=A.findPath(C.observatory,[530,650],[1188,612]);
rec.back=A.findPath(C.observatory,[1188,612],[530,650]);
rec.target=C.observatory.spots.filter(s=>s.box[0]<=1188&&s.box[2]>=1188&&s.box[1]<=612&&s.box[3]>=612);
emit('stats.json',rec)
})();
