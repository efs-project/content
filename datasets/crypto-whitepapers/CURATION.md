# Curation notes: Crypto Whitepapers

Notes for maintainers. This file is not part of the published dataset (it is not listed in
`manifest.json`); the visitor-facing overview is `README.md`.

## Structure

- One markdown **About** card per project, plus the paper itself where one exists and can be hosted.
- Files stay flat beside `manifest.json`. Categories are tags, not folders, so one paper can carry several
  (`proof-of-stake`, `privacy`, `defi`, `ethereum`, ...). Tags are lowercase and hyphenated.
- Every manifest entry has `path`, `name` (same as `path`), `contentType`, `title`, `description`, `tags`
  and `source`. Papers carry `author`/`authors`, `year` and an `aboutCard` pointer; cards carry
  `author: "EFS contributors"`, `workAuthor` and `originalYear` where known.
- Paper titles are the papers' own titles; card titles are "About: <Project>".
- Published files must be self-contained: only absolute `https://` links, because the EFS explorer renders
  relative links as dead text and relative images as placeholders.

## Sources

Until 2026-12-15 each card carried **Canonical source** and **File in this folder** lines recording where
the hosted copy came from and whether it is byte-identical to that source. They were moved here, verbatim,
in the reader pass (see below). Where a project no longer hosts its paper (CryptoNote, the Matic
litepaper), the archive copy used is named.

| Card | Canonical source | File in this folder |
|---|---|---|
| `bitcoin.md` | https://bitcoin.org/bitcoin.pdf | `bitcoin.pdf` (9 pages; byte-identical to the bitcoin.org copy) |
| `ethereum.md` | https://ethereum.org/en/whitepaper/ | `ethereum-whitepaper-2014.pdf` (the PDF edition published by ethereum.org; byte-identical to https://ethereum.org/content/whitepaper/whitepaper-pdf/Ethereum_Whitepaper_-_Buterin_2014.pdf) |
| `yellowpaper.md` | https://ethereum.github.io/yellowpaper/paper.pdf (built from https://github.com/ethereum/yellowpaper) | `yellowpaper.pdf` (byte-identical to the ethereum.github.io copy; built from commit [`efc5f9a`](https://github.com/ethereum/yellowpaper/commit/efc5f9a1f356cba376c978eedb63cb0363c2aa85)) |
| `solana.md` | https://solana.com/solana-whitepaper.pdf | `solana.pdf` (byte-identical to the solana.com copy) |
| `xrp-ripple.md` | https://ripple.com/files/ripple_consensus_whitepaper.pdf | `ripple-consensus-whitepaper.pdf` (8 pages; byte-identical to the ripple.com copy) |
| `cardano.md` | https://eprint.iacr.org/2016/889 | `ouroboros.pdf` (the ePrint revision of 20 July 2019) |
| `polkadot.md` | https://github.com/w3f/polkadot-white-paper (Web3 Foundation) | `polkadot.pdf` (a December 2016 build of Draft 1; the Web3 Foundation's current copy has minor later edits, such as renumbered references) |
| `avalanche.md` | https://arxiv.org/abs/1906.08936 (consensus paper); https://assets.website-files.com/5d80307810123f5ffbb34d6e/6008d7bbf8b10d1eb01e7e16_Avalanche%20Platform%20Whitepaper.pdf (platform paper, as published by Ava Labs) | `avalanche-consensus.pdf` (arXiv v2, byte-identical) and `avalanche-platform.pdf` (byte-identical to the Ava Labs copy) |
| `cosmos.md` | https://github.com/cosmos/cosmos/blob/master/WHITEPAPER.md | `cosmos-whitepaper.md` (the full text, identical to `WHITEPAPER.md` in the Cosmos repository, where the whitepaper is published as Markdown) |
| `algorand.md` | https://eprint.iacr.org/2017/454 | `algorand.pdf` (the ePrint revision of 24 September 2017) |
| `tezos.md` | https://tezos.com/position-paper.pdf and https://tezos.com/whitepaper.pdf | `tezos-position-paper.pdf` and `tezos-whitepaper.pdf` (both byte-identical to the tezos.com copies) |
| `polygon.md` | https://github.com/maticnetwork/whitepaper (whitepaper); https://www.allcryptowhitepapers.com/wp-content/uploads/2019/04/matic-litepaper.pdf (litepaper; a third-party archive, as the project no longer hosts it) | `matic-whitepaper.md` (whitepaper full text from the repository's `README.md`, with formatting cleaned up) and `matic-litepaper.pdf` (byte-identical to the archive copy above) |
| `chainlink.md` | https://research.chain.link/whitepaper-v1.pdf | `chainlink-whitepaper-v1.pdf` (byte-identical to the research.chain.link copy) |
| `uniswap.md` | https://app.uniswap.org/whitepaper.pdf (v2); https://app.uniswap.org/whitepaper-v3.pdf (v3) | `uniswap-v2-core.pdf` and `uniswap-v3-core.pdf` (both byte-identical to the uniswap.org copies) |
| `filecoin.md` | https://research.protocol.ai/publications/filecoin-a-decentralized-storage-network/ | `filecoin.pdf` (36 pages; same text as the Protocol Labs copy, in a recompressed PDF) |
| `monero.md` | originally https://cryptonote.org/whitepaper.pdf (site now offline; archived at https://web.archive.org/web/2020/https://cryptonote.org/whitepaper.pdf). Monero's annotated copy: https://www.getmonero.org/resources/research-lab/pubs/whitepaper_annotated.pdf | `cryptonote.pdf` (byte-identical to the archived cryptonote.org copy) |
| `zcash.md` | http://zerocash-project.org/paper | `zerocash.pdf` (the authors' extended version, byte-identical to http://zerocash-project.org/media/pdf/zerocash-extended-20140518.pdf) |
| `tron.md` | https://tron.network/static/doc/white_paper_v_2_1.pdf (version 2.0: https://tron.network/static/doc/white_paper_v_2_0.pdf) | this card only (the whitepaper is linked above) |
| `binance-bnb.md` | https://github.com/bnb-chain/whitepaper | this card only (the whitepaper is linked above) |
| `litecoin.md` | None (no whitepaper) | this card only |
| `dogecoin.md` | None (no whitepaper) | this card only |

The two full texts in Markdown also opened with an EFS note, removed on 2026-12-15 and kept here verbatim:

- `cosmos-whitepaper.md`: "Full text of *Cosmos: A Network of Distributed Ledgers* (Jae Kwon and Ethan
  Buchman, 2016), copied verbatim from `WHITEPAPER.md` in https://github.com/cosmos/cosmos, where it is
  published as Markdown."
- `matic-whitepaper.md`: "This is a converted copy of the Matic Whitepaper v1.1, taken from the
  `README.md` of https://github.com/maticnetwork/whitepaper, with its formatting cleaned up. The text is
  unchanged."

The Ethereum Yellow Paper (`yellowpaper.pdf`) was retrieved on 2026-11-12 from
https://ethereum.github.io/yellowpaper/paper.pdf. It is a valid PDF (version 1.5, 597,589 bytes,
SHA-256 `d67c009c5d5a0542c8288aee3c4d470b3e2dbe6e664f72f00011543608477fa9`). Its first page reads
"Shanghai version efc5f9a – 2025-02-04"; the `gh-pages` commit `f15fa70` records it as built from
`ethereum/yellowpaper` commit `efc5f9a1f356cba376c978eedb63cb0363c2aa85`.

## Rights

Owner decision (2026-10-27): documents (text, markdown, PDFs) need no machine-readable licence field.
Until 2026-12-15 each card ended its header with a neutral **Rights:** line stating what the paper itself
says. Those lines now live only here, verbatim:

| Card | Rights note |
|---|---|
| `bitcoin.md` | Published openly on bitcoin.org and universally mirrored; the paper itself carries no licence statement. |
| `ethereum.md` | Published openly on ethereum.org. An earlier note recorded it as CC BY (from the original Ethereum wiki); that has not been independently verified. |
| `yellowpaper.md` | Licensed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (CC BY-SA 4.0), as stated in the repository's [`LICENCE.md`](https://github.com/ethereum/yellowpaper/blob/master/LICENCE.md). |
| `solana.md` | Published openly by Solana Labs; no explicit licence stated. |
| `xrp-ripple.md` | Published openly by Ripple Labs; no explicit licence stated. |
| `cardano.md` | Academic preprint, freely available on the IACR Cryptology ePrint Archive (2016/889); no explicit licence stated. |
| `polkadot.md` | The paper states that it is placed under a Creative Commons licence. |
| `avalanche.md` | The consensus paper is an arXiv preprint and the platform paper is published openly by Ava Labs; neither PDF states a licence. |
| `cosmos.md` | Published in the Cosmos project's open-source repository; the paper states no separate licence. |
| `algorand.md` | Academic preprint, freely available on the IACR Cryptology ePrint Archive (2017/454); no explicit licence stated. |
| `tezos.md` | Published openly by the Tezos project; neither paper states a licence. |
| `polygon.md` | Published in the Matic Network open-source repository; no explicit licence stated. |
| `chainlink.md` | Published openly by the Chainlink project (research.chain.link); no explicit licence stated. |
| `uniswap.md` | Published openly by Uniswap Labs; neither paper states a licence. |
| `filecoin.md` | Published openly by Protocol Labs. An earlier note recorded it as Creative Commons–licensed; the hosted PDF itself states no licence. |
| `monero.md` | The 2013 CryptoNote v2.0 paper carries no explicit licence statement; it is widely mirrored by the Monero and Bytecoin projects and archived on Zenodo. |
| `zcash.md` | The hosted file is the authors' extended version; the conference version (IEEE S&P 2014) is copyrighted by IEEE. |
| `tron.md` | Published by TRON DAO; no explicit licence stated. Not hosted here; linked above. |
| `binance-bnb.md` | Published by the BNB Chain project; no explicit licence stated. Not hosted here; linked above. |
| `litecoin.md` | No whitepaper exists, so none is hosted; this card is original EFS text. |
| `dogecoin.md` | No whitepaper exists, so none is hosted; this card is original EFS text. |

In short:

- Most papers are published openly by their projects or authors and state no licence.
- Polkadot's paper states a Creative Commons licence.
- The Ethereum Yellow Paper is CC BY-SA 4.0, per `LICENCE.md` in https://github.com/ethereum/yellowpaper
  (checked 2026-11-12) and the repository README.
- Zerocash: the hosted file is the authors' extended version; the IEEE S&P 2014 conference version is
  copyrighted by IEEE.
- TRON and BNB Chain whitepapers are linked, not hosted.

EFS does not own or relicense any of these works.

## Content addresses

`ADDRESSES.md` lists published IPFS addresses that serve bytes identical to a local file. A CID is
recorded only when a published address was found and the gateway copy matched the local file's size and
SHA-256; CIDs were not computed locally and assumed to match, because chunking and CID-version differences
make that unreliable.

- Initial survey: 2026-06-10, via the `ipfs.io`, `dweb.link` and `w3s.link` gateways.
- The Bitcoin CID (referenced in bitcoin-dot-org/Bitcoin.org GitHub issue #3696) was re-checked on
  2026-10-27 via `gateway.pinata.cloud`, `4everland.io` and `ipfs.filebase.io`.
- ethereum.org is served on IPFS as a whole site via the `ethereum.eth` ENS contenthash, but no per-PDF CID
  is published. No verified Arweave addresses were found.
- Every other paper needs to be pinned by EFS; record the resulting CIDs in `ADDRESSES.md`.

## Reader pass (2026-12-15)

Before v1 was archived, the reader's text was cleared of provenance and EFS notes; the removed text is
kept in this file.

- **Cards:** the **Canonical source**, **File in this folder** and **Rights** lines were moved to the two
  tables above. Each card for a hosted paper now has a **Read:** line linking the paper in this folder;
  TRON and BNB Chain link the project's own copy (the URLs from their former Canonical source lines).
  Small wording changes: the Yellow Paper's year line no longer names commit `efc5f9a` (recorded above and
  under "Sources"); Tezos "The hosted whitepaper" became "The whitepaper"; Cardano "This file is the
  underlying research paper" became "Ouroboros is the research paper behind Cardano".
- **Full texts:** only the leading EFS note was removed from `cosmos-whitepaper.md` and
  `matic-whitepaper.md`. A word-level comparison of letters and digits, before and after, differs only by
  that note.
- **README:** rewritten as a reading guide. Removed: the paragraph on tags (with links to the
  `ethereum`, `proof-of-stake`, `privacy` and `defi` tag views) and "Every paper is hosted as published by
  its project or authors, and each card records where the copy came from and what rights statement, if any,
  it carries. EFS does not own or relicense these works." The second point still holds; see "Rights".
