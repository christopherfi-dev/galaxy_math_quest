"""Read the four activity prompts in Chromium and capture synthetic speech text."""
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
import shutil, subprocess, sys

root = Path(__file__).resolve().parents[2]
with TemporaryDirectory() as directory, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    def open_desk(source):
        page = browser.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce")
        build = Path(directory)/"desk.html"
        subprocess.run([sys.executable, "-B", root/source, build], check=True)
        page.add_init_script("speechSynthesis.speak = u => {window.spoken = u.text}")
        page.route("**/*", lambda route: route.fulfill(path=build, content_type="text/html"))
        page.goto("http://localhost:8962/desk/")
        return page
    def tap(selector):
        p.locator(selector).dispatch_event("click")
    def hear(selector):
        tap(selector)
        return p.evaluate("spoken")
    p = open_desk("navigation/cargo/pack.py")
    assert "exactly 30 tons" in hear(".sr-voice")
    for i in [0,1,2,3,4,5,6]:
        tap(f'[data-crate="{i}"]')
    assert "starred" in p.locator(".cl-swap").inner_text()
    tap(".sr-main")
    assert "7 crates on the lift" in hear(".sr-voice")
    assert "Put both starred" in p.evaluate("spoken")
    print("PASS Cargo with a missing starred crate")
    p = open_desk("navigation/signal/bench.py")
    assert "three towers" in hear("[data-sig=read]")
    tap("[data-sig=open]")
    s = hear("[data-sig=read]")
    assert "Photo 1 of 4" in s and "3 across" in s and "2 up" in s and "bottom left" in s
    tap('[data-point="3,3"]')
    assert p.locator("[data-sig=undo]").inner_text()=="Clear my tap"
    tap("[data-sig=undo]")
    assert p.locator("[data-sig=undo]").inner_text()=="Clear the blue line"
    print("PASS Scout photo, spoken coordinates and two undo states")
    p = open_desk("navigation/fuel/bench.py")
    tap("[data-fuel=route0]")
    s = hear("[data-fuel=listen]")
    assert "100 units" in s and "38 units" in s and "Coral Moon" in s
    tap("[data-fuel=help]")
    tap("[data-fuel=decidefalse]")
    assert p.locator("[data-fuel=help]").inner_text()=="Help"
    tap("[data-fuel=decidetrue]")
    tap("[data-fuel=digit7]")
    s = hear("[data-fuel=listen]")
    assert "You entered 7 units" in s and "Erase" not in s
    print("PASS Fuel readings, retry help and numeric draft without keypad")
    p = open_desk("survey/bench.py")
    def star(k):
        tap(f'button:not(.laneHit)[data-flight="{k}"]')
    assert "none left" in p.locator(".pilotTask").inner_text()
    star("digit1"); star("digit6"); star("fly")
    assert "1 drop to spare" in p.locator(".pilotInfo").inner_text()
    assert not p.evaluate("model.log.length")
    star("erase"); star("digit5"); star("fly"); star("replay")
    assert p.locator(".waterSteps").count()==1 and p.evaluate("model.tries.length")==2
    print("PASS Survey spare water, exact landing and reduced motion review")
    browser.close()
