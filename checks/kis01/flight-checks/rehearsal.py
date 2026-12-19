"""Guest-only rehearsal. Replace exact fragments of the hash-checked source in memory.
No writes to the game. Do not apply this tool to a class server or a different build.
"""

def rehearse(guest):
    source=guest.decode()
    def edit(fn,old,new):
        nonlocal source
        start=source.index('function '+fn+'(')
        end=source.index('\nfunction ',start+1)
        part=source[start:end]
        assert part.count(old)==1,(fn,old)
        source=source[:start]+part.replace(old,new)+source[end:]

    edit('taskDone','S.done[id] = true;',"""S.done[id] = true;
  if (S.practiceDrafts) delete S.practiceDrafts[id];
 """)
    edit('olCalib','let take = false;',"""let take = false;
  const drafts = S.practiceDrafts ||= {}, d = drafts.calib;
  const resume = d && d.N === N && Array.isArray(d.put) && d.put.length === 5 &&
    d.put.every(v => Number.isInteger(v) && v >= 0) && d.put.reduce((a,b)=>a+b,0) <= N;
  if (resume) put.splice(0,5,...d.put);""")
    edit('olCalib','const draw = () => { const left', """const remember = () => {
    drafts.calib = {N,put,mode,num:$('ans').value.slice(0,2)};
    save();
  };
  const draw = () => { remember(); const left""")
    edit('olCalib',"take = id === 'oltake';","take = id === 'oltake'; remember();")
    edit('olCalib',"$('olreset').onclick", """$('ans').addEventListener('input',remember);
  if (resume) {
    if (typeof d.num === 'string' && /^\\d{0,2}$/.test(d.num)) $('ans').value=d.num;
    if (modes.includes(d.mode)) $(d.mode).click();
  }
  $('olreset').onclick""")

    edit('startRacks','let c; do {',"""const drafts = S.practiceDrafts ||= {}, d = drafts.racks;
  const five = (v,a,b) => Array.isArray(v) && v.length===5 && v.every(x=>Number.isInteger(x)&&x>=a&&x<=b);
  const resume = d && five(d.c,3,9) && five(d.add,0,1) && [2,3,4].includes(d.c.filter(x=>x%2).length);
  let c;
  if (resume) c=d.c;
  else do {""")
    edit('startRacks','add: [0,','add: resume ? d.add : [0,')
    edit('startRacks',"const draw = () => { let g", """const draw = () => {
    drafts.racks={c,add:w.add}; save();
    let g""")

    edit('startBoard','nextBoard();','nextBoard(true);')
    edit('nextBoard','function nextBoard() {',"""function nextBoard(reopen=false) {
  const drafts = S.practiceDrafts ||= {}, d = reopen && drafts.board;
  const indices = arr => Array.isArray(arr) && arr.every(i=>Number.isInteger(i)&&i>=0&&i<9) && new Set(arr).size===arr.length;
  const resume = d && [0,1].includes(d.round) && Number.isInteger(d.n) && /^[1-9]{3}$/.test(d.n) &&
    new Set(String(d.n)).size===3 && indices(d.order) && d.order.length===9 && indices(d.on);""")
    edit('nextBoard','let dgs; do {',"""let dgs;
  if (resume) {
    w.round=d.round;
    dgs=String(d.n).split('').map(Number);
  } else do {""")
    edit('nextBoard','push({ label:', 'push({ index:i*3+j, label:')
    edit('nextBoard','for (let i = 8;',"""if (resume) {
    w.wires=d.order.map(i=>w.wires[i]);
    d.on.forEach(i=>w.wires[i].on=true);
  } else for (let i = 8;""")
    edit('nextBoard',"$('leave').onclick = leave;", """const remember = () => {
    drafts.board={round:w.round,n:w.n,order:w.wires.map(x=>x.index),on:w.wires.flatMap((x,i)=>x.on?[i]:[])};
    save();
  };
  remember();
  if (resume) {
    $('wirecount').textContent = d.on.length+' connected.';
    for (const i of d.on) {
      const b = document.querySelector('#toy [data-w="'+i+'"]');
      b.classList.add('on'); b.setAttribute('aria-pressed','true');
    }
  }
  $('leave').onclick = leave;""")
    edit('nextBoard','x.on = !x.on;', 'x.on = !x.on; remember();')
    return source.encode()
