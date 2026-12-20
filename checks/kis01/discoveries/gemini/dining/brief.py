"""Make a phone-friendly, offline brief from the exact packaged references."""
from pathlib import Path
from html import escape
import base64,sys,zipfile
def picture(data,kind):
    return 'data:image/'+kind+';base64,'+base64.b64encode(data).decode()
def page(package):
    with zipfile.ZipFile(package) as z:
        prompt=z.read('01-Dining-Hall.txt').decode().strip()
        refs=[(p.split('/')[1],picture(z.read(p),p.split('.')[-1])) for p in z.namelist() if p.startswith('references/')]
    assert len(refs)==4
    images=''.join(f'<figure><img alt="{caption}" src="{src}"><figcaption>{caption}</figcaption></figure>' for (_,src),caption in zip(refs,(
        '01  ·  Match this floor and all three exits','02  ·  Borrow the dock’s warm light',
        '03  ·  Match the station materials','04  ·  Keep Tally’s sense of depth')))
    return """<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
<title>KIS · Dining Hall art test</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#081828;color:#f0f7ff;font:18px/1.5 system-ui,sans-serif}
main{max-width:960px;margin:auto;padding:clamp(17px,4vw,48px)}small{font-weight:800;color:#84e8dc;letter-spacing:.13em}
h1{font-size:clamp(34px,5.7vw,67px);line-height:1.03;letter-spacing:-.04em;margin:14px 0}
h2{font-size:24px;line-height:1.15;color:#ffe0a1}p{max-width:70ch;color:#c4d9eb}
.gallery{display:grid;grid-template-columns:1fr 1fr;gap:18px}
figure{margin:0}img{width:100%;display:block;border-radius:14px;border:1px solid #4586a2}
figcaption{font-size:16px;margin:5px 0;color:#acd9eb}header{display:flex;flex-wrap:wrap;align-items:center;gap:14px}
button{font:inherit;font-weight:750;border:none;background:#88e6d4;color:#112837;padding:12px 19px;border-radius:12px;cursor:pointer}
textarea{margin:11px 0 0;background:#f1f6f9;color:#142940;border-radius:12px;padding:16px;font:17px/1.44 system-ui;width:100%;height:310px}#result{display:block;color:#a9eada;font-size:16px}
@media(max-width:680px){.gallery{grid-template-columns:1fr}p{font-size:17px}}
</style></head><body><main><small>GALAXY MATH QUEST  /  KIS</small><h1>Breakfast in orbit</h1>
<p>Try one empty Dining Hall. Leave space for Bea to serve breakfast and two cadets to pass each other. All the things a child can touch will come later.</p>
<h2>Give Gemini these four pictures</h2><p>On a phone, press and hold each picture to save it. Attach all four to one request. The first shows the layout. The others show the painting style.</p>
<section class="gallery">"""+images+"""</section>
<header><h2>Ask for one background</h2><button type="button">Copy prompt</button></header><span id="result" role="status"></span>
<textarea aria-label="Dining Hall prompt" readonly>"""+escape(prompt)+"""</textarea>
<h2>Before asking for any more</h2>
<p>Trace a path from the bottom to both doors. Is there space for the fridge near the left exit? Keep the original full-size file. The next check is a walk through this painting with the actual cadet and the second cadet in the way.</p></main>
<script>
document.querySelector('button').onclick=async()=>{
 const t=document.querySelector('textarea'),label=document.querySelector('#result');
 try{await navigator.clipboard.writeText(t.value);label.textContent='Prompt copied.'}
 catch{t.focus();t.select();t.setSelectionRange(0,t.value.length);label.textContent='Select Copy from the text menu.'}
};
</script></body></html>"""
if __name__=='__main__':
    Path(sys.argv[2]).write_text(page(sys.argv[1]))
