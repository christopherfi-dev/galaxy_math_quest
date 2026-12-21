"""Compare the owner copies and identify the exact guest files for each private path."""
from pathlib import Path
from hashlib import sha256

here=Path(__file__).resolve().parent
routes=[('/cadet/','KIS-Cadet.html'),('/arrival/','KIS-First-Day.html'),('/station/','KIS-Station.html'),
        ('/signal/','solo/Signal/Signal.html'),('/','solo/Star-Map/Star-Map.html'),
        ('/air/','solo/Air/Air.html'),('/power/','solo/Swap/Swap.html')]
source=(here/'KIS-Cadet.html').read_text()
for slot,fn in [('arrival','KIS-First-Day.html'),('connected','KIS-Station.html')]:
    expect=source.replace('gmq-rehearsal-kis-cadet-01-',f'gmq-rehearsal-kis-{slot}-01-')
    expect=expect.replace('kis-cadet-story-01',f'kis-{slot}-story-01')
    assert expect==(here/fn).read_text()
previous=(here/'review-f.html').read_text()
assert source==previous.replace('Looking for Sal? Try the radio by the jar.', 'To talk to Sal, tap the jar.').replace(
    'A radio sits beside Sal’s jar and two photos of an island.', 'Sal left this jar and two photos of an island.')
print('route','file','bytes','sha256',sep='\t')
for route,fn in routes:
    raw=(here/fn).read_bytes()
    print(route,fn,len(raw),sha256(raw).hexdigest(),sep='\t')
