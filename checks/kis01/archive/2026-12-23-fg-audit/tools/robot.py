from pathlib import Path
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace('mode = sys.argv[1]',"mode = 'sight'")+"""
        mode='robot'
        tap('wing');choose('Open');choose('Take the wrench');read()
        exits('shield')
        bag('wrench');p.touchscreen.tap(186,363);wait()
        print('repair',line());save('wave');read();delay(1800);save('gift');finish_card()
        exits('dock');reload();save('follows');print('after repair',e('[S.secrets,S.cards.map(c=>c.why),rehearsal.story.armFixed]'))
        bag('wrench');tap('dockvent');save('vent');choose('Leave it here');read();delay(1500);finish_card()
        reload();print('after vent',e('[S.secrets,S.cards.map(c=>c.why),rehearsal.story.armFixed]'))
        tap('dockvent');save('later')
    except Exception:
        print(e('document.body.innerText.slice(-330)'));save('fail');raise
    finally:browser.close()
""")
