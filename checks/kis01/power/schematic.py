"""Pack the two local example boards. No network or class accounts."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parent
html=(root/'bench.html').read_text()
for name in ['schematic.css','wires.js','schematic.js']:
    marker='/*'+name+'*/'
    assert html.count(marker)==1
    html=html.replace(marker,(root/name).read_text())
Path(sys.argv[1]).write_text(html)
