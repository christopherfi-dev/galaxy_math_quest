"""Render reference sheets at comparison sizes in Chromium. All inputs stay intact."""
from pathlib import Path
import sys, shutil, subprocess, tempfile, html, base64, csv
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
refs=root.parent/'2026-12-21-gemini-batches/kit/01-Attach'
out=root/'review'
out.mkdir(exist_ok=True)
groups=[
 ('objects',572,2,'A1 Breakfast|A2 Discoveries|A3 Flying Pan|C5 Trophy Room and locker'),
 ('children',458,2,'A4 Cadets|B4 Kit and Sam'),
 ('crew',455,2,'A5 Jo, Pip and Nia|B5 Their profiles|A6 Bea|B6 Sal and Rae'),
 ('lou',664,1,'B1 Standing|C1 Walking in one sock|C2 Walking in boots'),
 ('photos',564,2,'B3 The first crew|C3 The timer|C4 Jo’s first flight|A3 Flying Pan props'),
 ('bea',318,3,'Bea-front.jpg Original|Cadet-front.webp Player|Mug.jpg Original'),
 ('island',515,2,'A7 From above|B2 From the beach'),
 ('small',165,3,'A7 Island|B2 Shore|C4 First flight|B3 Before|C3 After|Island-map.jpg Reference')
]
with tempfile.TemporaryDirectory() as t, sync_playwright() as w:
    temp=Path(t)
    subprocess.run([sys.executable,'-B',str(root/'inspect_batch.py'),t],stdout=subprocess.DEVNULL,check=True)
    browser=w.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    for topic,width,n,items in groups:
        page=browser.new_page(viewport={'width':n*(width+12)+12,'height':170})
        content=f"""<!doctype html><meta charset=utf-8><style>
        body{{display:grid;height:max-content;width:max-content;margin:0;grid-template-columns:repeat({n},{width}px);gap:12px;padding:12px;background:#102236;color:#fff;font:600 16px/30px system-ui}}
        img{{display:block;width:100%}} b{{color:#7be8d9;padding-right:9px}}
        </style>"""
        for title in items.split('|'):
            code,label=title.split(' ',1)
            path=refs/code if '.' in code else temp/(code+'.jpg')
            content+=f'<section><b>{code}</b>{html.escape(label)}<img src="data:image/jpeg;base64,{base64.b64encode(path.read_bytes()).decode()}"></section>'
        page.set_content(content)
        page.evaluate('Promise.all(Array.from(document.images, img=>img.decode()))')
        page.locator("body").screenshot(path=out/(topic+'.jpg'),quality=94)
        page.close()
    # Two standard photo display widths, and a magnified view of the
    # side of each boot using scroll windows on the original full sheet.
    for topic in ['size','boots']:
        page=browser.new_page(viewport={'width':1010,'height':100})
        content="""<!doctype html><meta charset=utf-8><style>
        body{display:grid;grid-template-columns:repeat(4,214px);gap:12px;align-items:end;height:max-content;width:max-content;padding:12px;margin:0;background:#102236;color:#fff;font:600 15px/27px system-ui}
        section{overflow:hidden;position:relative;width:214px;height:106px}img{display:block}section img{position:absolute;width:1168px}</style>"""
        if topic=='size':
            content+='<style>body{grid-template-columns:165px 320px}</style>'
            for label in ['B3','C3','C4']:
                src=base64.b64encode((temp/(label+'.jpg')).read_bytes()).decode()
                for width in (165,320):
                    content+=f'<div>{label} · {width} px<img width={width} src="data:image/jpeg;base64,{src}"></div>'
        else:
            rows=list(csv.DictReader((root/'bounds.tsv').open(),delimiter='\t'))
            for code in ('B1','C1','C2'):
                src=base64.b64encode((temp/(code+'.jpg')).read_bytes()).decode()
                for row in [r for r in rows if r['source']==code]:
                    x,y=107-float(row['centre'])/2,100-int(row['foot'])/2
                    content+=f"""<div>{code} · {row['slot']}<section><img style="left:{x}px;top:{y}px" src="data:image/jpeg;base64,{src}"></section></div>"""
        page.set_content(content)
        page.evaluate('Promise.all(Array.from(document.images, img=>img.decode()))')
        page.locator("body").screenshot(path=out/(topic+'.jpg'),quality=95)
        page.close()
    browser.close()
