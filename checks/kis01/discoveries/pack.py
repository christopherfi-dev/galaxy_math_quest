"""Bundle a local copy for reviewers, using the shared world code from this checkout."""
from pathlib import Path
import re, sys
here=Path(__file__).resolve().parent
def pack():
    html=(here/'index.html').read_text()
    return re.sub('<script src="([^"]+)"></script>',lambda m:'<script>\n'+(here/m[1]).read_text()+'\n</script>',html)
if __name__=='__main__':
    Path(sys.argv[1]).write_text(pack())
