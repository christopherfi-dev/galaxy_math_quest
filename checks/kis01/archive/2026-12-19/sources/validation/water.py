from pathlib import Path
p=Path('trial.py')
s=p.read_text().replace('    if play:\n        change("host.appendChild', '''    if play:
        # The trial has a jar drawing but no final item sheet. Give both Bag
        # sizes the same picture as the shelf, without changing other items.
        change("const invPic = (t, size) => {", """if (t.id==='tp:mustard') return 'data:image/svg+xml,'+encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="19" y="21" width="62" height="70" rx="14" fill="#ffc54f" stroke="#211e39" stroke-width="4"/><rect x="18" y="11" width="64" height="17" rx="5" fill="#c65536" stroke="#211e39" stroke-width="4"/><rect x="18" y="42" width="64" height="32" fill="#fff6db"/><path d="M35 69V49L50 62L65 49V69" stroke="#213254" fill="none" stroke-width="6"/></svg>');""")
        change("host.appendChild''')
p.write_text(s)
p=Path('fixtures.js')
s=p.read_text().replace("  function cup(mark){","  function cup(mark,full=false){").replace("    return '<circle cx=\"80", """    const water=full?'<g data-water=""><ellipse cx="43" cy="18" rx="34" ry="10" fill="#30cfea" stroke="#0d5974" stroke-width="3"/><path d="M23 18Q31 13 44 16" stroke="white" stroke-width="4" fill="none"/></g>':'';
    return '<circle cx="80""").replace(">'+icon;",">'+icon+water;").replace("})[state.mug]):","})[state.mug],state.full):")
s=s.replace("    if(state.mug)tSay(", """    if(state.full)tSay('Your '+state.mug.toLowerCase()+' mug is full.',[
      ['Drink the water',()=>{state.full=false;store();stageBreakfast();tSay('You drink the cool water.')}],
      ['Leave',()=>{}]
    ]);
    else if(state.mug)tSay(""").replace("['Yes, please',()=>tSay('Bea fills it to the top.')]","""['Yes, please',()=>{
      if(spec.roomControls){state.full=true;store();stageBreakfast();}
      tSay('Bea fills it to the top.');
    }]""")
s=s.replace("function cup(mark,full=false)","function cup(mark,full=false)").replace("mark==='<tspan>◀●</tspan>'","mark==='Fish'").replace("'+mark+'</text>'","'+(mark==='Fish'?'<tspan>◀●</tspan>':mark)+'</text>'").replace("Fish:'<tspan>◀●</tspan>'","Fish:'Fish'")
p.write_text(s)
p=Path('playtest.py')
s=p.read_text().replace("    p.tap('#acts')","""    hit(920,310)
    answer('Yes, please')
    check('TS().full&&!!document.querySelector("[data-water]")')
    photo('water')
    answer()
    p.tap('#acts')""").replace("    p.tap('#packBtn')","""    check('TS().full && !!document.querySelector("[data-water]")')
    hit(1090,320)
    answer('Drink the water')
    check('!TS().full&&!document.querySelector("[data-water]")')
    answer()
    p.tap('#packBtn')""").replace("    assert not errors,errors\n    p.close()", """    p.wait_for_timeout(480)
    check('document.querySelector("[data-inv] .invimg").naturalWidth>0')
    photo('bag')
    assert not errors,errors
    p.close()""")
p.write_text(s)
