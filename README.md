# Cookino

A free online cooking game in pixel art. Play it at **https://jayjrc.github.io/Cookino/**

`main` is the live website. Anything that lands on `main` is online a minute or two later.

## How to make a change

1. Edit the parts in `source/`, or `themes.js`. **Do not edit `index.html` by hand**: it is made from the parts, and the next build would undo your change.
2. Join the parts: `python3 source/build.py` (Python 3, nothing to install)
3. Try it: `python3 -m http.server`, then open http://localhost:8000
4. Commit the parts **and** the new `index.html` together. Work on a branch and open a pull request, so `main` always works.

`python3 source/build.py --check` tells you if `index.html` and the parts still match.

## What is where

| File | What it holds |
| --- | --- |
| `themes.js` | The three countries: dishes, steps, drinks, colors, guests. Not made by the build, edit it directly |
| `source/page/` | The page: menus, buttons, windows and their styles |
| `source/code/01` | Rules and balance of the Normal mode. "Balance: change the numbers here" is the place for points and times |
| `source/code/02` | Restaurant mode, and what a room shares with everyone |
| `source/code/03, 04, 07, 11, 12` | Pictures: kitchen, farm, food, light, guests, finale |
| `source/code/05, 06` | Rooms, keys, walking |
| `source/code/08, 09, 10` | Minigames: farming, fishing and every cooking step |
| `source/code/13, 14, 15` | The guide, practice, stations and teamwork |
| `source/code/13a`, `source/page/04a` | Normal mode: table cards, station bar with the Q key, menu button, trash can |
| `source/code/16` | NPC chefs |
| `source/code/17` | Menus, settings, room codes, restart |
| `source/code/18, 19, 20` | Adventure: places, rules, screen |
| `source/code/21` | Village and upgrades |
| `source/code/22, 23, 23c` | Feast: shared rules, shared screen and Korea, start card and end card |
| `source/code/22a, 23a` | Feast in the Philippines: rules, screen |
| `source/code/22b, 23b` | Feast in Japan, the train station: rules, screen |
| `source/code/25, 25a, 26, 26a` | Feast: pictures, minigames, the packing game |
| `source/spare` | Old Feast places, not used by the game |
| `source/code/24, 27` | Home screen |
| `source/code/28` | Starts the game and connects online rooms |
| `net.js` | The online connection. No need to change it |
| `*.mp3`, `cover.png`, `icon.png` | Sounds, music and pictures. Keep them in the main folder, next to `index.html` |
| `licenses.txt` | Licenses |

All code parts are joined into one script, so a name made in one part works in the others, and the order of the numbers matters. Parts 24 to 27 are one piece cut in four: they only work together.

## Good to know

- One screen for everyone: the game is always horizontal and shrinks to fit the window.
- In a room, the host's game decides everything and the others follow. If you change what is shared (`pack` and `unpack` in part 02), everyone needs the new version to play together.
- Everything is drawn by code. Please do not copy pictures, names or logos from other games, shops or brands.
