import sys,json,time,subprocess,urllib.request as U
from concurrent.futures import ThreadPoolExecutor as T
U.install_opener(U.build_opener(U.ProxyHandler({})))
def ev(p,s):return json.loads(U.urlopen(f'http://127.0.0.1:{p}/eval',data=s.encode(),timeout=60).read())
R="JSON.parse(localStorage.getItem('kis-cadet-story-01')).room"
pts=[(x,320) for x in (75,95,115,135,155,175,195,215)]+[(x,320) for x in (955,975,995,1015,1035,1055,1075,1095)]+[(150,220),(150,400),(1030,220),(1030,400)]
ports=['9110','9111','9112','9113'];res={}
def work(i):
    p=ports[i]
    subprocess.run(['python3','seed.py','../room_mess.json',p],capture_output=True)
    for x,y in pts[i::4]:
        if ev(p,R)!='mess':subprocess.run(['python3','seed.py','../room_mess.json',p],capture_output=True)
        U.urlopen(f'http://127.0.0.1:{p}/tap?x={x}&y={y}&settle=4200',timeout=60).read();res[(x,y)]=ev(p,R)
with T(4) as ex:list(ex.map(work,range(4)))
for k in pts:print(k,res.get(k))
