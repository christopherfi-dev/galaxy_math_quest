"""Gemini art desk 05. Requests follow the existing A–E kit."""
from plans import routes
waves={
'F':('Dock','Arrival Dock and everyday finds','Start here. Check the solid lower wall and compare the open crate with the bottom-left crate in C5.'),
'G':('Passage','Shield Bay, Crawl Tunnel and Old Store','Look for a quiet floor. The two grates must keep their contents completely hidden.'),
'H':('Survey','Survey, Launch and Trophy Room','Keep the shortcut, door and photographs on their own layers. The game supplies the pictures.'),
'J':('Engine','Engine and Weapons Bays','Check that the tool cupboard can switch states without jumping. Leave the training equipment blank.'),
'K':('Cargo','Navigation and Power Bays','The trolley, scales, crates and chair sit on the floor. Leave room for the cargo to move.')}
style="""Paint original Galaxy Math Quest art for KIS Station. Use Dining.jpeg for the look and camera only. Pearl metal, broad blue-grey trim, honey light from upper left, cool shadows, rounded engineering and fine dark contours. Friendly painted depth and clear silhouettes for young readers on iPad. Keep the station recognisable but give each space its own purpose. Do not copy food, furniture, windows or exits from the reference. No people, writing, arrows, numbers, interface, guide marks, signatures or watermarks. Maximum resolution, original PNG if possible. Keep all gameplay information out of the paintings."""
room_spec="""One full-bleed 16:9 room painting, preferably 2720 × 1530 or larger. Match ONLY the named floor diagram for composition. Preserve its elevated straight-on camera, visible side walls, lower foreground wall and exact openings. Back floor seam near 40% down, spanning roughly 20–80% of the width. Front lip at 85% down. The diagram is a blockout. Replace its flat colours with finished painted architecture. Show floor beyond each opening. Keep the entire walking surface clear, including the near corners. No door leaves, furniture, portable gear, props, collectibles, extra holes, loose panels, floor hatches, painted clues or shadows of absent objects. Keep areas reserved for game layers empty."""
sheet_spec="""One wide 3:2 image, ideally 2496 × 1664 or larger. Six separate cutouts in a strict 3-column by 2-row grid of equal square cells. Read left to right across each row. No visible grid. Each item centred inside the middle 76% of its own cell, leaving at least 12% pure pink on EVERY side, even at the outer edge. Entire background and all through-holes flat opaque magenta #FF00FF. No magenta on objects, pink spill, scenery, floor, shadows outside objects, glow, labels or transparency pattern. Shade on the object only. Front view from slightly above, level bases, unless specified. Matching states must have identical scale, perspective and base alignment. No extra items."""
jobs=[]
def room(code,title,body,check):
    exits=', '.join({'N':'back centre','W':'left side','E':'right side','S':'front centre through the low wall'}[k] for k in routes[code])
    jobs.append((code,title,[code+'-floor.png'],room_spec+'\nVisible openings only at '+exits+'. '+body,check))
def sheet(code,title,items,check,ref='C5.jpg'):
    assert len(items)==6
    s=sheet_spec+'\nUse '+ref+' for materials, line weight and view. Draw only the six requested objects.'
    for i,item in enumerate(items):
        if i in [0,3]:s+='\n'+('Top row' if i==0 else 'Bottom row')
        s+='\n'+str(i+1)+'. '+item
    jobs.append((code,title,[ref],s,check))
room('F1','Arrival Dock',
'The first glimpse of a spaceport. A high strip of blue space with the white curve of Earth, heavy pearl ribs and recessed amber ceiling lights. Thin parallel wear marks from landing wheels fade across the right half of the deck. Leave back left quiet for the vent, locker and supplies, back right for Jo and a monitor, near right for the ship. No ship or landing pad. The low front wall runs uninterrupted across the whole picture, identical trim all the way along, no gaps, dark patches, floor seams pointing to a feature or changes in light.',
'Three exits. There is no sign of the passage, even at full size.')
sheet('F2','Dock equipment and the open crate',[
'The exact orange crate at bottom left of C5.jpg, now OPEN and EMPTY. Keep the X brace, proportions, corner straps and front face intact. Lid hinged up behind, dark inner tray visible. No emblem, special latch, packet or card.',
'Pip’s horizontal maize-yellow key pass with a rust stripe and a small navy spanner at left, blank right half. No clip.',
'Small wall-mounted rescue monitor with a chunky pearl surround and a wide, empty dark glass screen.',
'A squat silver rectangular access hatch with rounded corners and one recessed amber grip. Seen straight on.',
'Same hatch frame, cover removed, showing a recessed empty navy compartment. No tool.',
'Low oval steel landing mat from above at a shallow angle. Broken ochre rim around an unmarked centre. No feet or ship.'],
'The open crate matches C5.4. The hatch stays put. All contents are separate.')
sheet('F3','Vent and working surfaces',[
'Wide blue-grey air vent seen straight on. Four horizontal metal slats with one hex nut at right. Deep shadow behind. No visible contents.',
'Same vent edging with slats removed. A completely empty, dark blue recess.',
'Round navy token edged in brass with a single raised gold star, face on.',
'Freestanding steel shelf with a clear flat top and sturdy rubber feet. Low, wide, no back, nothing on it.',
'Short magnetic tool rail, blue enamel with three blunt empty hooks, straight front view.',
'Small low step stool with one amber tread and a broad pearl base. One piece.'],
'Closed vent conceals the interior. Nothing on the shelf, rail or stool.')
sheet('F4','Things to keep for fun',[
'A short striped pencil with a worn eraser and a blunt tip, lying diagonally.',
'A single green four-hole coat button face up, one nick on the rim.',
'A soft rolled-up orange cap with a creased navy brim, no insignia.',
'A plain blue rubber ball with one faded cream band, no stars.',
'A battered oval silver spoon with a bent handle, bowl facing up.',
'A tiny folded paper bird made of plain yellow paper, one wing slightly bent.'],
'Six ordinary belongings. No magical glow, lock symbols, rewards or coded markings.','A1.jpg')
room('G1','Shield Bay',
'An armoured practice bay. Overlapping teal ceramic panels curve around a narrow high strip of deep space. A few soft dents suggest many practice runs. Leave quiet backing on the left side for the equipment display and two broad wall bays along the back for a poster and instruments. Keep both near corners plain continuous metal. No drains, keys, card, switch, warning marks or damage on the floor.',
'Three routes. The left wall is solid and both drain areas are bare.')
room('G2','Crawl Tunnel',
'A child-height service passage in its lights-on state. Compact oval steel hoops wrap the side walls, with muted teal pipes tucked behind the ribs high above head height. A warm strip high on the wall catches old rivets. The rear port returns to the dock, the low front way leads around a bend. Keep the same floor plane and route as the guide. No loose hose, lamp, tracks, markings or pools of darkness. The game handles darkness.',
'Both ends clear. One lit painting only. No visible exits to the sides.')
room('G3','Old Store',
'A quiet storeroom that once hosted a make-believe space flight. Older ivory panels, faded copper braces and faint dust at the room edges. A narrow high window on the right catches the blue curve of Earth. Leave a broad quiet panel below it for a curtain and two chairs. Left wall plain to receive a separate ladder. Clear space for a chest back left. No ladders, curtains, tracks or treasure in the painting.',
'One back opening. Clear left wall, room for the curtain and no painted shortcut.')
sheet('G4','Shield Bay and the two drains',[
'A vertical navy paper poster showing exactly five colourful planets, one with rings. Only the lower right paper corner curls up very slightly. Nothing behind it.',
'Small square wall plate with an old ivory rocker switch, unlit, no markings.',
'A wide shallow floor grate, steel rim and thick parallel bars, foreshortened from above. Opaque nearly black behind the bars, absolutely empty.',
'A second squarer drain with a thick steel lip and matching dark bars at the same viewing angle. Same plain finish. No reflection, glint or contents.',
'Close inspection view down into a shallow empty rectangular recess, dusty metal bottom just below its upper rim. No bars or object.',
'Close inspection view down a much deeper narrow steel well. Receding walls, very dark but readable empty base. No bars, string, key or magnet.'],
'No object visible in either drain. Two empty close-ups. Count five planets.','A2.jpg')
sheet('G5','Tunnel fittings and the shortcut',[
'Caged amber service lamp, unlit, fixed to a short wall bracket.',
'A single loose coil of thick blue rubber hose with one metal coupling.',
'One small dusty brown boot sole print, directly overhead. Simple tread, no shoe.',
'A short aluminum service ladder with curved handholds and four evenly spaced rungs, viewed from the front.',
'A flat steel floor grille with narrow slots and a dull rim, seen slightly from above. No handle, hinges or evidence of a room underneath.',
'Matching grille raised on its far edge. Frame stays flat, dark empty opening, no visible ladder or signage.'],
'Print can be repeated. Grille gives away nothing. Keep the ladder separate.')
sheet('G6','Inside the Old Store',[
'Closed dusty wooden chest with rounded lid, two blue bands, brass latch and steel feet bolted down.',
'The same chest with lid raised, dark empty interior. No treasure.',
'Old oval brass cadet badge with two small wings, dusty surface.',
'Heavy muted blue theatre curtain hanging closed from a short rail. One slight fold near the floor, no furniture showing.',
'Same rail with the curtain drawn to the sides. Empty magenta centre, same outer width and length.',
'A thick charcoal power cable coiled with a dull copper connector, no sparks.'],
'Chest and curtain have stable anchors. Existing chairs and badge can be layered separately.','A3.jpg')
room('H1','Survey Room',
'A place for looking far away. A wide high observatory window, pinprick stars and a pale mint nebula. Slender measuring ribs follow its top curve. Leave room for a wide low work surface at the rear left and a sky screen at rear right. Keep the floor quiet and continuous. No vent, ladder, jar, lunch, planets, dotted paths or constellations.',
'Two opposing exits. No lower exit or clue to the shortcut.')
room('H2','Launch Bay',
'A flight control room in indigo and honey tones. High reinforced glass overlooking a distant runway edge, two sweeping structural beams. No spacecraft. Clear low wall space for a radio and a flight desk. Keep the right wall continuous and empty for a separate fitted door and give the near left floor room for a photograph stand. No trophy motif or hint of a third route.',
'Open only to the left and front. The locked door is a movable layer.')
room('H3','Trophy Room',
'A small, much-loved club room. Warm walnut-coloured wall insets framed with brushed bronze, quiet ivory panels for pictures and a soft amber wash from recessed lamps. Low shelf line suggested by a subtle change of material only. Leave the lower right floor uninterrupted. No objects, pictures, cabinets, trophies, loose cards or symbols.',
'One left opening and ample blank wall for the two different photographs.')
sheet('H4','Survey and flight equipment',[
'Long low survey counter with a thick pale worktop, two navy plinths and a clear top surface. No sample, parcel or people.',
'Broad curved practice-sky display on two short feet. The entire face is empty dark blue glass.',
'Small easel for a landscape photograph. Level empty frame facing us, deep blue interior in a 7:4 ratio, two short feet. No photograph.',
'A flight desk with an angled dark blank screen and a slim empty horizontal reader slot on its front. Compact enough to walk round.',
'Practice cannon control with a blunt toy-like twin barrel model above a dark blank control face. No projectile, fire or targets.',
'A broad landscape wall photo frame, fine brass edges, plain dark 3:2 inner panel. No glass reflections or image.'],
'All displays and frames are empty. Photograph and its number stay in the game.','A1.jpg')
sheet('H5','The door and display fittings',[
'Closed cobalt side door for the right wall, viewed from the centre of the room looking slightly right. Far left jamb shorter than near right jamb. Small golden cup relief matching the cutout in the A2 key above one keyhole, no window.',
'Same right-wall jambs and threshold, leaf fully retracted, passage visible as plain shadowed metal floor and dark interior. No trophies in sight.',
'Low polished walnut trophy plinth with rounded bronze feet. Nothing on it.',
'Wide shelf with one shallow back rail and a worn patch of varnish, empty, for a radio.',
'Wide dark shield monitor housing, slightly rounded with cobalt corners. Large empty charcoal screen.',
'A matching energy distribution panel housing with bronze reinforced corners. One broad blank inset ready for illuminated cells.'],
'Compare both door frames at the same scale and the little cup with A2.3. No numbers or cells.','A2.jpg')
room('J1','Engine Bay',
'Engineers keep watch here. Burnished copper conduits pass high behind a curved inspection window and fade into deep navy. A little heat staining near the ceiling. Below them, a quiet equipment wall across the back for plug sockets, tool cupboard and cooling pipes. The left wall is continuous and uncluttered for the part display. No freestanding machinery or steam.',
'Right and front routes. Keep the centre and left wall clear.')
room('J2','Weapons Bay',
'A safe indoor practice range for cadets. Soft cranberry trim against dark blue impact padding in the upper side walls. Two restrained lines of recessed ceiling light. Room for the practice counter at back left and target at back right. A solid left wall for the part display. No targets, weapons, scorch marks or painted aiming guides.',
'Single back exit. Enough floor for a model ship and practice equipment.')
sheet('J3','Pip’s workshop',[
'Wall-mounted square tool cupboard in deep red enamel. Twin closed sliding leaves with a small horizontal pass slot. No keyhole.',
'The same cupboard, leaves retracted. A neat row of hand tools on the pegboard with one empty hook. No spanner.',
'Sturdy ochre engine plug board with a single empty dark recessed work area, no sockets or shapes inside.',
'Compact cooling pipe unit. Two thick continuous curved pipes, one blue and one copper, fixed to a navy backing panel. No water spots, dials or readings.',
'Low workshop bench with a thick cream top and a dark space underneath. Empty worktop.',
'One squat square cooling fan in a steel casing, stopped, rounded navy blades behind a rim.'],
'Frames match. The pass slot is real. The game supplies all readings.')
sheet('J4','Practice equipment',[
'Wide, completely empty steel ammunition rack with a padded blue lip and an open interior. No boxes or dividers.',
'One single rounded orange practice canister with a soft rubber end and no markings. No sharp point.',
'A small circular demonstration turntable on a squat pedestal, empty flat top, seen from the room camera.',
'Circular practice target with broad red and cream concentric rings, front on, no numbers or holes.',
'A wide horizontal part-display frame with navy edge and a single blank interior. No symbols, dividers or cards.',
'A low red rubber catch bin with an open mouth, deep interior and two recessed handles, empty.'],
'All counts and moving pieces remain separate. The turntable can carry the existing ship.')
room('K1','Navigation Bay',
'A freight sorting bay near the route to Power. Muted violet navigation trim, high narrow viewport with a hazy distant planet and recessed cargo rails high overhead. Quiet back wall around the central exit. Keep the entire central and near deck bare for an actual cargo lift, trolley, movable chair and loose boxes. No painted barrier, stacked supplies, arrows, track lines, numbers or scale.',
'Three routes. The front opening stays clear until the game puts cargo there.')
room('K2','Power Bay',
'Power station with sage-green ceramic insulators, enclosed cable bundles overhead and diffuse light through upper frosted panels. Keep both rear bays below the trim free for training equipment and the right wall plain for the parts display. Front corners are bare. No loose wires, batteries, status lights, robots or alarms.',
'One opening at the back. Unobstructed floor and quiet right wall.')
sheet('K3','Physical cargo and the rolling chair',[
'Broad flat rectangular steel freight scale set low on the floor. Ribbed edge, blank inset readout flush with its near lip. No cargo.',
'An empty cargo trolley, low platform with a short push rail at its far end and four heavy casters. Flat top wide enough for several copies of the C5 crate. No boxes.',
'One plain strapped freight case, squat and square, muted yellow shell with dark rubber corners. Blank broad front plate. Distinct from the C5 supply crate. No star, lettering or weight.',
'A fully visible blue navigation swivel chair, low back, five small caster wheels and an unbroken seat.',
'One sturdy silver hex bolt lying on its side with its wide head to the left. No nut or washer.',
'A vertical fuel gauge with a glassy dark recess in a protective cream surround. No ticks, level, pointer or numbers.'],
'The trolley and scale are empty. The game repeats the freight case, adds any markings and moves the chair.')
sheet('K4','Navigation desk and Power Bay',[
'A shallow blue metal chart drawer fully shut in a compact rectangular housing with a thin card slot.',
'Same drawer pulled forward, empty tray under the slot. Same housing and position.',
'Wide landing circuit board, ceramic sides and a single unmarked dark central work area. No wires, points or diagram.',
'A small sturdy green robot service bench with a shallow tray and empty charging cradle. No robot.',
'A broad emergency battery rack with a blank uninterrupted dark interior, no dividers or cells.',
'One large amber power cell with a broad blue cap and rounded terminals. No power indicator or text.'],
'No pre-filled puzzle. Drawer housing stays still and the separate cell can be repeated.')
