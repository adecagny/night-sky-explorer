# Night sky explorer

A phone web app about the solar system and the night sky, in English and French.

- **Sky** – 2,500 real stars, all 88 constellations, the Moon and planets for any time and place. Drag, pinch, tap, search. Optional constellation pictures.
- **Worlds** – live orbit map, turning globes, a date picker (1900–2100), the real paths of both Voyager probes, expert facts, your jump height and age on each world.
- **Quiz** – four topics (planets and moons, deep space, exploration, constellations), three levels each. 108 written questions, plus constellation rounds made from the real star data.
- **Missions** – what to look for tonight with eyes, binoculars or a small telescope, a logbook, a sky calendar calculated for the chosen place, and a to-scale view through a 114/500 telescope (25 mm and 9 mm eyepieces, 2x Barlow).

## Run it

It has no build step. Serve the folder with any web server, for example `python3 -m http.server`, and open the address shown.

GPS and "Point phone" need the page opened directly over **HTTPS** (GitHub Pages works, for example). When the page is embedded in another page, both buttons hide and a city list is used.

## Files

| Path | What it holds |
|---|---|
| `js/content.js` | Every text, as `[English, French]` pairs: facts, missions, cities |
| `js/questions.js` | The quiz questions, by topic and level |
| `js/core.js` | Saving, time and place, shared helpers |
| `js/sky.js`, `worlds.js`, `quiz.js`, `missions.js` | One file per tab |
| `js/stories.js`, `photos.js` | Constellation stories and photo captions |
| `js/explore.js` | Deep sky objects by type and space missions, with their facts |
| `js/scope.js`, `calendar.js` | Telescope view and sky calendar |
| `js/camp-content.js`, `camp-questions.js` | Five trainings: lessons, missions outside and 60 exam questions |
| `js/labs.js`, `camp.js` | The 20 activities and the training pages |
| `js/voyager.js` | Voyager flight paths, made by `tools/build_voyager.js` |
| `data/art.json` | Constellation pictures, made by `tools/build_art.py` |
| `tools/build_data.py` | Rebuilds `data/sky.json` from its sources |

When you change a file in `js` or `app.css`, raise the `?v=` number in `index.html` so browsers fetch the new one.

To add a quiz question, add a line to its topic in `js/questions.js`. The first answer is the right one.

## Accuracy

Sun, Moon, planet and star positions were compared with PyEphem at four dates and two places: the largest difference was about 0.01°. Rise and set times agreed within 30 seconds, for a flat horizon. The hills on the horizon are a drawing. The Voyager paths are computed from the planet visit dates and NASA/JPL Horizons positions, and stay within about 0.03 AU of Horizons at the 22 dates compared. In the Sky tab, the two Voyager markers show approximate directions. The globes are drawings, not photos. Moon counts date from December 2026.

Progress is saved only in the browser (`localStorage`). Nothing is sent anywhere, though the fonts load from Google Fonts.

See `THIRD_PARTY.md` for data and library licences.
