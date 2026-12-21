"""Build the phone-readable review and check line references at the reviewed snapshot."""
from pathlib import Path
from collections import Counter,defaultdict
from subprocess import check_output
from functools import lru_cache
import re,sys
here=Path(__file__).resolve().parent
rev="eed5c27947ee4ee97e53c8101b1ac62585c22997"
def path(src):return (here.parents[1]/src).resolve().relative_to(here.parents[3]).as_posix()
@lru_cache(None)
def length(src):return len(check_output(['git','show',rev+':'+path(src)],cwd=here).splitlines())
def read(f):
    for s in f.read_text().splitlines()[1:]:
        if s.strip():yield s.split('\t')
def numbers(spec):
    for a in spec.split(','):
        p=list(map(int,a.split('-')))
        assert len(p) in (1,2) and p[0]<=p[-1],spec
        yield from range(p[0],p[-1]+1)
covered=set()
allRows=[]
for t in sorted(here.glob('*.tsv')):
    if t.stem in ('candidates','technical'):continue
    rows=list(read(t))
    for row in rows:
        assert len(row)==10 and all(row),row
        src,ls,where,words,sense,interest,reason,rec,new,state=row
        assert sense in ('clear','unclear','conflicts') and interest in ('inviting','useful','flat') and state in ('keep','revise','redesign','verify','unused'),row
        for n in numbers(ls):
            assert 0<n<=length(src),(src,ls,length(src))
            covered.add((src,n))
    print(t.stem,len(rows),dict(Counter(r[-1] for r in rows)))
    # The data specialist traced each actual label after dynamic replacement.
    # Keep the first pass in story.md, count the cross-check instead of both.
    allRows.extend(r for r in rows if not (t.stem=='story' and r[0]=='discoveries/rooms.js'))
print(len(allRows),dict(Counter(r[-1] for r in allRows)))
extra=[r for r in read(here/'candidates.tsv') if (r[0],int(r[1])) not in covered]
print(len(extra),'unmatched')
if '--gaps' in sys.argv:
    for row in extra:print(*row,sep='\t')
if '--write' in sys.argv:
    names={'nav':'Navigation Bay and the Survey Room sky','story':'People, objects, secrets and return visits','ship':'Opening, missions, displays, battle cards and rewards','shield':'Shield Bay and the dock mat','power':'Power Bay','weapons':'Engine Bay, Weapons Bay and the Launch Bay range','shared':'Room hints, actions, bag and common controls','controls':'Additional shared controls and the Teacher menu','labels':'Room names, object labels and fallback wording','supplement':'Additional review'}
    for key,title in names.items():
        f=here/(key+'.tsv')
        if not f.exists():continue
        rows=list(read(f))
        out=['# '+title,'','[Review guide](README.md) · [Original decisions]('+f.name+') · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.','']
        def inline(s):return s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('*','\\*')
        for i,row in enumerate(rows,1):
            src,ls,where,words,sense,interest,reason,rec,new,state=row
            link='https://github.com/christopherfi-dev/galaxy_math_quest/blob/'+rev+'/'+path(src)+'#L'+str(next(numbers(ls)))
            out+=['### '+str(i)+' · '+where,'','> '+inline(words),'','**'+state.capitalize()+'** · '+sense+' · '+interest+' · ['+Path(src).name+' '+ls+']('+link+')','',inline(reason)+' '+inline(rec),'']
            if new not in ('-','—'):out+=['**Try** '+inline(new),'']
        (here/(key+'.md')).write_text('\n'.join(out).rstrip()+'\n')
    (here/'technical.tsv').write_text('source\tline\tfragments\n'+''.join('\t'.join(r)+'\n' for r in extra))
