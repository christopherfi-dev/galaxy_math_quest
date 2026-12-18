// Scene geometry and descriptions from Galaxy Math Quest 150.6.
const ROOMS = {
 "ts01": {
  "name": "Pine Ridge",
  "out": 1,
  "floor": [
   [
    0,
    700
   ],
   [
    300,
    640
   ],
   [
    700,
    600
   ],
   [
    1100,
    600
   ],
   [
    1500,
    560
   ],
   [
    1900,
    560
   ],
   [
    2000,
    600
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     60,
     600
    ],
    [
     170,
     600
    ],
    [
     170,
     700
    ],
    [
     60,
     700
    ]
   ]
  ],
  "start": [
   1500,
   860,
   "front"
  ],
  "ways": [
   [
    "toTS02",
    [
     700,
     930,
     1300,
     1000
    ],
    "bottom",
    "ts02"
   ]
  ],
  "things": {
   "cuts": [
    90,
    470,
    170,
    590
   ],
   "cuts$2": [
    1860,
    420,
    1920,
    510
   ],
   "needles": [
    180,
    40,
    520,
    300
   ],
   "sunpines": [
    0,
    0,
    560,
    720
   ],
   "sunpines$2": [
    1780,
    0,
    2000,
    560
   ],
   "landing": [
    1420,
    760,
    1960,
    990
   ],
   "terraces_far": [
    470,
    280,
    820,
    420
   ],
   "domes_far": [
    760,
    420,
    980,
    520
   ],
   "stream_far": [
    700,
    500,
    1060,
    600
   ],
   "knoll_far": [
    1060,
    300,
    1360,
    440
   ],
   "combs_far": [
    1380,
    330,
    1800,
    500
   ],
   "fog_far": [
    1400,
    240,
    2000,
    330
   ],
   "path": [
    700,
    820,
    1300,
    930
   ]
  },
  "items": [
   [
    "sunpines",
    "sunpine|sunpines|tree|trees|pine",
    "Tall, twisted sunpines lean away from the wind. Their bark is dark red-brown.",
    "Roots grip the cracks, twisted like the trunks.",
    "The ridge drops away. The wind pushes at your back.",
    "The bark is too hard to see into. Old cuts spiral round it."
   ],
   [
    "cuts",
    "cuts|spiral|scars|bark",
    "Old cuts spiral round the trunks. Someone made these long ago, carefully, one beside the next.",
    "The cuts run right down to the roots.",
    "Round the far side of the trunk, the spiral goes on.",
    "The cuts are shallow. A little gold shines at the bottom of one."
   ],
   [
    "needles",
    "needles|branches",
    "Dark, stiff needles. They rattle in the wind.",
    "A soft brown carpet of old needles, frosted.",
    "More needles, and the grey sky.",
    "Each needle is stiff and dark, with a pale tip."
   ],
   [
    "landing",
    "landing|patch|ship|my ship|spaceship",
    "A wide flat patch of bare rock, where you set down. Your ship waits up above. When you want to leave, type fly.",
    "Bare rock, scorched a little where you landed.",
    "Beyond your ship, the ridge falls away to the valley.",
    "Your ship's door stands open."
   ],
   [
    "terraces_far",
    "terraces|steps|gold|sun terraces",
    "Far off on the left slope, wide steps climb the hill. Every sunlit edge flashes gold.",
    "From up here, you cannot see below them.",
    "The hill rises behind them, darker.",
    "Gold glints in every step, even from here."
   ],
   [
    "domes_far",
    "domes|houses|village|hollow",
    "Round grey domes huddle in the hollow, already in shadow. A low chord drifts up from them on the wind.",
    "The hollow is deep in blue shadow.",
    "The stream runs behind them.",
    "Too far to see inside. You can only hear them."
   ],
   [
    "stream_far",
    "stream|water|river",
    "A thin stream runs down the valley in a channel of fitted stone.",
    "Its bed is fitted stone, even from here.",
    "Beyond it, the frosty slope.",
    "A thin thread of water, flashing now and then."
   ],
   [
    "knoll_far",
    "knoll|hill|pale stone|mist|pit",
    "At the end of the valley stands a small round hill of pale stone, a knoll. It is smooth, not like the cracked rock everywhere else. A column of mist rises at its foot, glowing orange.",
    "At its foot, the mist rises from a round pit.",
    "The valley ends behind it.",
    "From here it looks smooth as an egg."
   ],
   [
    "combs_far",
    "comb|combs|standing stones|slope",
    "Across the stream, the slope is already white with frost. Thin stones stand in rows on it, like the teeth of a comb.",
    "Their shadows are long and white with frost.",
    "The slope climbs on into shadow.",
    "Too far to see the ridges on them."
   ],
   [
    "fog_far",
    "fog|cloud|horizon",
    "A grey bank of fog on the far horizon. The hills beyond it are already dark.",
    "You cannot tell what is under it.",
    "Whatever is behind it is hidden.",
    "It looks thick as wool."
   ],
   [
    "path",
    "path|zigzag|way down",
    "The ground slopes away off the ridge, down into the valley.",
    "Flat purple paving, laid stone by stone.",
    "The ridge drops away out of sight.",
    "Red dust in the cracks, and a little frost."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "Pine Ridge. Cold wind, and a view of the whole valley."
 },
 "ts02": {
  "name": "Sunpine fork",
  "out": 1,
  "floor": [
   [
    0,
    820
   ],
   [
    400,
    700
   ],
   [
    700,
    560
   ],
   [
    1100,
    480
   ],
   [
    1480,
    400
   ],
   [
    1700,
    360
   ],
   [
    1760,
    420
   ],
   [
    1500,
    560
   ],
   [
    2000,
    680
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     90,
     640
    ],
    [
     320,
     640
    ],
    [
     320,
     760
    ],
    [
     90,
     760
    ]
   ]
  ],
  "start": [
   1000,
   820,
   "front"
  ],
  "ways": [
   [
    "toTS03",
    [
     0,
     800,
     90,
     1000
    ],
    "left",
    "ts03"
   ],
   [
    "toTS05",
    [
     1910,
     660,
     2000,
     900
    ],
    "right",
    "ts05"
   ],
   [
    "toTS01",
    [
     1500,
     300,
     1800,
     420
    ],
    "back",
    "ts01"
   ]
  ],
  "things": {
   "grooves": [
    170,
    360,
    270,
    520
   ],
   "sap": [
    260,
    480,
    350,
    720
   ],
   "sunpine": [
    60,
    0,
    330,
    770
   ],
   "posts": [
    620,
    590,
    720,
    740
   ],
   "posts$2": [
    1120,
    590,
    1220,
    720
   ],
   "left_path": [
    100,
    850,
    420,
    990
   ],
   "right_path": [
    1600,
    640,
    1900,
    800
   ]
  },
  "items": [
   [
    "sunpine",
    "sunpine|tree|trunk",
    "A big twisted sunpine. Its bark is scarred with spiral cuts.",
    "Roots, and red dust between them.",
    "The wind, and the slope beyond.",
    "The bark is thick and scarred. Gold shows in the deepest cut."
   ],
   [
    "grooves",
    "grooves|cuts|tapping cuts|spiral",
    "Cuts spiral down the trunk, side by side. Someone made them to let the sap run out. Each groove is as narrow as a small finger.",
    "They lead down to a dribble of gold.",
    "On the far side of the trunk, the grooves go round again.",
    "The grooves all lead down to where the sap gathered."
   ],
   [
    "sap",
    "sap|glowsap|gold|dribble",
    "A dribble of hardened golden sap glows faintly at the bottom of the cuts. It is warm.",
    "The bark under it is stained gold.",
    "Only bark.",
    "Clear gold, like honey gone hard. A small chip of it is loose."
   ],
   [
    "chip",
    "chip|glowsap chip|sap chip",
    "A small chip of hardened glowsap. It glows faintly, and it is warm in your hand.",
    "Its underside is rough where it broke away.",
    "Light shines through its edge.",
    "Light seems to live inside it."
   ],
   [
    "posts",
    "posts|post|stones|markers|signpost",
    "Two short stone posts where the path splits. A carved sun on one face, a carved dome on the other.",
    "Each post is sunk deep in the rock.",
    "Each post looks down one path.",
    "Solid stone, carved by careful hands."
   ],
   [
    "left_path",
    "left|left path|up|gold",
    "To the left, the path climbs towards a glint of gold.",
    "Flat paving, climbing.",
    "It bends out of sight towards the gold.",
    "Its stones are warm where the sun still reaches."
   ],
   [
    "right_path",
    "right|right path|down|shadow",
    "To the right, the path drops into blue shadow. A low hum rises from down there.",
    "Flat paving, going down into shadow.",
    "It drops out of sight towards the hum.",
    "Frost already edges its stones."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "The Sunpine fork. The path splits here."
 },
 "ts03": {
  "name": "Sun Terraces",
  "out": 1,
  "floor": [
   [
    0,
    700
   ],
   [
    400,
    660
   ],
   [
    900,
    630
   ],
   [
    1100,
    630
   ],
   [
    1500,
    610
   ],
   [
    2000,
    640
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     200,
     700
    ],
    [
     480,
     700
    ],
    [
     480,
     800
    ],
    [
     200,
     800
    ]
   ],
   [
    [
     500,
     640
    ],
    [
     800,
     640
    ],
    [
     800,
     720
    ],
    [
     500,
     720
    ]
   ],
   [
    [
     1500,
     690
    ],
    [
     1600,
     690
    ],
    [
     1600,
     740
    ],
    [
     1500,
     740
    ]
   ]
  ],
  "start": [
   1000,
   860,
   "front"
  ],
  "ways": [
   [
    "toTS09",
    [
     0,
     780,
     90,
     990
    ],
    "left",
    "ts09"
   ],
   [
    "toTS02",
    [
     1910,
     760,
     2000,
     990
    ],
    "right",
    "ts02"
   ]
  ],
  "things": {
   "rest_stone": [
    1490,
    670,
    1620,
    740
   ],
   "plaque": [
    790,
    570,
    880,
    640
   ],
   "pivot": [
    1650,
    650,
    1760,
    720
   ],
   "working_cradle": [
    660,
    560,
    780,
    700
   ],
   "rods": [
    300,
    560,
    500,
    680
   ],
   "cradles": [
    180,
    560,
    780,
    820
   ],
   "panels": [
    560,
    430,
    1880,
    600
   ],
   "circles": [
    1150,
    460,
    1880,
    520
   ],
   "gaps": [
    600,
    360,
    900,
    440
   ],
   "terraces": [
    400,
    350,
    1900,
    640
   ],
   "road": [
    0,
    620,
    200,
    780
   ]
  },
  "items": [
   [
    "terraces",
    "terraces|steps|terrace",
    "Wide stone steps climb the hill like a giant's stair. Every step is covered in gold.",
    "Each step is built on the one below, like a stair for giants.",
    "More steps, higher and higher, to the top of the valley.",
    "The steps are packed with panels, edge to edge."
   ],
   [
    "panels",
    "panels|panel|honeycomb|cells",
    "Honeycomb panels of glowsap. The sunlit ones flash so brightly you squint. The shady ones glow amber with the light they stored. You lay a hand on one: warm.",
    "It is set into the stone. Underneath, the stone is warm and dry.",
    "Behind each panel, the step's stone wall, warm to touch.",
    "Six-sided cells of clear gold, full of light."
   ],
   [
    "circles",
    "circle|circles|bare stone|frost-free",
    "Around every glowing panel, a circle of bare stone where frost cannot form.",
    "Dry stone, warm as a hearth.",
    "Beyond each circle, the frost begins again.",
    "Just warm, dry stone."
   ],
   [
    "gaps",
    "gap|gaps|cracked|broken panel",
    "Where a panel cracked or fell out, the gap is dark and full of frost.",
    "Frost, packed hard in the empty socket.",
    "The step's bare stone, cold.",
    "Frost, and a few sharp gold flakes."
   ],
   [
    "cradles",
    "cradles|cradle|bowls|sun cradles",
    "Sun cradles: stone bowls on pivots, each with a thin rod at its edge. All of them face the low sun, the last way anyone turned them.",
    "Each sits on a stone pivot, frozen stiff.",
    "Their long shadows lie behind them on the step.",
    "An empty hollow, just the size of a lantern, with a thin coat of frost."
   ],
   [
    "rods",
    "rod|rods|shadow|shadows",
    "Each cradle has a thin stone rod. Its long shadow falls across the cradle's rim.",
    "Each rod is set into the cradle's edge.",
    "Its shadow stretches far behind it.",
    "Solid stone, thin as a finger."
   ],
   [
    "plaque",
    "plaque|sign|family sign",
    "At the end of the row, a small square plaque with a family sign carved on it.",
    "It stands on a short stone foot.",
    "Frost.",
    "The sign is cut deep, so frost cannot fill it."
   ],
   [
    "pivot",
    "pivot|stand|empty pivot",
    "A stone pivot, with a sun cradle on it.",
    "A round stone foot, polished by turning.",
    "Bare rock, and the edge of the terrace.",
    "Its socket is smooth and dry."
   ],
   [
    "working_cradle",
    "working cradle|cradle|bowl",
    "A sun cradle like the others, but this one moves when you lean on it. It swivels with a low grinding sound.",
    "It turns on its pivot, smooth and worn.",
    "Its shadow swings when it turns.",
    "An empty hollow, the size of a lantern."
   ],
   [
    "rest_stone",
    "rest stone|stone|flat stone",
    "A low, flat rest stone.",
    "It is set into the ground.",
    "Tucked behind it, out of the wind: a lantern, dark and empty.",
    "A shallow dip on top, worn by things set down."
   ],
   [
    "spare_lantern",
    "lantern|spare lantern|portable lantern",
    "A portable lantern: a cage of dark stone ribs filled with honeycomb glowsap, and a braided cord to carry it by.",
    "Its base is flat, made to stand in a cradle.",
    "Its cord is knotted at the back.",
    "Its glowsap is dark. It holds no light now."
   ],
   [
    "stair",
    "stair|stairs|up",
    "A steep stair climbs straight up the terraces. The Oshari carried their empty lanterns up this way.",
    "Each step is worn hollow by small feet.",
    "It climbs on to the top terrace.",
    "Stone steps, worn hollow in the middle."
   ],
   [
    "road",
    "road|pale road|left",
    "A wide pale road curves away round the hill.",
    "Paving, laid flat and even.",
    "It curves away round the hill.",
    "Two long grooves run along it."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "The Sun Terraces. Gold light flashes on every step. Here the Oshari filled their lanterns, before the Long Night came."
 },
 "ts05": {
  "name": "Humming Houses",
  "out": 1,
  "floor": [
   [
    0,
    820
   ],
   [
    300,
    720
   ],
   [
    600,
    560
   ],
   [
    1100,
    540
   ],
   [
    1300,
    560
   ],
   [
    1300,
    760
   ],
   [
    1500,
    800
   ],
   [
    2000,
    820
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     0,
     640
    ],
    [
     420,
     640
    ],
    [
     420,
     780
    ],
    [
     0,
     780
    ]
   ],
   [
    [
     1340,
     560
    ],
    [
     1900,
     560
    ],
    [
     1900,
     790
    ],
    [
     1340,
     790
    ]
   ],
   [
    [
     260,
     520
    ],
    [
     600,
     520
    ],
    [
     600,
     600
    ],
    [
     260,
     600
    ]
   ]
  ],
  "start": [
   900,
   860,
   "front"
  ],
  "ways": [
   [
    "toTS02",
    [
     0,
     800,
     90,
     990
    ],
    "left",
    "ts02"
   ],
   [
    "toTS06",
    [
     700,
     930,
     1300,
     1000
    ],
    "bottom",
    "ts06"
   ]
  ],
  "alt": {
   "flag": "altTS05",
   "dark": "tm_ts05b"
  },
  "things": {
   "red_dust": [
    1440,
    380,
    1540,
    600
   ],
   "cords": [
    1540,
    500,
    1600,
    780
   ],
   "cords$2": [
    160,
    560,
    200,
    740
   ],
   "tags": [
    1560,
    540,
    1620,
    600
   ],
   "doorway": [
    1600,
    520,
    1800,
    780
   ],
   "holes": [
    1400,
    220,
    1940,
    460
   ],
   "silent_dome": [
    1340,
    200,
    1980,
    800
   ],
   "domes": [
    0,
    250,
    620,
    780
   ],
   "domes$2": [
    1040,
    220,
    1440,
    520
   ],
   "stream5": [
    640,
    480,
    1300,
    600
   ]
  },
  "items": [
   [
    "domes",
    "domes|houses|house|dome",
    "Round stone houses with domed roofs. Each one hums its own steady note in the wind. Together they make one long, slow chord.",
    "Each dome sits on a ring of big fitted blocks.",
    "More frost, and the stream.",
    "Dark and cold inside: a low hearth with a flat cooking stone, and a sleeping shelf."
   ],
   [
    "holes",
    "holes|roof holes|roof",
    "Small round holes all over each roof. The wind sings through them.",
    "The holes go right through the roof.",
    "Wind comes out the far side, singing.",
    "Wind, and a low hum."
   ],
   [
    "silent_dome",
    "silent dome|big dome|quiet house|large dome",
    "A large dome that does not sing. Its roof holes are packed with rust-red dust.",
    "Red dust has drifted round its foot.",
    "Its shady side is thick with frost.",
    "Dark and still. A low hearth, a sleeping shelf, and red dust on the floor."
   ],
   [
    "red_dust",
    "red dust|dust|rust",
    "Rust-red dust packed into the holes. You look closely. Some of the grains are moving.",
    "More red dust, packed tight.",
    "The dust fills the holes right through.",
    "The grains crackle, very softly, like a whisper."
   ],
   [
    "doorway",
    "doorway|door|arch|entrance",
    "A round arched doorway, just tall enough for you.",
    "A worn stone sill, hollowed by feet.",
    "Inside, the dark.",
    "A low hearth, with a flat cooking stone over a hollow made for a lantern. The stone is worn smooth in the middle and scratched round the edges."
   ],
   [
    "cords",
    "cord|cords|door cord|rope",
    "A thick braided door cord, as long as an Oshari was tall, knotted all the way down. Small glowsap beads are tied into the knots, some large, some very small.",
    "The ground, and a little frost.",
    "The cord hangs from a stone peg.",
    "Each bead holds a tiny three-fingered print."
   ],
   [
    "tags",
    "tag|tags|clay tag|sign",
    "Clay tags stamped with family signs: a curl, a ladder, three dots, a leaf. They clack together in the wind.",
    "Each tag hangs from the top of its cord.",
    "Only the door frame.",
    "Each sign is pressed into the clay before it was baked."
   ],
   [
    "stream5",
    "stream|channel|water",
    "A thin stream in a channel of fitted stone, iced at its edges.",
    "Pale pebbles on the bottom, very cold.",
    "Beyond it, the frosty slope.",
    "Very cold water, running fast."
   ],
   [
    "fessk",
    "fessk|grains|silt|colony",
    "Rust-red grains, thousands of them, clinging together. Two striped pebbles blink at you.",
    "Grains, and more grains.",
    "The grains reach back into the roof holes.",
    "The grains shift, and crackle. Ssst."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "The Humming Houses, where the Oshari lived. Each round stone house hums its own low note."
 },
 "ts06": {
  "name": "Washing stones",
  "out": 1,
  "floor": [
   [
    0,
    820
   ],
   [
    400,
    720
   ],
   [
    900,
    660
   ],
   [
    1300,
    640
   ],
   [
    1800,
    640
   ],
   [
    2000,
    700
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     280,
     700
    ],
    [
     560,
     700
    ],
    [
     560,
     820
    ],
    [
     280,
     820
    ]
   ]
  ],
  "start": [
   1000,
   860,
   "front"
  ],
  "ways": [
   [
    "toTS10",
    [
     1910,
     760,
     2000,
     990
    ],
    "right",
    "ts10"
   ],
   [
    "toTS05",
    [
     860,
     300,
     1600,
     460
    ],
    "back",
    "ts05"
   ]
  ],
  "things": {
   "near_bowl": [
    280,
    690,
    560,
    830
   ],
   "washing_stones": [
    560,
    600,
    1720,
    700
   ],
   "bushes": [
    80,
    520,
    380,
    640
   ],
   "stream6": [
    0,
    560,
    1400,
    780
   ],
   "domes6": [
    860,
    280,
    1640,
    440
   ]
  },
  "items": [
   [
    "washing_stones",
    "washing stones|stones|stone|bowl|bowls",
    "Flat washing stones line the bank, each worn into a shallow bowl by years of scrubbing.",
    "The bank, and running water.",
    "The stream, sliding past.",
    "A shallow bowl, rubbed smooth."
   ],
   [
    "near_bowl",
    "near bowl|nearest stone",
    "The nearest washing stone. A scrubbing stone still sits in its bowl.",
    "The bank, firm and stony.",
    "The water, very close.",
    "Dry. A little frost."
   ],
   [
    "scrubbing_stone",
    "scrubbing stone|scrubber",
    "A scrubbing stone, with three finger grooves worn into its top.",
    "Smooth and flat, made to rub cloth against.",
    "Its back is rough and plain.",
    "Solid stone, worn thin in the middle."
   ],
   [
    "basket",
    "basket|reed basket",
    "A reed basket, its weave gone stiff and grey. Someone meant to come back and finish the washing.",
    "Its bottom is woven tight, still whole.",
    "Its handle is cracked.",
    "Empty, except for frost."
   ],
   [
    "stream6",
    "stream|water|ice",
    "The stream runs wider here, with thin ice at its edges.",
    "Pale pebbles on the bottom, very cold.",
    "The far bank, and the domes beyond.",
    "Cold, clear water over pale stones."
   ],
   [
    "bushes",
    "bushes|bush|plants",
    "Low bushes, stiff with frost. They crackle when the wind moves them.",
    "Roots in the red dust.",
    "Bare rock.",
    "Twigs, and frost."
   ],
   [
    "domes6",
    "domes|houses",
    "The round houses, back up the hollow. Their chord drifts down to you.",
    "The hollow, in shadow.",
    "The ridge you came down.",
    "Too far to see in. Their chord drifts down to you."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "The Washing stones, down by the stream."
 },
 "ts09": {
  "name": "Lantern Road",
  "out": 1,
  "floor": [
   [
    0,
    620
   ],
   [
    500,
    600
   ],
   [
    1000,
    560
   ],
   [
    1500,
    560
   ],
   [
    2000,
    640
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     300,
     780
    ],
    [
     700,
     780
    ],
    [
     700,
     940
    ],
    [
     300,
     940
    ]
   ],
   [
    [
     1210,
     640
    ],
    [
     1290,
     640
    ],
    [
     1290,
     700
    ],
    [
     1210,
     700
    ]
   ],
   [
    [
     1480,
     680
    ],
    [
     1580,
     680
    ],
    [
     1580,
     760
    ],
    [
     1480,
     760
    ]
   ]
  ],
  "start": [
   1000,
   820,
   "front"
  ],
  "ways": [
   [
    "toTS10",
    [
     0,
     600,
     90,
     800
    ],
    "left",
    "ts10"
   ],
   [
    "toTS03",
    [
     1910,
     640,
     2000,
     880
    ],
    "right",
    "ts03"
   ]
  ],
  "things": {
   "runner": [
    560,
    820,
    720,
    950
   ],
   "hoops": [
    320,
    760,
    640,
    880
   ],
   "sledge": [
    300,
    740,
    720,
    960
   ],
   "rest_stones": [
    1200,
    590,
    1600,
    760
   ],
   "grooves9": [
    600,
    640,
    1700,
    900
   ],
   "road9": [
    0,
    600,
    2000,
    760
   ],
   "side_path": [
    1400,
    880,
    1800,
    990
   ]
  },
  "items": [
   [
    "road9",
    "road|lantern road|paving",
    "A wide pale road. It curves gently round the hill instead of plunging down.",
    "Paving stones, set deep.",
    "It curves on round the shoulder of the hill.",
    "Its stones are worn smooth by sledges."
   ],
   [
    "grooves9",
    "grooves|runner grooves|tracks",
    "Two smooth grooves run side by side, worn into the paving by sledge runners. They lead all the way to the Spiral.",
    "Smooth stone, polished by runners.",
    "They run on, side by side, out of sight.",
    "Smooth, worn by thousands of trips."
   ],
   [
    "rest_stones",
    "rest stones|rest stone|pillar|hollow",
    "Rest stones stand beside the road, each with a lantern-shaped hollow on top.",
    "Each is set deep beside the road.",
    "Frost on their shady side.",
    "An empty, frosted hollow."
   ],
   [
    "sledge",
    "sledge|sled",
    "An old wooden sledge lies on its side in the frost. One runner is cracked. Its rack of lantern hoops is empty.",
    "Frost, and the grooves it slid out of.",
    "Its broken runner sticks out behind.",
    "Empty hoops."
   ],
   [
    "runner",
    "runner|cracked runner",
    "A cracked runner. The sledge could not go on.",
    "The frost under it is undisturbed.",
    "The crack shows on both sides.",
    "The crack runs right through."
   ],
   [
    "hoops",
    "hoops|rack",
    "Round hoops to hold lanterns on the ride. All empty.",
    "Their bottoms are worn by lantern bases.",
    "The sledge's rack, bare wood.",
    "Empty, each just the size of a lantern."
   ],
   [
    "side_path",
    "side path|path",
    "A narrow path goes down to a sheltered spot.",
    "Smaller paving, uneven.",
    "It goes down to a sheltered spot.",
    "Frost lies thinner here."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "The Lantern Road. Two smooth grooves run along it, worn by the sledges that carried full lanterns down to the Night Hall."
 },
 "ts10": {
  "name": "Spiral approach",
  "out": 1,
  "floor": [
   [
    0,
    700
   ],
   [
    500,
    600
   ],
   [
    900,
    560
   ],
   [
    1400,
    560
   ],
   [
    2000,
    620
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     700,
     620
    ],
    [
     1320,
     620
    ],
    [
     1320,
     880
    ],
    [
     700,
     880
    ]
   ]
  ],
  "start": [
   400,
   860,
   "front"
  ],
  "ways": [
   [
    "toTS06",
    [
     0,
     700,
     90,
     900
    ],
    "left",
    "ts06"
   ],
   [
    "toTS09",
    [
     1910,
     700,
     2000,
     920
    ],
    "right",
    "ts09"
   ],
   [
    "toTC01",
    [
     700,
     620,
     1320,
     880
    ],
    "down",
    "tc01"
   ],
   [
    "toTC12",
    [
     870,
     390,
     1000,
     500
    ],
    "outlet",
    "tc12"
   ]
  ],
  "alt": {
   "flag": "altTS10",
   "dark": "tm_ts10x"
  },
  "things": {
   "mouth": [
    1680,
    440,
    1830,
    600
   ],
   "cap_far": [
    1140,
    120,
    1340,
    260
   ],
   "grooves10": [
    560,
    600,
    760,
    700
   ],
   "mist": [
    800,
    560,
    1200,
    640
   ],
   "knoll": [
    640,
    260,
    1640,
    520
   ],
   "channel10": [
    920,
    500,
    1700,
    600
   ]
  },
  "items": [
   [
    "pit",
    "pit|spiral|hole|ramp",
    "A wide round pit opens in the rock. A ramp curls down its wall into the dark. Warm air rises out of it.",
    "The ramp curls down and down into the dark.",
    "The pale knoll rises behind it.",
    "Far down at the bottom: a dark round doorway, and beside it a great round slab, rolled back and waiting."
   ],
   [
    "mist",
    "mist|steam|warm air",
    "Warm mist, glowing orange where the low sun catches it. You lean over the edge, and the warmth touches your face.",
    "Warm air, rising from far below.",
    "The knoll, blurred by mist.",
    "Warm, damp air."
   ],
   [
    "grooves10",
    "grooves|tracks",
    "The same two runner grooves from the road curl down the ramp and vanish below.",
    "They follow the ramp all the way down.",
    "They come from the road behind you.",
    "Polished smooth by sledge runners."
   ],
   [
    "knoll",
    "knoll|hill|pale stone",
    "Pale, smooth stone, rounded like a loaf. Nothing else in the valley looks like it.",
    "Its foot is wet where the mist settles.",
    "The valley ends behind it.",
    "Solid pale stone, smooth as an egg."
   ],
   [
    "steps10",
    "steps|stair",
    "Short steps are cut into the knoll, up to the stone cap on top.",
    "Each step is cut into the knoll itself.",
    "They climb to the top.",
    "Shallow steps, worn in the middle."
   ],
   [
    "cap_far",
    "cap|mushroom|breathing stone",
    "On top of the knoll, a squat stone shape like a mushroom.",
    "It sits right above the pit.",
    "Sky.",
    "Too far up to see into."
   ],
   [
    "outlet",
    "round doorway|doorway|outlet|slab|round stone",
    "A round slab of pale stone, set into the knoll's face. There is no handle on this side.",
    "It sits in a curved groove in the rock.",
    "Only the knoll.",
    "It is shut fast."
   ],
   [
    "channel10",
    "channel|water",
    "The stone channel from the combs runs along the foot of the knoll.",
    "Fitted stone, sloping down.",
    "It runs on into the hill.",
    "Dry, frosted."
   ],
   [
    "mouth",
    "mouth|round mouth|drain",
    "The channel disappears into the hill through a round stone mouth.",
    "The channel slides into it.",
    "The hill.",
    "Dark. Far inside, water drips, and something goes tunk."
   ],
   [
    "ground",
    "ground|rock|plates|stone",
    "Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.",
    "You lift a loose edge with your fingers. Underneath is more rock, and a breath of colder air.",
    "The plates run on and on, the same in every direction.",
    "It is solid rock."
   ],
   [
    "dust",
    "dust|red dust|cracks",
    "Rust-red dust, packed hard into every crack.",
    "Hard rock under the dust.",
    "More cracks, more dust, as far as you can see.",
    "You press a finger into it. It is packed tight, and it crackles, very softly."
   ],
   [
    "frost",
    "frost|ice|white",
    "White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.",
    "Cold rock under a thin white crust.",
    "The shadow it outlines, cold and blue.",
    "A thin crust. It crunches under your fingertip."
   ],
   [
    "sun",
    "sun|sky|sunset",
    "A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.",
    "It is far, far away.",
    "Only sky behind it, going violet.",
    "It is too bright to look into for long."
   ]
  ],
  "intro": "The Spiral approach. A wide pit opens in the rock, and warm mist rises from it."
 },
 "tc01": {
  "name": "Entrance ramp",
  "cave": 1,
  "floor": [
   [
    500,
    450
   ],
   [
    1500,
    450
   ],
   [
    1640,
    560
   ],
   [
    1800,
    800
   ],
   [
    1900,
    990
   ],
   [
    100,
    990
   ],
   [
    200,
    800
   ],
   [
    400,
    560
   ]
  ],
  "blocks": [],
  "start": [
   1000,
   760,
   "front"
  ],
  "ways": [
   [
    "toTC02",
    [
     1620,
     180,
     1860,
     640
    ],
    "right",
    "tc02"
   ]
  ],
  "things": {
   "click_stone": [
    860,
    560,
    1140,
    690
   ],
   "ramp": [
    920,
    180,
    1080,
    420
   ],
   "round_door": [
    800,
    70,
    1200,
    470
   ],
   "slab_groove": [
    140,
    500,
    720,
    820
   ],
   "grooves_c1": [
    1150,
    450,
    1800,
    720
   ],
   "lanterns_c1": [
    380,
    180,
    440,
    280
   ],
   "lanterns_c1$2": [
    640,
    80,
    720,
    170
   ],
   "lanterns_c1$3": [
    1270,
    80,
    1350,
    170
   ],
   "lanterns_c1$4": [
    1560,
    160,
    1620,
    260
   ]
  },
  "items": [
   [
    "round_door",
    "doorway|round doorway|entrance|daylight",
    "A huge round doorway, with the last of the daylight beyond it.",
    "A deep sill, worn by many feet.",
    "The ramp, curling up to the dusk.",
    "The last of the daylight."
   ],
   [
    "slab_groove",
    "groove|slab groove",
    "A deep curved groove in the floor, worn smooth by something heavy rolling.",
    "Smooth stone, deeper at the middle.",
    "It curves round to the doorway.",
    "Smooth stone."
   ],
   [
    "entrance_slab",
    "slab|round slab|great slab|door",
    "A round slab of stone as tall as a house. There is no handle on this side.",
    "It sits in its groove.",
    "Behind it, the ramp, and the dusk.",
    "Stone right through, heavier than a house."
   ],
   [
    "click_stone",
    "stone|flat stone|click|sunk stone",
    "A round flat stone in the floor, sunk a little. It clicked under your foot.",
    "It is set in the floor, a little loose.",
    "Its edge is a thin dark ring.",
    "It goes down a little when you step on it."
   ],
   [
    "grooves_c1",
    "grooves|runner grooves|tracks",
    "The runner grooves from the road run on into the cave.",
    "Polished smooth.",
    "They come down the ramp behind you.",
    "Smooth runner tracks."
   ],
   [
    "ramp",
    "ramp",
    "A wide ramp curls up towards the surface.",
    "Its paving is worn smooth.",
    "It curls up out of sight.",
    "Two runner grooves, side by side."
   ],
   [
    "lanterns_c1",
    "lanterns|niches",
    "Small lanterns sit in little hollows cut high in the walls, glowing dimly.",
    "Their niches are cut deep into the rock.",
    "The back of each niche, blackened a little by old light.",
    "Old glowsap, still holding a little light."
   ],
   [
    "tunk",
    "sound|tunk|noise",
    "Somewhere ahead in the dark, a slow sound repeats: tunk... tunk...",
    "It is only a sound, somewhere ahead in the dark.",
    "It is only a sound, somewhere ahead in the dark.",
    "It is only a sound, somewhere ahead in the dark."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Entrance ramp. The round slab is shut. Somewhere ahead: tunk... tunk..."
 },
 "tc02": {
  "name": "Lantern wall",
  "cave": 1,
  "floor": [
   [
    60,
    800
   ],
   [
    1940,
    800
   ],
   [
    1960,
    990
   ],
   [
    40,
    990
   ]
  ],
  "blocks": [],
  "start": [
   1000,
   900,
   "back"
  ],
  "ways": [
   [
    "toTC01",
    [
     100,
     400,
     360,
     830
    ],
    "left",
    "tc01"
   ],
   [
    "toTC03",
    [
     1580,
     240,
     1940,
     900
    ],
    "right",
    "tc03"
   ],
   [
    "toTC04",
    [
     700,
     930,
     1300,
     1000
    ],
    "bottom",
    "tc04"
   ]
  ],
  "alt": {
   "flag": "altTC02",
   "dark": "tm_tc02b"
  },
  "things": {
   "far_ledge": [
    1800,
    470,
    1870,
    600
   ],
   "curl_lantern": [
    668,
    262,
    724,
    318
   ],
   "plaques2": [
    480,
    24,
    1520,
    92
   ],
   "dips": [
    480,
    720,
    1520,
    800
   ],
   "lanterns": [
    480,
    92,
    1520,
    720
   ],
   "lantern_wall": [
    0,
    0,
    480,
    780
   ],
   "lantern_wall$2": [
    1520,
    0,
    1600,
    780
   ]
  },
  "items": [
   [
    "lantern_wall",
    "wall|lantern wall|honeycomb",
    "The walls of the great round hall rise far above you, honeycombed with thousands of lantern niches in tall columns.",
    "At its foot, the floor is worn into dips.",
    "Solid rock.",
    "Thousands of niches, each holding one lantern."
   ],
   [
    "lanterns",
    "lanterns|lantern",
    "Round glowsap lanterns, one in each niche. Most are dark. Scattered across the wall, a few still glow a soft honey-gold, like the last embers of a fire. Every rim carries a three-fingered print.",
    "Each sits in its niche.",
    "The back of each niche is smooth rock.",
    "Glowsap, dark or faintly gold."
   ],
   [
    "columns",
    "column|columns",
    "The niches are set in tall columns, one column for each family.",
    "Each column starts at a worn dip in the floor.",
    "The hall's curved wall, holding them all.",
    "Lanterns, one above the other, far up."
   ],
   [
    "plaques2",
    "plaque|plaques|sign|family sign",
    "Above each column, a family sign is carved into the rock: a curl, a ladder, three dots, a leaf.",
    "Each sits at the top of its column.",
    "Rock, with tool marks still in it.",
    "Each sign is cut deep and sharp."
   ],
   [
    "dips",
    "dip|dips|worn floor",
    "At the foot of each column, the floor is worn into a shallow dip, where someone knelt again and again to hum.",
    "Solid floor.",
    "The column rises behind it.",
    "Smooth, worn stone."
   ],
   [
    "curl_lantern",
    "small lantern|smallest lantern|curl lantern",
    "One of the smallest lanterns in the curl column, still glowing. Its rim is sharp, hardly worn, and pressed into it is a small three-fingered print.",
    "Its niche is low, within reach of a child.",
    "The niche's smooth back.",
    "Glowsap, glowing a little and steadily."
   ],
   [
    "far_ledge",
    "ledge|far ledge|chasm|big lantern",
    "Across a chasm, a ledge, and on it a huge dark lantern. From here, you cannot reach it.",
    "The chasm, under it.",
    "Steps, going down out of sight.",
    "Too far to see into."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Lantern Wall. Thousands of lantern niches rise above you, in tall columns, one column for each family."
 },
 "tc03": {
  "name": "Shelves and pool",
  "cave": 1,
  "floor": [
   [
    180,
    520
   ],
   [
    1560,
    500
   ],
   [
    1700,
    600
   ],
   [
    1800,
    880
   ],
   [
    1900,
    990
   ],
   [
    100,
    990
   ],
   [
    160,
    800
   ]
  ],
  "blocks": [
   [
    [
     330,
     480
    ],
    [
     700,
     480
    ],
    [
     700,
     640
    ],
    [
     330,
     640
    ]
   ],
   [
    [
     1040,
     580
    ],
    [
     1450,
     580
    ],
    [
     1450,
     760
    ],
    [
     1040,
     760
    ]
   ],
   [
    [
     860,
     680
    ],
    [
     1010,
     680
    ],
    [
     1010,
     780
    ],
    [
     860,
     780
    ]
   ]
  ],
  "start": [
   700,
   860,
   "front"
  ],
  "ways": [
   [
    "toTC02",
    [
     100,
     260,
     320,
     900
    ],
    "left",
    "tc02"
   ],
   [
    "toTC06",
    [
     1620,
     220,
     1900,
     900
    ],
    "right",
    "tc06"
   ]
  ],
  "things": {
   "drip_lip": [
    1340,
    700,
    1420,
    768
   ],
   "bowl_pivot": [
    1330,
    840,
    1440,
    880
   ],
   "gap3": [
    1560,
    690,
    1660,
    790
   ],
   "puddle": [
    1580,
    760,
    1720,
    820
   ],
   "channel3": [
    1440,
    680,
    1840,
    780
   ],
   "spout": [
    940,
    640,
    1060,
    700
   ],
   "basin": [
    850,
    680,
    1010,
    780
   ],
   "pool": [
    1060,
    560,
    1420,
    740
   ],
   "plaques3": [
    640,
    296,
    1450,
    348
   ],
   "plaques3$2": [
    930,
    432,
    1450,
    488
   ],
   "mats": [
    380,
    220,
    1460,
    300
   ],
   "mats$2": [
    400,
    290,
    700,
    500
   ],
   "mats$3": [
    880,
    360,
    1150,
    420
   ],
   "shelves": [
    330,
    240,
    1560,
    500
   ]
  },
  "items": [
   [
    "shelves",
    "shelves|shelf|beds|sleeping shelves",
    "Wide stone shelves ring the pool. The whole village slept here, close to the lanterns' warmth.",
    "Solid stone blocks.",
    "The wall, warm from the lanterns nearby.",
    "Mats, and dust."
   ],
   [
    "mats",
    "mats|mat|reed mats",
    "Worn reed mats with faded stripes, stuck to the stone with age.",
    "Under one mat, in the back corner: a small humming top.",
    "The shelf's back edge.",
    "Woven reed."
   ],
   [
    "plaques3",
    "plaque|sign|family sign",
    "Each family's shelf carries its sign.",
    "Each is set into its shelf's front.",
    "The shelf.",
    "Each sign is cut deep."
   ],
   [
    "humming_top",
    "top|humming top|toy",
    "A small spinning top of stone and glowsap. When it spins, it hums.",
    "Its point is worn smooth from spinning.",
    "A glowsap band runs right round it.",
    "Stone, with a ring of glowsap."
   ],
   [
    "pool",
    "pool|water",
    "A deep pool of stored water, still and dark, full of gold reflections.",
    "Water.",
    "Its far rim, and the shelves.",
    "Deep, clear, very cold."
   ],
   [
    "drip_lip",
    "lip|drip|overflow",
    "Where the pool spills over, water drips slowly from a stone lip.",
    "A stone bowl balanced on a stone point, so it can rock and tip.",
    "The pool.",
    "Wet stone, worn by drips."
   ],
   [
    "bowl_pivot",
    "pivot|bowl|tipping bowl",
    "A stone pivot under the drip, with a stone bowl balanced on it.",
    "It is set in the floor.",
    "The channel leads away.",
    "A smooth socket for the bowl to rock in."
   ],
   [
    "tipping_bowl",
    "tipping bowl|bowl",
    "A stone bowl balanced on a stone point, so it can rock and tip. Water drips in. When it fills, it tips with a tunk, empties into a channel, and swings back.",
    "Its pivot.",
    "The channel.",
    "Water, slowly filling."
   ],
   [
    "channel3",
    "channel|drain",
    "A stone channel runs from the bowl towards the chasm.",
    "Fitted stone.",
    "It runs on towards the chasm.",
    "Water, as far as the gap."
   ],
   [
    "gap3",
    "gap|leak|broken|missing piece",
    "A long piece of the channel is missing. The water spills out here and is lost.",
    "Wet floor.",
    "The channel goes on beyond it, dry.",
    "Wet stone. The water soaks away."
   ],
   [
    "puddle",
    "puddle|wet stone",
    "A puddle spreads from the leak.",
    "Wet stone.",
    "It spreads towards the wall.",
    "Shallow water."
   ],
   [
    "spout",
    "spout|clay spout",
    "A small clay spout runs from the pool to a wash basin. Water trickles along it.",
    "Clay, cracked.",
    "The basin.",
    "A trickle of clear water."
   ],
   [
    "basin",
    "basin|wash basin",
    "A shallow wash basin. A thin trickle runs into it from the little clay spout.",
    "Stone, set in the floor.",
    "The pool.",
    "A little cold water, and a ring of gold glowsap dust round the edge."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Sleeping Shelves, round a still pool. Here the whole village slept through the Long Night. And here is the sound: tunk."
 },
 "tc04": {
  "name": "Sledge bay",
  "cave": 1,
  "floor": [
   [
    300,
    480
   ],
   [
    1600,
    480
   ],
   [
    1700,
    600
   ],
   [
    1880,
    990
   ],
   [
    100,
    990
   ],
   [
    150,
    720
   ]
  ],
  "blocks": [
   [
    [
     100,
     500
    ],
    [
     560,
     500
    ],
    [
     560,
     880
    ],
    [
     100,
     880
    ]
   ],
   [
    [
     420,
     860
    ],
    [
     840,
     860
    ],
    [
     840,
     990
    ],
    [
     420,
     990
    ]
   ],
   [
    [
     1010,
     460
    ],
    [
     1430,
     460
    ],
    [
     1430,
     530
    ],
    [
     1010,
     530
    ]
   ]
  ],
  "start": [
   1100,
   800,
   "front"
  ],
  "ways": [
   [
    "toTC02",
    [
     600,
     100,
     940,
     500
    ],
    "back",
    "tc02"
   ],
   [
    "toTC05",
    [
     1600,
     160,
     1900,
     860
    ],
    "right",
    "tc05"
   ]
  ],
  "things": {
   "pieces": [
    1040,
    260,
    1400,
    480
   ],
   "rack": [
    1010,
    180,
    1430,
    520
   ],
   "spare_sledge": [
    400,
    740,
    840,
    1000
   ],
   "sledges": [
    100,
    330,
    560,
    900
   ],
   "grooves_c4": [
    700,
    500,
    1000,
    800
   ]
  },
  "items": [
   [
    "sledges",
    "sledges|sledge|sleds",
    "Old wooden sledges stand in a row, each with a rack of lantern hoops.",
    "Runners, resting in their grooves.",
    "Their ropes hang from pegs in the wall.",
    "Empty hoops."
   ],
   [
    "spare_sledge",
    "spare sledge|flat sledge|sledge",
    "A spare sledge lies flat on the floor, apart from the others.",
    "In the dark gap under it: a small clay tag, fallen from a runner.",
    "Its hoops lie on the floor.",
    "Its hoops are empty."
   ],
   [
    "runner_tag",
    "tag|runner tag|clay tag",
    "A small clay tag with a hole for a cord. A family sign is stamped on it.",
    "Its back is plain.",
    "Its cord hole is worn round.",
    "Baked clay."
   ],
   [
    "rack",
    "rack|shelves|channel pieces",
    "A stone rack. Spare pieces of stone channel rest on it: a short one, a middle one and a long one.",
    "Its lowest shelf sits on the floor.",
    "A cold wall, with a crack running up it.",
    "Spare pieces of channel, waiting."
   ],
   [
    "pieces",
    "pieces|channel piece|short piece|long piece|middle piece",
    "Spare pieces of stone channel, cool and heavy, worn smooth inside.",
    "Smooth outside, worn inside.",
    "Their ends are cut square.",
    "A U-shaped trough, dry."
   ],
   [
    "grooves_c4",
    "grooves|tracks",
    "Runner grooves lead in across the floor.",
    "Polished stone.",
    "They lead back to the hall.",
    "Smooth runner tracks."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Sledge bay, where the lantern sledges were kept between Long Nights."
 },
 "tc05": {
  "name": "Listening nook",
  "cave": 1,
  "floor": [
   [
    160,
    800
   ],
   [
    1620,
    800
   ],
   [
    1800,
    900
   ],
   [
    1880,
    990
   ],
   [
    100,
    990
   ]
  ],
  "blocks": [
   [
    [
     360,
     760
    ],
    [
     520,
     760
    ],
    [
     520,
     820
    ],
    [
     360,
     820
    ]
   ]
  ],
  "start": [
   1000,
   900,
   "front"
  ],
  "ways": [
   [
    "toTC04",
    [
     100,
     400,
     360,
     830
    ],
    "left",
    "tc04"
   ],
   [
    "toTC06",
    [
     520,
     380,
     860,
     790
    ],
    "back",
    "tc06"
   ],
   [
    "toTC12",
    [
     1600,
     140,
     1940,
     900
    ],
    "right",
    "tc12"
   ]
  ],
  "alt": {
   "flag": "altTC05",
   "dark": "tm_tc05b"
  },
  "things": {
   "chimes": [
    1150,
    220,
    1460,
    500
   ],
   "chasm5": [
    1000,
    500,
    1460,
    740
   ],
   "grille": [
    960,
    80,
    1500,
    760
   ],
   "bench": [
    360,
    700,
    520,
    830
   ]
  },
  "items": [
   [
    "grille",
    "grille|bars|grill",
    "A tall stone grille. Through its bars: the chasm, and the far wall.",
    "Its bars go down into the floor.",
    "The chasm, and cold air rising from it.",
    "The chasm. Cold air rises."
   ],
   [
    "chimes",
    "chimes|chime bars|chime",
    "Long stone chime bars hang beyond the grille. Their sound carries here, high and low.",
    "The chasm falls away beneath them.",
    "The far wall.",
    "Long stone bars, chipped at their ends."
   ],
   [
    "chasm5",
    "chasm|far wall",
    "A dark chasm splits the hall.",
    "Dark.",
    "The far wall.",
    "Cold air, rising."
   ],
   [
    "bench",
    "bench|seat",
    "A low stone bench, worn smooth.",
    "In the dark under the bench: a small clay tile.",
    "The nook's round wall, close and quiet.",
    "Solid stone, worn smooth on top."
   ],
   [
    "practice_tile",
    "tile|practice tile|small tile",
    "A small clay tile, pressed by a small hand.",
    "Its back is rough clay.",
    "Its edges are a little uneven.",
    "Baked clay."
   ],
   [
    "bolted_door",
    "door|round door|stone door",
    "A heavy stone door, shut fast. There is no handle on this side.",
    "A worn stone sill.",
    "Something holds it from the other side.",
    "It is shut."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "A listening nook. Cold air comes through a tall grille."
 },
 "tc06": {
  "name": "Bridge landing",
  "cave": 1,
  "floor": [
   [
    150,
    620
   ],
   [
    700,
    600
   ],
   [
    860,
    600
   ],
   [
    1300,
    590
   ],
   [
    1600,
    590
   ],
   [
    1800,
    650
   ],
   [
    1900,
    900
   ],
   [
    1950,
    990
   ],
   [
    50,
    990
   ],
   [
    150,
    800
   ]
  ],
  "blocks": [
   [
    [
     250,
     920
    ],
    [
     430,
     920
    ],
    [
     430,
     1000
    ],
    [
     250,
     1000
    ]
   ],
   [
    [
     510,
     900
    ],
    [
     690,
     900
    ],
    [
     690,
     1000
    ],
    [
     510,
     1000
    ]
   ]
  ],
  "start": [
   1000,
   820,
   "back"
  ],
  "ways": [
   [
    "toTC03",
    [
     120,
     300,
     380,
     680
    ],
    "left",
    "tc03"
   ],
   [
    "toTC05",
    [
     760,
     930,
     1300,
     1000
    ],
    "bottom",
    "tc05"
   ],
   [
    "gate",
    [
     660,
     290,
     860,
     600
    ],
    "back",
    "tc07"
   ]
  ],
  "things": {
   "ring": [
    240,
    940,
    440,
    1010
   ],
   "lever": [
    260,
    720,
    440,
    940
   ],
   "model": [
    500,
    840,
    700,
    1010
   ],
   "chime": [
    1400,
    340,
    1480,
    500
   ],
   "flap": [
    1300,
    520,
    1420,
    600
   ],
   "wheel": [
    1000,
    490,
    1160,
    610
   ],
   "pillar_steps": [
    880,
    370,
    980,
    470
   ],
   "collars": [
    920,
    150,
    1100,
    240
   ],
   "far_ledge6": [
    1100,
    0,
    1600,
    240
   ],
   "far_arm": [
    1100,
    240,
    1500,
    340
   ],
   "near_arm": [
    860,
    340,
    960,
    600
   ],
   "pillar": [
    920,
    0,
    1100,
    500
   ],
   "stain": [
    400,
    640,
    700,
    780
   ],
   "chasm": [
    1180,
    380,
    1700,
    560
   ]
  },
  "items": [
   [
    "chasm",
    "chasm|drop|edge",
    "A deep chasm splits the hall in two. You cannot see the bottom.",
    "Dark, and far down, a still water wheel.",
    "The far ledge.",
    "Cold air, and darkness."
   ],
   [
    "pillar",
    "pillar|column",
    "A tall stone pillar rises out of the depths. Two long arms turn on collars at its top.",
    "Far down, the water wheel.",
    "The far ledge.",
    "Solid stone, wet near its foot."
   ],
   [
    "collars",
    "collars|collar|notches",
    "Two stone collars, each cut with notches, the upper one and the lower one.",
    "The pillar.",
    "The pillar's far side.",
    "Stone, cut with notches all round."
   ],
   [
    "near_arm",
    "near arm|arm|bridge|upper arm",
    "The near arm rides high. Its end climbs like a stair from this landing up to the pillar.",
    "A long way down into the dark.",
    "The pillar.",
    "Solid stone, worn smooth on top by feet."
   ],
   [
    "far_arm",
    "far arm|lower arm|teeth",
    "The far arm rides low. It reaches the far ledge.",
    "Darkness, and a cold draft rising.",
    "The far ledge.",
    "Solid stone. Its far end is a row of stone teeth."
   ],
   [
    "pillar_steps",
    "steps|pillar steps",
    "Three worn steps on the pillar lead down from one arm to the other.",
    "Nothing but the drop.",
    "The pillar.",
    "Three worn steps."
   ],
   [
    "gate_frame",
    "frame|gate|gateway",
    "A stone gate, taller than you, shut. Its face is polished where hands rested while someone waited.",
    "A stone sill, grooved for the gate.",
    "The bridge arm.",
    "The gate."
   ],
   [
    "gate",
    "gate",
    "A stone gate, shut, its face polished smooth.",
    "Its foot sits in a groove.",
    "The bridge arm.",
    "Heavy stone, polished on one face."
   ],
   [
    "wheel",
    "wheel|water wheel",
    "Far down at the pillar's foot, a water wheel. It is not turning.",
    "Dark water, far down.",
    "The pillar's foot.",
    "Too far down to see clearly."
   ],
   [
    "lever",
    "lever",
    "A stone lever beside the gate. Nothing moves until it is pulled.",
    "Its foot sits in the counting ring.",
    "The gate.",
    "Solid stone, its handle polished by hands."
   ],
   [
    "ring",
    "ring|counting ring|holes|peg",
    "Around the lever runs a counting ring, with one hole for each minute, and a stone marker at the start. In the cave, one tunk of the bowl is one minute.",
    "Floor stone.",
    "The lever.",
    "Small round holes, each worn smooth."
   ],
   [
    "flap",
    "flap|channel end",
    "At the chasm's edge, a stone flap where the channel ends. It is dry.",
    "The drop, where the water would fall.",
    "The channel's end.",
    "Dry stone."
   ],
   [
    "stain",
    "stain|trail|water trail",
    "A dry water stain runs back across the floor, the way the channel came.",
    "Floor stone.",
    "It leads back towards the sleeping shelves.",
    "A pale line, where water used to run."
   ],
   [
    "model",
    "model|table|little bridge|small bridge",
    "On a knee-high stone table, a tiny bridge: two little arms on one little pillar. Its stone is polished by small hands.",
    "A low stone foot, worn by small knees.",
    "The lever.",
    "A tiny bridge, two little arms on one little pillar."
   ],
   [
    "chime",
    "chime|chime stone|high chime",
    "A high chime stone, chipped from countless strikes. It faces the sleeping shelves.",
    "The chime hangs out over the drop.",
    "Its post.",
    "Chipped stone."
   ],
   [
    "far_ledge6",
    "far ledge|ledge|big lantern|grate",
    "On the far ledge: a huge dark lantern, and a grate over a dark opening, breathing cold.",
    "The chasm wall, sheer and dark.",
    "The rock wall.",
    "Too far to see into."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Bridge landing, at the edge of a deep chasm."
 },
 "tc07": {
  "name": "Keeper's ledge",
  "cave": 1,
  "floor": [
   [
    200,
    600
   ],
   [
    1640,
    600
   ],
   [
    1760,
    700
   ],
   [
    1880,
    900
   ],
   [
    1900,
    990
   ],
   [
    100,
    990
   ],
   [
    150,
    800
   ]
  ],
  "blocks": [
   [
    [
     420,
     600
    ],
    [
     560,
     600
    ],
    [
     560,
     660
    ],
    [
     420,
     660
    ]
   ],
   [
    [
     590,
     600
    ],
    [
     790,
     600
    ],
    [
     790,
     670
    ],
    [
     590,
     670
    ]
   ],
   [
    [
     860,
     560
    ],
    [
     1140,
     560
    ],
    [
     1140,
     610
    ],
    [
     860,
     610
    ]
   ]
  ],
  "start": [
   1000,
   880,
   "back"
  ],
  "ways": [
   [
    "toTC06",
    [
     800,
     930,
     1200,
     1000
    ],
    "bottom",
    "tc06"
   ],
   [
    "toTC09",
    [
     1640,
     200,
     1900,
     780
    ],
    "right",
    "tc09"
   ]
  ],
  "alt": {
   "flag": "altTC07",
   "dark": "tm_tc07b"
  },
  "things": {
   "shutter_lever": [
    1840,
    610,
    1910,
    720
   ],
   "panel7": [
    1660,
    200,
    1900,
    300
   ],
   "empty_slot": [
    440,
    286,
    500,
    336
   ],
   "tile_row": [
    500,
    286,
    1560,
    336
   ],
   "hook": [
    1170,
    380,
    1210,
    420
   ],
   "grate7": [
    860,
    170,
    1150,
    450
   ],
   "trough": [
    860,
    500,
    1140,
    600
   ],
   "great_lantern": [
    420,
    370,
    560,
    660
   ],
   "low_step": [
    680,
    590,
    790,
    665
   ],
   "seat": [
    590,
    450,
    780,
    660
   ],
   "stepping": [
    420,
    700,
    780,
    830
   ],
   "groove7": [
    990,
    600,
    1700,
    720
   ]
  },
  "items": [
   [
    "bridge_end",
    "bridge|arm|bridge arm",
    "The far arm of the bridge, locked in place. The way back is open.",
    "Empty air, and far below, the wheel.",
    "The pillar.",
    "Stone, scuffed by many crossings."
   ],
   [
    "steps_down",
    "steps|stair|opening",
    "Steps curve down along the chasm wall, towards a gold glow.",
    "The chasm's edge runs along them.",
    "They curve away out of sight.",
    "Each step is worn in the middle."
   ],
   [
    "grate7",
    "grate|bars|air shaft|shaft",
    "The air shaft breathes cold through a round grate, close enough to touch. Three bars meet in the middle. They are scraped bright in a curve, at just the height of the far arm.",
    "A trough, worn smooth by melted ice.",
    "The air shaft.",
    "A shaft going up into the dark. You have seen this grate before, from above."
   ],
   [
    "trough",
    "trough",
    "A stone trough, worn smooth by melted ice.",
    "Floor stone.",
    "The grate.",
    "A little ice."
   ],
   [
    "hook",
    "hook",
    "A stone hook. A hand scraper hangs on it.",
    "The trough.",
    "A wet patch on the wall, from the shaft.",
    "Stone, worn smooth where a handle hung."
   ],
   [
    "scraper",
    "scraper|hand scraper",
    "A hand scraper: a flat stone blade on a short wooden handle. The keeper used it on any frost that the far bridge arm's stone teeth missed.",
    "Its blade is worn thin.",
    "Its handle is wrapped in cord.",
    "Stone and wood."
   ],
   [
    "great_lantern",
    "great lantern|huge lantern|big lantern|lantern",
    "A huge lantern, as tall as two of you. Dark.",
    "A heavy stone stand.",
    "The keeper's seat.",
    "Dark glowsap, deep as a pond."
   ],
   [
    "seat",
    "seat|keeper's seat|chair",
    "A keeper's seat, worn smooth by long watches.",
    "Its foot is carved from the ledge itself.",
    "The lantern's stand.",
    "Worn into a smooth hollow by sitting."
   ],
   [
    "low_step",
    "low step|step|small step",
    "A low stone step beside the seat, worn smooth. Just the right height for a child to sit on.",
    "It is part of the ledge.",
    "The seat.",
    "Worn smooth on top."
   ],
   [
    "tile_row",
    "tiles|tile row|row|record",
    "Along the wall, clay tiles stamped with family signs record the watches in order. Every family took its turn.",
    "The floor.",
    "Each tile sits snug in its slot in the wall.",
    "Tiles, set side by side, each in its slot."
   ],
   [
    "empty_slot",
    "slot|empty slot|gap",
    "At the end of the row, one slot is empty.",
    "The slot's floor, dusty.",
    "The slot's back is smooth and clean.",
    "Empty. A tile is missing."
   ],
   [
    "face_down_tile",
    "tile|fallen tile|face-down tile",
    "A single clay tile lies face down on the steps.",
    "Its face is pressed against the stone.",
    "The steps.",
    "Baked clay."
   ],
   [
    "groove7",
    "groove|floor groove|draft",
    "A groove in the floor. The cold draft from the shaft slides along it.",
    "Floor stone.",
    "It runs to the low doorway.",
    "A cold draft, sliding along."
   ],
   [
    "low_doorway",
    "doorway|low doorway|door",
    "A low doorway at the end of the ledge, with a shape carved above it: the outline of a jar.",
    "A stone sill.",
    "A long, low, cold room.",
    "The shutter is down. Colder air seeps under it."
   ],
   [
    "panel7",
    "panel|carving|jar",
    "Above the doorway, the outline of a jar is carved into the rock.",
    "The doorway.",
    "The ledge's back wall.",
    "The jar is cut clean and deep."
   ],
   [
    "shutter7",
    "shutter|stone shutter",
    "A heavy stone shutter fills the low doorway.",
    "It sits tight on the sill.",
    "A long, low, cold room.",
    "Heavy stone, cold through."
   ],
   [
    "shutter_lever",
    "lever|shutter lever",
    "A stone lever beside the doorway, its handle worn by many hands.",
    "Its foot is set in the floor.",
    "The doorway's edge.",
    "Solid stone, its handle worn by many hands."
   ],
   [
    "stepping",
    "stepping stones|game|hops|higher steps",
    "Flat stones and higher steps in the floor between the seat and the lantern, worn by small feet. Someone played here.",
    "Floor stone.",
    "The great lantern.",
    "Small worn patches, where feet landed again and again."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Keeper's ledge. Someone sat awake here, through the Long Night, while the village slept."
 },
 "tc09": {
  "name": "Cold Store",
  "cave": 1,
  "floor": [
   [
    200,
    700
   ],
   [
    1650,
    690
   ],
   [
    1800,
    780
   ],
   [
    1900,
    990
   ],
   [
    100,
    990
   ],
   [
    150,
    820
   ]
  ],
  "blocks": [
   [
    [
     430,
     860
    ],
    [
     600,
     860
    ],
    [
     600,
     960
    ],
    [
     430,
     960
    ]
   ]
  ],
  "start": [
   1000,
   860,
   "front"
  ],
  "ways": [
   [
    "toTC07",
    [
     100,
     300,
     360,
     800
    ],
    "left",
    "tc07"
   ],
   [
    "toTC10",
    [
     1640,
     300,
     1880,
     820
    ],
    "right",
    "tc10"
   ],
   [
    "toTC12",
    [
     1260,
     380,
     1420,
     690
    ],
    "back",
    "tc12"
   ]
  ],
  "alt": {
   "flag": "altTC09",
   "dark": "tm_tc09b"
  },
  "things": {
   "socket": [
    1450,
    500,
    1510,
    570
   ],
   "split_jars": [
    600,
    600,
    840,
    690
   ],
   "weight_rack": [
    370,
    490,
    500,
    590
   ],
   "low_step9": [
    580,
    880,
    660,
    950
   ],
   "flaps": [
    200,
    770,
    440,
    860
   ],
   "post": [
    430,
    620,
    560,
    940
   ],
   "jars": [
    600,
    330,
    1180,
    640
   ],
   "store_shelves": [
    580,
    300,
    1220,
    700
   ],
   "mist_edge": [
    1780,
    640,
    1900,
    860
   ]
  },
  "items": [
   [
    "store_shelves",
    "shelves|shelf",
    "Stone shelves run the length of the room, a section for each family.",
    "Frost on the floor.",
    "Frosted wall.",
    "Jars, row after row."
   ],
   [
    "jars",
    "jars|jar|stone jars",
    "Round stone jars with glowsap lids, furred with frost.",
    "The shelf.",
    "More jars.",
    "Under a lid: dried sunpine nuts, still crisp, packed between layers of reed. Another holds flat dark cakes of boiled sap."
   ],
   [
    "nuts",
    "nuts|sunpine nuts|food",
    "Dried sunpine nuts, still crisp.",
    "Reed.",
    "More nuts.",
    "Each nut is crisp and dry."
   ],
   [
    "sap_cake",
    "cake|sap cake",
    "A flat dark cake of boiled-down sap. Sweet, and very hard.",
    "Reed.",
    "More cakes, stacked.",
    "Dark and sticky in the middle."
   ],
   [
    "split_jars",
    "split jars|cracked jars|broken jars",
    "On the lowest shelf, jars split open by cold. The keeper had to keep this room cold, but not too cold.",
    "Frost.",
    "Frost, thick on the back of the shelf.",
    "Frozen, spoiled."
   ],
   [
    "plaques9",
    "plaque|sign|family sign",
    "A family sign marks each section of shelf.",
    "The shelf.",
    "The shelf's end.",
    "Each sign is cut deep."
   ],
   [
    "shutter9",
    "shutter|catch",
    "The shutter, held up by the keeper's catch. The way back stays open.",
    "The doorway.",
    "The ledge, and the chasm.",
    "Solid stone, heavy."
   ],
   [
    "post",
    "post|balance|share balance|bracket",
    "The share balance: a long stone beam on a post, with a wide pan at each end.",
    "Its foot is set in the floor.",
    "The weight rack.",
    "Stone, cold to the touch."
   ],
   [
    "balance",
    "balance|beam|pans|pan",
    "A long stone beam with a wide pan hanging at each end. The pans are wide enough for you to stand in.",
    "Its post.",
    "The weight rack.",
    "Empty pans, worn smooth."
   ],
   [
    "weight_rack",
    "rack|weights|weight rack",
    "A rack of stone weights of different sizes, each marked with notches that show how heavy it is.",
    "The floor.",
    "The frosted wall of the store.",
    "Weights, each in its own hollow."
   ],
   [
    "weight_stones",
    "stones|weight stones|weight|stone",
    "Stone weights, cold and heavy, each marked with notches that show how heavy it is.",
    "Their bottoms are flat.",
    "Their backs are plain.",
    "Heavy stone, all the way through."
   ],
   [
    "low_step9",
    "step|low step",
    "At the end of the balance, a low worn step, the same height as the child's step on the ledge.",
    "It is part of the floor.",
    "The balance.",
    "Worn smooth on top."
   ],
   [
    "flaps",
    "flaps|flap|groove",
    "Two stone flaps in the floor groove by the door. The cold draft spills through them.",
    "The groove, running under the door.",
    "The doorway.",
    "Cold air, pouring in."
   ],
   [
    "frost_door",
    "door|frosted door|latch",
    "A narrow door, frozen shut under thick frost.",
    "A frozen sill.",
    "Frozen fast.",
    "Frost, thick as a blanket."
   ],
   [
    "socket",
    "socket|hole",
    "A round socket is cut into the stone beside the frozen door. Something warm was kept in it once.",
    "Frost.",
    "The frozen door.",
    "Empty, and frosted."
   ],
   [
    "mist_edge",
    "mist|edge|doorway",
    "At the end of the room, cold air pours over an edge and sinks into the dark.",
    "Cold air, sinking.",
    "A great wheel, above a well.",
    "A deep well."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Cold Store. The air is sharp with frost. Here the Oshari kept their food for the Long Night."
 },
 "tc10": {
  "name": "Lift Well",
  "cave": 1,
  "floor": [
   [
    0,
    780
   ],
   [
    560,
    760
   ],
   [
    560,
    950
   ],
   [
    1440,
    950
   ],
   [
    1440,
    760
   ],
   [
    1900,
    790
   ],
   [
    2000,
    990
   ],
   [
    0,
    990
   ]
  ],
  "blocks": [
   [
    [
     1600,
     700
    ],
    [
     1890,
     700
    ],
    [
     1890,
     830
    ],
    [
     1600,
     830
    ]
   ]
  ],
  "start": [
   400,
   880,
   "right"
  ],
  "ways": [
   [
    "toTC09",
    [
     100,
     320,
     300,
     780
    ],
    "left",
    "tc09"
   ]
  ],
  "things": {
   "bench10": [
    1600,
    670,
    1890,
    830
   ],
   "dial": [
    940,
    380,
    1060,
    500
   ],
   "crank": [
    1300,
    500,
    1400,
    580
   ],
   "brake": [
    1300,
    600,
    1400,
    800
   ],
   "side_shaft": [
    500,
    200,
    660,
    800
   ],
   "cords": [
    820,
    400,
    1200,
    880
   ],
   "wheel10": [
    700,
    180,
    1300,
    700
   ],
   "well": [
    700,
    780,
    1300,
    900
   ]
  },
  "items": [
   [
    "well",
    "well|shaft|hole",
    "The floor ends at the rim of a square well. Far below, a few lanterns still glow.",
    "A long way down, a second storeroom.",
    "The wheel.",
    "A long way down, a second storeroom."
   ],
   [
    "wheel10",
    "wheel|great wheel|axle",
    "A great stone wheel turns on an axle above the well, with braided cords running over it.",
    "The well.",
    "The rock wall.",
    "Solid stone, grooved for the cords."
   ],
   [
    "cords",
    "cords|ropes|cord",
    "Thick braided cords. The platform hangs on one side. On the other side hangs a heavy stone bin that balances it.",
    "They run down into the well.",
    "The wheel.",
    "Thick braids, stiff with cold."
   ],
   [
    "dial",
    "dial|needle",
    "A stone needle on the axle leans towards whichever side is heavier.",
    "The axle.",
    "The wheel.",
    "A round stone face behind the needle."
   ],
   [
    "side_shaft",
    "side shaft|bin shaft",
    "A narrow side shaft, right beside you. The heavy bin that balances the platform hangs in it.",
    "A long drop.",
    "The shaft's wall, slick with frost.",
    "The bin, or its cords."
   ],
   [
    "bin",
    "bin|counterweight|box",
    "The heavy bin, a stone box on braided cords. It balances the platform.",
    "Its cords, and the shaft.",
    "The shaft's wall.",
    "Stone, cold and bare."
   ],
   [
    "platform",
    "platform|lift|deck",
    "The lift platform: a square deck of sunpine wood in a stone frame, with notches cut into its frame.",
    "The well.",
    "Its cords.",
    "Sunpine planks, worn smooth."
   ],
   [
    "bench10",
    "bench|seat",
    "A low stone bench by the wall, worn smooth where keepers sat and waited for the lift.",
    "Frost, swept into the corner.",
    "The well room's cold wall.",
    "Solid stone, cold to sit on."
   ],
   [
    "brake",
    "brake|lever|brake lever",
    "A brake lever beside the wheel. It holds everything still.",
    "Its foot is set in the floor.",
    "The wheel.",
    "Stone, its handle polished bright."
   ],
   [
    "crank",
    "crank|handle",
    "A crank on the wheel. It turns only when the two sides weigh exactly the same.",
    "The wheel.",
    "The axle.",
    "Its handle is worn by hands."
   ],
   [
    "below",
    "below|deep store|jars",
    "Far below: another storeroom, larger, with rows and rows of jars.",
    "Darker still.",
    "More shelves.",
    "Too far down to see clearly."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Lift Well. A great wheel hangs over a square well."
 },
 "tc11": {
  "name": "Deep Store",
  "cave": 1,
  "floor": [
   [
    150,
    740
   ],
   [
    1650,
    720
   ],
   [
    1800,
    800
   ],
   [
    1900,
    990
   ],
   [
    100,
    990
   ]
  ],
  "blocks": [
   [
    [
     1380,
     640
    ],
    [
     1660,
     640
    ],
    [
     1660,
     760
    ],
    [
     1380,
     760
    ]
   ],
   [
    [
     1640,
     690
    ],
    [
     1900,
     690
    ],
    [
     1900,
     840
    ],
    [
     1640,
     840
    ]
   ],
   [
    [
     1560,
     780
    ],
    [
     1720,
     780
    ],
    [
     1720,
     880
    ],
    [
     1560,
     880
    ]
   ]
  ],
  "start": [
   1000,
   820,
   "front"
  ],
  "ways": [],
  "things": {
   "holder": [
    1550,
    770,
    1730,
    890
   ],
   "exchange_shelf": [
    1640,
    670,
    1900,
    800
   ],
   "heap": [
    1380,
    520,
    1660,
    760
   ],
   "landing11": [
    880,
    180,
    1180,
    730
   ],
   "deep_shelves": [
    180,
    150,
    500,
    780
   ],
   "deep_shelves$2": [
    580,
    320,
    860,
    690
   ],
   "deep_shelves$3": [
    1200,
    320,
    1500,
    690
   ],
   "lanterns11": [
    10,
    380,
    80,
    470
   ],
   "lanterns11$2": [
    1600,
    400,
    1700,
    480
   ]
  },
  "items": [
   [
    "deep_shelves",
    "shelves|jars",
    "Rows and rows of jars. Most of the Long Night's food was kept down here, where the coldest air settles.",
    "Frost.",
    "The coldest rock in the whole cave.",
    "Nuts and sap cakes, frozen hard."
   ],
   [
    "landing11",
    "landing|lift|cords",
    "The lift's landing. The cords rise far above you into the dark.",
    "The bottom of the well.",
    "The cords.",
    "The well rises far above."
   ],
   [
    "heap",
    "heap|old stones|pile",
    "A heap of old weight stones, left by keepers who rode up with jars. They are frozen together, and to the floor.",
    "Frozen fast.",
    "A corner, thick with frost.",
    "Frost between the stones."
   ],
   [
    "exchange_shelf",
    "shelf|exchange shelf|low shelf",
    "A low stone shelf, long like a bench, beside the heap.",
    "The floor.",
    "The store's back wall.",
    "Bare stone."
   ],
   [
    "holder",
    "holder|cradle|insert holder",
    "A small holder shaped like a cradle. A short round plug of stone rests in it.",
    "The floor.",
    "The shelf.",
    "A short round plug of stone."
   ],
   [
    "insert",
    "insert|warming insert|plug",
    "A short round plug of stone with a glowsap core. It is warm, and notches are cut into its side.",
    "Its base is flat.",
    "Its far side is the same.",
    "A glowsap core, warm."
   ],
   [
    "lanterns11",
    "lanterns|lantern",
    "A few small lanterns, still glowing.",
    "Their niches.",
    "The back of each niche, warm.",
    "Old glowsap, still holding a little light."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "The Deep Store, where the coldest air settles. Rows and rows of jars."
 },
 "tc12": {
  "name": "Service passage",
  "cave": 1,
  "floor": [
   [
    180,
    700
   ],
   [
    1650,
    700
   ],
   [
    1800,
    800
   ],
   [
    1900,
    990
   ],
   [
    100,
    990
   ],
   [
    160,
    800
   ]
  ],
  "blocks": [],
  "start": [
   1000,
   860,
   "back"
  ],
  "ways": [
   [
    "toTC09",
    [
     700,
     930,
     1300,
     1000
    ],
    "bottom",
    "tc09"
   ],
   [
    "toTC05",
    [
     100,
     300,
     380,
     780
    ],
    "left",
    "tc05"
   ],
   [
    "hatch",
    [
     840,
     260,
     1160,
     680
    ],
    "back",
    "ts10"
   ]
  ],
  "alt": {
   "flag": "altTC12",
   "dark": "tm_tc12b"
  },
  "things": {
   "hatch_opening": [
    880,
    250,
    1120,
    320
   ],
   "bar": [
    110,
    560,
    400,
    650
   ],
   "locker": [
    1640,
    380,
    1760,
    800
   ],
   "stair12": [
    840,
    320,
    1160,
    680
   ]
  },
  "items": [
   [
    "stair12",
    "stair|steps|up",
    "A steep stair climbs towards a line of daylight.",
    "It is cut from the rock itself.",
    "The passage, sloping down.",
    "Steep steps, worn in the middle."
   ],
   [
    "hatch_opening",
    "opening|hatch|daylight|outlet",
    "A round hatch at the top of the stair, with a thin line of daylight round its edge.",
    "The stair.",
    "The dusk, and the pale knoll.",
    "The dusk, and the pale knoll."
   ],
   [
    "barred_door",
    "door|heavy door|side door",
    "A heavy stone door, barred shut from this side.",
    "A worn sill.",
    "A nook, perhaps. Cold air seeps through.",
    "It is shut."
   ],
   [
    "bar",
    "bar|bolt|hooks",
    "A thick stone bar rests across the door in two stone hooks.",
    "The hooks.",
    "The door.",
    "Solid stone, heavy."
   ],
   [
    "locker",
    "locker|cupboard",
    "A tall, narrow stone locker, frosted shut.",
    "Frost.",
    "The passage wall.",
    "Frost has sealed its door."
   ],
   [
    "walls",
    "wall|walls|rock|stone",
    "Purple-grey stone, carved smooth where hands worked it, rough higher up.",
    "The floor meets it in a worn curve.",
    "Solid rock, and more rock.",
    "Solid rock, cool under your palm."
   ],
   [
    "floor",
    "floor|ground",
    "Smooth, worn stone. Many feet walked here, for a very long time.",
    "Solid rock.",
    "Dust, swept into the corners long ago.",
    "Stone right down, as far as anyone ever dug."
   ],
   [
    "glow",
    "glow|glowsap|light",
    "Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.",
    "It is set deep into the rock.",
    "Rock, warmed a little by it.",
    "Clear gold, like hardened honey. Light seems to live inside it."
   ]
  ],
  "intro": "A narrow service passage. A stair climbs towards a line of daylight."
 }
};
