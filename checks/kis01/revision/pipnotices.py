"""Pip notices what the child has just fixed before he asks about his key card.

Marc, 28 December: "Yes. Fix that" to number 4 of the six things. After a repair, Pip asked for his key card again as if nothing
had happened. The words he needed were behind "Engine training". Every line and button here was already in the game.
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    # The errand still comes first while the child is on it, or has the card in the Bag. Starting an engine job ends it.
    # A child who fixes the engine before Pip has asked for anything hears about the repair first, and about the card next time.
    patch("function visitPipLocker(answers,errand=false){\n",
          "const pipWaits=()=>engineCourse.count()>0&&!engineCourse.state().added&&!pipHasCard();\n"
          "function visitPipLocker(answers,errand=false){\n"
          " const jobs=engineCourse.count();\n"
          " if(!errand&&pipWaits()&&!s.pipHelping&&!held('pippass')&&(s.pipAsked||s.pipSaw!==jobs)){s.pipSaw=jobs;save();return visitPip(answers)}\n")
    # The key card gets a button of its own. It takes the place of a question the repair has answered, so five still fit on a phone.
    patch(" pipLine(lead,[['What can I try?',now],...ship,", """ if(pipWaits()&&s.pipAsked&&engineCourse.count()<3){
   const question=ship.length?ship:!S.done.core?[choices[1]]:!S.done.species?[choices[2]]:[];
   return pipLine(lead,[['What can I try?',now],...question,
     ['About your key card…',()=>visitPipLocker(answers,true)],['Tell me a story.',stories]]);
 }
 pipLine(lead,[['What can I try?',now],...ship,""")
    return html
