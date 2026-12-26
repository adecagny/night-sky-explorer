# Night sky explorer

A phone web app about the solar system and the night sky, in English and French.

- **Sky** – 2,500 real stars, all 88 constellations, the Moon and planets for any time and place. Drag, pinch, tap, search.
- **Worlds** – live orbit map, turning globes, both Voyager probes, expert facts, your jump height and age on each world.
- **Quiz** – 35 questions in three levels, plus a "name that constellation" game drawn from the real star data.
- **Missions** – what to look for tonight with eyes, binoculars or a small telescope, and a logbook.

## Run it

It has no build step. Serve the folder with any web server, for example `python3 -m http.server`, and open the address shown.

GPS and "Point phone" need the page opened directly over **HTTPS** (GitHub Pages works, for example). When the page is embedded in another page, both buttons hide and a city list is used.

## Files

| Path | What it holds |
|---|---|
| `js/content.js` | Every text, as `[English, French]` pairs: facts, quiz questions, missions, cities |
| `js/core.js` | Saving, time and place, shared helpers |
| `js/sky.js`, `worlds.js`, `quiz.js`, `missions.js` | One file per tab |
| `tools/build_data.py` | Rebuilds `data/sky.json` from its sources |

To add a quiz question, add a line to `Q` in `js/content.js`. The first answer is the right one.

## Accuracy

Sun, Moon, planet and star positions were compared with PyEphem at four dates and two places: the largest difference was about 0.01°. Rise and set times agreed within 30 seconds, for a flat horizon. The hills on the horizon are a drawing. The two Voyager markers show approximate directions. The globes are drawings, not photos. Moon counts date from December 2026.

Progress is saved only in the browser (`localStorage`). Nothing is sent anywhere, though the fonts load from Google Fonts.

See `THIRD_PARTY.md` for data and library licences.
