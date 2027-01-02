"""Giving from a talk, and trying something on a locked cupboard. A trial for Leo and Pip's cupboard only. No tasks changed.

Marc, 2 January 2027: "we talked to Leo and it closes the conversation and then we have to go into our bag". His way: the talk offers the
bag, and one touch gives the thing. Said yes to on the same day:
  - A person always offers it, once there is something in the bag. A thing offers it only if it is locked, broken or stuck, or has a slot.
  - The button never says which thing. His words of 8 December: telling them which one to use is "kind of stupid".
  - The talk stays open, and people answer the wrong thing in their own way.
  - Starting from the bag works as before.
The children don't have this yet. It is in a build only with  build.py --next fromtalk.
"""

CODE = """// ---- From a talk to the bag and back ----
// The bag opens over the talk. One touch gives the thing, and Back returns to the same words.
const BAG='🎒 ';
function fromBag(note,take,back){
 const who=parting.facing,again=fn=>{parting.facing=who;present(fn)};
 invOpen(null,{note,back:()=>again(back),take:id=>again(()=>take(id.slice(4)))});
 // A quick second tap on the button must not choose the thing that is now under it.
 const things=window.document.querySelector('#stageview .invask');
 things.style.pointerEvents='none';setTimeout(()=>{things.style.pointerEvents=''},400);
}
const giveLeo=back=>heldRows().length?[[BAG+'Give Leo something',()=>fromBag('What will you give Leo?',offerLeo,back)]]:[];
function offerLeo(k){
 tellWhere(k,'Leo');
 if(k==='mustard')return give('kit',k,true);
 leo(leoOn(k));
}
const leoOn=k=>({
 spoon:'“It’s all bent! Did somebody try to eat a moon rock with it? You keep it.”',
 pencil:'“Ooh, stripes! I’ve already got a pencil, though. You keep it.”',
 ball:'“Careful! The last ball landed in my lunch. You keep it.”',
 string:'“I’m finished with that. It’s yours now!”',
 keepsake:'“It’s not mine. Who wears a pot on their head?”'
}[k]||(s.shared?'“The mustard was just right! You keep that one.”':
 s.heardLunch?'“Thanks, but I can’t put that on a sandwich! You keep it.”':
 '“For me? That’s kind, but you might need it. You keep it.”'));
// Pip’s cupboard, while it is locked. His card does what it has always done there: Pip sees it and asks for it.
function lockedTools(line='Pip’s tool cupboard is locked. There’s a slot for a key card.'){
 say(line,heldRows().length?[[BAG+'Try something from your Bag',()=>fromBag('What will you try?',tryTools,()=>lockedTools())],leave]:[]);
}
function tryTools(k){
 tellWhere(k,'Pip');
 if(k==='pippass')return visitPipLocker(answersFrom(cast.engine),true);
 lockedTools(CANT);
}
"""

CSS = """
<style>
#roomReading [data-tb].fromBag,#closeLook button.fromBag{background:#8a4b12;border-color:#8a4b12;color:#fff}
#roomReading [data-tb].fromBag:disabled{background:#6b5847;border-color:#6b5847}
</style>
"""


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:110])
        html = html.replace(old, new)

    # ---- The bag ----
    patch("${ask?.skip ? 'Back' : 'Close'}", "${ask?.skip || ask?.back ? 'Back' : 'Close'}")
    patch("$('leave').onclick = () => ask?.skip ? invOpen(ask.skip) : closeToy(); }",
          "$('leave').onclick = () => { if (ask?.skip) return invOpen(ask.skip); closeToy(); ask?.back?.(); }; }")

    # The question is the heading, because it is the only thing to decide.
    patch("<h3>Your things</h3><p class=\"note\">${ask ? ask.note :", "<h3>${ask?.back ? ask.note : 'Your things'}</h3><p class=\"note\">${ask ? ask.back ? 'Tap one thing.' : ask.note :")

    # ---- The button ----
    # It is brown with a bag on it, on a card and in a picture. It doesn't count as one of the five questions a card can hold.
    patch("if(gold)b.className='gold';\n panel.append(b);return b;", "if(gold)b.className='gold';if(text.startsWith?.('🎒'))b.className='fromBag';\n panel.append(b);return b;")
    patch("        b.textContent=label;\n        b.addEventListener('pointerdown',ev=>ev.stopPropagation());",
          "        b.textContent=label;if(label.startsWith('🎒'))b.className='fromBag';\n        b.addEventListener('pointerdown',ev=>ev.stopPropagation());")
    patch("if(children.every(b=>b.tagName==='BUTTON') && children.length<=5){",
          "if(children.every(b=>b.tagName==='BUTTON') && children.filter(b=>b.className!=='fromBag').length<=5){")

    # ---- Leo ----
    # His talk can now begin with an answer, and then it has the same questions as always.
    start, end = " case 'kit':{\n", "\n }\n case 'parcel':"
    assert html.count(start) == html.count(end) == 1
    a, b = html.index(start), html.index(end)
    talk = html[a + len(start):b]
    for old, new in (("return say('“I saved half of my sandwich for you.", "return say(line||'“I saved half of my sandwich for you."),
                     ("return say(sketch,[", "return say(line||sketch,["),
                     ("['Can we fly the Star Map?',inspectStars],leave]", "['Can we fly the Star Map?',inspectStars],...giveLeo(talkToLeo),leave]")):
        assert talk.count(old) == (2 if "Star Map" in old else 1), old
        talk = talk.replace(old, new)
    html = html[:a] + " case 'kit':return leo();\n case 'parcel':" + html[b + len(end):]
    patch("function talkToLeo(){facing();touch('kit')}\n", "function talkToLeo(){facing();touch('kit')}\n" + CODE + "function leo(line=''){\n" + talk + "\n}\n")
    # His wish for mustard has the button too.
    patch("[['Can I see your drawing?',drawing],['Back',talkToLeo],leave]", "[['Can I see your drawing?',drawing],...giveLeo(lunch),['Back',talkToLeo],leave]")
    # Choosing it in his talk already says what and to whom, so there is no second question. From the bag, he is still asked.
    patch("function give(id,k){\n", "function give(id,k,now=false){\n")
    patch(" button(id==='jo'?'Give it back':'Share',()=>{\n   if(!choice.commit())return idle();\n", " const hand=()=>{\n   if(!choice.commit())return idle();\n")
    patch(" },undefined,true);\n button('Not now',()=>id==='jo'?", " };\n if(now)return hand();\n button(id==='jo'?'Give it back':'Share',hand,undefined,true);\n button('Not now',()=>id==='jo'?")
    # He answers in the same way when the child starts from the bag.
    patch(" if(FRIENDS[p.id])return noThanks(()=>connection.meet(p));\n",
          " if(p.id==='kit'){clearPick();present(()=>leo(leoOn(k)));return true}\n if(FRIENDS[p.id])return noThanks(()=>connection.meet(p));\n")

    # ---- Pip's cupboard ----
    patch("case 'tools':return say(pipHasCard()?'Pip’s tool cupboard is open. A spanner is missing from its hook.':'Pip’s tool cupboard is locked. There’s a slot for a key card.');",
          "case 'tools':return pipHasCard()?say('Pip’s tool cupboard is open. A spanner is missing from its hook.'):lockedTools();")
    return html.rstrip() + CSS
