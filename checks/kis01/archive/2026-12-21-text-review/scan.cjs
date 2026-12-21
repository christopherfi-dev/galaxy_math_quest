// Run with Node and Acorn 8.15.0. Read the *reviewed* revision even after later edits.
// A source index for review, not a reachability or reading-level test.
const acorn=require('acorn'), fs=require('fs'),cp=require('child_process'),path=require('path');
const base='eed5c27947ee4ee97e53c8101b1ac62585c22997', here=__dirname;
const read=name=>cp.execFileSync('git',['show',base+':'+path.posix.normalize('checks/kis01/'+name)],{cwd:here,encoding:'utf8',maxBuffer:25000000});
const files=[];
function add(folder,list){for(const file of list.trim().split(/\s+/))files.push(folder+'/'+file+(file.endsWith('.html')?'':'.js'))}
const pack=read('connected/pack.py');
add('connected',[...pack.matchAll(/(?:^|[\s,(\/'"])(([a-z0-9-]+\/)?[a-z0-9-]+)\.js['"]/gm)].map(m=>m[1]).filter(s=>!s.includes('/')).filter(s=>['album','opening','breakfast','guest-tab','cargo','draw'].includes(s)).concat(pack.match(/scene=draw_script.*?for f in \(([^)]+)/)[1].replace(/[']|\.js/g,'').split(','),'draw').join(' '));
add('connected/paint','people dining props');
add('discoveries','story lock art rooms');
add('navigation/cargo','model crates desk');
add('navigation/signal','route pictures game');
add('navigation/fuel','fuel instruments simulator');
add('survey','routes sky flight');add('engine','heat scan');
add('power','wires schematic');add('power/air','model panel play');add('power/swap','model crew illustrations play');
add('weapons/lock','range stand');add('weapons/targets','wall.html rules wall');
add('shield/repair','model shuttle desk');add('shield/grid','model ship desk');add('shield/asteroids','model sky desk');
add('../../mechanics','world items room-controls shell');
const rows=new Map();
function index(file,n,text,context,html=false){
  const add=t=>{
    t=t.replace(/\s+/g,' ').trim();
    if (!t||t.length>520||/^(data:|https?:|#|\.|:|--|@media|var\(|rgb|url\(|translate\(|scale\(|[Mm][-\d])/.test(t))return;
    if(!/[A-Za-z]/.test(t)&&!/[?×✓★→⬅↻↑↓←↔±…]/.test(t))return;
    if(!html&&(/^[a-z][\w-]*$/.test(t)&&!/(?:name|title|message|clue|text|words|tip|label|prompt|goal|innerHTML|textContent|say\(|caption|button|hint|explain|aria-|speak|question|description|desc:|notice)/i.test(context)))return;
    if(!html&&(/^([a-zA-Z0-9_-]+)[=:]|^[^ ]+\(.*\)$|[{}]|^\w+\.[a-z]|;\w+:|^[-_.\w]+\.(webp|jpg|png)|^\w+[A-Z]\w+$/.test(t)))return;
    if(!html&&/^(?:div|svg|span|dialog|class|button|id|section|true|false|path|img|group|text|role|hidden|li|g|label|input|type|aria-\S+|click|keydown|data-\S+|[\w-]+\[\S+)$/i.test(t))return;
    let k=file+'\t'+n;if(!rows.has(k))rows.set(k,new Set()); rows.get(k).add(t)
  };
  for(const m of text.matchAll(/(?:aria-label|alt|title|placeholder)\s*=\s*["']([^"']+)["']/gi))add(m[1]);
  if (html||/[<>]/.test(text)){
    for(const part of text.replace(/<[^>]*>/g,'\n').replace(/^[^<>]*>/,'').replace(/<[^<>]*$/,'').split('\n')) if(part.trim())add(part)
  }else add(text)
}
for(const file of new Set(files)){
 let src=read(file),lines=src.split('\n');
 if(process.env.VERBOSE)console.error(file);
 if(file==="connected/draw.js")src=src.replace("/*cards*/", "String.raw"+String.fromCharCode(96));
 if(file.endsWith('.html')){
   let active=false;
   lines.forEach((line,i)=>{if(line.includes('<main'))active=true;if(active)index(file,i+1,line,line,true);if(line.includes('</main>'))active=false}); continue;
 }
 for(const t of acorn.tokenizer(src,{ecmaVersion:'latest',locations:true})){
  if(!['string','template'].includes(t.type.label)||!t.value)continue;
  const n=t.loc.start.line;
  t.value.split('\n').forEach((s,i)=>index(file,Math.min(n+i,t.loc.end.line),s,lines[Math.min(n+i,t.loc.end.line)-1]||''));
 }
}
const output=['source\tline\tfragments',...[...rows].map(([k,v])=>k+'\t'+[...v].join(' ◇ '))].join('\n')+'\n';
fs.writeFileSync(here+'/candidates.tsv',output);
console.log(new Set(files).size,rows.size);
