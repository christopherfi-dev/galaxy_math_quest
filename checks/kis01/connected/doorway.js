// A rendering bridge for the KIS guest. The walker saves only legal floor
// points. During the slide the same cadet and contact shadow cross on the
// stage, then refreshRoom puts both back in the destination's depth order.
let crossing=null;
function kisPassage(ex,slide,arrive){
  if(!ex.passage){slide();setTimeout(arrive,570);return}
  const {dx,dy,enter}=ex;
  const step=ALIVE.reduce?0:dx?480:320;
  const actor=cadet[S.face];
  els.stage.append(actor._shadow,actor);
  ALIVE.look=null;
  const start=performance.now();
  const x=S.x,y=S.y;
  // Side sills stop inside the walkable floor. Walk to the painted opening
  // and out again without storing positions in the wall or behind a crate.
  const reach=dx?175:65;
  const from=rooms[S.room];
  let sliding=null;
  if(lens.zoom)followCadet();
  crossing=()=>{
    const now=performance.now();
    const spent=now-start;
    const progress=sliding===null?0:Math.min(1,(now-sliding)/550);
    // Match the room's easing, including on a slow device.
    const transform=getComputedStyle(from).transform;
    const matrix=transform==='none'?null:new DOMMatrixReadOnly(transform);
    const pan=matrix?Math.min(1,Math.abs(dx?matrix.m41/W:matrix.m42/H)):progress;
    const offset=step?reach*(Math.min(1,spent/step)-2*pan+
      (sliding===null?0:Math.max(0,Math.min(1,(now-sliding-550)/step)))):0;
    const px=x+(enter[0]-x)*pan+dx*offset;
    const py=y+(enter[1]-y)*pan+dy*offset;
    if(lens.zoom)moveLens(lens.width/2-px*view.scale);
    const h=depthH(ROOMS[S.room],py);
    const phase=spent/1000*389/ROOMS[S.room].depth.hFront/STEP;
    placeSprite(actor,ROOMS[S.room],px,py,h,false,0);
    cadetPose(actor,h,phase,true,now/1000);
  };
  setTimeout(()=>{
    sliding=performance.now();
    slide();
    setTimeout(()=>{crossing=null;arrive()},570+step);
  },step);
}
