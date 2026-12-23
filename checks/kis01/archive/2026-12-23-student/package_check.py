"""Compare the packaged player file with the class client without opening any account."""
import hashlib, io, re, subprocess, sys, zipfile

def read(path):
    return subprocess.check_output(["git","show","973a4518a321164053a1dd65be8b3d02d05326f5:"+path],cwd=sys.argv[1])

page = read("docs/index.html")
package = zipfile.ZipFile(io.BytesIO(read("engines/gmq-world/GMQ_Server_Test_Folder.zip")))
name, = [f for f in package.namelist() if f.split("/")[-1]=="play.html"]
player = package.read(name)
for f,data in [("docs",page),("package",player)]:
    print(f, hashlib.sha256(data).hexdigest(),re.search(rb'id="t_ver">([^<]+)',data).group(1).decode())
print("Same after dropping API metadata:",re.sub(rb'\n?<meta name="gmq-api"[^>]*>',b'',page)==player)
for text in ['id="m_cards"','function drawCards(','function bookDesk()', 'function batPanel(', "function liveDraw(", '.mbtn.new::after', 'function drawMenu(']:
    def relevant(data):
        return [l for l in data.splitlines() if text.encode() in l and len(l)<50000]
    print(text,bool(relevant(page)) and relevant(page)==relevant(player))
