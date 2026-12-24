"""The last button. People get a goodbye. Things get "Step back". Old questions clear."""

WORDS = """
// The code keeps 'Leave' as the name of the way out. A child reads words that fit.
const goodbyes=['Goodbye!','See you later!','Bye for now!','See you soon!'];
const parting={facing:null,word:goodbyes[0]};
// One goodbye lasts for the whole chat. The next chat gets a different one.
function facePart(p){
  parting.facing=p;
  const others=goodbyes.filter(w=>w!==parting.word);
  parting.word=others[Math.floor(Math.random()*others.length)];
}
function partingWord(text,labels){
  const p=parting.facing;
  if(labels.some(w=>/^(Go down|Go up|Climb (up|down))$/.test(w)))return 'Not now';
  if(p?.crate)return 'Leave';
  if(labels.some(w=>/^(Take|Pick up)( |$)/.test(w)))return 'Leave it there';
  if(p?.person||/^[A-Z][\\w ]* (says|asks), “/.test(text))return parting.word;
  // "Back" is already there. Two backs side by side look like the same button.
  return labels.includes('Back')?'':'Step back';
}
"""


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch("function roomControls() {\n", WORDS.lstrip("\n") + "function roomControls() {\n")

    # The reading card.
    patch("    choices=buttons.some(([word])=>word==='Leave')?buttons:tOfferChoices(buttons);\n",
          "    choices=buttons.some(([word])=>word==='Leave')?buttons:tOfferChoices(buttons);\n"
          "    const out=partingWord(text,choices.map(([word])=>word));\n"
          "    choices=choices.map(([word,...rest])=>[word==='Leave'?out:word,...rest]).filter(([word])=>word);\n")
    # Words that asked something go with their buttons. Otherwise a question stays
    # under the room with no way to answer it. New words are kept.
    patch("          readOk(true);\n          refresh();\n          answer();\n",
          "          const asked=lines[lines.length-1];\n"
          "          readOk(true);\n          refresh();\n          answer();\n"
          "          if(!READ.open&&!SAYQ.length&&lines[lines.length-1]===asked){lines.length=0;drawLog()}\n")
    # A tap outside a card or a scene ends the chat, so the Bag never says goodbye.
    patch("  const speak=tSay;\n  tSay=(text,buttons)=>{\n",
          "  const speak=tSay;\n"
          "  window.addEventListener('click',e=>{\n"
          "    if(!e.target.closest?.('dialog,.rm-stage'))parting.facing=null;\n"
          "  },true);\n"
          "  tSay=(text,buttons)=>{\n")

    # The larger panel, for a picture or more than five choices.
    patch("   if(panel().querySelector('.collectCircuit'))closeButton.hidden=true;\n",
          "   if(panel().querySelector('.collectCircuit'))closeButton.hidden=true;\n"
          "   const exit=children.find(b=>b.tagName==='BUTTON'&&b.textContent==='Leave');\n"
          "   if(exit){exit.textContent=partingWord(msg,children.map(b=>b.textContent));if(!exit.textContent)exit.remove()}\n")
    patch(" interact(p){\n   rememberObject(p);\n",
          " interact(p){\n   rememberObject(p);\n"
          "   facePart({person:['jo','kit','bea','sal','pip','worker'].includes(p.id),\n"
          "     crate:Object.hasOwn(stock,p.id)||p.id==='pushed'});\n")

    # Crew who walk about have their own way to say hello.
    patch(" if(!crew||!person||engine.busy||READ.open)return;\n", " if(!crew||!person||engine.busy||READ.open)return;\n facePart({person:true});\n")
    patch('<button class="moonLeave">Leave</button>', '<button class="moonLeave">Step back</button>', 2)
    patch('<button type="button" class="sr-exit">Leave</button>', '<button type="button" class="sr-exit">Step back</button>')
    return html
