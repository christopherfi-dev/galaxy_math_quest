// The rim follows the ground plane. The treads get narrower and darker
// towards the far end. The last step disappears into the shaft.
function stairArt(){
 const lit=s.light;
 const rim=path('M16 5H93L97 94H3Z','#4c5a62','#394657',2)+
    path('M16 5H93L92 10H19L8 90H94L96 94H3Z','#b8c5cc','none')+
    path('M20 10H89L93 88H9Z','#050912','#182232',2);
 const walls=path('M20 11L29 34L18 86H10Z',lit?'#835431':'#28354a','none')+
    path('M89 11L78 34L83 86H93Z',lit?'#533820':'#172437','none');
 const faces=lit?['#93582b','#be7437','#e89848','#ffc974']:['#1a2638','#2c4058','#455e77','#6e8496'];
 const edges=lit?['#f7a94a','#ffbf5f','#ffde92','#fff3c2']:['#3c5267','#58748b','#859eb3','#c7dae4'];
 return rim+walls+many(4,i=>{
    const y=[29,39,52,69][i],d=[5,7,10,15][i],l=[29,26,23,19][i],r=77+i*2;
    return path('M'+l+' '+y+'H'+r+'l2 '+d+'H'+(l-3)+'Z',faces[i],'none')+
       path('M'+(l-3)+' '+(y+d)+'H'+(r+2),'none',edges[i],2);
 });
}
// The inspection enlarges the hardware the child sees on the locker.
// Scratched strokes rather than a printed label. Never draw the passcode.
function pipPad(){
 const scratches='M3 12L6 1Q19 2 6 7M13 12L15 6M16 2l-.3 .6M19 15L22 5Q33 5 21 11';
 const labels=['1','2','3','4','5','6','7','8','9','×','0','‹'];
 return '<svg x="46" y="20" width="35" height="48" viewBox="0 0 36 78" preserveAspectRatio="none">'+
    '<g transform="translate(6 5) scale(.9 .8) rotate(-5 10 8)">'+path(scratches,'none','#354658',2.3)+
      '<g transform="translate(-.5 -.8)">'+path(scratches,'none','#f7ead4',1.1)+'</g></g>'+
    rect(1,18,34,59,'#1a283a',3,'#8d9cac',1)+rect(4,21,28,8,'#6badaf',1,'#101b2b',1)+
    many(3,i=>rect(9+i*7,26,4,1,'#daffff',0,'none'))+
    many(12,i=>{
       const x=4+10*(i%3),y=32+11*Math.floor(i/3);
       return rect(x,y,8,9,'#dce2e3',1,'#647788',.6)+
         '<text x="'+(x+4)+'" y="'+(y+7)+'" font-family="sans-serif" font-weight="bold" font-size="7" text-anchor="middle" fill="#142335">'+labels[i]+'</text>';
    })+'</svg>';
}
function inspectPipPad(){
 const art=host.engine.roomEls.ks_dock.querySelector('[data-prop="locker"] svg').cloneNode(true);
 art.setAttribute('viewBox','37 17 50 54');
 art.setAttribute('aria-label','Pip scratched above the number pad');
 art.setAttribute('role','img');
 art.classList.add('padDetail');
 art.style.cssText='float:right;width:clamp(92px,27vw,146px);height:auto;overflow:hidden;border-radius:10px;margin:0 0 6px 12px';
 tryObject({id:'locker'},'','Someone scratched “Pip” above the number pad.');
 window.document.getElementById('cardtext').prepend(art);
}
