# Polkadot

- **Project:** Polkadot
- **Paper:** *Polkadot: Vision for a Heterogeneous Multi-Chain Framework* (Draft 1)
- **Author:** Gavin Wood
- **Year:** 2016
- **Read:** [the paper](https://app.efs.eth.limo/explorer/whitepapers/polkadot.pdf)

## Summary

The Polkadot whitepaper argues that existing blockchains tie together two separate concerns:
**canonicality** (agreeing on one ordered history) and **validity** (agreeing that state transitions are
correct). Separating them, it says, makes chains easier to extend and scale. Polkadot proposes a central
**relay chain** that provides consensus and shared security to many parallel chains called
**parachains**, which can have different designs and still pass messages to each other. Validators secure
the relay chain while collators produce parachain blocks.

Gavin Wood, an Ethereum co-founder, wrote the paper. Polkadot's network launched in May 2020 using
nominated proof-of-stake, and parachains went live in December 2021.
