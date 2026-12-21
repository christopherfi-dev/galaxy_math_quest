"""Two guest views at the start and dock. Test a change in only the story record."""
from compare import check,start,changes,snap,tap,status,paused,resume
def run(c):
 a=start(c)
 tap(a,'Cadet 1');tap(a,'Skip');tap(a,'Later')
 print('First dock load')
 before=snap(a)
 b=start(c)
 changes(a,before)
 status(a,'A after new tab')
 status(b,'B only loaded')
 if paused(a):
  print('FIRST DOCK PAUSED',flush=True)
  resume(a)
  status(a,'A resumed')
  status(b,'B after A resumed')
 else: print('PASS second dock did not pause the first')
 if paused(b):
  resume(b)
 assert not paused(a) and not paused(b)
 # This is the real persistent callback from Sal's opening question. It only writes the story.
 before=snap(a)
 a.evaluate("rehearsal.askSal('water')")
 b.wait_for_timeout(500)
 changes(a,before)
 status(b,'B after just story changed')
 assert paused(b)
 after=snap(a)
 b.evaluate("()=>{rehearsal.askSal('hill'); save()}")
 assert snap(a)==after
 resume(b)
 status(b,'B resumed')
 assert not paused(b)
 assert b.evaluate("rehearsal.story.kisQuestion")== 'water'
 print('PASS independent story change, no stale write, correct reload')
check(run)
