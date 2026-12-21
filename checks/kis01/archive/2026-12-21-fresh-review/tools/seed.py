import sys,json,urllib.request as U,time
U.install_opener(U.build_opener(U.ProxyHandler({})))
f=json.load(open(sys.argv[1]))
from concurrent.futures import ThreadPoolExecutor as T
def go(p):
    ev=lambda s:U.urlopen(f'http://127.0.0.1:{p}/eval',data=s.encode(),timeout=60).read().decode()
    ev("location.href='http://127.0.0.1:8800/none.html'")
    for i in range(40):
        time.sleep(.3)
        try:
            if 'none.html' in ev("location.href"):break
        except Exception:pass
    ev("(()=>{localStorage.clear();sessionStorage.clear();const d="+json.dumps(f)+";for(const k in d)localStorage.setItem(k,d[k]);return 1})()")
    ev("location.href='http://127.0.0.1:8800/kis-dev.html'");time.sleep(4)
    print(p,ev("JSON.stringify([localStorage.getItem('kis-cadet-story-01').match(/\"room\":\"\\w+\"/)[0],S.cards.length])"))
with T(4) as ex:list(ex.map(go,sys.argv[2:]))
