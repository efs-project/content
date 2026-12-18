# EFS Content

Curated datasets for Ethereum File System.

This repository is the portable content source for EFS demos and chain deployments. The goal is simple: keep useful, imagination-sparking files in a structure that can be pinned to IPFS, deployed to EFS on any supported chain, and enriched over time with names, descriptions, sizes, tags, provenance, and license metadata.

## Current Datasets

| Dataset | Anchor | Files | Bytes | Description |
|---|---:|---:|---:|---|
| [Web Games](./datasets/web-games/) | `/games` | 16 | 419016 | Single-file HTML5 games that play in the page. |
| [Crypto Whitepapers](./datasets/crypto-whitepapers/) | `/whitepapers` | 43 | 15075105 | Major cryptocurrency whitepapers and reference notes. |
| [Ethereum Standards](./datasets/ethereum-eips/) | `/standards` | 16 | 353856 | Landmark Ethereum standards (EIPs/ERCs), public domain under CC0. |
| [Cypherpunk Canon](./datasets/cypherpunk-canon/) | `/cypherpunk` | 27 | 23477420 | A reading shelf of 22 cypherpunk works: nine short classics in full, three books as PDFs, and links to the rest. |
| [Ethereum History](./datasets/history/) | `/history` | 12 | 110470 | Ethereum's story in its own documents: launch posts, the DAO and Merge specifications, and the blocks where mining began and ended. |
| [Media](./datasets/media/) | `/media` | 7 | 1310319 | Images on the theme of records that outlast their medium. |
| [Humanode Community Library](./datasets/humanode-library/) | `/humanode` | 17 | 11252 | Project cards, getting-started guides and three front pages about Humanode. |
| [Overview](./datasets/v1-overview/) | `/` | 1 | 768 | v1's front page at the root (README.md, the Overview tab). Root files only; the seeder runs it alone, never with --prune. |

`catalog.json` is the machine-readable table of contents. Each dataset folder owns its own `manifest.json`, a visitor-facing `README.md` (published as the folder's Overview), curator notes in `CURATION.md`, and its source files.

## Layout

```text
datasets/<dataset>/
  README.md       Human overview and curation notes.
  manifest.json  Chain-neutral seed manifest.
  *              Files to pin and deploy.

root/
  README.md      The welcome page for the root of a deployment.

deployments/
  README.md      Where chain-specific deployment outputs will live.

manifest.schema.json
catalog.json
scripts/validate-manifests.mjs
```

Dataset files stay beside their manifest for now. That keeps the current seeder path-compatible and avoids churn.

`root/wiki.md` is the page a visitor meets first. It names three files to open straight from the root: `cypherpunks-manifesto.md` and `tiny-yurts.html`, each a link to the file in its dataset (`cypherpunk-canon/cypherpunks-manifesto-full.md`, `web-games/tiny-yurts.html`), one file shown in two places, and `pale-blue-dot.png` (`media/pale-blue-dot.png`). A deployment that publishes the page should publish those three beside it.

On EFS a folder's front page is named `wiki.md`. A dataset keeps its page as `README.md` in this repository, where GitHub shows it; an importer publishes it under the name `wiki.md`.

## Writing for readers

A file a visitor opens talks about its subject. It does not explain how EFS stores, checks, links or runs a file; the client does that. No by-lines, disclaimers or hedges in reader's text: provenance, rights notes and curation go in `manifest.json` and `CURATION.md`. Other authors' texts get layout changes only, with their words unchanged.

## Manifests

Manifests intentionally preserve the current EFS seeder shape:

- `dataset`: stable dataset id.
- `title`: human display title.
- `anchorPath`: EFS root path for the dataset.
- `description`: one-sentence dataset overview.
- `defaults`: optional defaults such as `contentType` and `license`.
- `files[]`: deployable files, each with at least `path`.

Richer fields are additive. Prefer these names as the metadata grows:

- `title` for human display names.
- `description` for item summaries.
- `tags` for browsing and filtering. A folder's `README.md` (its Overview) carries `system`, so the explorer shows it in the Overview tab and leaves it out of the file listing.
- `authors`, `rightsHolder`, `license`, and `licenseUrl` for rights metadata.
- `source` for upstream provenance.
- `mirrors` for content-addressed or deployable retrieval URIs such as `ipfs://`, `ar://`, or `web3://`.
- `deployments` for chain-specific EFS attestations, kept out of source manifests when possible.

Run the structural validator before deployment:

```sh
npm run validate
```

Validation checks manifest shape, local files, catalog consistency, and the same path-safety rules used by the current seeder. It does not yet certify that every third-party item has complete rights metadata.

## Deployment

Deployment tooling is intentionally not vendored in this content repository.
Pass the desired `manifest.json` path to the active EFS deployment checkout and
run its manifest-only dry run before enabling IPFS pins or transactions. Do not
assume a sibling `contracts` checkout contains the dataset seeder.

The seeder pins local bytes, writes IPFS mirrors, records content type/hash/size, and tags files. Deployment receipts should be committed under `deployments/<chain-id>/` so source manifests stay chain-neutral.

## License

This is a mixed-license content collection.

EFS-authored manifests, catalog metadata, dataset READMEs, curation notes, and original summaries are dedicated to the public domain under CC0-1.0 unless a file says otherwise.

EFS-authored software or scripts are MIT licensed and should carry an MIT SPDX header.

Third-party works are not relicensed by EFS. Each file keeps its original license or distribution terms. See [LICENSE](./LICENSE) and [NOTICE.md](./NOTICE.md).
