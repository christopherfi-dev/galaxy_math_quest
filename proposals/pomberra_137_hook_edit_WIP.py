p='prototypes/kis_station_sketch.html'; s=open(p).read()
a="  if (id === 'pm04') { const c = 50, x0 = 920 - 2.5 * c, y0 = 700 - N.R * c / 2;"
assert s.count(a)==1
hook = ("  if (id === 'pm04') s += '<g class=\"pmhook\"><rect x=\"1728\" y=\"270\" width=\"24\" height=\"510\" fill=\"#6a4a2a\" stroke=\"#2a1a0a\" stroke-width=\"4\"/>"
        "<rect x=\"1752\" y=\"280\" width=\"40\" height=\"16\" fill=\"#6a4a2a\" stroke=\"#2a1a0a\" stroke-width=\"3\"/>"
        "<path d=\"M1784 296 L1784 360 Q1784 392 1760 392 Q1740 392 1740 372\" fill=\"none\" stroke=\"#9a9a9a\" stroke-width=\"9\" stroke-linecap=\"round\"/>"
        "<rect x=\"1716\" y=\"520\" width=\"48\" height=\"12\" fill=\"#c0392b\"/>"
        "<path d=\"M1752 470 L1700 470 L1712 460 M1700 470 L1712 480\" fill=\"none\" stroke=\"#e8e0c8\" stroke-width=\"6\" stroke-linecap=\"round\"/></g>';      /* [137] the weighing hook on its post: the hook, a pointer, and a red mark painted on the post (its use is slice 2) */\n")
s=s.replace(a,hook+a); open(p,'w').write(s); print('hook added')
