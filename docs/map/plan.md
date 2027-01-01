# The map of Japan: 1,000 tiles

Asked for by the player on 1 January: a map of Japan with 1,000 tiles, in the game, with missions, curses, clan territory and everything else marked on it. Status: **plan, nothing built yet.** Picture: `plan.jpg`. 

## The look
- **Like Shindai's map, not pixels** (the player, 1 January). The same kind of canvas: irregular tiles on parchment, a golden coast, golden borders between the regions, kanji, round clan crests, a dark sea. Move with a finger, zoom with two, tap a tile and a sheet comes up from below.
- The engine is taken over from Shindai's `src/gmap.js` (drawing, moving, zooming, finding the tile under a finger). Only reading there: Shindai itself isn't changed.

## The tiles
- Exactly 1,000 pieces of land. Japan's real coast, all 47 prefectures with their real borders, eight regions. Okinawa is in a frame.
- **Smaller tiles where the story happens:** Tokyo has 44, Kyoto 30, Miyagi 26. So Tokyo needs no map of its own, you just zoom in.
- Draft of the tiles: `tiles.json`, made with `make.py`. Outline: jpn-atlas (BSD-3-Clause), from the Global Map Japan of the Geospatial Information Authority. Both get a line in the credits.

## What's marked on it (layers, each can be switched off)
| Layer | What you see |
|---|---|
| Missions | this week's jobs, each in a fixed place |
| Only for you | your own quests, in gold |
| Story events | the frozen moments, with the weeks that are left |
| Curses | nests with a grade. Left alone, they get stronger and spread to the next tile |
| Clan territory | nine areas in the clan's colour, with its crest. In your own you're helped; in somebody else's you're asked what you want there |
| People | where your friends and your teacher are this week |
| Places | schools, shops, hospitals, stations |
| Colonies | the walls of the Culling Game, from November |
| Your traces | where you won, where you lost somebody, where you grew up |

Never more than about twelve signs at once: from far away they're gathered into a number.

## How it plays
- **It replaces the list on the week screen.** The list stays as a button, for anybody who finds that quicker.
- **Distance matters.** Near is free. Far costs one of the two things you've got time for, unless there's a station on the line.
- **You grow into it.** As a child you see your home and the tiles round it. The rest is fog, until you go there or somebody tells you.
- **It changes.** Shibuya goes dark after 31 October, a clan's area loses its colour when the clan falls, nests you've cleared stay clear.
- **Getō's technique:** you see on the map where the curses are that you haven't caught, and go there.

## What the tiles hold (target)
| Tiles | |
|---|---|
| about 40 | towns with a shop, a station, or people |
| about 40 | the quests that exist already, each in its place |
| 47 | one legend for every prefecture: a curse of its own, and a short quest |
| 10 | colonies |
| about 100 | nests that come and go |
| the rest | country: weather, finds, short meetings, and the way there |

## Order

**In the game since 1 January:** points 1 and 2, and from 3 the places of the curses (they get one step worse every third week, up to three) and the hunt on the map. Still missing: curses that spread to the tiles next door, and everything from point 4 on apart from the colonies, Tokyo without trains and the fallen Zenin.

1. **The map itself:** Shindai's engine with Japan's tiles, moving and zooming, home, fog, schools, shops, stations. Existing quests and jobs get their place. Old saves get a home that fits their clan.
2. **Layers:** missions, own quests, story events, people, clan territory.
3. **Curses on the map:** nests that grow, hunting for Getō's technique.
4. **The story changes the map:** Shibuya, the fall of a clan, the colonies.
5. **47 legends,** a few at a time.

Steps 1 and 2 are published together. Each later step is published by itself.

## Who does what
- **Claude:** map, saves, time, quests, balance, tests.
- **Codex:** only movement, in one new file `js/mapfx.js`: the train, fog lifting, a nest spreading, the colony walls going up. Starts after step 2, when the map stands still. The game has to work without that file.

## Has to be checked first
- Canon places. Certain from the notes: Tokyo and Kyoto schools, Shibuya, Sendai. **Not confirmed:** the full list of the ten colonies, and where the clans' estates are. Found: ten colonies, none in Hokkaido.
- The clan areas in the picture are a proposal of ours.
- It has to run smoothly on an older phone, and a sign has to be big enough for a thumb (44 pixels).
