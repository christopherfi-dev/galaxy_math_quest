"""Package one existing ship and three pilot prompts. Keep the rest in reserve."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import re

here = Path(__file__).resolve().parent
kis = here.parents[2]
rows = re.findall(r'^(\d\d)\. (.+?) — (.+)$', (here/'SHAPES.md').read_text(), re.M)
assert [int(num) for num, _, _ in rows] == list(range(1, 41))
assert len({shape for _, _, shape in rows}) == 40
pilot = {'06', '16', '26'}
template = (here/'template.txt').read_text()
entries = {
    '00-Start.txt': ('In Google Gemini attach 01-Skipper.webp and 02-Dock.jpg. Paste 06-Manta.txt. '
                     'Check that the result belongs beside Skipper. Try 16-Tug.txt and 26-Halo.txt one at a time. '
                     'Use the original references again each time. See README.md before using Reserve.\n').encode(),
    '01-Skipper.webp': (kis/'story/ship.webp').read_bytes(),
    '02-Dock.jpg': (kis/'archive/2026-12-21-roadmap/visit/014.jpg').read_bytes(),
    'README.md': (here/'README.md').read_bytes(),
    'SHAPES.md': (here/'SHAPES.md').read_bytes(),
}
for doc in ('README.md', 'SHAPES.md'):
    body = entries[doc].decode().replace('../../../story/ship.webp', '01-Skipper.webp')
    body = body.replace('../../../archive/2026-12-21-roadmap/visit/014.jpg', '02-Dock.jpg')
    body = body.replace('../../../day-review/FLEET.md', 'https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/checks/kis01/day-review/FLEET.md')
    body = body.replace(' · [Download the pack](KIS-Ship-Trial.zip)', '')
    body = body.split('Rebuild the archive')[0].rstrip() + '\n'
    entries[doc] = body.encode()
for num, name, shape in rows[1:]:
    label = num + '-' + name.replace(' ', '-') + '.txt'
    data = template.format(shape=shape).encode()
    if num == '06':
        (here/label).write_bytes(data)
    entries[('' if num in pilot else 'Reserve/') + label] = data
with ZipFile(here/'KIS-Ship-Trial.zip','w') as z:
    for filename, data in entries.items():
        z.writestr(ZipInfo(filename, (2026, 12, 21, 0, 0, 0)), data, compress_type=ZIP_DEFLATED)
