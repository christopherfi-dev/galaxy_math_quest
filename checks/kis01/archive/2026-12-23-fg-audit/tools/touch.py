from playwright.sync_api import sync_playwright
import sys,socket,os,time,io
from PIL import Image
i=sys.argv[1]
s=socket.socket(socket.AF_UNIX)
path='/workspace/screens/sock'+i
if len(sys.argv)<3 or sys.argv[2]!='serve':
 s.connect(path);s.sendall((' '.join(sys.argv[2:])+'\n').encode());print(s.recv(4096).decode());exit()
s.bind(path);s.listen()
w,h={'1':(1024,768),'2':(1180,820),'3':(768,1024),'4':(390,760),'5':(1024,768)}[i]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 c=b.new_context(viewport=dict(width=w,height=h),has_touch=True,is_mobile=True,device_scale_factor=1)
 p=c.new_page()
 p.goto('http://127.0.0.1:8497/Station.html')
 n=0
 while True:
  sock,_=s.accept()
  try:
   a=iter(sock.recv(4096).decode().split())
   for t in a:
    if t=='back':p.reload()
    elif t=='rotate':w,h=h,w;p.set_viewport_size(dict(width=w,height=h))
    elif t=='wait':p.wait_for_timeout(int(next(a)))
    elif t=='type':p.keyboard.insert_text(next(a))
    elif t=='swipe':
     x,y,d=map(int,(next(a),next(a),next(a)))
     cd=c.new_cdp_session(p)
     for k in range(12):
      cd.send('Input.dispatchTouchEvent',dict(type='touchStart' if not k else 'touchMove' if k<11 else 'touchEnd',touchPoints=[dict(x=x,y=y+d*k/10)] if k<11 else []));time.sleep(.025)
     cd.detach()
    else:p.touchscreen.tap(float(t),float(next(a)))
   p.wait_for_timeout(280);n+=1
   f=f'/workspace/screens/{i}-{n:03}.jpg'
   p.screenshot(path=f,quality=88);sock.sendall(f.encode())
  except Exception as e:sock.sendall(str(e).encode())
  sock.close()
