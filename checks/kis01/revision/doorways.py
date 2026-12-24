"""Use the paintings with straightened side doorways. See arch.py beside them.

The two large art payloads sit outside the page while it is patched, so this
changes a payload, not the page.
"""
from pathlib import Path
import base64, re

ART = Path(__file__).resolve().parent.parent / "archive/2026-12-23-h/doorways"


def uri(name):
    return "data:image/webp;base64," + base64.b64encode((ART / f"{name}.webp").read_bytes()).decode()


def straighten(payloads):
    left = {"breakfast", "F1", "G1", "G3"}
    for marker, text in payloads.items():
        for name in sorted(left):
            text, hits = re.subn(r'(["\s,{]' + name + r'"?:\s*")data:image/\w+;base64,[^"]+(?=")', lambda m: m[1] + uri(name), text)
            assert hits < 2
            if hits:
                left.discard(name)
        payloads[marker] = text
    assert not left, left
