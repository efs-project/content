# EFS v2 sample content: strategy

The sample content is most visitors' first look at EFS. This page says who it's for, what it should
do in the first minute, which shelves earn a place, and how it stays fresh. The catalog in this repo
is the one source; v2 packs are generated from it at a pinned commit.

## Who it's for

- **Guests from a talk, a post or a link**, mostly without a wallet, often on a phone. They give it
  about a minute.
- **The Humanode community**, who come back for the library and its polls.
- **Builders** deciding whether EFS is worth building on. They judge by whether things open fast and
  look finished.

## The first minute

A visitor should land on a clean front page, open one thing, and have it work at once:

1. **A game** that runs on a phone: Tiny Yurts, Pong or Dante.
2. **A famous text**, readable in full: A Cypherpunk's Manifesto, b-money, the Declaration of the
   Independence of Cyberspace.
3. **A landmark paper**: the Bitcoin whitepaper, nine pages, opening at once on desktop.
4. **A picture worth looking at**: Pale Blue Dot.

Everything they can reach in that minute must open cleanly in today's client. Nothing broken,
nothing that needs a file type the client can't show yet, no placeholder text.

## Rules for every file

- A file talks about its subject. The client explains EFS; the content never does.
- Quality over count. A short shelf of excellent files beats a long one with weak entries.
- Only what v2 shows well: Markdown, images, audio, video, single-file HTML and PDF (desktop
  first, then phones). Keep PDFs small where a smaller official edition exists; a 19 MB book is a
  poor first click on a phone.
- No counts or file lists in a page unless they match what's live on that chain. Every correction
  is a paid edit.
- Root samples are links to files on their shelves, not copies.

## Shelves

| Shelf | Status | Next |
|---|---|---|
| `/cypherpunk` | Live: front page and nine full texts. | Keep. It's the strongest reading shelf. Add the three books as PDFs (*The Praxeology of Privacy*, *21 Lessons*, *Farewell to Westphalia*), the largest last. Add only full texts, never link-only records. |
| `/games` | Live: four games. | Add a few per round, best first: Pong (now playable against the computer, by touch too), then Sokoban and Snake. Several classics carry trademarked names (Breakout, Frogger, Bomberman and others), so weigh those before publishing them. |
| `/humanode` | Live: library and polls. | The community's shelf. Keep it current through its polls; refresh cards when projects change. |
| `/media` | Only Pale Blue Dot, at the root. | A small gallery on IPFS: Pale Blue Dot, the Voyager Golden Record cover, then calm Humanode art from the local gallery. |
| `/history` | Not on v2. | Optional. Ethereum's story suits a builder audience more than this one. Revisit if the audience shifts. |
| `/whitepapers` | Not on v2. | Back in play once PDFs open. Start with a short set that reads well on a desktop: Bitcoin, Ethereum and the Yellow Paper, each with its card; then the rest of the papers that have a real PDF, a few per round. Cards without a paper (Litecoin, Dogecoin) come last. |
| `/standards` | Not on v2. | Drop for v2. |

## Keeping it fresh

- **A small drop each month**, two to four files, chosen by a poll on the site ("What should we add
  next?"). It uses what v2 already does well, and every drop has an audience before it ships.
- **Rotate the root's three samples** with links (about 500 test HMND each) rather than new files.
- **Dates worth marking**: the Bitcoin whitepaper (October 31), the Cypherpunk's Manifesto (March 9),
  Ethereum's launch (July 30). A themed drop costs the same as any other.
- **Games stay current**: check each game against its upstream source before a drop, and record the
  upstream hash of any game we adapt.

## Ideas not used yet

- **A "Start here" list**: one curated collection across shelves, so a visitor can follow a path
  instead of browsing.
- **Community picks as a second lens**: the same shelves through another curator's eyes, switched on
  by the visitor. It shows lenses without explaining them.
- **A time capsule shelf**: files contributed by people at a talk or event, kept as they were.
- **Audio**: the 1860 phonautogram of "Au clair de la lune", the oldest known recording of a human
  voice, once the restoration's terms are clear.
- **From cypherpunks to Humanode**: a single timeline page linking the texts that led to Bitcoin,
  Ethereum and Humanode.

## Cost and process

- Each file on IPFS costs about 1,750 test HMND, an edit about 1,260 to 1,670, a link about 500
  (December 2026 figures). A monthly drop of four files and three root links is about 8,500.
- **Change a file:** edit the catalog here and review it by pull request. The importer in client-v2
  reads a pinned commit and builds the pack. Pack changes go to the client dev as a branch.
- **Publish:** James approves every spend. Pin requests go through the PM's shared list. Fix text
  before it's published; afterwards every fix is a paid edit.
