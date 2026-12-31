# Blood Domain

A life game in the world of Jujutsu Kaisen, for the phone and the browser. A free fan project, not connected with the creators or publishers.

**Play:** https://tikupingi-png.github.io/Blood-Domain/

## What’s in the first version

- Sorcerer or curse user, ten clans, twelve techniques, three rolls, and a beginning of your own for every clan
- June to August 2018, week by week: jobs, training, people
- Fights turn by turn, with Black Flash and a domain expansion for every technique (the animations are placeholders)
- A skill tree with Curse Points
- The first event in which time stands still: The Night in Sendai

## How it’s built

Plain JavaScript, no build step. Open `index.html` through any web server.

| File | What’s in it |
| --- | --- |
| `js/data.js` | clans, techniques, skill tree, curses |
| `js/core.js` | rolls, saves, weeks, the script language of the stories |
| `js/fight.js` | the fights, without a screen |
| `js/story.js` | all texts |
| `js/art.js` | pictures as SVG |
| `js/domains.js` | domain expansions: `BD.DOMAINS[technique] = function (canvas, done)` |
| `js/ui.js` | the screens, and `BD.BLACKFLASH = function (canvas, done)` |

Test: `node tools/test.js 100` plays a hundred lives. `node tools/test.js 100 1 sloppy` plays them badly and shows how hard the fights are.

What’s been decided is in `docs/decisions.md`. The fonts are under the Open Font License, see `fonts/`. The kanji are a selection from Yuji Boku: a new character in a text needs a new selection.
