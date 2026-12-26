# Two Drops Left — The Passive-Aggressive Coffee Machine Note

[![make.fun](https://img.shields.io/badge/make.fun-bounty-000000)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-22%2B-339933)](https://nodejs.org)

Entry for the make.fun bounty above: one impeccably polite,
passive-aggressive note (at most 180 characters) to tape to a shared
coffee machine after someone left two drops in the pot.

`main.ts` (Node standard library only, deterministic, no network)
holds a bank of eight original candidate notes and scores each one
against the published judge criteria — on subject, instant visual
gag, polite surface over office satire, tightness, freshness — then
writes the winner to `/output/entry.txt`.

Run: `node main.ts` (Node 22+ strips types natively).
