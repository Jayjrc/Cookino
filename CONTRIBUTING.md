# How to change Cookino

`main` is the live website. Anything that lands on `main` is online a minute or two later.

## Make a change

1. Edit the parts in `source/`, or `themes.js`. **Do not edit `index.html` by hand.** It is made from the parts, and the next build would undo your change.
2. Join the parts: `python3 source/build.py` (Python 3, nothing to install).
3. Try it: `python3 -m http.server`, then open http://localhost:8000
4. Commit the parts **and** the new `index.html` together. Work on a branch and open a pull request, so `main` always works.

`python3 source/build.py --check` tells you if `index.html` and the parts still match.

## Where things are

| Place | What it holds |
| --- | --- |
| `index.html` | The game. Made by the build |
| `themes.js` | The three countries: dishes, steps, drinks, colors, guests. Edit it directly |
| `source/` | The parts of the game, and `build.py` that joins them |
| `music/` | Songs: three for the menu, each country, and each moment of a round |
| `sfx/` | Short sounds |
| `images/` | The icon, the picture for shared links, and the screenshots in the README |
| `lib/` | `net.js`, the online connection, and its license. No need to change it |

## The parts in `source/code`

| Folder | What it holds |
| --- | --- |
| `core/` | 01 rules and balance ("Balance: change the numbers here"), 02 Restaurant mode and what a room shares, 05 rooms and keys, 06 walking, 16 NPC chefs, 17 menus and settings, 17a full screen, 27a click and tap, 28 start |
| `normal/` | 12 guests and finale, 13 guide and orders, 13a table cards, 14 practice, 15 stations and teamwork |
| `adventure/` | 18 places, 19 rules, 20 screen, 21 village and upgrades |
| `feast/` | 22 and 23 rules and screen for all, and Korea. 22a and 23a Philippines. 22b and 23b Japan. 23c start and end card. 25 pictures, 26 minigames |
| `minigames/` | 08 farm and fishing, 09 hands-on jobs, 10 cooking steps and sound, 10a the farm by hand and the light for all mini games, 10b the feast by hand, 27b new food drawings |
| `pictures/` | 03 kitchen, 04 farm, 07 food, 11 drawing and light |
| `home/` | 24 and 27 home screen |

`source/page/` holds the page itself: menus, buttons, windows and their styles.

## Good to know

- All code parts are joined into one script, in the order of their **numbers**. The folders are only there to find things. A new file needs a number that no other file has.
- A name made in one part works in the others. Parts 24 to 27 are one piece cut up: they only work together.
- Keep the folder names `music`, `sfx`, `images` and `lib`. The game looks for its files there. Upload whole folders with git: dragging files onto the GitHub page can lose them.
- One screen for everyone: the game is always horizontal and shrinks to fit the window.
- In a room, the host's game decides everything and the others follow. If you change what is shared (`pack` and `unpack` in part 02), everyone needs the new version to play together.
- Everything is drawn by code. Please do not copy pictures, names or logos from other games, shops or brands.
