"""Everyone on the station has a name tag, drawn like Jo's."""
import re

# Marc, 23 December: Kit is now Leo. The key stays "kit" in the code and in saves.
KIT = "Leo"


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    patch("""       const name=host.kisJo=document.createElement('div');
       name.className='fixture rm-mate';
       name.dataset.prop='jo-name';
       name.textContent='Jo';
       name.style.cssText='left:1260px;top:284px';
       host.append(name);""", "       nameTag(host,'Jo',1260,284);")
    patch("function drawLoose(id,place){", """function nameTag(host,text,x,y){
 const tag=document.createElement('div');
 tag.className='fixture rm-mate';
 tag.dataset.prop=text.toLowerCase()+'-name';
 tag.textContent=text;
 tag.style.cssText='left:'+x+'px;top:'+y+'px';
 host.append(tag);
 host.kisTag={tag,x,y};
}
function drawLoose(id,place){""")
    # Size and hide the tag even when no other cadet is in the room.
    patch("""        if(el.kisJo){
          el.kisJo.style.fontSize=o.fz+'px';
          el.kisJo.style.visibility=covers(1260,284,36*f)?'hidden':'visible';
        }
""", "")
    patch("      o.tag.style.display = ok ? '' : 'none'; }); }", """      o.tag.style.display = ok ? '' : 'none'; });
    const named=el.kisTag;
    if(named){
      const fz=Math.max(30,12/(view.scale||1)),f=fz/30,half=(named.tag.textContent.length*17+30)*f/2;
      const height=depthH(R,S.y),left=S.x-height*.34,right=S.x+height*.34;
      named.tag.style.fontSize=fz+'px';
      named.tag.style.visibility=left<named.x+half&&right>named.x-half&&S.y-height-6<named.y&&S.y>named.y-46*f?'hidden':'visible';
    } }""")
    patch("     const person=key==='kit';\n", "     const person=key==='kit';\n     if(person)nameTag(host,'" + KIT + "',x+w/2,y-6);\n")
    patch(" if(id==='mess')return breakfastArt(place);", " if(id==='mess'){nameTag(host,'Bea',731,166);return breakfastArt(place)}")
    # A finger on the name reaches the person too.
    patch("     if(key==='jo'){p.box=[1187,209,1326,529];p.words=['pilot']}",
          "     if(key==='jo'){p.box=[1187,209,1326,529];p.words=['pilot']}\n     if(key==='kit'||key==='bea')p.box=[p.box[0],p.box[1]-60,p.box[2],p.box[3]];")
    html, renamed = re.subn(r"\bKit\b", KIT, html)
    assert renamed == 21, renamed
    return html
