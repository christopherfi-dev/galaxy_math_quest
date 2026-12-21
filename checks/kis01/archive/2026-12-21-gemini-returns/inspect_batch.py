"""Read the supplied first-generation JPEGs without altering them. Optional scratch extraction."""
import sys, io, hashlib, zipfile
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parent
output=Path(sys.argv[1]) if len(sys.argv)>1 else None
if output: output.mkdir(parents=True,exist_ok=True)
seen=set()
print('file\tbytes\twidth\theight\tformat\tsha256')
for prefix,total in zip('ABC',[7,6,5]):
    zpath=root/f'originals/KIS-Batch-{prefix}.zip'
    print(f'{zpath.name}\t{zpath.stat().st_size}\t\t\tZIP\t{hashlib.sha256(zpath.read_bytes()).hexdigest()}')
    with zipfile.ZipFile(zpath) as z:
        assert sorted(z.namelist())==[f'{prefix}{i}.jpg' for i in range(1,total+1)]
        assert z.testzip() is None
        for name in sorted(z.namelist()):
            b=z.read(name)
            sig=hashlib.sha256(b).hexdigest()
            assert sig not in seen
            seen.add(sig)
            with Image.open(io.BytesIO(b)) as im:
                im.load()
                print(f'{name}\t{len(b)}\t{im.width}\t{im.height}\t{im.format}\t{sig}')
            if output:(output/name).write_bytes(b)
