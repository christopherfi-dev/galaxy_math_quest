// Review the supplied originals in the game. Magenta is a sprite transparency key.
// Keep the two appliances in exactly the same frame, even after the jar leaves.
const useV1=new URLSearchParams(window.location.search).get('booth')==='v1';
const originals=@@JPEG@@;
const frames={
 'Bea-front':[323,323,1017,2049,407], Counter:[205,184,3687,674,1500],
 'Fridge-open':[458,349,746,1818,416], 'Fridge-closed':[458,349,746,1818,416],
 Jar:[604,404,839,1248,200], Mug:[412,428,1369,1228,272],
 Booth:[325,456,1685,970,760], 'Booth-v1':[334,439,1667,933,760],
 Toast:[724,257,1433,934,310]
};
const textures={};
async function loadBreakfast(){
 const cover=window.document.createElement('div');
 cover.style.cssText='position:fixed;inset:0;display:grid;place-content:center;font:600 22px system-ui;background:#132947;color:#fff3d9;z-index:9999999';
 cover.textContent='Breakfast at KIS';
 window.document.body.appendChild(cover);
 try{
  const sheet=window.document.createElement('canvas');
  const ctx=sheet.getContext('2d',{willReadFrequently:true});
  for(const [key,[x,y,w,h,width]] of Object.entries(frames)){
   if(key===(useV1?'Booth':'Booth-v1'))continue;
   const source=new window.Image();
   source.src=originals[key];
   await source.decode();
   // Key in source space so pink never bleeds into small handles and outlines.
   sheet.width=w;sheet.height=h;
   ctx.drawImage(source,x,y,w,h,0,0,w,h);
   const frame=ctx.getImageData(0,0,w,h),rgb=frame.data;
   for(let i=0;i<rgb.length;i+=4){
    const r=rgb[i],g=rgb[i+1],b=rgb[i+2],pink=Math.min(r,b)-g;
    if(pink<9)continue;
    if(pink>185){rgb[i+3]=0;continue}
    const a=(185-pink)/176;
    rgb[i+3]=255*a;
    rgb[i]=(r-pink)/a;rgb[i+1]=g/a;rgb[i+2]=(b-pink)/a;
   }
   ctx.putImageData(frame,0,0);
   const tile=window.document.createElement('canvas');
   tile.width=width;tile.height=Math.round(width*h/w);
   const dest=tile.getContext('2d');
   dest.imageSmoothingQuality='high';
   dest.drawImage(sheet,0,0,width,tile.height);
   textures[key]=tile.toDataURL();
   source.src='';delete originals[key];
  }
  sheet.width=sheet.height=1;
  window.stationIcons['kis:mustard']=textures.Jar;
  refresh();
  window.breakfastReady=true;
  cover.remove();
 }catch(err){cover.textContent='Could not load breakfast. Reload to try again.';throw err}
}
queueMicrotask(loadBreakfast);
function breakfastArt(place){
 if(!textures.Toast)return;
 const image=(id)=>'<image width="100" height="100" preserveAspectRatio="none" href="'+textures[id]+'"/>';
 const shade=(cy,rx,ry,alpha=.37)=>'<ellipse cx="50" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#10233d" opacity="'+alpha+'"/>';
 const sprite=(id,art,x,base,w,z,before='',after='')=>{
   const f=frames[art],h=w*f[3]/f[2];
   place(id,x,base-h,w,h,z,before+image(art)+after);
 };
 // A single baseline for the refrigerator and both feet, with clearance at the passage.
 sprite('fridge',s.cold?'Fridge-open':'Fridge-closed',493,461,139,460,shade(99,51,1.55));
 if(s.cold&&!s.taken.mustard)sprite('mustard','Jar',545,298,34,461,shade(97,52,6));
 sprite('bea','Bea-front',664,440,133,435);
 sprite('counter','Counter',643,464,700,460,shade(99,50,4,.27));
 // All seven player and crew marks share one enamel mug.
 function cup(id,x,w,mark,full){
  const glyph={
   Star:path('M37 35L44 50L61 52L49 64L51 81L37 73L22 81L25 64L13 52L30 50Z','#243854','none'),
   Moon:path('M45 37A22 22 0 1 0 58 72A23 23 0 0 1 45 37','#284066','none'),
   Stripe:rect(6,53,67,14,'#bf4734',1,'none'),
   Dots:many(3,i=>circle(18+i*19,60,6,'#14365a','none')),
   Fish:path('M13 56Q29 36 49 52L61 42V72L49 64Q29 79 13 56Z','#31acb1')+circle(24,56,3,ink),
   Rocket:path('M36 33L51 55L58 74L37 69L15 74L22 55Z',red)+circle(37,54,7,white),
   Sun:many(8,i=>circle(37+22*Math.cos(.785*i),60+22*Math.sin(.785*i),3,bronze,'none'))+circle(37,60,14,sun,bronze)
  }[mark];
  sprite(id,'Mug',x,351,w,464,shade(96,42,7),glyph+(full?'<ellipse cx="39" cy="15" rx="31" ry="8" fill="#57cdeb" stroke="#268799" stroke-width="2"/>':''));
 }
 const bronze='#bc6321';
 ['Star','Stripe','Moon','Dots'].forEach((name,i)=>cup('mug-'+name,1018+i*77,67,name,false));
 if(s.mug)cup('mine',883,77,s.mug,s.full);
 else place('mine',876,271,95,80,465,shade(95,51,6)+
    circle(82,59,14,'none','#fff7e4',7)+rect(6,20,72,76,'#fff2db',10,'#765347',2)+
    rect(5,48,74,14,'#df6835',1,'#783c2b',1)+rect(36,19,11,77,'#ed9153',1,'#783c2b',1)+
    path('M40 20C2 -4 36 -9 42 14C61 -9 85 4 43 20','#f1864b','#783c2b',2));
 place('photo',1350,200,148,173,374,shade(96,49,4)+rect(2,4,98,96,'#365779',3)+at(0,0,.96,art('photo',s)));
 const seat=useV1?'Booth-v1':'Booth';
 sprite('breakfast',seat,1335,906,318,906,shade(98,52,5,.29));
 sprite('tray','Toast',1455,useV1?798:803,78,907,shade(64,48,34,.23));
}
