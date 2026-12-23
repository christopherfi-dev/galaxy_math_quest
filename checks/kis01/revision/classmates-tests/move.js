() => {
    const {U, B} = GMQB;
    if (U.anim || !U.S || U.S.over) return;
    if (U.phase === 'pick') {
      const cards = [...document.querySelectorAll('.hc.mine:not(.dim)')];
      const attack = cards.find(c => B.card(c.dataset.id).type === 'attack');
      if (cards.length) return '.hc.mine[data-h="' + (attack || cards[0]).dataset.h + '"]';
    }
    if (U.phase === 'choose') {
      if (U.req.type === 'move') return '#mno';
      if (U.pick.chosen.length === U.pick.n) return '#cgo';
      return '#pod' + U.pick.side + U.pick.among.find(i=>!U.pick.chosen.includes(i));
    }
    if (U.phase === 'alloc') {
      const a = U.alloc;
      if (!a.cells.length) return '#fire';
      const fit = i => !a.limit ||
        (a.placed[i] || []).reduce((s,x)=>s+x, 0) + a.cells[a.sel] <= B.roomOf(U.S,U.S.P[0].parts[i]);
      const i = [2,1,4,0,3].find(i => a.among.includes(i) && fit(i));
      return i === undefined ? '#brk' : '#pod0'+i;
    }
}
