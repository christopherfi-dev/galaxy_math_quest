# Tally art inventory • 17 December 2026

The first 30 supplied images are stored as web-ready copies in [docs/rooms/img/tally](../../docs/rooms/img/tally). The original files stay in Drive. Three of these images are six-pose sheets. The other 27 are finished views. The game makes no Drive requests.

## Crew

| Original name | Game file | Placement |
|---|---|---|
| ava .jpeg | ada-poses.webp | Commander Ada, matching the second person in the photo |
| Teo.jpeg | teo-poses.webp | Pilot Teo |
| Ravi.jpeg | ravi-poses.webp | Ravi at the radio |
| picture frame.jpeg | crew-photo.webp | Left frame in the Entry Hall, tap to enlarge |
| crew cards game scene.jpeg | common-room-crew.webp | Walkable Common Room after the rescue |
| crew playing cards.jpeg | rescue-08-one-more-game.webp | Card table close-up |

The character sheets retain their original 2048-pixel square layout. Read the top row as front, left and right. The bottom row is back, talking and playing cards. The browser removes magenta on a temporary canvas when displaying a pose. The seated and speaking poses are in use. The four standing directions are available for future encounters. The standing views are not a walking animation.

## Telescope

The original archive contains eight series with A, B and C frames. Keep each authored view intact. The game switches exposures without adding another digital zoom. Full image shows the corners outside the circular eyepiece. The first three wide views also appear on the course selection screen. Blue planet remains the third choice.

| Direction | Wide | Close | Extreme close-up |
|---|---|---|---|
| Star field | [sky-01-stars-A.webp](../../docs/rooms/img/tally/sky-01-stars-A.webp) | [sky-01-stars-B.webp](../../docs/rooms/img/tally/sky-01-stars-B.webp) | [sky-01-stars-C.webp](../../docs/rooms/img/tally/sky-01-stars-C.webp) |
| Grey moon | [sky-02-moon-A.webp](../../docs/rooms/img/tally/sky-02-moon-A.webp) | [sky-02-moon-B.webp](../../docs/rooms/img/tally/sky-02-moon-B.webp) | [sky-02-moon-C.webp](../../docs/rooms/img/tally/sky-02-moon-C.webp) |
| Nourish | [sky-03-nourish-A.webp](../../docs/rooms/img/tally/sky-03-nourish-A.webp) | [sky-03-nourish-B.webp](../../docs/rooms/img/tally/sky-03-nourish-B.webp) | [sky-03-nourish-C.webp](../../docs/rooms/img/tally/sky-03-nourish-C.webp) |
| Spiral galaxy | [sky-04-spiral-A.webp](../../docs/rooms/img/tally/sky-04-spiral-A.webp) | [sky-04-spiral-B.webp](../../docs/rooms/img/tally/sky-04-spiral-B.webp) | [sky-04-spiral-C.webp](../../docs/rooms/img/tally/sky-04-spiral-C.webp) |
| Cloud of dust | [sky-05-nebula-A.webp](../../docs/rooms/img/tally/sky-05-nebula-A.webp) | [sky-05-nebula-B.webp](../../docs/rooms/img/tally/sky-05-nebula-B.webp) | [sky-05-nebula-C.webp](../../docs/rooms/img/tally/sky-05-nebula-C.webp) |
| Galaxy pair | [sky-06-pair-A.webp](../../docs/rooms/img/tally/sky-06-pair-A.webp) | [sky-06-pair-B.webp](../../docs/rooms/img/tally/sky-06-pair-B.webp) | [sky-06-pair-C.webp](../../docs/rooms/img/tally/sky-06-pair-C.webp) |
| Deep field | [sky-07-deep-field-A.webp](../../docs/rooms/img/tally/sky-07-deep-field-A.webp) | [sky-07-deep-field-B.webp](../../docs/rooms/img/tally/sky-07-deep-field-B.webp) | [sky-07-deep-field-C.webp](../../docs/rooms/img/tally/sky-07-deep-field-C.webp) |
| Icy moon | [sky-08-ice-A.webp](../../docs/rooms/img/tally/sky-08-ice-A.webp) | [sky-08-ice-B.webp](../../docs/rooms/img/tally/sky-08-ice-B.webp) | [sky-08-ice-C.webp](../../docs/rooms/img/tally/sky-08-ice-C.webp) |

## Rescue and crew memories

The second batch came from 14 supplied images. Three loose JPEGs show the checks, launch and welcome box respectively in the original, (1) and (2) files. The ZIP holds the other eleven sources. The supplied originals remain unchanged. These filenames are relative to `docs/rooms/img/tally/`.

| Source | Game file | Where to see it |
|---|---|---|
| 01 | rescue-01-checks.jpg | Course set |
| 02 | rescue-02-launch.jpg | Engines off outside the hangar |
| 03 | rescue-03-landing.jpg | Landing on Nourish |
| 04 | rescue-04-welcome-box.jpg | The selected food stays hidden in the painting |
| 05 | rescue-05-return-flight.jpg | Second supply crate |
| 06 | rescue-06-home.jpg | Look for the amber light on the wall above the screen |
| 07 | rescue-07-engine-core.jpg | Cadet ship upgrade |
| 08 | nok-on-call.jpg | Live or recorded card challenge |
| 09 | welcome-crate.png, station-handbook.png | Docking Bay. The book leaves the lid when collected |
| 09 | food-packs.png | Food Storage until sorting is complete |
| 09 | crew-shuttle.png | The Hangar log identifies the missing ship. Its bay stays empty |
| 10–14 | memory-01-oranges.jpg, memory-02-bike.jpg, memory-03-radio.jpg, memory-04-dinner.jpg, memory-05-notebook.jpg | Common Room bike |

The film pictures are stills. The landing and welcome box have separate images, as do the outward and return flights. The flight record still controls all choices and rewards.

## Verification

Run the art check described in [the handoff](README.md). It uses a synthetic save and blocks external requests. The test checks all 18 pose regions, button clearance, post-rescue room switching, the two Entry Hall frames, all 24 telescope files, wraparound, zoom limits and the course answer. Real-device iPad verification remains open.

Run `story-art.py` as shown in the handoff. It loads all 17 second-batch files in two tablet layouts, replays all seven scenes with a saved crew, checks the card and log state, steps through the bike films, tests both call labels and checks book and food visibility. The script sets room and quest state directly. It does not simulate independent discovery.
