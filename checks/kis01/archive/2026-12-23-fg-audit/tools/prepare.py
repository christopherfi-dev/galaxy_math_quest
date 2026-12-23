"""Copy only the archived Python test drivers to a new temporary working directory."""
import hashlib, os, re, shutil, subprocess, sys
from pathlib import Path
if len(sys.argv)!=2:sys.exit("Pass a new, unused scratch directory.")
src=Path(__file__).resolve().parent
scratch=Path(sys.argv[1]).resolve()
scratch.mkdir()
os.chdir(scratch)
root=Path(__file__).resolve().parents[3]
addr="http://127.0.0.1:8497/Station.html"
def copy(f,d):
 s=f.read_text().replace('offline=not local','offline=False').replace('offline=True','offline=False').replace("kis-cadet-story-01","kis-fg-story-01")
 s=re.sub(r"^ *(?:if not local:)?(?:p|ctx)\.route\(.*$","",s,flags=re.M)
 s=re.sub(r"p.goto\([^\n]+\)",f"p.goto('{addr}',timeout=90000)",s)
 s=s.replace("tap('Cadet 1');tap('Skip');tap('Later')","p.wait_for_timeout(800)").replace("for name in ('Cadet 1','Skip','Later'):","for name in ():")
 if d.name=='locker.py':
  s=s.replace("check(\"S.tally.room==='ks_engine'", "exits('shield','engine')\n        check(\"S.tally.room==='ks_engine'").replace("kis-locker-","kis-fg-")
 if d.name=='journey.py':
  s=s.replace("from patrol_check import patrol,save_one","").replace("p.set_default_timeout(60000","p.set_default_timeout(13000")
 if d.name=='check.py':s=s.replace("print('Chromium',width,height,mode,url)","print('Chromium',width,height,mode,'local pinned copy')")
 d.write_text(s)
copy(root/'archive/2026-12-23-fg/check.py',Path('check.py'))
copy(root/'archive/2026-12-23-locker/check.py',Path('locker.py'))
copy(root/'connected/check.py',Path('journey.py'))
for j in ['air','circuit','cargo','scout','fuel-log','coding-finish','target','ammo']:
 archived=root/('archive/2026-12-22-'+j)
 d=Path(j);d.mkdir(exist_ok=True)
 if (archived/'fixture.py').exists():copy(archived/'fixture.py',d/'fixture.py')
 copy(archived/('story.py' if j=='ammo' else 'test.py'),d/'test.py')

subprocess.run(['patch','-s','-p1','-i',str(src/'changes.diff')],check=True)
(scratch/'polish').mkdir()
for f in src.glob('*.py'):
 if f.name!='prepare.py':shutil.copy(f,scratch)
shutil.copy(src/'target/model.py',scratch/'target')
shutil.copy(src/'lines.txt',scratch)
game=root/'archive/2026-12-23-fg/Station.html'
assert hashlib.sha256(game.read_bytes()).hexdigest()=='0d2fa7add2c6de69197ed087d0c0ec11b99688cb1bbbc507f71a9ca06d1d2cdf'
(scratch/'Station.html').symlink_to(game)
(scratch/'guest').mkdir()
(scratch/'guest/Station.html').symlink_to(game)
print(scratch)
