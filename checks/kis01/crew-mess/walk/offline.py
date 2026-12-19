"""Make a self-contained review copy. No game server or account required."""
import argparse, base64, json
from pathlib import Path
from trial import definition, page, IMAGES

def bundle(client, images):
    html=page(client,play=True)
    # Only the four test rooms, default cadet and local robot appear in this study.
    paths=set(images.glob('cadet_1_*.webp'))|{images/'robot.webp'}
    for room in definition(play=True)['rooms'].values():
        for state in ['lit','dark']:
            for size in (1180,room['big']):
                paths.add(images/f"{room[state]}_{size}.webp")
    data={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode()
          for p in sorted(paths)}
    assert 'cadet_1_front' in data
    # Only change the resource lookup. The guest keeps its chosen camera scale.
    def replace(old,new):
        nonlocal html
        assert html.count(old)==1,old
        html=html.replace(old,new)
    header='<meta charset="utf-8">'
    assert html.startswith(header)
    html=header+"""<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:"><script>
      const roomArt="""+json.dumps(data,separators=(',',':'))+';</script>'+html[len(header):]
    replace("return IMG + name + '_' + (big ? bigW : 1180) + (webp ? '.webp' : '.jpg');",
            "return roomArt[name+'_'+(big ? bigW : 1180)];")
    replace("function sprSrc(name) { return IMG + name + (webp ? '.webp' : '.png'); }",
            "function sprSrc(name) { return roomArt[name]; }")
    return html

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--client',type=Path)
    parser.add_argument('--images',type=Path,default=IMAGES)
    parser.add_argument('out',type=Path)
    args=parser.parse_args()
    args.out.write_text(bundle(args.client,args.images))
