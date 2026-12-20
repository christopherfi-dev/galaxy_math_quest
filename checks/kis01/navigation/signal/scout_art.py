"""Embed only the last transmission. Keep any future quest art outside this build."""
from pathlib import Path
import base64,json

def scout_art():
    art=Path(__file__).resolve().parent/'art'
    selected=art/'scout-missing.webp'
    if selected.exists():
        data=selected.read_bytes()
        kind='image/webp'
    else:
        data=(art/'contact-study.svg').read_bytes()
        kind='image/svg+xml'
    return 'const scoutFrames='+json.dumps({'last-photo':'data:'+kind+';base64,'+base64.b64encode(data).decode()})+';\n'
