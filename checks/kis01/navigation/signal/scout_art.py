"""Embed the paintings once per build so every view works offline."""
from pathlib import Path
import base64,json

def scout_art():
    here=Path(__file__).resolve().parent/'art'
    pictures={name:'data:image/webp;base64,'+base64.b64encode((here/(name+'.webp')).read_bytes()).decode()
              for name in ('last-photo','telescope','window')}
    return 'const scoutFrames='+json.dumps(pictures,separators=(',',':'))+';\n'
