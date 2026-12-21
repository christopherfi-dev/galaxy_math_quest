// Painted Dining Hall. These textures are already keyed at build time.

function breakfastArt(place){
 const textures=roomArt;
 const image=(id)=>'<image width="100" height="100" preserveAspectRatio="none" href="'+textures[id]+'"/>';
 const shade=(cy,rx,ry,alpha=.37)=>'<ellipse cx="50" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#10233d" opacity="'+alpha+'"/>';
 const sprite=(id,art,x,base,w,z,before='',after='')=>{
   const f=roomArt.sizes[art],h=w*f[1]/f[0];
   place(id,x,base-h,w,h,z,before+image(art)+after);
 };
 // A single baseline for the refrigerator and both feet, with clearance at the passage.
 sprite('fridge',s.cold?'Fridge-open':'Fridge-closed',493,461,139,460,shade(99,51,1.55));
 if(s.cold&&!s.taken.mustard)sprite('mustard','Jar',545,298,34,461,shade(97,52,6));
 const bea=s.newPhoto?'A6_6':s.seenPhoto?'A6_5':'Bea-front';
 const bw=268*roomArt.sizes[bea][0]/roomArt.sizes[bea][1];
 sprite('bea',bea,731-bw/2,440,bw,435);
 sprite('counter','Counter',643,464,700,460,shade(99,50,4,.27));
 // All seven player and crew marks share one enamel mug.
 function cup(id,x,w,mark,full){
  sprite(id,'Mug',x,351,w,464,shade(96,42,7),mugMark(mark,full));
 }
 ['Star','Stripe','Moon','Dots'].forEach((name,i)=>cup('mug-'+name,1018+i*77,67,name,false));
 if(s.mug)cup('mine',883,77,s.mug,s.full);
 else sprite('mine','A1_1',882,351,90,465,shade(97,48,4));
 place('photo',1349,212,158,158,374,shade(85,49,5)+art('photo',s));
 const seat='Booth';
 sprite('breakfast',seat,1335,906,318,906,shade(98,52,5,.29));
 sprite('tray','Toast',1455,803,78,907,shade(64,48,34,.23));
}

// The close-up and the counter use the same art, even after a refill.
function mugMark(mark,full){
  const bronze='#bc6321';
  const glyph={
   Star:path('M37 35L44 50L61 52L49 64L51 81L37 73L22 81L25 64L13 52L30 50Z','#243854','none'),
   Moon:path('M45 37A22 22 0 1 0 58 72A23 23 0 0 1 45 37','#284066','none'),
   Stripe:rect(6,53,67,14,'#bf4734',1,'none'),
   Dots:many(3,i=>circle(18+i*19,60,6,'#14365a','none')),
   Fish:path('M13 56Q29 36 49 52L61 42V72L49 64Q29 79 13 56Z','#31acb1')+circle(24,56,3,ink),
   Rocket:path('M36 33L51 55L58 74L37 69L15 74L22 55Z',red)+circle(37,54,7,white),
   Sun:many(8,i=>circle(37+22*Math.cos(.785*i),60+22*Math.sin(.785*i),3,bronze,'none'))+circle(37,60,14,sun,bronze)
  }[mark];
  return glyph+(full?'<ellipse cx="39" cy="15" rx="31" ry="8" fill="#57cdeb" stroke="#268799" stroke-width="2"/>':'');
}
function paintedMug(mark,full){
 const [w,h]=roomArt.sizes.Mug;
 const height=100*h/w;
 return '<g transform="translate(0 '+(50-height/2)+') scale(1 '+h/w+')">'+
  '<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.Mug+'"/>'+
  mugMark(mark,full)+'</g>';
}
