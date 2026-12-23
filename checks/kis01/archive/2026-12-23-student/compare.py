"""Offline card and battle access checks. Pass a checkout containing the publication commit."""
import argparse
import hashlib
from pathlib import Path
import shutil
import subprocess
from playwright.sync_api import sync_playwright

REV = "973a4518a321164053a1dd65be8b3d02d05326f5"
FILES = {"student": "docs/index.html", "fg": "docs/kis-dev/fg/index.html"}
arg = argparse.ArgumentParser()
arg.add_argument("checkout", type=Path)
arg.add_argument("test", choices=["student", "fg", "battle", "room", "launch"])
arg.add_argument("--out", type=Path, required=True)
args = arg.parse_args()
args.out.mkdir(parents=True, exist_ok=True)
kind = "fg" if args.test in ["fg", "launch"] else "student"
html = subprocess.check_output(["git", "show", REV + ":" + FILES[kind]], cwd=args.checkout)
print(REV, FILES[kind], hashlib.sha256(html).hexdigest(), flush=True)
url = "https://station.test/"
errors = []

def touch(selector):
    p.locator(selector).first.tap()
    p.wait_for_timeout(550)

def shot(key):
    p.screenshot(path=args.out / (key + ".jpg"), quality=88)
    assert not errors, errors

def start(browser, w=1180, h=820):
    global p
    p = browser.new_page(viewport={"width": w, "height": h}, has_touch=True,
                         is_mobile=True, offline=True, service_workers="block")
    p.set_default_timeout(22000)
    p.on("pageerror", lambda err: errors.append(str(err)))
    p.route("**/*", lambda r: r.fulfill(body=html, content_type="text/html")
            if r.request.url == url else r.abort())
    p.goto(url, timeout=120000)
    p.wait_for_timeout(1200)
    if kind == "student":
        if p.locator("#cadpick:visible").count():
            touch('#cadpick [data-cad="1"]')
        touch("#skipintro")
        if p.locator("#cadpick:visible").count():
            touch('#cadpick [data-cad="1"]')
        touch('#toy [data-ship="0"]')
        p.evaluate('readOk(true)')
    p.wait_for_timeout(600)
    assert p.evaluate("[S.cards.length, tasksDone(), NET.on]") == [0, 0, False]

def visible(sel):
    return p.evaluate("""s => {
        const a = document.querySelector(s)
        if (!a) return {present:false}
        const r = a.getBoundingClientRect()
        const hit = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2)
        return {visible:r.height>0 && a.contains(hit), marked:a.classList.contains('new'),
                x:Math.round(r.x), y:Math.round(r.y)}
    }""",sel)

def cards(browser, w,h):
    start(browser,w,h)
    prefix = f"{kind}-{w}-"
    e = p.evaluate
    print(prefix, "arrival", visible("#m_cards"), flush=True)
    # Give both clients the same synthetic award via the existing collection and reveal.
    e("""() => {
        S.cards.push(GMQCards.record('A13','For this practice check.'))
        save(); drawCards(0); drawStatus(); cardsSoon()
    }""")
    p.locator("#gmqc-add:enabled").wait_for(timeout=40000)
    shot(prefix+"award")
    touch("#gmqc-add")
    p.wait_for_timeout(850)
    assert e('S.cards.length===1 && S.cards[0].id==="A13" && !S.cards[0].unseen')
    shot(prefix+"station")
    print(prefix, "after award", visible("#m_cards"), "More", visible("#moreBtn"),flush=True)
    if kind == "fg":
        touch("#moreBtn")
        shot(prefix+"more")
        print(prefix, "after More", visible("#m_cards"),flush=True)
    touch("#m_cards")
    shot(prefix+"summary")
    print(prefix, "book button", visible('#cardbook'),flush=True)
    touch("#cards .cardrow .card")
    assert not e("GMQCards.isOpen()")
    touch("#cardbook")
    p.locator(".gmqc-tile[data-o]").first.wait_for()
    shot(prefix+"book")
    touch(".gmqc-tile[data-o]")
    p.locator("#gmqc-back").wait_for()
    shot(prefix+"detail")
    assert "For this practice check." in p.locator("body").inner_text()
    assert "Pebble Popper" in p.locator("body").inner_text()
    touch("#gmqc-back")
    touch("#gmqc-close")
    p.reload(timeout=120000)
    p.wait_for_timeout(1700)
    print(prefix, "after reload", e("S && S.cards.map(c=>[c.id,c.unseen])"), visible("#m_cards"),flush=True)
    if p.locator("#cadpick:visible").count():
        touch('#cadpick [data-cad="1"]')
    if e('READ.open'): e('readOk(true)')
    if kind == "fg": touch("#moreBtn")
    touch("#m_cards")
    touch("#cardbook")
    assert p.locator(".gmqc-tile[data-o]").count()==1
    touch(".gmqc-tile[data-o]")
    assert "For this practice check." in p.locator("body").inner_text()
    print(prefix, "PASS preview stayed closed, book opened, card kept after reload",flush=True)
    p.context.close()

def launch(browser):
    start(browser)
    e = p.evaluate
    for key in ("dock_nav", "nav_launch"):
        pt = e("""k=>{
            let b=document.querySelector('.rm-stage').getBoundingClientRect()
            let [x,y,u,v]=rehearsal.world.here(k).box
            return [b.x+(x+u)*b.width/4000,b.y+(y+v)*b.height/2250]
        }""",key)
        p.touchscreen.tap(*pt)
        p.wait_for_function("k=>rehearsal.story.room===k && !rehearsal.engine.busy && !rehearsal.engine.walking",arg=key.split('_')[1])
        p.wait_for_timeout(800)
    shot("fg-launch")
    print("Launch objects",e("rehearsal.engine.ROOMS.ks_launch.spots.map(x=>x.id)"))
    touch('#acts')
    touch('#writeBtn')
    p.fill('#cmd','battle')
    p.press('#cmd','Enter')
    p.wait_for_timeout(1800)
    print(p.locator("body").inner_text()[-365:])
    shot("fg-command")
    assert not p.locator("#trypr:visible").count()

def battle(browser):
    start(browser)
    e = p.evaluate
    p.fill("#cmd", "battle")
    p.press("#cmd", "Enter")
    p.locator("#trypr").wait_for(timeout=40000)
    assert e("[S.room,tasksDone(),S.cards.length,batLeft()]")==["launch",0,0,3]
    e("readOk(true)")
    touch("#leave")
    e("readOk(true)")
    shot("student-launch")
    pt = e("""() => {
        const r=cv.getBoundingClientRect()
        const [x,y]=OBJ.trainer.tiles[0]
        return [r.left+(x+.85-cam.x)*ts, r.top+(y+.38-cam.y)*ts]
    }""")
    print("Tap Launch Bay training screen",pt,flush=True)
    p.touchscreen.tap(*pt)
    p.locator("#trypr").wait_for()
    e("readOk(true)")
    p.wait_for_timeout(700)
    shot("student-training")
    assert not p.locator("#try,#trylive").count()
    if args.test=="battle":
        touch("#trypr")
        frame = p.frame_locator("#gmqbattle iframe")
        frame.locator("#ogo").tap()
        hand = frame.locator(".hc.mine")
        hand.first.wait_for()
        p.wait_for_timeout(1200)
        assert hand.count()==5 and e("[S.cards.length,batLeft()]")==[0,3]
        shot("student-practice")
        print("Practice hand of five at zero tasks. No personal cards added.")
    else:
        # No live requests. Supply the lobby data locally. Never tap an invitation.
        e("""() => {
            window.mockRoom={ok:true,live:true,left:3,me:{own:false},
               here:[{id:"guest",cadet:"Test Cadet",own:false,ship:"Comet"}]}
            netPush=async () => {}
            netCall=async msg => {if(msg.action!=="room")throw Error(msg.action)
                                  return window.mockRoom}
            NET.on=true
            batPanel()
        }""")
        p.wait_for_timeout(550)
        shot("student-connected")
        touch("#trylive")
        touch('[data-mate="guest"]:visible')
        assert p.locator("#liveinv").count()==1 and p.locator("#liveinvfr").count()==0
        shot("student-beginners")
        for mine,other in ((False,True),(True,False),(True,True),(False,False)):
            e("([a,b])=>{mockRoom.me.own=a;mockRoom.here[0].own=b;liveDraw(mockRoom)}",[mine,other])
            assert p.locator("#liveinv").count()==1 and bool(p.locator("#liveinvfr").count())==(mine or other)
            print("Practice for both. Qualified:",mine,other,"Friendly:",mine or other)
            if other and not mine: shot("student-mixed")
        e("()=>{clearTimeout(LIVE.tm);LIVE.on=false;NET.on=false}")
    assert not errors,errors

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which("chromium"))
    if args.test in ["student","fg"]:
        for width,height in [(1180,820),(768,1024),(390,760)]:
            cards(b,width,height)
    elif args.test=="launch":
        launch(b)
    else:
        battle(b)
    b.close()
