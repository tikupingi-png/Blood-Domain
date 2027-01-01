# Blood Domain

A life game in the world of Jujutsu Kaisen, for the phone and the browser. A free fan project, not connected with the creators or publishers.

**Play:** https://tikupingi-png.github.io/Blood-Domain/

## What’s in it

- Sorcerer or curse user, ten clans, twelve techniques, three rolls, and a beginning of your own for every clan
- Childhood from 2003 on, a year at a time, with the awakening of your technique
- June to November 2018, week by week: jobs, training, people
- Fights turn by turn, with Black Flash and a domain expansion for every technique (the animations are placeholders)
- A skill tree with Curse Points
- Every big moment from 2006 to Christmas Eve 2018 as an event in which time stands still. In most of them there are more places than moments, so you choose, and the rest happens without you
- What you save or lose comes back later, and there’s a list of what’s different because of you
- Twelve relatives from the series, if you spend a roll on it and are lucky

- A map of Japan with 1,000 tiles in all 47 prefectures: missions, curses, clan land, people, schools, colonies and your own traces. Near is free, far costs a train ticket or the whole week

## How it’s built

Plain JavaScript, no build step. Open `index.html` through any web server.

| File | What’s in it |
| --- | --- |
| `js/data.js` | clans, techniques, skill tree, curses |
| `js/core.js` | rolls, saves, weeks, the script language of the stories |
| `js/fight.js` | the fights, without a screen |
| `js/childhood.js` | birth to fifteen, the awakenings, Mio |
| `js/story.js` | the beginnings, jobs, people, Sendai |
| `js/september.js` | July to October 2018: the exam, the cinema, the Goodwill Event |
| `js/shibuya.js` | the night of 31 October and the morning after |
| `js/events.js` | the other frozen moments: childhood, July, October, November, Shinjuku, New Year |
| `js/family.js` | relatives, and their scenes |
| `js/japan.js` | the 1,000 tiles, made by `docs/map/make.py` and `docs/map/pack.py` |
| `js/map.js` | the map without a screen: places, distances, trains, fog, nests, clan land |
| `js/colonies.js` | the eight players in the colonies, points, your own rule, and what the map says about places |
| `js/legends.js` | the legends of the prefectures: eleven so far, and the six curses among them |
| `js/nights.js` | what you find when you go out at night: fourteen stories, four new curses |
| `img/curses` | the finished pictures of the curses |
| `tools/horror.js`, `tools/bake.js` | what a curse really looks like (flesh, mouths, eyes, too many arms, on top of the shapes in `js/art.js`), and the script that paints them into `img/curses` |
| `js/view.js` | the colourful pictures at the top: Six Eyes, Hollow Purple, Ten Shadows and so on |
| `js/mapui.js` | the map on the screen. Movement (trains, fog) can be added as `BD.MAPFX = function (ctx, view, now)` in a file of its own |
| `js/art.js` | pictures as SVG |
| `js/domains.js` | domain expansions: `BD.DOMAINS[technique] = function (canvas, done)`, and the awakening: `BD.AWAKENING = function (canvas, done, {tech, rare, six})` |
| `js/faces.js` | drawn faces and the scenery, both from Shindai |
| `js/ui.js` | the screens, and `BD.BLACKFLASH = function (canvas, done)` |

Test: `node tools/test.js 100` plays a hundred lives. `node tools/test.js 100 1 sloppy` plays them badly and shows how hard the fights are.

When something’s uploaded, raise the number behind `?v=` in `index.html`, so that phones don’t mix old and new files.

The outline of Japan is from jpn-atlas (BSD-3-Clause, Dan Henri, see `docs/map/LICENSE-jpn-atlas.txt`), made from the Global Map Japan of the Geospatial Information Authority of Japan.

What’s been decided is in `docs/decisions.md`. The fonts are under the Open Font License, see `fonts/`. The kanji are a selection from Yuji Boku: a new character in a text needs a new selection.
