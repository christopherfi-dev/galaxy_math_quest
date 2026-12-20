// Gold cubes, blue plates, green rods and pink units. Five per row, in pairs of rows.
function powerShapes(){
 const svg=(v,g)=>'<svg aria-hidden="true" viewBox="'+v+'">'+g+'</svg>';
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const block=[
  '<path d="M2 8 10 2H38L30 8Z" fill="#ffed90"/><path d="M2 8H30V36H2Z" fill="#ffb833"/><path d="M30 8 38 2V30L30 36Z" fill="#ca6925"/>'+many(9,i=>'<path d="M2 '+(10.8+i*2.8)+'h28l8 -6M'+(4.8+i*2.8)+' 36V8l8 -6" stroke="#774413" opacity=".72" stroke-width=".65" fill="none"/>'),
  '<rect x="0" y="0" width="16" height="16" rx="2" fill="#58b8ff" stroke="#bce7ff"/>'+many(9,i=>'<path d="M0 '+(1.6+1.6*i)+'h16M'+(1.6+i*1.6)+' 0v16" stroke="#165b96" stroke-width=".44"/>'),
  '<rect width="5" height="30" rx="1" fill="#6de6ac"/>'+many(9,i=>'<path d="M0 '+(3+i*3)+'h5" stroke="#19644e" stroke-width="1"/>'),
  '<rect x="1" y="1" rx="2" width="12" height="12" fill="#ff869d" stroke="#ffcad3" stroke-width="1.3"/><path d="M3 11H11V3" stroke="#bd395c" fill="none" stroke-width="2"/>'
 ];
 function pile(k,n){
   if(!n)return '';
   const w=[41,20,8,18][k],h=[39,19,35,18][k],cols=[2,5,10,5][k];
   const col=Math.min(cols,n),rows=Math.ceil(n/cols);
   const gap=i=>k===2?Math.floor(i/5)*6:0;
   const y=j=>j*h+(k===2?0:Math.floor(j/2)*5);
   const body=many(n,i=>'<g transform="translate('+(i%cols*w+gap(i%cols))+' '+y(Math.floor(i/cols))+')">'+block[k]+'</g>');
   // Centre the pile inside its full footprint. A single unit must stay
   // the size of one unit even when all its neighbours have moved.
   const full=[1,5,3,4][k],width=w*cols+gap(cols-1)+2,height=y(full-1)+h+2;
   const x=(width-w*col-gap(col-1))/2-2,top=(height-y(rows-1)-h)/2-2;
   return svg('-2 -2 '+width+' '+height,'<g transform="translate('+x+' '+top+')">'+body+'</g>');
 }
 const symbols=[
 '<path d="M12 28 18 18 27 13 31 9Q32 24 22 28L17 34Z" fill="#f5b34e"/><circle cx="24" cy="20" r="3" fill="#172641"/><path d="m12 30-5 6 7-3" stroke="#ffcf52" stroke-width="3"/>',
 '<path d="M6 20 34 6 21 35 18 23Z" fill="#80d9ff"/><path d="M18 23 34 6 21 35Z" fill="#4a94e6"/>',
 '<path d="M6 11 20 5 34 11Q34 29 20 36Q6 29 6 11" fill="#81ebc8"/><path d="M20 10 29 14Q29 24 20 31Z" fill="#179979"/>',
 '<g stroke="#ff879c" fill="none" stroke-width="3"><circle cx="20" cy="20" r="12"/><path d="M20 2v10M20 28v10M2 20h10M28 20h10"/></g><circle cx="20" cy="20" r="4" fill="#ffb1b2"/>'
 ];
 const icon=i=>svg('0 0 40 40',symbols[i]||'<path fill="#ffca59" d="M21 1 6 23H17L13 39 35 15H23L28 1Z"/>');
 return {pile,icon};
}
