/* SEEING CLASSMATES IN THE STATION'S ROOMS.
   Marc, 6 December: classmates see each other as themselves, in space and in places. No messages. The Commander's Desk switches it on and off.
   Space, Tally and the planets had this already. Here it is for the painted rooms of KIS.
   - A classmate stands where they really are, or a step to the side: never on somebody, never over a thing, and never right where a thing is looked at,
     so nobody shows where to search.
   - Only classmates in the same room. Inside a ship nobody else is there: every child has their own. */
const kisSeen=(()=>{
const E=rehearsal.engine,ACROSS=2000/37,DOWN=1125/20;     // the class server knows the station as 37 by 20 tiles
const SHIP=['cabin','kitchen','bed'],unknown=new Set();                    // rooms the class server hasn't got on its list yet
const here=()=>E.state.room.slice(3);
const called=m=>m.cadet?tCadetLabel(m.cadet):m.ship?'The cadet of the '+m.ship:'A classmate';      // as the Desk's names setting allows
let friends=[],room='',timer=0,seen={};                                   // seen: where each classmate really is, and the way to where they are drawn

nearWhere=()=>{
  const a=E.state,at=here(),o={where:'place',g:'station',place:'station',busy:true},tile=v=>Math.round(v*10)/10;
  return SHIP.includes(at)||unknown.has(at)?o:{...o,room:at,x:tile(a.x/ACROSS),y:tile(a.y/DOWN),face:a.face};
};

// The crew's list is set in every room the child walks into. Ask at once who else is there.
const crewIn=E.setMates;
E.setMates=list=>{
  if(here()!==room){room=here();E.setFriends(friends=[]);seen={};if(NET.on&&NEAR.on)nearSoon(120)}
  crewIn(list);
};

// The picture of somebody standing at x, y, and how much of two pictures is shared.
const body=(R,x,y,tall=1)=>{const h=E.depthH(R,y)*tall;return [x-h*.2,y-h,x+h*.2,y]};
const size=b=>Math.max(0,b[2]-b[0])*Math.max(0,b[3]-b[1]);
const shared=(a,b)=>size([Math.max(a[0],b[0]),Math.max(a[1],b[1]),Math.min(a[2],b[2]),Math.min(a[3],b[3])]);
// The nearest floor for somebody who is really at x, y, with room for them and their name if there is any, closer together in a crowd.
// The others in the room are people: [their picture, how much of it may be covered]. The child comes first.
function stand(R,x,y,name,people,last){
  const big=Math.max(1,12/E.scale/30),half=(name.length*17+30)*big/2+35;
  const things=R.spots.filter(s=>(!s.when||s.when(E.state))&&(!s.exit||s.inspectable));
  const free=(px,py,crowd)=>{
    if(!E.walkable(R,px,py))return false;
    const b=body(R,px,py);
    if(!crowd&&shared([px-half,b[1]-6-46*big,px+half,b[1]-6],people[0][0]))return false;
    return !people.some(([p,cover])=>shared(b,p)>(!crowd?0:py<p[3]?.5:cover)*size(p))
      &&!things.some(s=>s.box[3]<py&&shared(b,s.box)>.25*size(s.box)||s.stand&&Math.abs(px-s.stand[0])<60&&Math.abs(py-s.stand[1])<40);
  };
  if(last&&free(...last,true))return last;
  for(const crowd of [false,true])for(let r=0;r<(crowd?1000:270);r+=30)for(let k=0;k<(r?24:1);k++){
    const px=Math.round(x+Math.cos(k*Math.PI/12)*r),py=Math.round(y+Math.sin(k*Math.PI/12)*r*.55);
    if(free(px,py,crowd))return [px,py];
  }
  return null;
}

// After every answer from the class.
nearPlaceSync=()=>{
  const a=E.state,R=E.ROOMS[a.room],now=Object.fromEntries(E.matesAt().map(m=>[m.id,m])),old=seen;
  const people=[[body(R,a.x,a.y),.1],...E.crew.map(c=>[body(R,c.x,c.y,c.tall),.1])];
  seen={};
  friends=(NEAR.live?NEAR.mates:[]).filter(m=>m.place==='station'&&m.room===here()&&m.x!=null).sort((a,b)=>a.id<b.id?-1:1).map(m=>{
    const x=m.x*ACROSS,y=m.y*DOWN,was=now[m.id]&&old[m.id],name=called(m),to=stand(R,x,y,name,people,was&&was.x===x&&was.y===y&&was.to);
    if(!to)return null;
    people.push([body(R,...to),.3]);
    const way=!was?[to]:String(was.to)===String(to)?was.way:E.findPath(R,[now[m.id].x,now[m.id].y],to)||[to];
    seen[m.id]={x,y,to,way,face:m.face||'front'};
    return {id:m.id,friend:true,look:m.look||1,face:was?was.now:seen[m.id].face,room:a.room,name,x:way[0][0],y:way[0][1]};
  }).filter(Boolean);
  walk();
};
// They walk round the things on the floor, and turn the way they go.
function walk(){
  clearTimeout(timer);
  const now=Object.fromEntries(E.matesAt().map(m=>[m.id,m]));
  let going=false;
  for(const f of friends){
    const s=seen[f.id],m=now[f.id];
    if(m&&s.way.length>1&&Math.hypot(m.x-s.way[0][0],m.y-s.way[0][1])<12)s.way.shift();
    [f.x,f.y]=s.way[0];
    const dx=m?f.x-m.x:0,dy=m?f.y-m.y:0,left=Math.hypot(dx,dy)>1;
    f.face=s.now=!left?s.face:Math.abs(dx)*.6>Math.abs(dy)?(dx<0?'left':'right'):dy<0?'back':'front';
    going||=left;
  }
  E.setFriends(friends);
  for(const d of E.roomEls[E.state.room].querySelectorAll('.spr.friend')){
    const f=friends.find(f=>f.id===d.dataset.friend);
    d.classList.toggle('walks',!!f&&!!now[f.id]&&Math.hypot(f.x-now[f.id].x,f.y-now[f.id].y)>1);
  }
  if(going)timer=setTimeout(walk,120);
}

// What a tap on a classmate says. Nothing if it is somebody else.
function who(id){
  const m=friends.some(f=>f.id===id)&&NEAR.mates.find(m=>m.id===id);
  return m?called(m)+' is here too, on their own job.'+(m.cadet&&m.ship?' Their ship is the '+m.ship+'.':''):'';
}
return {
  who,
  // The same for Look, then a tap at x, y.
  at:(x,y)=>who(E.matesAt().find(m=>Math.abs(x-m.x)<m.h*.42&&y>m.y-m.h&&y<m.y+12&&friends.some(f=>f.id===m.id))?.id),
  // The class server doesn't know this room. The child still counts as being at the station.
  unknown(r){unknown.add(r)}
};
})();
