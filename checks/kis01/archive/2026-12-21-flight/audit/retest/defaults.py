"""Two guest views at the start and dock. Test a change in only the story record."""
from compare import check,start,changes,snap,tap,status,paused,resume
def run(c):
 a=start(c)
 a.evaluate('TJ()')
 print('In-memory comparison only, called host TJ before cadet selection')
 tap(a,'Cadet 1');tap(a,'Skip');tap(a,'Later')
 print('First dock load')
 before=snap(a)
 b=start(c)
 changes(a,before)
 old=before[0]['tally']
 new=snap(a)[0]['tally']
 print('Changed tally', {k:[old.get(k),new.get(k)] for k in old.keys()|new.keys() if old.get(k)!=new.get(k)})
 status(a,'A after new tab')
 status(b,'B only loaded')
check(run)
