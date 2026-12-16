# Curation notes: Media

Notes for maintainers. This file is not part of the published dataset (it is not listed in
`manifest.json`); the visitor-facing overview is `README.md`.

## Rights

Media must carry a real licence (owner decision, 2026-10-27). All three images are public domain, as
recorded on Wikimedia Commons; each image's `manifest.json` entry carries `license`, `licenseUrl` and
`licenseNote`. The about-cards and `README.md` are EFS-authored and CC0.

| Image | Commons page | Licence note |
|---|---|---|
| `voyager-golden-record-cover.jpg` | https://commons.wikimedia.org/wiki/File:The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg | Public domain. Commons tags it {{PD-USGov-NASA}}: a NASA work, not subject to copyright in the United States. |
| `pale-blue-dot.png` | https://commons.wikimedia.org/wiki/File:Pale_Blue_Dot.png | Public domain. Commons tags it {{PD-USGov-NASA}}: a NASA work, not subject to copyright in the United States. |
| `ethereum-icon-purple.svg` | https://commons.wikimedia.org/wiki/File:Ethereum-icon-purple.svg | Public domain. Commons tags it {{PD-textlogo}}: it consists only of simple geometric shapes, which are not eligible for copyright. |

**Trademark.** Commons also tags the Ethereum icon {{trademark}}. The file is free of copyright, but the
Ethereum logo may be protected as a trademark, which limits some uses independently of copyright.

## Files

All three were retrieved from Wikimedia Commons on 2026-11-12 (`retrievedFrom` and `retrievedAt` in the
manifest).

- `voyager-golden-record-cover.jpg`: JPEG, 1920 × 1920 px, 767,819 bytes. NASA image GPN-2000-001978. This
  is the 1920-pixel rendition that Wikimedia Commons generates from the original upload (2215 × 2215 px,
  about 4 MB). It is the same public-domain image at a smaller size:
  https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg/1920px-The_Sounds_of_Earth_Record_Cover_-_GPN-2000-001978.jpg
- `pale-blue-dot.png`: PNG, 453 × 614 px, 538,822 bytes, identical to the Wikimedia Commons original. NASA
  catalog entry: https://photojournal.jpl.nasa.gov/catalog/PIA00452 (PIA00452).
- `ethereum-icon-purple.svg`: SVG, 820 bytes, identical to the Wikimedia Commons original; plain shapes, no
  scripts or external references.

## Reader pass (2026-12-15)

Before v1 was archived, the reader's text was cleared of provenance; everything removed is recorded above.

- **About-cards:** the **File**, **Source**, **NASA catalog entry**, **Licence** and **Trademark** lines were
  removed, with the Voyager rendition paragraph, "(NASA image GPN-2000-001978)" from the Voyager creator
  line, and the icon card's closing sentence "Because SVG is plain text, the whole 820-byte file can be read
  as source as well as drawn as an image."
- **README:** each image now links to its file and about-card. Removed: "stored on EFS", "the logo of the
  network these files are stored on", the paragraph saying each card gives date, creator, source and
  licence and that all three are public domain as recorded on Wikimedia Commons (with the three Commons
  links above), and "The Ethereum logo may be a trademark even though the file itself is free of
  copyright."
- **Manifest:** the icon's `description` no longer carries the licence and trademark note (it stays in
  `licenseNote`); card and README descriptions no longer promise source and licence.
