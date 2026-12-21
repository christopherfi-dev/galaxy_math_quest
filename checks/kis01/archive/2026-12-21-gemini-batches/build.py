"""Build the one-thread KIS prompt book. Inputs in kit/ are the original reference bytes."""
from pathlib import Path
import json,zipfile,hashlib
base=Path(__file__).resolve().parent
kit=base/'kit'
refs={p.name:str(p.relative_to(kit)) for p in sorted(kit.glob('*/*')) if p.suffix.lower() in ('.jpeg','.jpg','.webp','.png')}
jobs=[]
def job(code,title,requires,grid,body,check):
    if grid=='props': spec='Landscape 3:2. Six independent objects in 3 columns × 2 rows. Read each row from left to right. Keep the support surface level and slightly visible from above.'
    elif grid=='people': spec='Square. Six full-body poses in 3 columns × 2 rows. Read each row from left to right.'
    elif grid=='eight': spec='Landscape 4:3. Eight full-body poses in 4 columns × 2 rows, read left to right.'
    elif grid=='photo': spec='One landscape 3:2 painting, edge to edge. No paper border, frame, pin, text, captions, interface, collage, extra views or magenta.'
    elif grid=='ship': spec='One complete ship on solid #FF00FF. Keep at least 12% clear on every side.'
    else: raise ValueError(grid)
    if grid in ('people','eight'):spec+=' Same scale, centre and sole line within each row. Keep the entire figure including hair, aerials and feet inside its cell.'
    if grid in ('props','people','eight'):spec+=' Flat #FF00FF background. Keep 10% clear on all four sides of EACH invisible cell. No dividing lines.'
    jobs.append(dict(id=code,title=title,needs=requires.split(),type=grid,slots=dict(props=6,people=6,eight=8,photo=1,ship=1)[grid],prompt=spec+'\n'+body,check=check))
cad='Cadet-front.webp Cadet-back.webp'
job('A1','Breakfast and Kit’s lunch','Dining.jpeg Mug.jpg','props',
"""Top row
1. The reference cream enamel mug wrapped in warm ivory gift paper, red ribbon and bow. Keep its right handle visible. No printed mark.
2. A squat brown paper lunch packet tied with one vividly blue cord and an easy-to-see pull loop. Leave room for a child’s sketch on the paper.
3. The same packet opened flat with one triangular cheese sandwich on the paper, pale bread and a thick golden slice. No string or jar.
Bottom row
4. That same single blue cord loose in one simple open coil. Thick enough to read as a line on a tablet.
5. Sal’s sealed clear sample jar with a broad blue screw lid and pale turquoise water. Paint it opaque with room for game-drawn green dots. No mustard, label or dots.
6. A small cream instant camera with a dark round lens and a raised amber timer button, sitting on two stubby feet.""",
'The gift and lunch are easy to tell apart. Blue cord appears only on the sealed packet and as a separate item.')
job('A2','Things to discover','Dining.jpeg','props',
"""Top row
1. Red horseshoe magnet with two silver tips pointing up and one obvious small steel eyelet at the bottom of the curve. Nothing tied to it.
2. Pale blue plastic key card with a single shiny steel clip protruding above it and one navy stripe. Keep the metal visually distinct from the plastic.
3. A little solid steel key with a simple trophy cup cut through the round head, two broad teeth. The hole shows pink.
Bottom row
4. One silver two-handled trophy cup with a small flat blank plaque, used as a pencil pot. Match the key’s cup silhouette.
5. One upright keepsake card with rounded corners, narrow honey-gold border, deep indigo face and a large ivory crescent moon. Straight on, no tilt, no statistics.
6. A small cream note with a turned corner and one strip of ochre tape across its top. Leave its face blank.""",
'The magnet has an eyelet. The steel clip, the key and the keepsake are three different things. No solution appears on the note.')
job('A3','The Flying Pan props','Dining.jpeg','props',
"""Top row
1. A single simple low space-station chair with a worn marine-blue seat and pale frame, front view, four short feet. We will reuse it twice.
2. A battered navy enamel saucepan with a cream rim and short honey-yellow handle pointing right, upright. A child could turn it upside down as a pretend helmet.
3. A single round dinner plate seen face on, warm cream with a wide blue rim. It doubles as a pretend steering wheel.
Bottom row
4. An empty child-sized real flight helmet with a white shell, broad amber crown panel and clear face opening.
5. A second empty child-sized flight helmet with the same fit, two teal crown stripes and round ear covers.
6. A small open steel tin with a rolled blue rim, holding a few broad hexagonal bolts. Nothing scattered around it.""",
'One chair to repeat, one recognisable pot and two different helmets. No people in the openings.')
job('A4','Three new cadets',cad+' Dining.jpeg','people',
"""Top row, all facing us with empty hands. Bottom row, exact matching backs in the same column order. Three different primary school cadets, in the same white and orange flight-school world as the supplied cadet. New individuals must be distinguishable from the player. Use the references for cut, proportions and camera.
Left column — Lou. Warm light skin, copper fringe, wide curious eyes, white flight helmet with a broad teal crown stripe and two amber ear discs. Wear BOTH boots. Anatomical right boot has a conspicuous red lace. That boot is on the viewer’s left in front view and viewer’s right from behind. Plain other boot.
Centre — Kit. Brown skin, short tousled black hair, orange cadet coveralls with a cream chest panel and two teal pocket tabs. Helmet off.
Right — Sam. Deep brown skin, a high puff of tight curls, navy and ivory cadet coveralls with a broad amber shoulder yoke. Helmet off. Give Sam a slightly wobbly first-day smile.""",
'Check front/back identity and the red lace on Lou’s own right foot. The three cadets are design proposals. The player stays separate.')
job('A5','Jo, Pip and Nia','Bea-front.jpg Dining.jpeg','people',
"""Three adult friends who grew up together. Match Bea’s world and adult proportions. Distinct faces and silhouettes. Empty relaxed hands. Top row fronts. Bottom row exact backs in the same order.
Left — Jo the pilot. Medium brown skin, gently rounded cheeks, deep chestnut bob, a navy pilot cap with a golden band and one small gold star. Cream flight jacket with a blue scarf and navy trousers.
Centre — Pip the human mechanic. Warm brown skin, dark springy quiff, broad eyebrows, compact build, ochre rolled sleeves, slate overalls and a short tool belt. No robot details.
Right — Nia the instructor. Warm olive skin, oval face, straight black hair pulled into a high braided ponytail, cobalt uniform, two bright parallel ivory bands on each cuff. No weapon or tool in hand.""",
'The three adults are identifiable without captions. Jo wears a cap here. Pip is a human mechanic.')
job('A6','Bea at work','Bea-front.jpg Mug.jpg','people',
"""All six cells show the same adult cook in Bea-front.jpg. Preserve her exact age, skin tone, face, silver curls, teal head wrap, apron, orange cuffs, proportions and boots. Match the supplied mug exactly.
Top row — the reference front pose as a calibration, strict profile facing screen left, strict profile facing screen right.
Bottom row — straight back, front three-quarter drying one plain mug with a folded blue cloth, front smiling warmly and lifting a hand in greeting.
Use empty hands except when drying the mug. Keep her whole body visible, including the working poses. No counter.""",
'Compare the face and apron against the original. Keep the original front as the master. The drying pose has one unmarked cup.')
job('A7','Sal’s island from above','Island-map.jpg','photo',
"""The screenshot is a shape guide only. Paint just the view inside the little island photograph. Look vertically down from high in the air. Preserve the silhouette of one bent finger, broad at bottom left, bending at a narrow elbow and tapering to the right near the top. Do not mirror it. Leave a margin of blue ocean all around it. Follow the narrow warm beach and turquoise shallows. A low hill at the broad end has one intriguing darker green patch. From this height a child should wonder what grows there. No individual tree crowns, buildings, people, ships or artificial marks. Keep its outline clear even on a tiny print.""",
'Match the bend to Island-map.jpg. Children can ask about the hill or water without seeing a ready-made answer.')
job('B1','Lou before and after','A4','eight',
"""Use only Lou from the LEFT column of A4. The two rows are the same person in matching views. Columns in both rows are FRONT, BACK, facing screen LEFT, facing screen RIGHT. Stand quietly in each view, hands relaxed. Register helmet, shoulders, knees and ground line between the rows.
Top row — the anatomical RIGHT boot is missing. On that foot show a visibly smaller, soft sky-blue sock with a broad navy toe and ivory band. No hard sole or boot cuff on that foot. Keep the plain left boot on. No loose boot anywhere.
Bottom row — the exact matching figure with both boots back on. The recovered right boot carries the single red lace from A4. Keep the left boot plain.
In front view the changing foot is viewer-left. In back view it is viewer-right. In left-facing profile it is the far foot, in right-facing profile the near foot. Stagger the feet slightly to reveal both. Never mirror the costume.""",
'One soft sock becomes a red-laced boot on the same foot. The head and standing height stay fixed.')
job('B2','The shore below the hill','A7','photo',
"""Stand at water level beside the inside of the elbow on A7, looking towards the hill at the broad end. Paint a second photograph of this same island. Keep the warm sand, the turquoise shallows and the green hill. Three clearly identifiable trees grow together on the slope directly above the rippling waves. Make their trunks and leafy tops visible to a child. Crop tightly around the slope and its beach. The distant tip is outside this view. No indication that the water is safe to drink. No people, signage, sample jars or footprints. The game supplies the paper and muddy corner.""",
'The canopy that was ambiguous from the air resolves into trees on the hill above the water.')
job('B3','Our first crew','A3 A5 Mug.jpg','photo',
"""An old, warm, slightly faded snapshot inside a space station. Three children are pretending two identical blue chairs are a ship with a view of Earth. Use the A3 chair twice, its plate as a steering wheel and both real helmets. Exactly THREE visible children, the childhood versions of A5. Left to right, young Jo is wearing the upside-down navy cooking pot with the handle sticking out to screen right, young Pip wears the amber helmet, young Nia wears the teal-striped helmet. Faces visible. Jo holds the plate. No cap. Keep their facial features recognisable.
Very important. Put exactly FOUR matching plain Mug.jpg cups in a clear row on a low ledge in the lower quarter of the photo. Give all four a visible front, a right handle, equal size and a small gap. Keep them unmarked for game-added symbols. Do not associate one with a specific seat. No fourth person, photographer, reflection or camera. A child should see three faces and four cups without counting tiny details.""",
'Three children, two chairs, two real helmets, Jo in a pot and four visible plain cups. Bea took this photo and is absent.')
job('B4','Kit and Sam turn and talk','A4','people',
"""Keep the identities from the middle and right columns of A4. Top row is Kit only. Bottom row is Sam only. In each row use a relaxed profile facing screen left, then a relaxed profile facing screen right, then a front three-quarter conversational pose. Kit in the third cell looks up with a pencil in one hand. Sam in the last cell holds their tummy, amused after a shuttle ride. All standing. No Lou, furniture, paper, lunch or bag.""",
'Kit’s pencil and Sam’s gesture fit the current conversations. Side views have empty hands.')
job('B5','Three crew members turn','A5','people',
"""Adults in the exact A5 outfits and column order. Jo, Pip and Nia in each row. Top row full figures in profile facing screen left. Bottom row full figures in profile facing screen right. Keep the pilot’s cap and bob, the mechanic’s tool belt and the instructor’s braid and cuff stripes. Keep consistent anatomy, seams and equipment in both directions. Relaxed hands. No background props.""",
'These complete the four standing directions for Jo, Pip and Nia.')
job('B6','Sal and Coach Rae','Rae-colours.webp Bea-front.jpg','eight',
"""Two different adults in Bea’s world. Columns in both rows are FRONT, BACK, facing screen LEFT, facing screen RIGHT. Keep the adult scale and head proportions of Bea. Empty hands.
Top row — Sal, the explorer back from fieldwork. Short windswept dark hair with a silver lock, warm tan complexion, pine-green survey jacket with broad ochre collar, cream trousers and scuffed brown boots with dried mud at the soles. No loose equipment.
Bottom row — Coach Rae, an adult with the warm brown complexion, dark curls and open expression suggested by Rae-colours.webp. Hair gathered in two low bunches. Cream and deep blue flight-school coaching suit with orange shoulder panels and a single simple curved blue shield patch on the chest. No helmet. Keep her distinct from a playable child. No cards or prizes.""",
'Sal and Rae are proposals. Compare their size with Bea and make sure Rae cannot be mistaken for a player.')
for code,ref,title,feet in [('C1','TOP','Lou walks in one sock','Show a soft blue sock on Lou’s anatomical RIGHT foot and the plain boot on the LEFT. No red lace and no detached shoe.'),('C2','BOTTOM','Lou walks in two boots','Both boots on. The red lace belongs to Lou’s anatomical RIGHT boot. Keep the left boot plain.')]:
    job(code,title,'B1','eight',f"""Use only the {ref} row of B1 for the costume. {feet}
Make two short walk cycles of this exact Lou. Top row facing straight towards us for all four frames, bottom row facing straight away for all four. The right foot appears on viewer-left in the top row and viewer-right in the bottom row. Keep the same camera, helmet, proportions, scale and centre point. Walk in place. No turn, running, floating or extra clothing changes.
Four phases in order in each row. 1 right heel touches forward and left arm swings forward. 2 weight over right foot and left foot passes. 3 left heel touches forward and right arm swings forward. 4 weight over left and right foot passes. A small natural rise and fall. Keep the supporting foot on the same ground line. Leave all hands and both feet visible.""",
    'Check each foot and the 4 → 1 loop before use. Compare the ground line with B1 and check for skating.')
job('C3','Bea sets the timer','B3 A5 Bea-front.jpg','photo',
"""Revisit B3 years later. Keep the same two blue chairs, Earth view, ledge, plate and exactly four unmarked mugs. Match the crop and lighting, with a little fresher colour. Photograph the four ADULTS only. Behind the chairs are the three friends from A5, left to right Jo laughing as the old saucepan slips over her eyes, with her chestnut bob and laughing mouth still visible. She wears no cap. Beside her are Pip squeezing into the same amber helmet and Nia in the teal-striped one. Their faces must remain easy to identify.
Bea from Bea-front.jpg, in full teal kitchen outfit, sits on the LEFT chair in front of them. She turns slightly towards the empty RIGHT chair. Centre that seat near 68% of the image width with its cushion at about 70% image height. Keep a clear area above that seat for a small seated child to be composited by the game later. Keep faces and hands clear of that area. Keep the ledge and mugs below it. There must be four people on this base artwork. No generic child, placeholder silhouette, marks or timer graphics.""",
'The raw picture has four adults and a clear seat beside Bea. The game must add the chosen cadet before showing the five-person picture.')
job('C4','Jo’s first flight','B3','photo',
"""A different old keepsake photograph taken on the same afternoon as B3. Young Jo alone in the same upside-down cooking pot, holding the round plate as a steering wheel. Keep the two blue chairs visible and side by side, the empty second chair slightly crooked. One single cream mug with one unmistakable navy five-point star on its front sits in the foreground. Show the same Earth through the window. No other people, helmets, mugs, actual vehicles or labels. A child should recognise the two chairs and pot even if they find this photograph first.""",
'One child in a cooking pot, two chairs and her single star mug. This photograph belongs in the Trophy Room.')
job('C5','Jo’s card and station objects','A2 A3','props',
"""Top row
1. Back of the crescent card from A2, matching the front’s border, corners, size and orientation. Inside its pale centre a simple child’s navy drawing of the two A3 chairs side by side with the upside-down pot on one. No moon, people or writing on the back.
2. A small squat red station radio with one stubby aerial, dark round speaker and two pale knobs. Leave the display blank.
3. A stubby open-ended steel wrench with a short orange grip. No robot attached.
Bottom row
4. A single squat orange cargo box seen head on from just above, broad diagonal cross brace, feet flush with its base. Simple edges for stacking. No symbols.
5. A plain blue-grey metal locker with a dark recessed blank keypad panel and thick vertical handle. Closed. No visible contents, code, text or note.
6. The identical locker from the exact same angle, height and baseline, with the front panel slid up inside its casing. One empty shelf. No magnet, text, keys or code.""",
'The card back repeats the chairs and pot. Check the two lockers align. The game inserts the magnet and sets the box count.')
job('D1','Manta at the dock','Five-ships.jpeg','ship',
"""Landscape canvas. Isolate ONLY the TOP LEFT ship, Manta, on the supplied five-ship sheet. Preserve its broad continuous crescent, raised wing tips, tiny central blue canopy, short tail, hull panels and the exact view slightly from above with nose towards the lower right. Include every tip. Leave a broad orange paint area, a clear panel beside the cockpit for a name, a little access seam below the nearer wing and dark idle sockets. No lettering, shield, lights, extra equipment, landing legs, flames, platform or pilot. At least 2000 pixels wide if possible.""",
'Check the crescent and near-wing access seam. The game supplies paint choices, name, Shield and lights.')
job('E1','Manta on the map','D1','ship',
"""Square canvas. The exact same D1 Manta seen from directly overhead, nose exactly to screen RIGHT and tail left. No tilt or side perspective. Preserve wing shape, cockpit and colours. Simplify tiny seams so the silhouette survives at 40 pixels wide. Opaque canopy. No equipment, glow, exhaust, lettering, background scene or second angle.""",
'Compare the silhouette with D1 at 40 pixels. The game rotates this single view.')
names=['Gather the pieces','Follow the first designs','Bring the stories together','Manta at the dock','Manta from above']
tips=['Select all six pictures in 01-Attach and add them to one Gemini message. Paste A once. Save each original with its short code.','Stay in the same thread. Add the four saved images and three supplied references below. You can use an individual prompt if one reference is delayed.','Use the first two batches to keep Lou, the old crew and the crew photographs consistent. Choose a single retry if a foot, count or face changes.','Optional ship test. This can run at any time. Give Gemini the original five-ship sheet and ask for Manta only.','Optional map test. Attach the single dock view you just saved.']
style="""Paint original Galaxy Math Quest art for KIS Station, a warm, bright space adventure for young readers. Use the same KIS style throughout this conversation. Follow the named references for each output. A code such as A3 refers to the saved result of that earlier request. Preserve the established faces, costumes and colours. Use clean fine dark contours, hand-painted depth, warm upper-left sunlight, soft blue shadows and readable silhouettes. For objects and figures, use a gently elevated front camera unless a specific view is requested. Shade on the subject only. Every magenta cutout needs an opaque, perfectly flat #FF00FF background including through holes, with no spill, reflections, floor, scenery, gradient, glow, drop shadow, border or transparency pattern. No labels, letters, numerals, watermarks, grid lines, menus or extra items. Use maximum resolution, preferably original PNG, with a long edge of at least 2400 px if available. Use the stated defaults and proceed directly."""
def intro(n):
    if n==1:return 'Return ONE original image for the single request below. Follow its specified layout. Place its code only in the chat outside the image.'
    return f'Return {n} SEPARATE original images in this one reply, in order, one downloadable image per code. Make all {n}. Never put two codes on one page. Within a code, keep the requested cells together on ONE sheet. Put the short code outside the artwork in chat before its picture. If limited, stop after the last complete file.'
batches=[]
for i,letter in enumerate('ABCDE'):
    group=[j.copy() for j in jobs if j['id'][0]==letter]
    need=sorted({v for j in group for v in j['needs']})
    out=[]
    for j in group:
        j['block']=j['id']+' — '+j['title']+'\nUse '+', '.join(j['needs'])+'.\n'+j['prompt']
        j['single']='\n\n'.join([intro(1),style,j['block']])
        out.append(j['block'])
    text='\n\n'.join([intro(len(out)),style,*out])
    (kit/'Messages'/f'{letter}.txt').write_text(text+'\n')
    batches.append(dict(code=letter,name=names[i],tip=tips[i],need=need,items=group,message=text))
data=dict(refs=refs,batches=batches)
(base/'plan.json').write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
start="""KIS STATION   /   ONE GEMINI THREAD

Unzip the kit. Open START.html in Safari or Chrome. No account or installation is needed for the guide. Run the prompts in Gemini.

1. Attach every file inside 01-Attach. Paste Messages/A.txt once, or use the gold button in START.html.
2. Save the original of each returned image individually. Use the short code as the filename and keep the real extension. A1.jpg is fine. Keep all the pink. Never split a sheet.
3. Use the SAME conversation for B and C. Reattach the named outputs from the earlier messages. No need to send work back between them. D and E are a separate optional ship pair.
4. If one result is missing or two sheets merge, use the individual Copy button for that code. Keep successful siblings. If a shape or face changes, reattach the parent and tell Gemini what to correct.
5. Put the unedited results together in a new ZIP. Upload it to the existing updated images from GEMINI folder.
https://drive.google.com/drive/folders/1TFQkQlj3pR_zl74Z8k5C9XrW6V8U9Lnz

Keep the Examples folder off the prompt. It shows the original Tamber six-object sheet and Tally six-pose layout. For the KIS look, use only the KIS files listed here.
"""
lines=[start]
for b in batches:
    lines.extend(['',b['code']+'   '+b['name'], 'Attach   '+'   +   '.join(refs.get(n,n+' from Gemini') for n in b['need']), 'Paste   Messages/'+b['code']+'.txt'])
    for j in b['items']:lines.append('   '+j['id']+'   '+j['title']+'   /   '+j['check'])
(kit/'00-READ-ME.txt').write_text('\n'.join(lines)+'\n')
(kit/'START.html').write_text((base/'template.html').read_text().replace('/*PLAN*/',json.dumps(data,ensure_ascii=False)))
dest=base/'KIS-Gemini-Batches.zip'
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=7) as z:
    for p in sorted(kit.rglob('*')):
        if p.is_file():
            member=zipfile.ZipInfo('KIS-Gemini/'+str(p.relative_to(kit)),(2026,12,21,0,0,0))
            member.external_attr=0o100644<<16
            z.writestr(member,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=7)
(base/'files.sha256').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+str(p.relative_to(base))+'\n' for p in [dest,base/'plan.json',*sorted(f for f in kit.rglob('*') if f.is_file())]))
print(dest.name,dest.stat().st_size,hashlib.md5(dest.read_bytes()).hexdigest())
for b in batches:print(b['code'],len(b['items']),sum(j['slots'] for j in b['items']),b['need'])
