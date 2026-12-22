"""Guard the guest against old release instructions, including text behind later choices."""
from pathlib import Path
import re
guest=(Path(__file__).resolve().parent/'KIS-Cadet.html').read_text()
for text in ('Today you can earn', 'Today’s two parts', 'both of today’s parts',
             'Can I earn this today?', 'You can practise here.', 'This is practice. You can earn'):
    assert text.casefold() not in guest.casefold(),text
print('PASS removed temporary two-part messages from the guest')
for text in ('Your ship needs five parts to fly. Complete three tasks to earn each part.',
             'You need five parts to fly. Finish three tasks to earn each part.',
             'After three tasks, you can take the Standard part or try the Lucky Draw.',
             'For repairing the Firefly’s shield at the Arrival Dock.'):
    assert text in guest,text
print('PASS naming, Jo, part cases and new card text')
# The archived reason is a saved-card lookup. Do not rewrite a previously earned card.
for line in guest.splitlines():
    if re.search(r'\bshuttle 3\b',line,re.I):
        assert 'previousWhy:' in line or line.lstrip().startswith(('//','/*')),line[:100]
print('PASS old name only in a comment and earlier card lookup')
