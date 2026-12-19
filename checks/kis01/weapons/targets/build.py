"""Build a single offline page. No network, class data or Tally saves."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
html=(here/'wall.html').read_text()
for script in ['rules','wall']:
    marker='/*'+script.upper()+'*/'
    assert html.count(marker)==1
    html=html.replace(marker,(here/(script+'.js')).read_text())
Path(sys.argv[1]).write_text(html)
