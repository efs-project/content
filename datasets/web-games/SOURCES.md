# Sources

Where the parts of a built game file come from, when a game is more than one upstream file. Not published;
the published files carry their own notices.

## Lunatic Fringe (`lunatic-fringe.html`)

- **Code.** [jackinloadup/lunatic-fringe](https://github.com/jackinloadup/lunatic-fringe) at commit
  `088445dac8df8b1343c6578237768e72c2902568` (version 4.0), by James Carnley, Lucas Riutzel, schwal10 and
  other contributors, under the GNU Affero General Public License, version 3 or later. The AGPL covers the code
  only.
- **Build.** `scripts/build-lunatic-fringe.mjs` in this repo turns that commit into the one file, byte for byte
  reproducibly. The built file keeps the upstream licence notice at the top and the full AGPL text at the end, and
  it names the commit and this script, so the corresponding source can be found from the file itself.
- **Sprites** (27 PNG files in upstream `images/`; the build uses 26). They show the ships, enemies, bases and
  power-ups of the original Lunatic Fringe, the 1991 game from Berkeley Systems' After Dark. Upstream added them
  between 2013 and 2023. Upstream doesn't say how they were made, and their rights aren't recorded.
- **Sounds** (25 Ogg and MP3 files in upstream `audio/`). They match the original game's sound effects; a
  comment in the code points to a recording of the original for one of them. Upstream added them between 2013
  and 2022 and doesn't record their origin or rights.
- **Fonts.** `EspySansRevivedNine-Bold.ttf` and `digital-dream.regular.ttf`, added upstream in 2024 to match the
  original's lettering. Upstream includes no licence file for either.
