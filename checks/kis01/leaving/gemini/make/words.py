# Every word of the kit, once. make.py builds the messages, the single prompts, the guide page and the READ-ME from here.
# The positions are the ones in plans.py and tally.svg. If a plan moves, change the words too.

ART = """This is original art for Galaxy Math Quest, a space adventure for eight-year-olds. Use the highest available resolution, preferably PNG. Keep text, letters, numbers, signs, symbols, labels and watermarks out of the artwork."""

UNCLEAR = "If anything seems unclear, choose the simplest reading and paint it."

MAPS = """HOW TO PAINT EVERY PLANET MAP
Paint one flat map of the planet's whole surface: an equirectangular planet texture, the kind a 3D program wraps around a ball. The game does the wrapping later. Show only the planet's surface and its clouds, seen from straight above. Fill the whole 16:9 rectangle to all four edges, ideally 3840 × 2160 or larger.

Leave out everything that would turn it into a picture of a ball or a view: no round planet, no horizon, no sky, no stars, no black, no frame, no dark side.

Light it evenly from edge to edge, with small soft shadows to the lower right of hills.
The left edge and the right edge touch each other behind the planet, so land, water and colour carry straight on from one to the other.
The top and bottom strips, about one eighth of the height each, get squeezed together at the poles. Keep them calm and plain.
What matters most sits in the middle half of the picture.
The planet is sometimes as small as a coin on the screen. Make the big shapes clear first, then add fine natural detail inside them.

Flat-Earth.jpg, the blue and green Earth, shows the finish. It is the Earth from this game, rolled out flat. Match its even light, its natural detail and the way it fills the picture, with the richer colours of a storybook. Copy none of its continents.

Each Plan picture is a rough blockout. Follow it for where things go and for their main colours. Replace every flat shape with finished painted land that looks grown, worn and weathered. A planet is a real place. It is never a pattern or a toy."""

CUT = """Paint ONE complete object on a completely solid, opaque magenta background, #FF00FF, the same flat colour everywhere. Give the object clean crisp edges with a fine dark outline. Keep at least 10% clear magenta on every side. Shade only the object. Put no magenta or pink on the object, no pink reflections, no drop shadow, no glow or rays outside its outline, no stars, no scenery, no checkerboard and no border. Glass is solid painted glass, so the background never shows through it.

Cutout-Style.jpg, the six props on pink, shows the clean edges and the soft painted shading. Copy none of its props."""

# code, name, short line for Marc, files, what to check, the prompt
P = {}

P['S1'] = dict(name='Tally Station, power on', files=['Plan-Tally.png', 'DockingBay.jpg', 'Observatory.jpg', 'EngineRoom.jpg', 'Cutout-Style.jpg'], kind='cut',
  check='One dome, one big dish, one greenhouse, one round docking ring, one hangar door. Light in every window. No wheel and no solar panels, because those belong to KIS.',
  text="""S1 — Tally Station, power ON
References: Plan-Tally.png (the station drawn on pink), DockingBay.jpg, Observatory.jpg, EngineRoom.jpg (three rooms inside this station), Cutout-Style.jpg (six props on pink)
One tall PORTRAIT picture, 3:4, ideally 2304 × 3072 or larger.

Paint the outside of Tally Station, a small old space station where four people live and listen to the stars. Show the whole station, upright, straight from the front, with sunlight from the upper left.

Follow Plan-Tally for the outline, the order of the decks and the place of every window, tank, door and lamp. The plan is a flat blockout. Replace it with finished painted metal and glass. The three room pictures are rooms inside this same station, so the outside must look built from the same parts: worn blue-grey riveted panels, pipes, vents, small rust marks and thin pale blue light strips from DockingBay, curved glass ribs and the brass telescope from Observatory, the rust-red ring around a grey metal hub with spokes from EngineRoom. Take only their materials and parts. Paint no room.

From top to bottom:
TOP DECK · On the roof, a glass dome with curved ribs on the left, with the brass telescope inside. Beside it, one very big round listening dish on a short mast, tilted up, with one small red lamp on the tip of its arms. In the wall below, one large round window in a heavy metal ring and two small square windows.
SECOND DECK · A glass greenhouse with an arched roof and white ribs sticks out on the left. It holds long metal beds of bare brown soil and a few thin hanging vines. No other plants. In the wall, three round windows and one large window. One big round engine sticks out on the right, seen at an angle.
THIRD DECK · Two upright blue-green water tanks stand on the left and two upright orange fuel tanks on the right. Four small windows, with a thin orange stripe below them.
BOTTOM DECK, the widest · On the left, one window with a pale green stripe below it. In the middle, a round docking port in a black and yellow ring. On the right, one big square hangar door in a black and yellow frame, closed. Under this deck the hull narrows to a short blunt keel.

The power is ON. Soft white light fills every window. The large window on the second deck is a warmer gold, and the window on the bottom deck is pale green. Thin pale blue light strips shine along the deck edges, and the ribs of the dome and greenhouse glow softly. Three small caged lamps shine white: one on the top deck, one beside the docking port, one above the hangar door. All the light stays inside the outline.

A child must know this station from far away by its big dish, so keep the outline of the dish large and clear. Add no wheel, no solar panels, no extra towers, no people, no ships and no flags.""")

P['S2'] = dict(name='Tally Station, power off', files=['the S1 you saved'], kind='edit',
  check='Lay it beside S1. Every window, tank and door is in the same place, and only the lights are different. If something moved, start a new chat, attach your saved S1 and use Copy S2 again.',
  text="""S2 — Tally Station, power OFF
Take picture S1, the lit Tally Station. Use the one you just painted, or the attached one. Now make exactly the same picture again, with the power off.

Keep the same picture size, the same outline, the same place in the picture, the same parts, the same windows in the same places, the same metal and rust, the same sunlight on the hull from the upper left and the same solid magenta background, #FF00FF. If S2 were laid on top of S1, only the lights would change.

Change only the lights:
• Every window is dark navy glass with one faint reflection.
• The pale blue light strips and the glowing ribs are off. They are plain grey-blue metal now.
• The dome and the greenhouse are dim inside. The telescope and the soil beds are still there, in shadow.
• The red lamp on the dish is off.
• The three small caged lamps glow a weak amber. They are the emergency lamps.

The station is whole. It is asleep, with someone waiting inside. Show no damage, no smoke and no sparks. Change nothing else. No text, letters or numbers.

Return it as one full-size original image, separate from S1. Write its code in the chat, outside the artwork.""")

P['S3'] = dict(name='Brindaro', files=['Flat-Earth.jpg', 'Plan-Brindaro.jpg'], kind='map',
  check='One long canyon with a river. Side canyons at even steps, and every fifth one is longer. It looks carved by water. No ruler, no lines, no numbers.',
  text="""S3 — BRINDARO, where everything is measured
References: Flat-Earth.jpg (the finish), Plan-Brindaro.jpg (golden land with one long red canyon)
A golden desert world. The people here love to measure, and the land itself is like a measure. Water and wind made all of it over a very long time, so it must look like real rock and real sand.

Where things go:
• One great canyon runs from left to right, from about 7% to 93% of the width and about 48% down. It has a cream rim, then steps of rust-red, brown and ochre rock, and a thin turquoise river along the bottom.
• Twenty-one side canyons join it from the north at even steps. Every fifth one is twice as long as the others. A small stream runs down each of them into the river. They belong to the great canyon, with the same rock, the same steps and the same colours. Each one bends and wears away in its own way, so no two look alike.
• Golden sand and bare rock lie around it in soft layers. In the south, long low dunes lie side by side at even steps.
• One pale spiral dust storm is south of the canyon, about 66% across and 65% down.
• A calm blue-green sea fills the top quarter and the bottom quarter, with pale natural beaches.
• The left and right edges show only sand and sea.
Paint no ruler, no measuring marks, no printed lines, no towns, no roads and no bridges.""")

P['S4'] = dict(name='Xylophora', files=['Flat-Earth.jpg', 'Plan-Xylophora.jpg'], kind='map',
  check='Every field is a square or a rectangle, and it still looks like real farmland with hills, hedges, woods and water. A few triangles and round gardens. Not tiles, not a quilt.',
  text="""S4 — XYLOPHORA, a land of squares
References: Flat-Earth.jpg (the finish), Plan-Xylophora.jpg (green and golden fields in squares and rectangles)
Rich farmland, seen from a high plane on a clear morning. Every field is a square or a rectangle, and they fit together like a puzzle with no gaps. It must look like real countryside that people have farmed for hundreds of years, with hills, valleys, soil, crops, hedges, trees, water and soft shadows.

Where things go:
• Fields of many sizes, from tiny to large, lie over gentle hills and bend a little with the ground. Hedges, rows of pine trees and narrow farm tracks run between them. Many fields show fine rows of crops.
• There are four kinds of country. Dark pine woods with straight sides are mostly in the upper right and the lower left. Green meadows lie around them. Golden grain fills much of the middle and the left. Flower fields in pink, violet, yellow and coral lie among the grain and the meadows.
• A few fields are split into two triangles. One or two square fields hold a round garden with cacti planted in rings. A few small fields are square ponds.
• One square field near the middle, about 48% across and 50% down, is bare red-brown clay.
• Thick blue-green pine forest covers the top and bottom strips, and the fields fade out into it.
• A few small white clouds float above, with soft shadows.
Paint no houses, no cars, no printed grid, no tiles, no quilt and no board game.""")

P['S5'] = dict(name='Voltara', files=['Flat-Earth.jpg', 'Plan-Voltara.jpg'], kind='map',
  note='The game lights the city', check='A whole rainbow from top to bottom, with the glowing forest as its green band. One big city without a single light: the game lights it up when the child has helped.',
  text="""S5 — VOLTARA, the glowing world with one dark city
References: Flat-Earth.jpg (the finish), Plan-Voltara.jpg (emerald land under rainbow clouds, with one dark purple city)
A magical forest world. Its leaves glow in the dark, its rivers sparkle like diamonds, and its clouds look like cotton candy in every colour of the rainbow. Only its one big city has lost its light. The game will light the city later, so here it is completely dark. From far away the whole planet is one soft rainbow, from pink at the top to violet and rose at the bottom, and the glowing forest is its green band.

Where things go:
• Land fills the middle band: emerald forest with thousands of tiny soft glowing leaves, and rounded purple hills.
• A sparkling pale blue river winds from north to south, between about 40% and 47% across, with small side streams. One round lake lies west of it, about 28% across and 47% down.
• One big old city lies just east of the river, about 54% across and 49% down. It is about 12% of the picture wide. From high above it is a close crowd of violet-blue roofs and narrow dark streets, with three long main streets from west to east and a ragged natural edge where the houses meet the forest. Not one window or lamp is lit.
• Soft fluffy clouds lie in loose banks with gaps where the forest shows. North of the land they are pink, peach and yellow. South of it they are pale blue, lilac and rose. The river bend and the city stay clear of clouds. Pink cloud fills the top strip and rose cloud fills the bottom strip.
Paint no rainbow arches, no lightning and no beams of light.""")

P['S6'] = dict(name='Chronosia', files=['Flat-Earth.jpg', 'Plan-Chronosia.jpg', 'Chronosia-Valley.jpg'], kind='map',
  note='The game adds the crack in the sky', check='Eight soft stripes of light across one land. One river, narrow on the left and wide on the right. One grey mountain with a green top. No clock, and no crack: the game adds the crack, so it can mend.',
  text="""S6 — CHRONOSIA, where the sun has stopped
References: Flat-Earth.jpg (the finish), Plan-Chronosia.jpg (eight coloured stripes with a river), Chronosia-Valley.jpg (the same land seen from a tower, with eight sky colours)
A gentle green world of hills, woods and one long river. Its sun has stopped, so eight times of day lie side by side, each with its own light.

Where things go:
• Eight upright bands of equal width run from left to right: peach, rose, lilac, sky blue, mint, gold, coral, teal. They are light falling on one landscape. Hills, woods and meadows carry on from each band into the next, and only the colour of the light changes. Keep every border soft and easy to see.
• One river runs from the left edge to the right edge, a little more than halfway down. On the left it is narrow, white and quick. Toward the right it grows wide, blue and slow. Just before the right edge it narrows again to meet the left edge.
• One lonely mountain stands at about 45% across and 38% down. Old bare grey rock lies around its foot, and young green forest grows on its top.
• Cream mist lies over the top and bottom strips. A few small white clouds float above the land.
Take the colours of the light and the look of the hills and trees from Chronosia-Valley. Leave out its stone wall, its bridge and its temple.
Paint no clock, no clock hands, no crack in the ground and no buildings.""")

P['S7'] = dict(name='Tamber', files=['Flat-Earth.jpg', 'Plan-Tamber.jpg', 'Tamber-Ground.jpg'], kind='map',
  check='Purple-grey cracked rock, dark woods with tiny golden lights, and white frost coming in on the right. The red in the cracks is dust, not fire.',
  text="""S7 — TAMBER, the moon where the long day is ending
References: Flat-Earth.jpg (the finish), Plan-Tamber.jpg (purple-grey cracked ground with white frost on the right), Tamber-Ground.jpg (the same moon seen standing on it)
A quiet moon at the end of a very long day. The night frost is coming.

Where things go:
• Most of the moon is bare rock: large flat plates of dark purple-grey stone with dull rust-red dust in the cracks between them. The dust is dry and cool, and it doesn't glow.
• Dark pine woods stand between about 26% and 45% across, in the middle third of the height. Hundreds of tiny golden lights shine in them. They are drops of glowing sap on the trees.
• One smooth pale stone hill is at about 48% across and 47% down.
• White frost covers the rock from about 57% to 93% across. It is thin and patchy at its edges, and the cracks show through it.
• One small pool of pale fog lies at the edge of the frost, about 60% across and 60% down.
• The left and right edges are bare rock without frost.
Take the stone, the dust and the trees from Tamber-Ground. Leave out its huts, its fields and its standing stones.
Paint no fire, no lava, no metal and no buildings.""")

P['S8'] = dict(name='Zephyron', files=['Flat-Earth.jpg', 'Plan-Zephyron.jpg'], kind='map',
  check='Waves of grass around one sea that goes from orange to violet. Five tiny towns, three above the sea and two below.',
  text="""S8 — ZEPHYRON, the planet of the singing grass
References: Flat-Earth.jpg (the finish), Plan-Zephyron.jpg (green waves of grass with one sea from orange to violet)
This one is a flat planet map. A windy world of tall grass. When the wind blows, the grass moves in long waves and sings.

Where things go:
• Long soft waves of grass cover the planet in fresh greens with pale gold crests. They bend around the sea the way wind would push them.
• One natural sea lies across the middle, from about 10% to 89% of the width. Its water changes slowly from mango orange on the left, through warm pink, to blueberry violet on the right. It has real coasts with bays, points, sandy beaches and shallow edges.
• Five tiny pale towns. Three stand north of the sea, at about 33%, 47% and 62% across, joined by one thin road. Two stand south of it, at about 42% and 60% across, joined by another thin road.
• White clouds float above, with soft shadows.
• The left and right edges show only grass.
Paint no wind turbines, no flags and no ships.""")

P['S9'] = dict(name='The trade beacon', files=['Beacon-Now.png', 'Cutout-Style.jpg'], kind='cut',
  note='The same design, painted', check='The same beacon as today: gold body, dark round window, blue gem, two solar panels. The lamp on top is off, because the game makes it blink.',
  text="""S9 — The trade beacon
References: Beacon-Now.png (the beacon as a flat drawing on pink), Cutout-Style.jpg (six props on pink)
This one is a cut-out. One LANDSCAPE picture, 3:2, ideally 3072 × 2048 or larger.

Paint a small trading beacon that floats alone between the planets. Keep the design in Beacon-Now exactly, seen straight from the front: a gold body with six sides, one round dark window with a large blue gem inside, one square blue solar panel on a short arm at each side, a grey cap with a short mast and one round lamp on top, and a grey pointed bottom.

Repaint the flat shapes as one believable machine: brushed gold plates with seams, rivets and small scratches, thick curved glass, a cut gem with cool blue facets and real solar cells. Sunlight comes from the upper left. The lamp on top is OFF, in dull brown glass, because the game makes it blink.

Add no second beacon, no dish, no people and no ships.""")

P['S10'] = dict(name='Four unsafe planets', files=['Flat-Earth.jpg', 'Plan-Four.png'], kind='map',
  note='The game adds the ring', check='Four flat maps on one sheet with pink between them: no air, melted, all cloud, frozen air. Keep the sheet in one piece. The cloudy planet keeps its ring, because the game draws it.',
  text="""S10 — Four planets where nobody can live
References: Flat-Earth.jpg (the finish), Plan-Four.png (four small maps with pink between them)
This one is a sheet. One LANDSCAPE 16:9 picture, ideally 3840 × 2160 or larger, with FOUR separate flat planet maps in two rows of two. Each map is a 16:9 rectangle that follows the rules for planet maps, and its own left and right edges meet. Fill the gaps between the maps and the margin around them with solid opaque magenta, #FF00FF, as in the plan.

TOP LEFT · No air. Bare grey rock and dust with round craters of many sizes. Some overlap, and their rims are old and worn. Only greys.
TOP RIGHT · Melted. Plates of dark cooled rock with wide rivers of glowing orange melted rock between them. Only dark brown and orange.
BOTTOM LEFT · All cloud. Long swirling bands of thick cloud in cream, tan and mauve, with one oval storm about 60% across its map. No ground shows.
BOTTOM RIGHT · Frozen air. Big smooth plates of pale ice with deep blue cracks. Only white and blue.

The game changes their colours for other galaxies, so each map keeps to its own few colours. They look beautiful and dangerous. Nothing lives there: no plants, no water, no buildings.""")

# the four cards of the guide. Card 1 asks for two pictures, one after the other in the same chat.
CARDS = [
  dict(n='1', title='Tally Station', sub='One station, painted twice: power on, then power off', codes=['S1', 'S2']),
  dict(n='2', title='Brindaro and Xylophora', sub='Two flat planet maps', codes=['S3', 'S4']),
  dict(n='3', title='Voltara, Chronosia, Tamber', sub='Three flat planet maps', codes=['S5', 'S6', 'S7']),
  dict(n='4', title='Zephyron and the rest', sub='One planet map, the beacon, four unsafe planets', codes=['S8', 'S9', 'S10']),
]
NUMBER = {2: 'TWO', 3: 'THREE'}

ROLE = {  # what each picture to attach is for
  'Plan-Tally.png': 'Tally’s outside, drawn from its rooms', 'DockingBay.jpg': 'Tally’s metal and lamps', 'Observatory.jpg': 'Tally’s dome and telescope', 'EngineRoom.jpg': 'Tally’s engine',
  'Cutout-Style.jpg': 'Clean edges on pink', 'Flat-Earth.jpg': 'The finish: our Earth, rolled out flat', 'Plan-Brindaro.jpg': 'Where things go on Brindaro', 'Plan-Xylophora.jpg': 'Where things go on Xylophora',
  'Plan-Voltara.jpg': 'Where things go on Voltara', 'Plan-Chronosia.jpg': 'Where things go on Chronosia', 'Chronosia-Valley.jpg': 'Chronosia from the clock tower', 'Plan-Tamber.jpg': 'Where things go on Tamber',
  'Tamber-Ground.jpg': 'Tamber’s ground', 'Plan-Zephyron.jpg': 'Where things go on Zephyron', 'Beacon-Now.png': 'The beacon as it is today', 'Plan-Four.png': 'Four unsafe planets on one sheet'}

FIX = [
  ('ball', 'It painted a round planet', 'Paint the same planet again as one flat map that fills the whole 16:9 rectangle to all four edges. No ball, no sky, no stars, no black.'),
  ('letters', 'There are letters or numbers in it', 'Paint the same picture again without any letters, numbers, labels or signs. Change nothing else.'),
  ('missing', 'A picture is missing, or two came as one', 'Some pictures are missing or joined together. Paint each missing code now as its own full-size original image, one after another. Write each code in the chat, outside the artwork.'),
]

def single(c):
    """a complete prompt for one picture"""
    p = P[c]
    if p['kind'] == 'edit': return p['text'] + '\n'
    rules = MAPS if p['kind'] == 'map' else CUT
    return f"Generate ONE original image, {c}. Use only the references named for this image. Return the full picture as one downloadable file. Write its code in the chat, outside the artwork. {UNCLEAR}\n\n{ART}\n\n{rules}\n\n{p['text']}\n\nBefore sending, compare the picture with its list above.\n"

def message(card):
    """one message for all the pictures of a card"""
    cs = card['codes']; kinds = [P[c]['kind'] for c in cs]
    head = f"Generate {NUMBER[len(cs)]} separate downloadable images in this order: {', '.join(cs)}. Return each code as its own full-size original image in this conversation. Never combine different codes into one image. Write each code in the chat, outside the artwork. If limited, stop after the last complete image. {UNCLEAR}"
    rules = [MAPS] if 'map' in kinds else []
    if 'cut' in kinds: rules.append('HOW TO PAINT THE CUT-OUT, S9\n' + CUT)
    return '\n\n'.join([head, ART, *rules, *[P[c]['text'] for c in cs], 'Before sending, compare each picture with its own list above. Keep the files separate.']) + '\n'
