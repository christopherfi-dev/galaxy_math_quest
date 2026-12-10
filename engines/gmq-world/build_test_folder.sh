#!/bin/sh
# Builds the zip Marc uploads to a TEST folder of his site: engines/gmq-world/GMQ_Server_Test_Folder.zip
# It holds the server, the Commander's Desk, the steps, and the game as play.html.
# The game is the class link's copy (docs/index.html) unless another file is named:  sh engines/gmq-world/build_test_folder.sh prototypes/kis_station_sketch.html
# It never holds api/config.php or a data folder. Run it from the repository's top folder.
set -e
GAME="${1:-docs/index.html}"
OUT="engines/gmq-world/GMQ_Server_Test_Folder.zip"
TMP="$(mktemp -d)"; DIR="$TMP/gmq-test"
mkdir -p "$DIR/api/constraints" "$DIR/tools"
cp engines/gmq-world/server/index.html engines/gmq-world/server/teacher.html engines/gmq-world/server/cards-test.html "$DIR/"
cp engines/gmq-world/server/api/gmq-world-api.php engines/gmq-world/server/api/gmq-world-cards.php engines/gmq-world/server/api/gmq-world-cardlist.php engines/gmq-world/server/api/gmq-world-shipnames.php engines/gmq-world/server/api/gmq-world-count.php engines/gmq-world/server/api/gmq-world-live.php engines/gmq-world/server/api/gmq-world-near.php engines/gmq-world/server/api/shipnames.json engines/gmq-world/server/api/config.sample.php "$DIR/api/"
# the battle thread's card list, and its battle piece (GMQBattleOwn), copied as they are
cp docs/battle/cards.json "$DIR/api/cards.json"
sh engines/gmq-world/battle_piece.sh docs/battle/own.html > "$DIR/battle-piece.js"
cp engines/gmq-world/constraints/gmq-world.txt "$DIR/api/constraints/"
cp engines/gmq-world/server/tools/set-teacher-password.php "$DIR/tools/"
cp engines/gmq-world/READ_ME_FIRST.md "$DIR/"
cp "$GAME" "$DIR/play.html"
# [0.4.5.1] the class link's server line (<meta name="gmq-api" ...>) names the live server: never in the zip. Taken out wherever it is, with the line break before it.
perl -0pi -e 's/\n?<meta name="gmq-api"[^>]*>//g' "$DIR/play.html"
# the painted rooms (Tally Station, version 113 on): the pictures the game names, in rooms/img/ next to play.html
mkdir -p "$DIR/rooms/img"; python3 -I engines/gmq-world/room_pictures.py "$GAME" | while read -r f; do cp "docs/rooms/img/$f" "$DIR/rooms/img/"; done
VER="$(grep -o 'id="t_ver">[^<]*' "$DIR/play.html" | sed 's/.*>//')"
sed -i "s|<!--GAMEVER-->[^<]*<!--/GAMEVER-->|<!--GAMEVER-->$VER, copied on $(date +%Y-%m-%d)<!--/GAMEVER-->|" "$DIR/index.html"
if [ -e "$DIR/api/config.php" ] || [ -e "$DIR/api/data" ]; then echo "STOP: a settings file or saved games would be in the zip"; exit 1; fi
if grep -rIl '<meta name="gmq-api"' "$DIR" >/dev/null 2>&1; then echo "STOP: a server line (gmq-api) would be in the zip"; exit 1; fi      # [0.4.5.1] checked by its pattern only; the line itself is never printed
rm -f "$OUT"; (cd "$TMP" && zip -q -r -X gmq-test.zip gmq-test); mv "$TMP/gmq-test.zip" "$OUT"; rm -rf "$TMP"
echo "Built $OUT with the game: $VER"
echo "sha256: $(sha256sum "$OUT" | cut -d' ' -f1)   (the fingerprint Marc compares after downloading it)"
unzip -l "$OUT" | grep -v "rooms/img/." ; echo "rooms/img: $(unzip -l "$OUT" | grep -c "rooms/img/.") pictures"
