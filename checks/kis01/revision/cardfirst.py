"""The card comes first, then the news about the task.

Marc, 26 December: "Should show the card image immediately after 'you get a card'. Then do the rest of the info abt the
finished task after that."

It used to say the news, with "You earned a battle card!" in the middle, and only then show the card. Now the card shows
as soon as the task closes. The news follows when it's put away. It no longer announces a card the child has just seen.
"""


def apply(html: str) -> str:
    def patch(old: str, new: str) -> None:
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    # One place shows a waiting card. It answers true once the card is up.
    start = html.index("function cardsSoon() { if (window.GMQ_NO_CARDPOP) return;")
    end = html.index("const BAY = { Shield: 'Shield Bay'", start)
    html = html[:start] + """function cardNow() {
  const c = GMQCards.unseen(S.cards)[0];
  if (!c || window.GMQ_NO_CARDPOP || GMQCards.isOpen() || READ.open || widget || FLY || MENU.open || document.querySelector('dialog[open]')) return false;
  widget = { kind: 'cards' }; musMoment('card', 300);
  GMQCards.show(CARDS_HOST, c, c.why, () => { if (widget && widget.kind === 'cards') widget = null; drawCards(); drawStatus(); if (GMQCards.unseen(S.cards).length) cardsSoon(); else rehearsal.afterCard(c); });
  return true; }
function cardsSoon() { if (window.GMQ_NO_CARDPOP) return; let n = 0; const tm = setInterval(() => {
    if (++n > 900 || (!GMQCards.isOpen() && !GMQCards.unseen(S.cards).length) || cardNow()) clearInterval(tm); }, 400); }
""" + html[end:]

    # The news waits for the card.
    patch("""   announceAward.timer=setTimeout(announceAward,300);return;
 }
""", """   announceAward.timer=setTimeout(announceAward,300);return;
 }
 if(GMQCards.unseen(S.cards).length&&!window.GMQ_NO_CARDPOP){
   cardNow();
   clearTimeout(announceAward.timer);
   announceAward.timer=setTimeout(announceAward,300);return;
 }
""")
    patch(""" const award=S.cards.some(c=>c.task===task&&c.unseen)?'You earned a battle card! ':'';
 if(n===3)return 'Congratulations! '+award+navigationReport();
 if(task==='cargo')return 'Cargo Load passed! '+award+'The lift""", """ if(n===3)return 'Congratulations! '+navigationReport();
 if(task==='cargo')return 'Cargo Load passed! The lift""")
    patch("scoutMappedOnArrival?scoutMessage:award||scoutReport;", "scoutMappedOnArrival?scoutMessage:scoutReport;")
    patch("return 'Fuel Calculation passed! '+award+fuelReport();", "return 'Fuel Calculation passed! '+fuelReport();")
    start = html.index(" const unseen=task=>S.cards.some(c=>c.task===task&&c.unseen);\n if(n===3)return (unseen('drones')")
    end = html.index("}\nfunction announceAward(){", start)
    html = html[:start] + """ const task=S.cards.filter(c=>['racks','target','drones'].includes(c.task)).pop()?.task;
 return (n===3?'':task==='drones'?'You passed Weapons Coding! ':task==='target'?'You passed Target Practice! ':'')+weaponsReport();
""" + html[end:]
    start = html.index(" const plugCard=engine&&n===1&&")
    end = html.index(" const news=power?", start)
    html = html[:start] + html[end:]
    patch("heatCard?'You earned a battle card!':plugCard?'You earned a battle card for turning on the test light!':", "")
    patch(""" // A recovered notice may already be in the reading history. Show the
 // acknowledged milestone before the new card even on that return path.
""", """ // A recovered notice may already be in the reading history. Show it even on that return path.
""")
    # Pip speaks up after the news, as he did after the card.
    patch(" if(s.room!=='engine'||READ.open||widget||modal.open||MENU.open)return;\n s.metPip=true;save();",
          """ if(s.room!=='engine')return;
 if(S.kisEngine?.notice||READ.open){setTimeout(()=>this.afterCard(c),300);return}
 if(widget||modal.open||MENU.open)return;
 s.metPip=true;save();""")
    # A tap on the floor or a door flashed the whole picture. Tablets do that to anything that can be tapped.
    patch('.fixture[data-prop="shield-display"] {', '.rm-wrap {-webkit-tap-highlight-color:transparent}\n.fixture[data-prop="shield-display"] {')
    return html
