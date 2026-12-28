"""Nia says hello, and she and Sal stop showing seven buttons at once.

Marc, 28 December: "Yes" to number 5 of the six things, with Nia's new words. Sal is already in the opening story, so he gets no
new words. Each of them now offers the questions that fit the job in hand. The rest are one step away.
"""

HELLO = "I test the ship’s cannons. My model spun around when one cannon ran out of shots. Can you help me fix that?"


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # Five buttons fit on a phone, with the goodbye.
    patch("function visitSal(crew,answers){\n", """function moreQuestions(list,tell,end){
 const shown=list.length<=4?list:[...list.slice(0,3),moreQuestions(list.slice(3),tell,end)];
 return ['Other questions',()=>tell('“What would you like to know?”',[...shown,...end])];
}
function visitSal(crew,answers){
""")

    # Nia. She says her name the first time, whatever the child has already done in her room.
    patch("     if(!s.metNia){s.metNia=true;save();drawStatus()}\n     const ask=()=>{\n", """     let hi=s.metNia?'':'Hi, I’m Nia! ';
     if(!s.metNia){s.metNia=true;save();drawStatus()}
     const niaSays=(news,options)=>{tSay('Nia says, “'+hi+news+'”',options);hi=''};
     const ask=()=>{
       const others=(...shown)=>moreQuestions(choices.filter(([q])=>!shown.includes(q)),tSay,[['Leave',()=>{}]]);
""")
    patch("         return tSay('Nia says, “'+news+'”',[...action,", "         return niaSays(news,[...action,")
    patch("         return tSay('Nia says, “'+line+'”',[\n           ['How can I tell them apart?'", "         return niaSays(line,[\n           ['How can I tell them apart?'")
    patch("['Other questions',()=>tSay('“What would you like to know?”',[...choices,['Leave',()=>{}]])]", "others()", 2)
    patch("         'Can you help with Ammo Count? My model spun when one cannon ran out! Pack an EVEN number of each colour so both can fire together.';\n"
          "       tSay('Nia says, “'+news+'”',[...choices,['Leave',()=>{}]]);\n", f"""         hi?'{HELLO}':
         'Can you help with Ammo Count? My model spun when one cannon ran out! Pack an EVEN number of each colour so both can fire together.';
       const fit=s.cannonTrial&&!s.testedCannons?['What should I watch?',racks.locked?'Why fire together?':'Where’s the ammo?']:
         [racks.locked?'Why 32 to 40 points?':'Where’s the ammo?','Why fire together?'];
       niaSays(news,[...fit.map(q=>choices.find(c=>c[0]===q)),others(...fit),['Leave',()=>{{}}]]);
""")

    # Sal. The job he's talking about comes first, then his island.
    patch("""   salSays(S.done.fuel&&S.done.hop&&!s.loaded?'Sal says, “'+towerBrief+' Tap the crates in front of the door to Power Bay.”':line,[
     ['Cargo lift',""", """   const asks=[
     ['Cargo lift',""")
    patch("""...answers.map(([q,a])=>[q,()=>salSays(typeof a==='function'?a():a,back)]),...back])],
     leave
   ]);
""", """...answers.map(([q,a])=>[q,()=>salSays(typeof a==='function'?a():a,back)]),...back])]
   ];
   const [cargo,scout,plan,routes,out,island]=asks;
   const fit=[...(!S.done.fuel?[plan,routes]:!S.done.hop?[scout,plan]:!s.loaded?[cargo,plan]:[plan,scout]),island];
   salSays(S.done.fuel&&S.done.hop&&!s.loaded?'Sal says, “'+towerBrief+' Tap the crates in front of the door to Power Bay.”':line,[
     ...fit,moreQuestions(asks.filter(a=>!fit.includes(a)),salSays,[leave]),leave]);
""")
    return html
