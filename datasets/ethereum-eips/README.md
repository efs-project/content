# Ethereum Standards

The proposals that define how Ethereum works: tokens, typed signing, the fee market, blobs, account
abstraction, naming, and the process that produces them all. Ethereum Improvement Proposals (EIPs) change
the protocol itself; Ethereum Requests for Comments (ERCs) are application-level standards that contracts
and wallets agree to follow. Each one opens with its authors, status and creation date.

## Start here

- **[EIP-1: EIP Purpose and Guidelines](https://app.efs.eth.limo/explorer/standards/eip-1.md)**. How
  proposals are written, reviewed and finalized.
- **[ERC-20: Token Standard](https://app.efs.eth.limo/explorer/standards/erc-20.md)**. The interface behind
  fungible tokens: balances, transfers and allowances.
- **[EIP-1559: Fee market change](https://app.efs.eth.limo/explorer/standards/eip-1559.md)**. The burned
  base fee and priority tips. London upgrade, 2021.

## Tokens

- **[ERC-721: Non-Fungible Token Standard](https://app.efs.eth.limo/explorer/standards/erc-721.md)**.
  NFTs, each with a unique ID and owner.
- **[ERC-1155: Multi Token Standard](https://app.efs.eth.limo/explorer/standards/erc-1155.md)**. Many
  fungible and non-fungible token types in one contract.
- **[ERC-4626: Tokenized Vaults](https://app.efs.eth.limo/explorer/standards/erc-4626.md)**. A standard API
  for yield-bearing vaults.

## Signatures and accounts

- **[EIP-155: Simple replay attack protection](https://app.efs.eth.limo/explorer/standards/eip-155.md)**.
  The chain ID in transaction signatures. Spurious Dragon upgrade, 2016.
- **[EIP-712: Typed structured data hashing and signing](https://app.efs.eth.limo/explorer/standards/eip-712.md)**.
  Signed messages that wallets can show in readable form.
- **[ERC-1271: Standard Signature Validation Method for Contracts](https://app.efs.eth.limo/explorer/standards/erc-1271.md)**.
  Signatures from smart contract accounts.
- **[ERC-4337: Account Abstraction Using Alt Mempool](https://app.efs.eth.limo/explorer/standards/erc-4337.md)**.
  Smart accounts without changes to the protocol.
- **[EIP-7702: Set Code for EOAs](https://app.efs.eth.limo/explorer/standards/eip-7702.md)**. Smart-account
  features for ordinary accounts. Pectra upgrade, 2025.

## Data for rollups

- **[EIP-4844: Shard Blob Transactions](https://app.efs.eth.limo/explorer/standards/eip-4844.md)**. Blobs
  for cheap rollup data. Dencun upgrade, 2024.
- **[EIP-7594: PeerDAS](https://app.efs.eth.limo/explorer/standards/eip-7594.md)**. Nodes check blob data
  by sampling it instead of downloading all of it. Fusaka upgrade, 2025.

## Names and URLs

- **[ERC-137: Ethereum Domain Name Service](https://app.efs.eth.limo/explorer/standards/erc-137.md)**. The
  original ENS specification: registry, resolvers and namehash.
- **[ERC-4804: Web3 URL to EVM Call Message Translation](https://app.efs.eth.limo/explorer/standards/erc-4804.md)**.
  `web3://` URLs that translate into calls to contracts.

New and draft proposals are published at [eips.ethereum.org](https://eips.ethereum.org/) and
[ercs.ethereum.org](https://ercs.ethereum.org/). For how these upgrades fit into Ethereum's story, see the
[Ethereum history timeline](https://app.efs.eth.limo/explorer/history/timeline.md).
