import sys,json,urllib.request as U,time
U.install_opener(U.build_opener(U.ProxyHandler({})))
Q='JSON.stringify({read:READ.open,w:widget&&(widget.kind||"other"),menu:MENU.open,cards:GMQCards.isOpen(),dlg:[...document.querySelectorAll("dialog[open]")].map(x=>x.id),grid:!!S.done.grid,notice:S.kisShield&&S.kisShield.notice,unseen:S.cards.filter(c=>c.unseen).length,strip:document.body.innerText.match(/\\d of 3 tasks complete[^\\n]{0,60}/g)})'
t0=time.time();n=int(sys.argv[2]);last=''
for i in range(n):
    r=json.loads(U.urlopen(f'http://127.0.0.1:{sys.argv[1]}/eval',data=Q.encode(),timeout=60).read())
    if r!=last:print(f'{time.time()-t0:4.1f}s',r)
    last=r;time.sleep(1)
