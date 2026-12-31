# Blood Domain

A life game in the world of Jujutsu Kaisen, for the phone and the browser. A free fan project, not connected with the creators or publishers.

**Play:** https://tikupingi-png.github.io/Blood-Domain/

## What’s in it

- Sorcerer or curse user, ten clans, twelve techniques, three rolls, and a beginning of your own for every clan
- Childhood from 2003 on, a year at a time, with the awakening of your technique
- June to November 2018, week by week: jobs, training, people
- Fights turn by turn, with Black Flash and a domain expansion for every technique (the animations are placeholders)
- A skill tree with Curse Points
- Four events in which time stands still: The Night in Sendai, Seat F7, The Black Curtain, and Shibuya, one night in six parts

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
| `js/art.js` | pictures as SVG |
| `js/domains.js` | domain expansions: `BD.DOMAINS[technique] = function (canvas, done)`, and the awakening: `BD.AWAKENING = function (canvas, done, {tech, rare, six})` |
| `js/faces.js` | drawn faces and the scenery, both from Shindai |
| `js/ui.js` | the screens, and `BD.BLACKFLASH = function (canvas, done)` |

Test: `node tools/test.js 100` plays a hundred lives. `node tools/test.js 100 1 sloppy` plays them badly and shows how hard the fights are.

When something’s uploaded, raise the number behind `?v=` in `index.html`, so that phones don’t mix old and new files.

What’s been decided is in `docs/decisions.md`. The fonts are under the Open Font License, see `fonts/`. The kanji are a selection from Yuji Boku: a new character in a text needs a new selection.
