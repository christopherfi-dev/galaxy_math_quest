"""Target Practice gets the game's own number pad. The questions, numbers and scoring are unchanged.

Marc, 29 December: "Target practice does not use the keyboard on the screen. It pulls up the giant keyboard." On 17 November he
asked for a number pad at every number box. The wall sits in its own sealed panel, where the shared pad can't reach its box.
"""

KEYS = "".join(f'<button type=\\"button\\" data-k=\\"{k}\\">{k}</button>' for k in "123456789") + \
       '<button type=\\"button\\" data-k=\\"0\\">0</button><button type=\\"button\\" data-k=\\"del\\" aria-label=\\"rub out\\">⌫</button>'

STYLE = """#keys{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;touch-action:manipulation}
#keys button{min-height:48px;padding:4px 0;font-size:1.3rem;font-weight:800}
#keys button:active{background:var(--gold);color:#071626}
main:has(#math:not([hidden])) #feedback{display:block;min-height:2.7em}
main:has(#math:not([hidden])) #reveal:not([hidden]){white-space:nowrap}
main:has(#reveal:not([hidden])) #feedback{min-height:1.35em}
"""
# The three last rules keep room for the words that come after a wrong answer. Without them the words pushed the keys down, and the keys
# jumped back at the first touch: a child who rubbed out and typed 32 could get 53. Marc's yes to this repair: 2 January 2027.
# Sideways, the two lower buttons share a row. Otherwise the pad pushes "Back to the room" off the panel.
WIDE = """@media(min-width:701px){
 #end{grid-template-columns:1fr 1fr}#end>*{grid-column:1/-1}
 #end #reveal:not([hidden]){grid-column:1}#end #reveal:not([hidden])~#again{grid-column:2}
}
@media(min-width:701px) and (max-height:800px){aside:has(#math:not([hidden])){padding-block:11px;gap:9px}#end{gap:7px}#keys button{min-height:44px}}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch('<input id=\\"answer\\" inputmode=\\"numeric\\" maxlength=\\"2\\" pattern=\\"[0-9]{1,2}\\" required><button class=\\"primary\\">Check</button></div>',
          '<input id=\\"answer\\" inputmode=\\"none\\" maxlength=\\"2\\" pattern=\\"[0-9]{1,2}\\" required><button class=\\"primary\\">Check</button></div>\\n'
          '   <div id=\\"keys\\" role=\\"group\\" aria-label=\\"Number pad\\">' + KEYS + '</div>')
    patch("form button{flex:1}\\n", "form .row button{flex:1}\\n" + STYLE.replace("\n", "\\n"))
    patch("    </style><main>\\n<header>\\n <div class=\\\"brand\\\">", WIDE.replace("\n", "\\n") + "    </style><main>\\n<header>\\n <div class=\\\"brand\\\">")
    # The pad types into the box. After a wrong answer the next number starts a new one.
    patch(" $('answer').oninvalid=e=>{", """ let again=false;
 $('keys').onpointerdown=e=>e.preventDefault();
 $('keys').onclick=e=>{
   const k=e.target.closest('button')?.dataset.k,box=$('answer');
   if(!k)return;
   const now=again?'':box.value;again=false;
   box.value=k==='del'?now.slice(0,-1):(now+k).slice(0,2);
   put('feedback','');box.oninput();
 };
 $('answer').oninvalid=e=>{""")
    patch("Can you group any to make 10?');$('answer').select();return;",
          "Can you group any to make 10?');$('answer').select();again=true;return;")
    patch("$('math').querySelector('button').textContent=share?'Power both':'Check total';",
          "$('math').querySelector('.row button').textContent=share?'Power both':'Check total';again=false;")
    return html
