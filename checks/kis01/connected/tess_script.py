"""Read the supplied dialogue as data only. Never run files from the ZIP."""
import re
from pathlib import Path
from zipfile import ZipFile

source = Path(__file__).resolve().parents[1]/'archive/2026-12-23-tess-memory/Tess_Handoff_v3_2026-12-23.zip'

def read_tess():
    pages = {}
    with ZipFile(source) as archive:
        for name in sorted(archive.namelist()):
            if not re.search(r'/Tess_Chain_[1-5]_.*\.md$', name):
                continue
            script = archive.read(name).decode().split('## The conversation')[1].split('\n## ')[0]
            for box in re.split(r'(?m)^\*\*(?=\d+ ·)', script)[1:]:
                number = int(box.split()[0])
                assert number not in pages
                words = re.search(r'(?m)^(?:(?:Lou|Voice in the pipe): )?"(.+)"$', box)[1]
                choices = []
                for line, target in re.findall(r'(?m)^> \*\*You:\*\* (.+?) → (\d+)$', box):
                    # Keep action labels like (Wave.) but omit editorial conditions.
                    label = re.sub(r' \((?:only if|left at|letter sent|has flown|not started|Lou has|Tess knows).*\)$', '', line)
                    choices.append([label, int(target)])
                assert len(choices) == box.count('> **You:**')
                pages[number] = dict(words=words, choices=choices)
    assert len(pages)==124 and all(target in pages for page in pages.values() for _,target in page['choices'])
    return pages
