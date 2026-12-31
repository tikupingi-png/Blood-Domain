# Blood Domain artwork review

The two screen designs are proposals for the same 390 × 844 phone. The animation prototypes run on `codex/look`. The screens and story content on the main branch stay as they are until review.

## Pick a direction

**[A · Redline](redline.png)** uses a sunset over Tokyo, ink panels, a sharp typeface and slashed red controls. The enemy's next move sits just below its portrait. I recommend A for the contrast between the action, its effect and its cost.

**[B · Votive](votive.png)** sets a hanging paper seal in front of a woven circle. The same cord becomes the path between skills. Warm gold marks the next action.

| 390 × 844 | Main screen | Fight | Skill tree |
| --- | --- | --- | --- |
| A · Redline | [Main](redline-life.png) | [Fight](redline-fight.png) | [Tree](redline-skills.png) |
| B · Votive | [Main](votive-life.png) | [Fight](votive-fight.png) | [Tree](votive-skills.png) |

Ren Kamo, The Empty Classroom and the Desk Eater illustrate the layouts. The numbers use example stats and base move values. CE means cursed energy and CP means Curse Points. Each screen shows a separate moment. Neither proposal adds a quest or changes the combat rules.

## Watch the effects

[Watch or download the silent MP4](https://raw.githubusercontent.com/tikupingi-png/Blood-Domain/codex/look/docs/preview/domains.mp4) · [Four stills](domains.jpg) · [Frame sequence](frames.jpg)

![The collapsing star field, the shadow pack, the fractured moon and Black Flash](domains.jpg)

| Start | Technique | Full length | Action |
| --- | --- | ---: | --- |
| 0:00 | Unlimited Void · Limitless | 5.35 s | Starlight bends around a growing void that swallows the view. |
| 0:05.37 | Chimera Shadow Garden · Ten Shadows | 5.25 s | Water floods the gate. Eyes break the surface and a pack lunges through it. |
| 0:10.63 | Time Cell Moon Palace · Projection Sorcery | 5.55 s | A shutter closes over the moon and the palace splits into 24 pieces moving out of sync. |
| 0:16.20 | Black Flash | 1.02 s | A foreshortened punch sends red-edged black lightning across the screen. |

The art is drawn in Canvas 2D. The game loads no video or preview assets. The MP4 contains bright flashes and camera movement. The stills can be viewed separately.

## Playback on the review branch

- The game calls `BD.DOMAINS.limitless`, `BD.DOMAINS.shadows`, `BD.DOMAINS.projection` or `BD.BLACKFLASH` with `(canvas, done)`. The other nine effects retain the existing fallback art.
- A successful timing-ring input invokes Black Flash. Its renderer is registered after the current UI installs its temporary version. All combat and save handling stays in the existing game.
- The overlay owns touch skips. The renderer observes `canvas.stop` to avoid a second turn. Escape also works. Standalone previews accept a tap directly.
- A fight allows one domain. Each technique plays in full on first cast, then cuts to a 1.32 s impact in subsequent fights of the same loaded life. Reloading or beginning a new life restores the full version. A weak reference to the current life holds this viewing history in memory.
- Reduced motion shows one still for 540 ms per domain or 190 ms for Black Flash. In normal playback, slow frames reduce drawing resolution and particle count without extending the turn.

## Preview checks

Run from the repository root. The browser checks use Playwright and Chromium on a 390 × 844 touch viewport. Set `CHROMIUM` to the browser executable if needed. These are offline tools only. Physical phone performance still needs a device check.

```sh
node tools/test.js
node docs/preview/source/film.cjs test
node docs/preview/source/combat.cjs
```

For a playable check, use a test life with one of these domains learned and enough cursed energy. Cast in a patrol and tap after the scene begins. Check that the turn resolves once. In the next patrol let the short cut finish. Reload to see the full version, then enable reduced motion and repeat. Catch the strike timing ring to see Black Flash.

To regenerate the files, boards and stills also require ImageMagick. Video export requires FFmpeg with libx264.

```sh
node docs/preview/source/render-boards.cjs
node docs/preview/source/film.cjs stills
node docs/preview/source/film.cjs video
```
