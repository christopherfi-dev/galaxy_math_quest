"""Inventory the pinned school's game build without executing the guest or connecting to a class."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

pin='048902c80877b107cdb98a1eea1c03495ba662db'
raw=(Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else
     subprocess.check_output(['git','show',pin+':docs/kis-demo/index.html'],cwd=Path(__file__).resolve().parent))
assert hashlib.sha1(b'blob %d\0' % len(raw)+raw).hexdigest()=='3e02d0579738851a03fb54b1d52c1561b3bbfcb8'
guest=raw.decode()
ladder=json.loads(re.search(r'^const LADDER = (.*?);',guest,re.M)[1])
skills=[s[0] for s in ladder if s[4]=='Station']
tasks=re.findall(r"\['([^']+)', '[^']+', '([^']+)', ([01]),",guest.split('const TASKS = [',1)[1].split('];',1)[0])
report=(Path(__file__).parent.parent/'FOUNDATIONS.md').read_text()
assert len(skills)==12 and all(f'`{skill}`' in report for skill in skills)
assert len(tasks)==15 and all(name in report for _,name,_ in tasks)
assert {key for key,_,physical in tasks if physical=='1'}=={'calib','target','starmap','alloc'}
print('Station skills:',', '.join(skills))
print('Activity names:',', '.join(t[1] for t in tasks))
print('All names located. Teaching judgements require the actual tasks and observation.')
