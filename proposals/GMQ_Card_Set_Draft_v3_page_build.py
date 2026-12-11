#!/usr/bin/env python3
"""Card set draft v3 (11 December, the battles-end builder): builds the page Marc looks at on his iPad, docs/battle/draft.html. [Proposal]
Like the sample page of 29 November (docs/battle/sample.html): the draft cards drawn as cards (the battle's own DRAW block, from
prototypes/card_battle_cards.html), grouped by kind; each twin beside the card it copies; Keep, Change or Drop on every card; his answers
kept on the iPad (localStorage); "Copy my answers". Nothing here goes into cards.json or the game.
Run after any change to the draft:   python3 proposals/GMQ_Card_Set_Draft_v3_build.py && python3 proposals/GMQ_Card_Set_Draft_v3_page_build.py"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sample = open(os.path.join(ROOT, 'prototypes', 'card_battle_sample.html'), encoding='utf-8').read()
cards_page = open(os.path.join(ROOT, 'prototypes', 'card_battle_cards.html'), encoding='utf-8').read()
D = json.load(open(os.path.join(ROOT, 'docs', 'battle', 'cards.json'), encoding='utf-8'))
DR = json.load(open(os.path.join(HERE, 'GMQ_Card_Set_Draft_v3_cards.json'), encoding='utf-8'))
NS = json.load(open(os.path.join(HERE, 'GMQ_Card_Set_Draft_v3_new_steps.json'), encoding='utf-8'))
# a badge for each new-step epic (the battle draws the badge in the card's corner)
BADGE = {'Triple Drive': '×3', 'Comet Volley': '5+5', 'Turnabout': '+AP', 'Shield Swap': 'swap', 'Ten-or-Less': '≤10', 'Mirror Moon': '½', 'Countdown Cannon': '10×',
         'Exponential Energy': '×2', 'Multiverse Swap': 'swap', 'Card Grab': '+10', 'Phoenix Crew': '+10', 'Signal Jammer': 'stop', 'Power Cut': 'off',
         'Space Dice': '10×', 'Rounding Ray': '10s', 'Half-Life Beam': '½', 'Gravity Well': '10'}
for c in NS: c['badge'] = BADGE[c['name']]; c['maths'] = c.get('maths') or ''
known = {c['id']: c for c in D['cards']}
known.update({c['id']: c for c in DR})
data = {'cards': DR + NS, 'originals': {}}
for c in DR:
    m = re.match(r'twin of (\S+)', c['status'])
    if m: data['originals'][m.group(1)] = {k: v for k, v in known[m.group(1)].items() if k in ('id', 'group', 'type', 'rarity', 'name', 'badge', 'text', 'ops', 'maths', 'pic', 'picture', 'sym', 'art')}
blob = json.dumps(data, ensure_ascii=False, indent=0); kinds = json.dumps(D['kinds'], ensure_ascii=False)
assert '</' not in blob and '</' not in kinds
head = sample[:sample.index('<body>')]
head = head.replace('<title>GMQ new cards: a sample</title>', '<title>GMQ new cards: the draft</title>')
head = head.replace('</style>', '''.pair{grid-column:span 2;display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#111a33;border-radius:14px;padding:8px}
.pair .cell{padding:0}
.orig{opacity:.8}
.orig .tag,.cell .tag{font-size:12.5px;line-height:1.35;color:#9aa6c4}
.cell .tag b{color:#ffd84a}
.rule{background:#13294a;border:2px solid #60a5fa;border-radius:10px;padding:6px 8px;font-size:13px;line-height:1.35;color:#dbeafe}
.rule b{color:#93c5fd}
.count{font-size:15px;color:#c9d2ea;margin:2px 0 0}
@media (max-width:420px){.pair{gap:6px;padding:6px}}
</style>''')
draw = re.search(r'/\* DRAW-BEGIN.*?\*/\n(.*?)/\* DRAW-END \*/', cards_page, re.S).group(1)
body = '''<body>
<main>
<h1>New cards: the draft for 250</h1>
<p class="lead">You chose 250 battle cards. We have 95, so 155 are new. Here they all are, drawn as they would look. None of them is in a deck yet. Under each card, tap <b>Keep</b>, <b>Change</b> or <b>Drop</b>. At the bottom, copy your answers and send them.</p>
<p class="small">The draft and how it was checked: <code>proposals/GMQ_Card_Set_Draft_v3_2026-12-11.md</code>. From the battles-end builder, 11 December. Your answers are kept on this iPad.</p>

<h2>1. Four questions first</h2>
<ul>
<li><b>Twins.</b> A common card has one small number, and almost every number is used. So 73 of the new commons are <b>twins</b>: the same job as a card we have, with a new name and picture. You said children like different names. May two cards do the same thing? Each twin is drawn beside the card it copies.</li>
<li><b>Big epics.</b> Nine epics are big numbers (for example +80). Today's rule says an epic must do something no other card does. May an epic use a common card's job at a size no common or rare reaches? They need no new battle code.</li>
<li><b>Galaxy Grater.</b> 8 on three parts. Your 2023 card had 10. 9 or 10 destroys a red Weapons part (9 HP) in one go, and then that ship cannot attack.</li>
<li><b>New-step epics</b> (section 7): each needs new battle code. I build only the ones you OK.</li>
</ul>

<h2>2. New common cards that do something new (7)</h2>
<div class="grid" id="cnew"></div>

<h2>3. New common cards: twins (73)</h2>
<p>Left: the new card. Right, dimmer: the card it copies.</p>
<div class="grid" id="ctwin"></div>

<h2>4. New rare cards (48)</h2>
<p>Bigger numbers, or two small jobs on one card.</p>
<div class="grid" id="rare"></div>

<h2>5. New epic cards with no new step (10)</h2>
<p>One keeps today's rules. Nine are big numbers: they need your OK on the rule in section 1.</p>
<div class="grid" id="epic"></div>

<h2>6. How the bag changes</h2>
<p>With 250 cards, two friends' starter packs share about 2 cards (today, about 5). At the end of today's game, a friend holds mostly cards you do not have (you share 40%; today 82%).</p>

<h2>7. New epic cards with a new step (17)</h2>
<p>Each needs a new piece of battle code. I build a card only if you say yes.</p>
<div class="grid" id="newstep"></div>

<h2>8. Your answers</h2>
<div class="memo">
<p>They are kept on this iPad. Copy them and send them to the main thread.</p>
<textarea id="out" readonly aria-label="Your answers"></textarea>
<div class="row"><button class="go" id="copy" type="button">Copy my answers</button><button id="clear" type="button">Start again</button></div>
<p class="small" id="said" role="status"></p>
</div>
</main>

<script id="kinddata" type="application/json">
''' + kinds + '''
</script>
<script id="draftdata" type="application/json">
''' + blob + '''
</script>
<script>
var DATA={kinds:JSON.parse(document.getElementById('kinddata').textContent)};
/* DRAW-BEGIN: the same block is in card_battle.html (copied by proposals/GMQ_Card_Set_Draft_v3_page_build.py) */
''' + draw + '''/* DRAW-END */
(function(){
 var S=JSON.parse(document.getElementById('draftdata').textContent),KEY='gmq_draft_v3_picks',P={};
 try{P=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){P={};}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
 function picks(c){return '<div class="picks">'+[['keep','Keep'],['change','Change'],['drop','Drop']].map(function(b){return '<button type="button" data-id="'+c.id+'" data-p="'+b[0]+'" class="'+(P[c.id]===b[0]?'on':'')+'">'+b[1]+'</button>';}).join('')+'</div>';}
 function cell(c){
  var h='<div class="cell" data-id="'+c.id+'">'+cardSVG(c,'D'+c.id);
  if(c.maths)h+='<div class="wk"><b>The child works out:</b> '+esc(c.maths)+'</div>';
  if(c.needs)h+='<div class="fr">'+esc(c.needs)+'</div>';
  h+='<div class="fr">'+esc(c.from.replace('draft v3, 11 December: ',''))+'</div>';
  if(/^needs a set rule/.test(c.status))h+='<div class="rule"><b>Needs your OK on a rule:</b> an epic with a common card\\'s job, at a big size.</div>';
  if(c.new_step)h+='<div class="new"><b>New step: needs your OK.</b> '+esc(c.new_step)+'</div>';
  return h+picks(c)+'</div>';
 }
 function twin(c){var id=(c.status.match(/twin of (\\S+)/)||[])[1],o=S.originals[id];
  return '<div class="pair"><div>'+cell(c)+'</div><div class="cell orig">'+cardSVG(o,'O'+c.id)+'<div class="tag">It copies <b>'+esc(o.name)+'</b> ('+(/^[A-Z]\\d+$/.test(id)&&S.cards.some(function(x){return x.id===id;})?'also new in this draft':'already in the set')+').</div></div></div>';}
 function put(el,list,f){document.getElementById(el).innerHTML=list.map(f).join('');}
 var C=S.cards;
 put('cnew',C.filter(function(c){return c.rarity==='common'&&!/^twin/.test(c.status);}),cell);
 put('ctwin',C.filter(function(c){return c.rarity==='common'&&/^twin/.test(c.status);}),twin);
 put('rare',C.filter(function(c){return c.rarity==='rare';}),cell);
 put('epic',C.filter(function(c){return c.rarity==='epic'&&!c.new_step;}),cell);
 put('newstep',C.filter(function(c){return !!c.new_step;}),cell);
 function out(){
  var o=['GMQ new cards, the draft for 250 (v3, 11 December): my answers',''],n={keep:[],change:[],drop:[],none:[]};
  C.forEach(function(c){n[P[c.id]||'none'].push(c.id+' '+c.name+(/^twin/.test(c.status)?' (twin)':c.new_step?' (new step)':''));});
  o.push('KEEP ('+n.keep.length+')');n.keep.forEach(function(x){o.push('- '+x);});o.push('');
  o.push('CHANGE ('+n.change.length+')');n.change.forEach(function(x){o.push('- '+x+': ');});o.push('');
  o.push('DROP ('+n.drop.length+')');n.drop.forEach(function(x){o.push('- '+x);});o.push('');
  o.push('Not marked: '+n.none.length+' of '+C.length);
  document.getElementById('out').value=o.join('\\n');
 }
 document.querySelector('main').addEventListener('click',function(e){var b=e.target;if(!b||!b.getAttribute||!b.getAttribute('data-p'))return;var id=b.getAttribute('data-id'),p=b.getAttribute('data-p');
  if(P[id]===p)delete P[id];else P[id]=p;save();
  var bs=document.querySelectorAll('.picks button[data-id="'+id+'"]');for(var i=0;i<bs.length;i++){bs[i].className=P[id]===bs[i].getAttribute('data-p')?'on':'';}out();});
 document.getElementById('copy').addEventListener('click',function(){var t=document.getElementById('out'),said=document.getElementById('said');
  function ok(){said.textContent='Copied. Paste it into your message.';}
  function fall(){t.focus();t.select();try{document.execCommand('copy');ok();}catch(e){said.textContent='Select the words in the box and copy them.';}}
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t.value).then(ok,fall);}else{fall();}}catch(e){fall();}});
 document.getElementById('clear').addEventListener('click',function(){P={};save();var bs=document.querySelectorAll('.picks button');for(var i=0;i<bs.length;i++)bs[i].className='';out();document.getElementById('said').textContent='';});
 out();
})();
</script>
</body>
</html>
'''
open(os.path.join(ROOT, 'docs', 'battle', 'draft.html'), 'w', encoding='utf-8').write(head + body)
print('built docs/battle/draft.html:', len(head + body), 'bytes,', len(DR) + len(NS), 'cards,', len(data['originals']), 'cards they copy')
