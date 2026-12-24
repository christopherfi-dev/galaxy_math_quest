"""Tilt the jar and the water sloshes. The glass is Marc's painting. The water is drawn, because the painted water can't move."""

DRAW = r"""
// Everything here is in the painting's own pixels, 278 by 416. Water stays level with the room while the jar tips.
function drawnJar(rest){
 const W=278,H=416,mid=139,turn=230;
 // The inside of the glass, from the neck, down one wall and up the other.
 const right=[[247,112],[248,120],[252,131],[257,144],[260,157],[261,172],[261,334],[259,346],[254,357],[246,367],[234,375],[218,382],[198,387],[170,390],[139,391]];
 const inside=[...right,...right.slice(0,-1).reverse().map(([x,y])=>[W-x,y])];
 const d=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
 const dots=[[-.72,.2],[-.45,.62],[-.2,.3],[.05,.75],[.18,.18],[.4,.5],[.68,.28],[.72,.7],[-.75,.8],[-.05,.5],[.42,.88]];
 const markup='<defs>'+
  '<clipPath id="jarInside"><path d="'+d(inside)+'"/></clipPath>'+
  '<linearGradient id="jarWater" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#83c3c4"/><stop offset=".55" stop-color="#a9d8cd"/><stop offset="1" stop-color="#93cdc4"/></linearGradient>'+
  '<linearGradient id="jarAir" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#c3d2d6"/><stop offset=".2" stop-color="#e0e5e4"/><stop offset=".75" stop-color="#d9e0e1"/><stop offset="1" stop-color="#b9cbd0"/></linearGradient></defs>'+
  '<g data-jar><image width="278" height="416" preserveAspectRatio="none" href="'+roomArt.A1_5+'"/>'+
  '<g clip-path="url(#jarInside)"><rect y="124" width="278" height="292" fill="url(#jarAir)"/>'+
  '<ellipse cx="139" cy="362" rx="106" ry="26" fill="#c9d8d8" stroke="#8fadb2" stroke-width="2"/>'+
  '<path data-water fill="url(#jarWater)" fill-opacity=".94"/>'+
  '<ellipse cx="139" cy="362" rx="104" ry="24" fill="#d9efd6" fill-opacity=".28" stroke="#5f9fa0" stroke-opacity=".45" stroke-width="2"/>'+
  '<rect data-dark width="278" height="416" fill="#04182c" opacity="0"/><g data-rings></g>'+
  '<g data-halos>'+dots.map(()=>'<circle r="17" fill="#f4ffb0" opacity="0"/>').join('')+'</g>'+
  '<g data-dots>'+dots.map((_,i)=>'<circle r="'+(6.5+i%3*1.3)+'" fill="#4d8e47" stroke="#2a6b48" stroke-width="2"/>').join('')+'</g>'+
  '<path data-top fill="#b5dcd8" stroke="#5a9fa4" stroke-width="2.5"/></g>'+
  '<path d="'+d(inside)+'" fill="none" stroke="#6d979d" stroke-width="2.5" stroke-linejoin="round"/>'+
  '<g fill="#fff"><path d="M43 176L68 180V330Q52 326 43 312Z" opacity=".42"/><path d="M50 141L80 146L69 171L44 162Z" opacity=".85"/><path d="M211 309L222 303L217 313L210 315Z" opacity=".8"/><path d="M48 366Q66 380 100 381Q64 386 48 366Z" opacity=".5"/></g>'+
  '</g>';
 let jar,water,top,specks,halos,dark,rings;
 const bind=root=>{const get=n=>root.querySelector('[data-'+n+']');jar=get('jar');water=get('water');top=get('top');dark=get('dark');rings=get('rings');specks=[...get('dots').children];halos=[...get('halos').children]};

 // Keep the part of the inside that lies below a sloped line. The water never grows or shrinks.
 const under=(m,c)=>{const out=[];inside.forEach((a,i)=>{const b=inside[(i+1)%inside.length],fa=a[1]-m*(a[0]-mid)-c,fb=b[1]-m*(b[0]-mid)-c;
  if(fa>=0)out.push(a);if(fa*fb<0){const k=fa/(fa-fb);out.push([a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])])}});return out};
 const area=p=>Math.abs(p.reduce((n,a,i)=>{const b=p[(i+1)%p.length];return n+a[0]*b[1]-b[0]*a[1]},0))/2;
 const full=area(under(0,172));
 const level=m=>{let lo=60,hi=391;for(let i=0;i<18;i++){const c=(lo+hi)/2;if(area(under(m,c))>full)lo=c;else hi=c}return(lo+hi)/2};

 // look.low settles the dots near the bottom, 0 to 1. look.glow, look.color and look.dark belong to the experiment.
 function draw(look={}){
  jar.setAttribute('transform','rotate('+(angle*180/Math.PI).toFixed(2)+' '+mid+' '+turn+')');
  const m=Math.tan(Math.max(-1.05,Math.min(1.05,swing-angle))),c=level(m),body=under(m,c);
  const cut=[];inside.forEach((a,i)=>{const b=inside[(i+1)%inside.length],fa=a[1]-m*(a[0]-mid)-c,fb=b[1]-m*(b[0]-mid)-c;
   if(fa*fb<0){const k=fa/(fa-fb);cut.push([a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])])}});
  cut.sort((a,b)=>a[0]-b[0]);const [L,R]=[cut[0]||[17,c],cut[cut.length-1]||[261,c]];
  const len=Math.hypot(R[0]-L[0],R[1]-L[1]),ux=(R[0]-L[0])/len,uy=(R[1]-L[1])/len,deep=len*.105,front=[],back=[];
  for(let i=0;i<=24;i++){const k=(1-Math.cos(Math.PI*i/24))/2,wave=chop*Math.sin(3*Math.PI*k),x=L[0]+k*(R[0]-L[0]),y=L[1]+k*(R[1]-L[1]);
   const e=Math.sqrt(Math.max(0,1-(2*k-1)**2))*deep;
   front.push([x-uy*(e+wave),y+ux*(e+wave)]);back.push([x+uy*(e-wave),y-ux*(e-wave)])}
  water.setAttribute('d',d(body)+d([...front,...back.slice().reverse()]));
  top.setAttribute('d',d([...front,...back.slice().reverse()]));
  specks.forEach((dot,i)=>{const [u,v]=dots[i],low=look.low||0,uu=Math.max(-.86,Math.min(.86,u+.11*(1-low*.7)*Math.sin(time*(.35+i%4*.07)+i*2)+swing*.55*(1-v)));
   const x=mid+uu*112,surface=m*(x-mid)+c+deep+12,floor=378-Math.max(0,Math.abs(uu)-.55)*70,vv=Math.max(0,Math.min(1,(1-low)*v+low*(.72+.28*v)+.08*(1-low*.6)*Math.cos(time*(.3+i%3*.09)+i))),y=surface<floor?surface+vv*(floor-surface):floor,glow=look.glow?look.glow(i):0;
   // Near the shallow end a dot stays under the surface, and never leaves the water.
   for(const c of [dot,halos[i]]){c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1))}
   const tint=look.color?.(i);dot.setAttribute('fill',tint||(glow>.5?'#f4ffa8':look.dark>.3?'#74d655':'#4d8e47'));dot.setAttribute('stroke',tint?'#fff':glow>.5?'#c9ff7a':'#2a6b48');
   halos[i].setAttribute('fill',tint||'#f4ffb0');halos[i].setAttribute('opacity',(glow*.6).toFixed(2))});
  dark.setAttribute('opacity',look.dark||0);
 }

 let angle=0,spin=0,swing=0,rush=0,chop=0,chopRush=0,goal=0,time=0,plan=[];
 const step=h=>{
  const pull=70*(goal-angle)-11*spin;spin+=pull*h;angle+=spin*h;
  // When the jar swings one way, the water is left behind, then swings back.
  const slosh=-62*swing-1.2*rush-.95*pull;rush+=slosh*h;swing=Math.max(-.62,Math.min(.62,swing+rush*h));
  const ripple=-240*chop-3.2*chopRush+18*pull;chopRush+=ripple*h;chop=Math.max(-9,Math.min(9,chop+chopRush*h));
 };
 return {markup,bind,draw,rings:()=>rings,
  get time(){return time},
  // Tips wait their turn: [seconds from now, lean]. The jar ends at rest.
  tip(...moves){plan=moves.map(([t,to])=>[time+t,to])},
  still(){angle=rest;swing=chop=0},
  move(gap){time+=gap;while(plan.length&&time>=plan[0][0])goal=plan.shift()[1];for(let n=Math.ceil(gap/.005);n>0;n--)step(.005)}};
}
function sloshingJar(){
 const REST=-.35,jar=drawnJar(REST),panel=document.createElement('button');
 panel.type='button';panel.className='sloshJar';panel.setAttribute('aria-label','Tilt the jar again');
 panel.style.cssText='display:block;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;width:min(62vw,240px);min-height:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent';
 panel.innerHTML='<svg aria-hidden="true" viewBox="-75 0 428 440" style="display:block;width:100%;height:auto;overflow:visible">'+jar.markup+'</svg>';
 // In a box of its own, so the card doesn't take the jar for one of its answers.
 const box=document.createElement('div');box.style.width='100%';box.append(panel);$('actions').prepend(box);
 jar.bind(panel);
 const look=typeof jarLook==='function'?jarLook(jar):{};
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){jar.still();jar.draw(look);return}
 let last=0;
 const frame=now=>{
  if(!panel.getClientRects().length)return;
  jar.move(last?Math.min(.05,(now-last)/1000):0);last=now;jar.draw(look);requestAnimationFrame(frame)};
 panel.onclick=()=>jar.tip([0,.28],[.42,REST]);
 jar.tip([.6,REST]);jar.draw(look);requestAnimationFrame(frame);
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("""picture('<g transform="rotate(-20 50 50) scale(.8) translate(12 12)">'+art('sample',s)+'</g>');""",
          "sloshingJar();")
    patch("'Sal left this jar and two photos of an island.'",
          "'Sal filled this jar with water from the island in these photos. There’s something in it! Tilt the jar and take a look.'")
    patch("Tiny green dots drift across the glass. The lid is shut tight.",
          "The water sloshes, and tiny green dots swirl around. Are they alive? Sal doesn’t know yet.")
    patch("function tiltJar(){\n", DRAW.lstrip("\n") + "function tiltJar(){\n")
    return html
