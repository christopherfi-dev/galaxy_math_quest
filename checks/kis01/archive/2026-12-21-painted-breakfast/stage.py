"""Copy only the intended game and review files into a private preview root."""
from pathlib import Path
from shutil import copyfile
from sys import argv

root=Path(__file__).resolve().parent
files={
    'kis-painted/index.html':root/'KIS-Painted.html',
    'kis-painted-fit/index.html':root/'review.html',
    'kis-painted-fit/before.jpg':root.parent/'2026-12-21-breakfast/tests/1024-entry.jpg',
}
for name in ('1024-v2','1024-v1','1024-fridge','1024-taken','1024-fish','1024-toast','1024-zoom','390-fridge'):
    files['kis-painted-fit/'+name+'.jpg']=root/'tests'/(name+'.jpg')
if __name__=='__main__':
    for target,source in files.items():
        out=Path(argv[1])/target
        out.parent.mkdir(exist_ok=True,parents=True)
        copyfile(source,out)
