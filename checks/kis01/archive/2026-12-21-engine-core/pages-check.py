"""Read back the public Pages guest and compare the served game with the release file."""
from pathlib import Path
import hashlib,time,subprocess,sys
game=Path(sys.argv[1]).read_bytes()
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/'
for i in range(22):
 target=url+('?build='+sys.argv[2]+'&check='+str(i) if i else '')
 r=subprocess.run(['curl','--max-time','32','-fsSL',target],capture_output=True)
 if r.stdout==game:
  print('Verified',target,len(game),hashlib.sha256(game).hexdigest(),flush=True)
  break
 time.sleep(10)
else:raise SystemExit('Pages has not served the submitted build yet')
