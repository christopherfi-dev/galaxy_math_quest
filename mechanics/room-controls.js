// Optional small-room presentation for the guest host. Keep Tally's actual
// reading queue, wait, log, choices and item callbacks. The UI owns no save data.
function roomControls() {
  const card=$('card'), row=$('cardrow'), ok=$('cardok');
  const layer=document.createElement('dialog');
  layer.id='roomReading';
  layer.setAttribute('aria-labelledby','cardtext');
  layer.addEventListener('cancel',e=>e.preventDefault());
  document.body.append(layer);
  layer.append(card);
  card.removeAttribute('role');
  card.removeAttribute('aria-label');
  const style=document.createElement('style');
  style.textContent=`
    #roomReading { position:fixed; inset:0; width:100%; height:100%; max-width:none; max-height:none;
      border:0; background:none; margin:0; padding:0; overflow:hidden }
    #roomReading::backdrop { background:transparent }
    #roomReading #card { padding:12px 12px max(16px,env(safe-area-inset-bottom)) }
    @media (orientation:portrait) {
      #roomReading #card { bottom:clamp(0px,calc(100dvh - 65vw - 140px),34dvh) }
    }
    #roomReading #cardbox { box-sizing:border-box; max-height:95%; width:min(100%,620px) }
    #roomReading #cardrow { flex-wrap:wrap; gap:8px }
    #roomReading #cardrow:has([data-tb]) { justify-content:flex-start }
    #roomReading [data-tb] { background:#144d7b; color:white; border:2px solid #144d7b;
      font:inherit; font-weight:700; min-height:46px; padding:8px 14px; border-radius:12px }
    #roomReading [data-tb]:disabled { background:#495c71; border-color:#495c71; opacity:1 }
    #roomReading [data-tb]:focus-visible { outline:3px solid #9f5100; outline-offset:2px }
    #roomReading #cardok[hidden] { display:none }
    #roomReading #cardrow:has([data-tb])::after { content:attr(data-wait); font-size:1rem; color:#42536c }
    #roomReading #cardtext p { font-size:clamp(1.05rem,2.1vw,1.25rem) }

  `;
  document.head.append(style);
  let choices=null;
  function refresh() {
    if(card.hidden || !READ.open) {
      if(layer.open) layer.close();
      ok.hidden=false;
      row.querySelectorAll('[data-tb]').forEach(b=>b.remove());
      delete row.dataset.wait;
      choices=null;
      return;
    }
    if (!layer.open) layer.showModal();
    const show=choices && READ.i===READ.q.length-1;
    ok.hidden=!!show;
    if (!show) return;
    if(!row.querySelector('[data-tb]')) {
      const active=choices;
      active.forEach(([label,answer],i)=>{
        const b=document.createElement('button');
        b.type='button';
        b.dataset.tb=i;
        b.textContent=label;
        b.addEventListener('pointerdown',ev=>ev.stopPropagation());
        b.onclick=()=>{
          if (choices!==active || ok.disabled || !READ.open) return;
          readOk(true);
          refresh();
          answer();
        };
        row.append(b);
      });
    }
    row.dataset.wait=ok.disabled?'Read…':'';
    for(const b of row.querySelectorAll('[data-tb]')) b.disabled=ok.disabled;
  }
  // Tally's global Enter/Space shortcut must never dismiss an unanswered choice.
  window.addEventListener('keydown',e=>{
    if(layer.open && choices && ok.hidden && ['Enter',' '].includes(e.key)) e.stopPropagation();
  },true);
  const observer=new MutationObserver(refresh);
  observer.observe(card,{attributes:true,attributeFilter:['hidden','class']});
  observer.observe(ok,{attributes:true,attributeFilter:['disabled']});
  const speak=tSay;
  tSay=(text,buttons)=>{
    if(!buttons?.length || TAUTO || widget || typeof text!=='string') return speak(text,buttons);
    speak(text);
    // Repeated questions still need their text beside the choices. The guest
    // suppresses the card for a previously read line, so don't delay it twice.
    if (!READ.open) {
      readShow(text);
      clearTimeout(READ.tm);
      ok.disabled=false;
    }
    choices=buttons.some(([word])=>word==='Leave')?buttons:tOfferChoices(buttons);
    refresh();
  };
}
