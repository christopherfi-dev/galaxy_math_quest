from probe import *
import probe as j
keys='nok ada teo ravi'.split()
def stats(key):
 return j.e('k=>tCrewStats(k)',key)
def allstats():
 return {k:stats(k) for k in keys}
def start(k):
 j.e("k=>tCrewPlay(k)",k)
 j.wait(390)
 f=cards()
 if not f.evaluate("!!GMQB.own.foe"):raise AssertionError(opts())
 return f
def half(k):
 return bool(j.e('k=>tCrewHalf(k)',k))
def count():
 return j.e('[batLeft(),BAT().used,S.cards.filter(x=>x.id==="U-EC").length,S.log.length]')
with sync_playwright() as p:
 boot(p);common()
 try:
  print('begin',allstats(),count())
  prior=count();seeds={}
  for i,k in enumerate(keys):
   f=start(k);seed=491+i
   info=crew_start(f,seed)
   print('foe',k,info['name'],'deck',','.join(info['foe']))
   seeds[k]=info
   crew_back(f)
   print('saved',k,[half(key) for key in keys],count())
   assert all(half(key)==(key in seeds) for key in keys)
   assert count()[:3]==prior[:3],count()
   reload()
  print('before results',allstats())
  assert len({v['name'] for v in seeds.values()})==4
  for k in ['teo','ravi','ada','nok']:
   before=allstats();ledger=count()
   f=start(k);assert verify_crew(f,seeds[k]['seed'])==seeds[k]
   assert f.evaluate("GMQB.U.S.opts.tableStyle")==k
   rounds,winner=crew_finish(f)
   rec=stats(k)
   print(k, before[k], 'now',rec, 'allowance',ledger,'to',count())
   assert (rec['won'],rec['lost'],rec['draw'])==tuple(int(winner==w) for w in (0,1,-1))
   assert all(stats(c)==before[c] for c in keys if c!=k)
   del seeds[k]
   assert all(half(key)==(key in seeds) for key in keys)
   assert count()[2]==1
   assert count()[0]==ledger[0]-(0 if k=="nok" else 1)
   reload();assert stats(k)==rec
  print('all done',allstats(),count(),j.errors)
  assert not j.errors
 except Exception:
  print('failed',opts(),room()[:300],j.errors,allstats(),count())
  raise
 finally:j.b.close()

