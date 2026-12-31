# Month 3 (Jan 12 - Feb 11, 2027): play-along Reels

- `src/` three.js scenes (race, doors, press, town) and `texts.js`; all copy lives in `src/specs.js` and `src/texts.js`.
- Build: `npm i && bash b.sh`. Mascot images: `python3 render.py av`. Test frame: `python3 render.py still race1 0,5`.
- Video: `python3 render.py video race1`, then sound: `python3 audio.py race1` -> `final/race1.mp4`.
- Carousels and Stories: `python3 cards.py`. Captions and dates: `python3 plan.py` -> `calendar.json`.
- The daily scheduled tasks read `month3/calendar.json` on main. Edit a caption there and the post uses it.
