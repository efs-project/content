# Curation notes: Ethereum History

Notes for maintainers. This file is not part of the published dataset (it is not listed in
`manifest.json`); the visitor-facing overview is `README.md`, which is published as the folder's Overview.

## Sources (retrieved 2026-11-12)

| File | Source | Notes |
|---|---|---|
| `ethereum-now-going-public.md` | https://blog.ethereum.org/2014/01/23/ethereum-now-going-public | Vitalik Buterin |
| `dapps-what-web3-looks-like.md` | https://gavwood.com/dappsweb3.html | Gavin Wood; first posted 17 April 2014 on his blog |
| `devcon-0-recap.md` | https://blog.ethereum.org/2014/12/05/devcon-0-recap | George Hallam |
| `ethereum-launches.md` | https://blog.ethereum.org/2015/07/30/ethereum-launches | Stephan Tual |
| `critical-update-re-dao-vulnerability.md` | https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability | Vitalik Buterin |
| `mainnet-merge-announcement.md` | https://blog.ethereum.org/2022/08/24/mainnet-merge-announcement | Protocol Support Team |
| `eip-779.md`, `eip-3675.md` | ethereum/EIPs at commit `253f6bd20d1b1b600228c0d696775a90720ba5f1` | CC0; verbatim except that `./eip-N.md` and `../LICENSE.md` links were made absolute, as in the standards dataset |

Authors and dates come from each post's own metadata on blog.ethereum.org.

## Conversion

blog.ethereum.org serves each post's source (markdown with embedded WordPress-era HTML) in the page's
`__NEXT_DATA__` JSON. The conversion took that source, not the rendered page, so no site chrome was
involved. HTML elements were mapped to markdown (paragraphs, bold, lists, headings, links, images); the
2014 team table became a bulleted list; the 2014 contract example became a code block; Devcon 0's bold
"Day N" lines became headings; embedded YouTube players became links to the same videos. A word-level
comparison against the source confirmed the text is unchanged.

Links were made absolute (`/2015/...` to `https://blog.ethereum.org/2015/...`). Ten Devcon 0 photos are
referenced as `.jpg` in the post but are served by blog.ethereum.org only as `.jpeg`; the copy links to
the `.jpeg` files, which return 200. Other links, including dead `http://` links, are kept as published.

Until 2026-12-15 each converted file opened with a provenance header (source URL, original date,
"converted to markdown") and, for two posts, an EFS-written note on what happened next. See "Reader pass"
below for where that text went.

## Block cards

`genesis-block.md` and `last-proof-of-work-block.md` were checked with read-only
`eth_getBlockByNumber` calls on 2026-11-12: `eth_getBlockByNumber("0x0", false)` for block 0 and
`eth_getBlockByNumber("0xed14f1", false)` for block 15,537,393. Any full-history mainnet node should
return the same values.

- https://ethereum-rpc.publicnode.com served block 15,537,393, but returned "pruned history unavailable"
  for block 0.
- https://eth.drpc.org, https://1rpc.io/eth and https://rpc.flashbots.net agreed on block 0; drpc.org
  also served blocks 1, 46,146, 46,147, 15,537,394 and the fork blocks quoted in `timeline.md`.
- Total difficulty for block 15,537,393 came from https://1rpc.io/eth (other endpoints omit the field).
- The miner label "F2Pool Old" is Etherscan's label for `0x829bd824…a830`. Other blocks from that miner
  (15,537,382, 15,537,390, 15,537,391) carry the same 七彩神仙鱼 prefix with different trailing bytes.
- The genesis extra-data explanation (hash of testnet block #1028201) is attributed to the "Final Steps"
  post of 27 July 2015; the testnet block itself can no longer be queried.

## Timeline dates

Upgrade dates and block numbers match ethereum.org's history page
(https://ethereum.org/en/ethereum-forks/), and each fork block's timestamp was checked by RPC. "November
2013" for the whitepaper follows Vitalik's own account in "Ethereum: Now Going Public". "April 2014" for
the Yellow Paper and the ether sale dates (opened 22 July 2014, 42 days) follow ethereum.org.

## Reader pass (2026-12-15)

Before v1 was archived, the reader's text was cleared of provenance and process notes; they are kept here.

**Converted posts.** The header blockquote and the `---` rule under it were removed from the six posts.
Each file now opens with the title and one italic line giving author and date. The post bodies are
unchanged: a word-level comparison of letters and digits, before and after, differs only by the header.
The removed headers, verbatim:

- `ethereum-now-going-public.md`: "**Source:** <https://blog.ethereum.org/2014/01/23/ethereum-now-going-public>.
  Published on the Ethereum Foundation Blog on 23 January 2014. Converted to markdown for EFS: the
  author's text is unchanged, and site navigation, share buttons and footers are left out. Links are as
  originally published; some no longer work."
- `dapps-what-web3-looks-like.md`: "**Source:** <https://gavwood.com/dappsweb3.html>. Gavin Wood's essay,
  first posted on 17 April 2014 and now hosted on his website. Converted to markdown for EFS: the author's
  text is unchanged."
- `devcon-0-recap.md`: "**Source:** <https://blog.ethereum.org/2014/12/05/devcon-0-recap>. Published on the
  Ethereum Foundation Blog on 5 December 2014. Devcon 0 ran from 24 to 28 November 2014 in Berlin.
  Converted to markdown for EFS: the author's text is unchanged, and site navigation, share buttons and
  footers are left out. Links are as originally published; some no longer work. Devcon 0 in the Devcon
  Archive: <https://archive.devcon.org/devcon-0>. Photos in this copy load from blog.ethereum.org."
- `ethereum-launches.md`: "**Source:** <https://blog.ethereum.org/2015/07/30/ethereum-launches>. Published
  on the Ethereum Foundation Blog on 30 July 2015. The embedded video is shown here as a link. Converted to
  markdown for EFS: the author's text is unchanged, and site navigation, share buttons and footers are left
  out. Links are as originally published; some no longer work."
- `critical-update-re-dao-vulnerability.md`: "**Source:**
  <https://blog.ethereum.org/2016/06/17/critical-update-re-dao-vulnerability>. Published on the Ethereum
  Foundation Blog on 17 June 2016. Converted to markdown for EFS: the author's text is unchanged, and site
  navigation, share buttons and footers are left out. Links are as originally published; some no longer
  work. The soft fork proposed here was never activated: a denial-of-service flaw was found in its
  implementation, and the community instead adopted the hard fork described in
  [EIP-779](https://app.efs.eth.limo/explorer/history/eip-779.md), activated at block 1,920,000 on 20 July
  2016."
- `mainnet-merge-announcement.md`: "**Source:** <https://blog.ethereum.org/2022/08/24/mainnet-merge-announcement>.
  Published on the Ethereum Foundation Blog on 24 August 2022. Converted to markdown for EFS: the author's
  text is unchanged, and site navigation, share buttons and footers are left out. Links are as originally
  published; some no longer work. The Merge completed on 15 September 2022:
  [block 15,537,393](https://app.efs.eth.limo/explorer/history/last-proof-of-work-block.md) was the last
  proof-of-work block."

The two "what happened next" notes are covered in reader's terms by `timeline.md` (the DAO fork entry and
The Merge entry).

**Block cards.** Removed: the paragraph naming the RPC call and the date it was made (recorded above), and
"an address Etherscan labels "F2Pool Old"" (the label is recorded above; the card now says the address is
F2Pool's).

**Timeline.** Removed: "Each entry links to the original document stored on EFS where there is one",
"block numbers and times come from mainnet itself", and "Upgrade dates and block numbers match
ethereum.org's history of Ethereum forks" (see "Timeline dates" above). The ethereum.org link stays as
further reading.

**README.** Removed the "How to read it" section, which said: converted posts keep the author's words
unchanged, open with a header giving the original URL and date, and keep links as published, so some in
older posts no longer work; EIPs are the full text from ethereum/EIPs, public domain under CC0, with
relative links made absolute; block cards are written for EFS, their values were read from Ethereum
mainnet with a JSON-RPC call, and each card names the call.
