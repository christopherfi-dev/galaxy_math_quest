"""Exercise the integrated client through real controls, with no network or classroom data."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

docs = Path(__file__).resolve().parents[3] / "docs"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"), args=["--disable-gpu"])
    try:
        for legacy, path in [(False, "next/"), (True, "preview.html")]:
            page = browser.new_page(viewport={"width": 1180, "height": 745}, has_touch=True)
            page.set_default_timeout(8000)
            errors, missing = [], []
            page.on("pageerror", lambda e: errors.append(str(e)))
            def serve(route):
                url = urlsplit(route.request.url)
                if url.hostname != "local.test":
                    if url.hostname == "fonts.googleapis.com":
                        return route.abort()  # optional fonts. Test system fallback offline.
                    missing.append(url.hostname)
                    return route.abort()
                if route.request.resource_type == 'document':
                    return route.fulfill(path=docs / "next/index.html", content_type="text/html")
                file = (docs / url.path.lstrip('/')).resolve()
                if docs in file.parents and file.is_file():
                    return route.fulfill(path=file)
                missing.append(url.path)
                route.abort()
            page.route("**/*", serve)
            page.add_init_script("""window.GMQ_NO_CARDPOP=true;
                if(!sessionStorage.tested){
                  sessionStorage.tested="yes";
                  localStorage.setItem("gmq-cards","off");
                  localStorage.setItem("trail-demo-gmq-station-sketch-v6",JSON.stringify({mode:'tally'}));
                }""")
            if legacy:
                page.add_init_script("""Object.hasOwn=undefined;Element.prototype.replaceChildren=undefined;
                  if(window.HTMLDialogElement) HTMLDialogElement.prototype.showModal=undefined;""")
            page.goto("http://local.test/" + path)
            ev = page.evaluate
            assert ev("S.mode") == 'intro'
            assert not ev("READ.on")
            assert ev("document.querySelector('#flightDock').offsetHeight") == 0
            ev("skipIntro(); S.storyTold=true; S.cadet=2; S.cadetAsked=true; goStardust()")
            page.wait_for_function("S.mode==='tally' && document.body.classList.contains('onCase') && TWEBP.done")
            if legacy:
                ev('TWEBP.ok=false;TALLY.webp=false')
            ev("while(READ.open)readOk(true);if(widget)closeToy();tSelectLead('j4',true);save()")
            page.locator('#deckMap').tap()
            assert page.locator('#stationMap').is_visible()
            page.locator('#stationMap button').first.tap()
            assert not page.locator('#stationMap').is_visible()
            ev("act(\"what's in my bag?\")")
            assert ev("lines[lines.length-1].text === tBagWords()"),ev('lines[lines.length-1]')
            page.reload()
            page.wait_for_function("S.mode==='tally' && !!TALLY.api && TWEBP.done")
            assert ev("TJ().focus==='j4' && TJ().showRoute && TS().room==='docking'")
            assert ev("localStorage.getItem('trail-demo-gmq-station-sketch-v6')") == '{"mode":"tally"}'
            if legacy:
                ev('TWEBP.ok=false;TALLY.webp=false')
            ev("TS().room='observatory';if(widget)closeToy();act('use eyepiece')")
            page.wait_for_function("document.querySelector('#view08') && document.querySelector('#view08').naturalWidth>0")
            assert ev("document.querySelector('#view08').src").endswith('.jpg' if legacy else '.webp')
            assert not errors and not missing, (errors, missing)
            page.close()
            print(path, "PASS intro, teacher switch, station map, bag, independent storage, selected lead, telescope")
    finally:
        browser.close()
