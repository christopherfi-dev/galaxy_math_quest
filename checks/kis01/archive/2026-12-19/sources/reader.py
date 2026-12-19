from pathlib import Path
import fitz, shutil,re,subprocess
p=Path('quest/checks/kis01')
r=p/'story'
r.mkdir(exist_ok=True)
shutil.copyfile('shared/downloads/KIS-a-day-at-flight-school.pdf',r/'KIS.pdf')
shutil.copyfile('KIS-opening/02-Cadet-ship.webp',r/'ship.webp')
pdf=fitz.open(r/'KIS.pdf')
for page,rect,name in [(2,(20,221,330,271),'mugs'),(9,(25,241,413,359),'racks')]:
 pdf[page-1].get_pixmap(clip=fitz.Rect(*rect),matrix=fitz.Matrix(2,2)).save(str(r/(name+'.png')))
story=(p/'DAY_AT_KIS.md').read_text().split('## Story pages\n')[1]
scenes=story.split('### ')[1:]
heads=[x.splitlines()[0].replace(' · ',' ') for x in scenes]
ids=['#'+h.lower().replace('’','').replace(' ','-') for h in heads]
print(ids)
assert all(re.fullmatch('#[a-z0-9-]+',x) for x in ids)
md=['# A day at KIS','Tap a choice to jump to the next scene. Use Back to try another path. [PDF edition](KIS.pdf)']
imgs={'[The existing orange and white cadet ship.]':'<img src="ship.webp" width="250" alt="Your orange and white ship">','[Four mugs in a row. Star, stripe, moon, dots.]':'![Four mugs in a row with a star, a stripe, a moon and dots](mugs.png)','[Five racks A–E show 5, 8, 6, 7 and 3 counters in two columns per rack.]':'![Five racks A to E show 5, 8, 6, 7 and 3 counters in two columns per rack](racks.png)'}
for idx,x in enumerate(scenes):
 md.append('## '+heads[idx])
 opts=[]
 for s in x.splitlines()[1:]:
  if not s:continue
  if s.startswith('- '):
   a,n=s[2:].split(' → ')
   opts.append(int(n))
   md.append(f'**[→ {a}  ({n})]({ids[int(n)-1]})**')
  else:md.append(imgs.get(s,s))
 refs=pdf[idx].get_links()[:-3]
 assert opts==[int(l['page']) if type(l['page'])==str else l['page']+1 for l in refs]
 if idx:md.append(f'[Start again]({ids[0]}) · [Crew notes]({ids[-1]})' if idx<15 else f'[Start again]({ids[0]}) · [PDF edition](KIS.pdf)')
md.append('[KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)')
(r/'README.md').write_text('\n\n'.join(md)+'\n')
html=subprocess.check_output(['pandoc','-f','gfm','-t','html',str(r/'README.md')],text=True)
Path('trial.html').write_text(f'<meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><style>body{{font:16px/1.5 sans-serif;margin:20px}} img{{max-width:100%}}</style>'+html.replace('src="','src="quest/checks/kis01/story/'))
print(ids)
