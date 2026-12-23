"""Lay the long, thin finds flat on the floor, and let the Dining Hall window answer like the Dock's."""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The pencil and spoon were drawn balancing on one tip. Rest them on their
    # sides, nearer to life size. Fingers keep a target of about the old size.
    patch("1,612,790,72,61,748,790],", "1,618,816,62,24,748,800],")
    patch("5,712,724,116,102,849,802],", "5,728,768,80,30,849,802],")
    patch("pad=id==='pencil'?38:small?18:0;", "pad=['pencil','spoon'].includes(id)?48:small?18:0;")
    patch("function drawLoose(id,place){", """function lyingDown(tile,w,h){
 // Turn the drawing until it rests along the floor, then flatten it a little.
 const [pw,ph]=roomArt.sizes[tile],k=w/Math.hypot(pw,ph)/.94;
 return '<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" style="overflow:visible">'+
   '<ellipse cx="'+w*.51+'" cy="'+h*.68+'" rx="'+w*.48+'" ry="'+h*.17+'" fill="#0e1c2d" opacity=".42"/>'+
   '<g transform="translate('+w/2+' '+h/2+') scale(1 .8) rotate(39) scale('+k+')">'+
   '<image data-tile="'+tile+'" x="'+-pw/2+'" y="'+-ph/2+'" width="'+pw+'" height="'+ph+'" href="'+roomArt[tile]+'"/></g></svg>';
}
function drawLoose(id,place){""")
    patch("""      key==='button'?'<g transform="translate(0 33) scale(1 .65)">'+""",
          """      ['pencil','spoon'].includes(key)?lyingDown(tile,w,h):key==='button'?'<g transform="translate(0 33) scale(1 .65)">'+""")

    # Earth fills the Dining Hall window. Reuse the Dock's own words and view.
    patch(" const block=(r,x,y,w,h)=>{\n   r.blocks.push(", """ plan.rooms.ks_mess.spots.push({id:'skyline',name:'Earth',words:['earth','window','home'],text:'Earth beyond the glass.',
   box:[646,84,1374,336],stand:[925,560],face:'back'});
 const block=(r,x,y,w,h)=>{
   r.blocks.push(""")
    patch("fixtures[p.id]||p.id==='earth')){", "fixtures[p.id]||p.id==='earth'||p.id==='skyline')){")
    patch(" if(id==='earth')return ['That blue curve", " if(id==='earth'||id==='skyline')return ['That blue curve")
    return html
