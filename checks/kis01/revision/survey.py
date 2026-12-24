"""Fit Survey to Marc's H1 painting and the curved practice sky from H4."""
from pathlib import Path
import base64, json

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-23-h/textures"
USED = ("H1", "H4_2")
ROOM = ART / "H1.webp"


def pictures():
    sizes = json.loads((ART / "sizes.json").read_text())
    uri = lambda k: "data:image/webp;base64," + base64.b64encode((ROOM if k == "H1" else ART / f"{k}.webp").read_bytes()).decode()
    return ("Object.assign(roomArt," + json.dumps({k: uri(k) for k in USED}) + ");Object.assign(roomArt.sizes,"
            + json.dumps({k: sizes[k] for k in USED}) + ");\n")


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    # The painting replaces the drawn shell, including its doors and arrows.
    patch("const painting={dock:'F1',shield:'G1',", "const painting={dock:'F1',shield:'G1',survey:'H1',")
    patch("!['mess','dock','shield'].includes(id)", "!['mess','dock','shield','survey'].includes(id)")

    # Cross the middle of both painted sills. The walk ends 175 beyond the stand.
    patch("function sill(room,dir){", """function sill(room,dir){
 if(room==='survey'&&dir==='west')return [doors.west[0],[442,680],[625,680],'left'];
 if(room==='survey'&&dir==='east')return [doors.east[0],[1558,680],[1375,680],'right'];""")

    # Kit's boots stay on the floor. The lunch and the jar are closer to the
    # size of a real lunch and jar beside him. Each keeps a finger-sized target.
    # The cadet stops beside them, so a child can see them change.
    patch("""   kit:[415,220,205,246,614,552],parcel:[707,230,145,127,777,553],sample:[998,222,100,136,1050,548]
 });""", """   kit:[452,212,205,246,672,556],parcel:[716,262,118,102,892,553],sample:[1002,262,74,102,1130,548],
   starmap:[1222,250,285,218,1372,640]
 });""")
    patch("if(spot.id==='sample')spot.box=[907,220,1200,456];", """if(spot.id==='sample'){
       spot.box=[907,220,1200,456];
       spot.words=[...(spot.words||[]),'photo','photos'];
     }""")
    patch("if(spot.id==='parcel')spot.box=[626,228,906,456];", "if(spot.id==='parcel')spot.box=[660,228,906,456];")
    patch("place('survey-counter',623,342,580,114,445,", "place('survey-counter',668,350,530,106,445,")

    # Sal's words mention two photos, so stand the same two prints by the jar.
    patch("""'<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.Counter+'"/>');
 }""", """'<image width="100" height="100" preserveAspectRatio="none" href="'+roomArt.Counter+'"/>');
   // Both stand on the counter top and lean back against the wall.
   for(const [i,[photo,x]] of [['photo',868],['shore',933]].entries())
     place('survey-print-'+i,x,312,62,42,446+i,'<ellipse cx="50" cy="100" rx="51" ry="4" fill="#10233d" opacity=".45"/>'+art(photo,s));
 }""")

    patch("if(key==='poster')p.face='left';", "if(key==='poster'||key==='kit')p.face='left';")

    # A small pencil, with the same reach for a finger as before.
    patch("1,591,764,113,95,756,769],", "1,612,790,72,61,748,790],")
    patch("const small=!!belongings[id],pad=small?18:0;", "const small=!!belongings[id],pad=id==='pencil'?38:small?18:0;")

    # The painted floor is narrower at the back than the old drawing.
    patch(" r.start={x:1000,y:840,face:'back'};\n r.floor=", """ const survey=spec.rooms.ks_survey;
 survey.floor=[[512,473],[1488,473],[1782,914],[218,914]];
 if(roomArt.sizes){
   // Older saves may have boots or a dropped item where the new wall stands.
   // Step them straight in, level with where they were.
   spec.layout=7;
   survey.formerFloor=[1,2,3,4,5,6].flatMap(from=>{
     const strips=[[0,0,2000,484,1000,560],[0,906,1240,1125,1000,880],[1240,906,2000,1125,1600,890]];
     for(let y=484;y<906;y+=30){
       const edge=512-(y+30-473)*294/441,floor=Math.min(900,Math.max(500,y+15));
       strips.push([0,y,edge+34,y+30,edge+80,floor],[1966-edge,y,2000,y+30,1920-edge,floor]);
     }
     return strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]}));
   });
 }
 r.start={x:1000,y:840,face:'back'};
 r.floor=""")

    # Survey has the Dining Hall's arches, so it shares their tap shape.
    patch("""   const door=r.spots.find(p=>p.id===(east?'mess_survey':'mess_engine'));
   door.box=""", """   for(const door of [r.spots.find(p=>p.id===(east?'mess_survey':'mess_engine')),
     survey.spots.find(p=>p.id===(east?'survey_launch':'survey_mess'))]){
   door.box=""")
    patch("""       return (c-a)*(y-b)>=(d-b)*(x-a);
     });
   };
 }""", """       return (c-a)*(y-b)>=(d-b)*(x-a);
     });
   };
   }
 }""")

    # The practice sky keeps its stars, path, ship and three lights.
    patch(" switch(key){\n   case 'stack':return true;", """ switch(key){
   case 'starmap':return image('H4_2',x,y,w,h,y+h,true,skyScreen());
   case 'stack':return true;""")
    patch("function starFace(){", """function skyScreen(){
 const lit=trip.log.length,star=(x,y,k,n)=>'<g transform="translate('+x+' '+y+') scale('+k*.765+' '+k+')">'+routeSky().star(n)+'</g>';
 return many(13,i=>circle(11+17*i%79,12+29*i%50,.8,'#a4c3e0','none'))+
   path('M15 49L38 27L63 47L85 24','none',lit===3?ice:'#83a3ce',1.7)+
   star(38,27,.36,5)+star(63,47,.33,10)+
   '<image href="'+roomArt.dockShip+'" preserveAspectRatio="none" x="'+(lit===3?68:9)+'" y="'+(lit===3?14:41)+'" width="22" height="13.9"/>'+
   many(3,i=>rect(29+i*15,62.5,11,4.5,i<lit?ice:'#0d2039',2,'#5f7f9e',.7));
}
function starFace(){""")

    marker = "// All supply crates use the same closed C5 sprite."
    patch(marker, "/*SURVEY-PICTURES*/" + marker)
    return html.replace("/*SURVEY-PICTURES*/", pictures(), 1)
