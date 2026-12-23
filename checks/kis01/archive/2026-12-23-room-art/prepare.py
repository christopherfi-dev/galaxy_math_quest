"""Adapt the existing Mac art desk and preserve its clipboard and selection fallback."""
from pathlib import Path
import re
old=Path(__file__).parent.parent/'2026-12-21-gemini-batches'/'template.html'
s=old.read_text()
s=s.replace('KIS · Gemini art batches','KIS · Rooms and discoveries').replace('Art desk 04','Art desk 05').replace('One Gemini thread for KIS','KIS rooms and discoveries')
s=re.sub('<a href="https://drive.*?</a>', '<a href="00-READ-ME.txt">Quick start</a>',s)
s=s.replace('A1.jpg','F1.jpg').replace('Zip the results together at the end.','Zip each completed batch and return it in “updated images from GEMINI”.')
s=s[:s.index('<footer>')]+'''<footer><details><summary>What do I send back?</summary><p>Save each full-size original separately with its code and real extension. Keep all six objects on their pink sheet. Zip just the new pictures together by batch. Put them in the usual “updated images from GEMINI” folder in the KIS Gemini art kit on Drive.</p></details>
<details><summary>Can I keep going if one result is wrong?</summary><p>Yes. All five messages use only the supplied attachments. Stay in the same conversation. Tick the results you like and use Copy unfinished to request only what is missing. For one failed image, the individual Copy button includes the whole brief. Attach the references listed in that row.</p></details>
<details><summary>Which parts are already made?</summary><p>Keep the current Dining Hall, cadets, ships, photographs, locker, lunch, magnet, key, closed crate and equipment artwork. The game adds shadows, hidden openings, writing and contents. <a href="Reuse.txt">See the complete reuse notes</a></p></details></footer>
'''+s[s.index('<div role="status"'):]
s=re.sub("const tag=.*?;", "const tag='gmq-kis-gemini-05', names=batches.map(b=>b.code+' · '+b.short);",s)
s=s.replace("(n>2?'Optional · ':'')+",'').replace("(next===3?'Optional · ':'')+",'').replace("if(n>2)b.className='optional';",'').replace('Back to A','Back to F').replace('(n+1)%5','(n+1)%batches.length')
s=s.replace('const path=data.refs[name];','const path=b.folder+"/"+name;')
s=s.replace('<h3>Attach these images</h3>', '<h3 id="folder"></h3>').replace("q('#title').textContent=b.name;", """q('#title').textContent=b.name;q('#folder').textContent='Attach all '+b.need.length+' images in '+b.folder;""")
s=s.replace("if(n>2)b.className='optional';",'')
s=s.replace("q('#view').open=false;q('textarea').value=b.message;", "q('#view').open=false;q('textarea').value=b.message;")
s=s.replace('</style>','''#files img{width:76px;height:50px;object-fit:contain}#files em{display:none}#folder{font-weight:650}#files a{overflow-wrap:anywhere}#files a div{min-width:0}
@media(max-width:650px){#files a{flex-basis:45%;display:flex;flex-direction:column;justify-content:center}#files img{width:100%;height:63px}#files a{font-size:13px}}
</style>''')
Path('template.html').write_text(s)
