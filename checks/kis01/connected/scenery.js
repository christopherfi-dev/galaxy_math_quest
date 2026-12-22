// Original temporary room shells. Everything on the floor uses the same
// perspective and coordinates as the collision outline in layout.js.
function roomDrawing(id,r) {
 const sides=world.edges[id], colour=r.accent;
 const wallPath=(d,fill,stroke='#0a1b32',line=6)=>path(d,fill,stroke,line);
 const grad=(name,a,b)=>'<linearGradient id="'+name+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 let out='<defs>'+grad('wall',colour,'#172a44')+grad('deck','#3f6176','#7395a0')+grad('rim','#a4bccc','#334864')+
   grad('metal','#678999','#294663')+grad('window','#071631','#203e64')+
   '<pattern id="tread" width="40" height="50" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="18" height="50" fill="#ffce63"/></pattern></defs>';
 out+=rect(0,0,2000,1125,'#0e2038',0)+rect(360,0,1280,497,'url(#wall)',0);
 out+=rect(394,70,1212,358,'#0e2743',25,'#12233b',10)+rect(408,82,1184,319,'url(#window)',21,'#608298',5);
 out+=many(84,i=>circle(426+(i*313)%1145,95+(i*277)%298,1+i%3,white,'none'));
 const k=Object.keys(names).indexOf(id);
 if(!['store','tunnel'].includes(id)){
   const x=580+(k*173)%845;
   out+=circle(x,267,148,colour,ice,4)+circle(x+34,250,117,'#0e2038','none')+
      '<ellipse transform="rotate(-14 '+x+' 280)" cx="'+x+'" cy="280" rx="221" ry="34" fill="none" stroke="#9fdefb" stroke-width="6" opacity=".45"/>';
 }
 out+=rect(369,398,1262,58,'url(#metal)',4,ink,7)+rect(386,423,1228,12,colour,2,'none');
 out+=wallPath('M0 0H2000L1632 75H368Z','#16273e')+rect(425,9,1150,48,colour,14,ink,6)+
   many(4,i=>rect(457+i*284,20,229,19,'#c5f9ff',9,'#abedff',2));
 out+=wallPath('M400 450H1600L2000 936V1125H0V936Z','url(#deck)');
 for(const y of [507,591,699,831,984]){
   out+=path('M0 '+y+'H2000','none','#324d60',5)+path('M0 '+(y+4)+'H2000','none','#88a7ad',2);
 }
 for(let i=-4;i<=4;i++)out+=path('M'+(1000+i*158)+' 450L'+(1000+i*326)+' 1125','none','#35556b',4);
 out+=many(5,i=>rect(638+i*151,695,34,7,'#a4c9d5',3,'none'));
 if(sides.north){
  out+=rect(831,91,338,363,'url(#rim)',18,ink,9)+rect(851,121,298,331,'url(#metal)',6,ink,6)+
    path('M1000 124V450','none',ink,7)+rect(899,100,202,13,ice,5,'none')+
    many(2,i=>rect(880+i*136,168,104,88,'#172d4c',12,'#91b1c4',4))+
    rect(856,435,288,19,'url(#tread)',2,ink,3)+path('M959 503L1000 480L1041 503','none','#fce097',9);
 }
 for(const side of ['west','east']){
  out+='<g'+(side==='east'?' transform="translate(2000 0) scale(-1 1)"':'')+'>';
  out+=wallPath('M0 0L381 65L408 456L104 992H0Z','url(#wall)')+
    wallPath('M0 67L326 123L346 425L51 877H0Z','#24415d')+
    wallPath('M0 125L322 176V224L0 187Z',colour)+
    path('M370 87L394 447L93 978','none','#688a9e',18)+
    path('M32 98L289 140','none','#c5f9ff',12);
  if(sides[side]){
   out+=wallPath('M83 758V362Q83 326 118 308L318 212Q362 195 362 243L376 499Z','url(#rim)')+
      wallPath('M120 704V375L325 270V507Z','#0a1a31')+
      path('M142 406L295 322V493L142 637Z',colour,'#447a91',6)+
      (r.doors?.[side]?path('M223 323V605','none',ink,7)+
        path('M194 473L207 464M239 445L252 436','none',ice,9):'')+
      path('M115 354L334 247','none',ice,13)+path('M136 716L358 527','none','#f4cd78',12)+
      path('M368 595L317 648L368 663','none','#ffe19d',10);
  }else{
   out+=many(3,i=>path('M'+(64+i*80)+' 230v'+(400-i*70),'none','#456381',16))+
     path('M81 275L290 258','none','#172e44',19);
  }
  out+='</g>';
 }
 out+=displayWall(id);
 const south=!!r.edgeExit;
 out+=wallPath('M0 965H'+(south?'807V1125H0ZM1193 965H2000':'2000')+'V1125H'+(south?'1193':'0')+'Z','#183149');
 for(const x of [0,1193])out+=rect(x,954,807,46,'url(#metal)',1,ink,7);
 if(south)out+=rect(810,928,380,11,sun,0,'none')+
   path('M948 967L1000 1001L1052 967M948 1016L1000 1050L1052 1016','none','#ffe6a2',16);
 else out+=rect(806,954,388,46,'url(#metal)',0,ink,7);
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1125" viewBox="0 0 2000 1125">'+out+'</svg>');
}
function drawFurniture(id,host) {
 host.querySelectorAll('.fixture').forEach(el=>el.remove());
 function place(key,x,y,w,h,depth,inside){
   const node=document.createElement('div');
   node.className='fixture';node.dataset.prop=key;
   node.style.cssText='pointer-events:none;position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+depth;
   node.innerHTML='<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style="overflow:visible">'+inside+'</svg>';
   host.append(node);
 }
 drawWorkshop(id,place);
 if(roomArt.sizes && id==='survey'){
   place('survey-counter',623,342,580,114,445,
     '<ellipse cx="50" cy="98" rx="49" ry="4" fill="#10233d" opacity=".34"/>'+
     '<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.Counter+'"/>');
 }
 for(const [key,,type] of views[id]){
   const [x,y,w,h]=layout[id][key];
   let symbol=key==='battle'||key==='grid'?shieldFace(key):art(type,s);
   if(key==='drones')symbol=rangePicture(s.cannon,true);
   if(key==='board')symbol=wireBoardFace();
   if(key==='alloc')symbol=powerBenchFace();
   if(key==='blocks')symbol=spareFace();
   if(key==='hop')symbol=signalFace();
   if(key==='fuel')symbol=gaugeFace();
   if(key==='starmap')symbol=starFace();
   if(key==='species')symbol=coolingFace();
   if(key==='core')symbol=engineFace();
   if(key==='target')symbol=targetFace();
   if(key==='model')symbol=modelFace();
   if(key==='racks')symbol=rackFace();
   if(roomArt.sizes && id==='survey' && ['parcel','sample','kit'].includes(key)){
     const person=key==='kit';
     place(key,x,y,w,h,person?y+h:449,
       '<ellipse cx="50" cy="98" rx="'+(person?31:46)+'" ry="4" fill="#10233d" opacity=".38"/>'+symbol);
     continue;
   }
   if(id==='dock'){
     if(key==='calib'){drawCradle(place,x,y,w,h);continue}
     if(key==='jo'){
       place('rescue_monitor',1336,254,264,194,448,rescueMonitor());
       place('jo-name',1160,173,165,103,548,
         '<rect width="100" height="100" rx="23" fill="#07152c" opacity=".94"/><text x="50" y="74" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="700" font-size="77" transform="translate(22 0) scale(.56 1)">Jo</text>');
     }
     if(key==='jo'&&roomArt.sizes){place('jo',x,y,w,h,y+h,'<ellipse cx="50" cy="99" rx="42" ry="4" fill="#061629" opacity=".55"/>'+stamp('A5_1',0,0,100,100,w/h));continue}
     if(key==='jo'){drawPilot(place,x,y,w,h);continue}
     const moon=path('M77 6A13 13 0 1 0 94 23A16 16 0 0 1 77 6Z',sun,ink,2);
     if(key==='locker'&&!s.open)symbol+=moon;
     if(key==='note')symbol=rect(-15,1,130,10,'#7da0b6',3)+symbol+moon;
     if(key==='loose'){
       // The right-hand steps stay at the old box position. The box slides
       // left along the scuffs, away from the locker and the left doorway.
       const left=crateLeft;
       place('scratches',left,y,w,h,1,path('M16 75H113M23 92H116','none','#bac8bc',3));
       const crate=path('M4 17L18 2H96L90 17Z','#ffcb77')+path('M90 17L96 2V82L90 96Z','#834525')+
         rect(4,17,86,79,'#af612e',2)+rect(10,23,74,67,'#804427',2,'#ffc476',5)+
         path('M14 27L80 86M14 86L80 27','none','#ffdd99',8);
       const shade='<ellipse cx="50" cy="94" rx="51" ry="7" fill="#081522" opacity=".7"/>';
       place('crate',s.moved?left:x,y,w,h,y+h,roomArt.sizes?'<ellipse cx="50" cy="99" rx="48" ry="5" fill="#081522" opacity=".76"/>'+stamp('C5_4',0,0,100,100,w/h):shade+crate);
       if(s.moved)place('steps',x,y,w,h,2,rect(0,18,99,70,ink)+many(4,i=>rect(9+i*4,23+i*14,80-i*8,9,s.light?blue:'#203043',1)));
       continue;
     }
   }
   if(!symbol)continue;
   const panel=['poster','photo','frame','shore','note','print','lost','trail','grate','well','door'].includes(key);
   const base=y+h, z=key==='print'?437:base;
   if(!panel && y<500){
     place(key+'-base',x-6,base-9,w+12,Math.max(24,454-base),base-1,
       rect(1,0,98,87,'#34455c',3,ink,3)+rect(0,0,100,25,'#9cb5c0',3,ink,2));
   }
   const shadow=panel?'':'<ellipse cx="50" cy="97" rx="52" ry="7" fill="#081522" opacity=".5"/>';
   place(key,x,y,w,h,z,shadow+symbol);
 }
 if(id==='store'||id==='survey'){
   const latch=id==='store';
   const hatch=rect(0,0,100,100,'#10243a',7,'#92acb9',5)+(s.passage?
     many(5,i=>rect(18,12+i*18,64,7,'#aac5ca',2)) :
     many(6,i=>rect(7,7+i*15,86,9,'#68859a',2))+
     (latch?rect(74,31,19,35,sun,4)+rect(78,36,9,20,ink,4):''))+
     '<g class="draft"><path d="M5 57L38 60L30 81L2 74Z" fill="#ffe9ac" stroke="#473b40" stroke-width="2"/></g>';
   const [x,y,u,v]=plan.rooms[destination(id)].spots.find(p=>p.id===id+'_grille').box;
   place('grille',x,y,u-x,v-y,latch?500:1,hatch);
 }
 if(id==='nav'&&!s.loaded)place('lift',815,923,370,69,959,rect(0,0,100,100,'#1b2c3b',7)+many(8,i=>path('M'+(i*12)+' 95l7 -90','none',sun,5)));
}

// The dark monitor becomes a radio link only after Jo gives the cadet the job.
// A steady check replaces the pulsing light when the shield is at full power.
function rescueMonitor(){
 const done=ShuttleRepair.complete(repair),on=rescueStarted();
 const edge=done?'#79ffca':on?'#ffe675':'#7895ac';
 return `<svg viewBox="0 0 264 211" width="100" height="100" preserveAspectRatio="none" style="overflow:visible" aria-hidden="true">
   <defs>
     <radialGradient id="rescue-glow"><stop offset=".63" stop-color="#ffdc49" stop-opacity=".94"/><stop offset="1" stop-color="#ffae22" stop-opacity="0"/></radialGradient>
     <linearGradient id="rescue-blue" x2="0" y2="1"><stop stop-color="#07538c"/><stop offset="1" stop-color="#0bb4c4"/></linearGradient>
   </defs>
   ${on&&!done?'<g class="rescue-pulse"><ellipse cx="132" cy="102" rx="196" ry="158" fill="url(#rescue-glow)"/><rect x="-4" y="-3" width="272" height="216" rx="34" fill="none" stroke="#ffc431" stroke-width="12"/></g>':''}
   <rect x="4" y="8" width="256" height="200" rx="26" fill="#0b1e32" stroke="#061328" stroke-width="10"/>
   <rect x="8" y="6" width="248" height="196" rx="23" fill="#203e57" stroke="${edge}" stroke-width="${on?13:8}"/>
   <rect x="24" y="22" width="216" height="150" rx="12" fill="${on?'url(#rescue-blue)':'#102337'}" stroke="#07152b" stroke-width="6"/>
   <path d="M43 186h65m12 0h16" stroke="#9faebe" stroke-width="6" stroke-linecap="round"/>
   <circle cx="214" cy="186" r="7" fill="${edge}"/>
   ${!on?'<path d="M132 63v35m-24-20a35 35 0 1 0 48 0" stroke="#55718a" fill="none" stroke-width="10" stroke-linecap="round"/>':
     done?'<path d="M75 94l40 37 72-76" fill="none" stroke="#adffe1" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/>':
     `<g transform="translate(132 97)" stroke-linejoin="round">
       <path d="M-59-38q-32 38 0 76M59-38q32 38 0 76M-77-50q-44 50 0 100M77-50q44 50 0 100" stroke="#bfffff" stroke-width="7" stroke-linecap="round" fill="none"/>
       <path d="M-20-6L-47 22V45L0 34 47 45V22L20-6" stroke="#093454" stroke-width="7" fill="#ffaa3a"/>
       <path d="M0-64Q-34-38-21 43H21Q34-38 0-64" fill="#fff9df" stroke="#093454" stroke-width="7"/>
       <ellipse cy="-14" rx="13" ry="16" fill="#125988"/>
       <path d="M-12 48L0 70 12 48" fill="#ffdb5f"/>
     </g>`}
 </svg>`;
}
