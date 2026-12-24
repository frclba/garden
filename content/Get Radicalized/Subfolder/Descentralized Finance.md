---
title: "Decentralized Finance"
tags:
  - area/wealth
  - context/markets
---
[[Economics]] | [[Blockchains]]

**DeFi is a bank with the bankers removed: lending, trading, saving and insurance run by code that anyone can read, use and rob.**

A bank asks who you are. A smart contract asks only what you brought. No opening hours, no forms, no frozen account because of your passport. The price of that freedom: nobody to call.

## The five machines

1. **The exchange (Uniswap).** No order book. Two piles of coins and one rule: $x \cdot y = k$.
2. **The pawnshop (Aave, Compound).** Lock collateral, borrow against it, get liquidated by a robot if it falls. Interest moves with demand, block by block.
3. **The dollar (USDC, DAI).** USDC is backed by cash and Treasuries in a real bank. DAI by more crypto than it is worth.
4. **The flash loan.** Borrow millions with no collateral, use them, repay in the same transaction. If you can't repay, it never happened. No bank in history could offer that.
5. **The treasury (DAO).** Token holders vote on the money. No CEO, no board. Read [[DAO]] and [[Holocracy]].

## Trade against the curve

A pool holds 100 ETH and 300,000 USDC. So $k = 30{,}000{,}000$ and ETH costs \$3,000. You buy 10 ETH.

The pool must end with $30{,}000{,}000 / 90 = 333{,}333$ USDC. You pay **\$33,333**, or \$3,333 per coin. You moved the price against yourself by 11%. Check the depth of the pool before you check the price.

## Your liquidation price

$$\text{Health} = \frac{\text{collateral} \times \text{threshold}}{\text{debt}}$$

Deposit 10 ETH at \$3,000, threshold 80%, borrow \$15,000. Health is $24000 / 15000 = 1.6$. At 1.0 the robot sells you out, which happens when ETH hits **\$1,875**. ETH has fallen that far in a week. Keep health above 2 and write your number on paper.

## Where the yield comes from

Ask it every time. There are only four honest answers: a borrower's interest, a trader's fee, a liquidation bonus, or freshly printed tokens. If nobody can tell you, **you are the yield**.

Anchor paid about 19.5% on the TerraUSD stablecoin. In May 2022 the peg broke, the coin that defended it was printed into dust, and tens of billions of dollars vanished in a week. Read it beside [[Soros on Reflexivity]]: belief held the price, and the price held the belief.

## Battle scars

* **The DAO, 2016.** A loop in the withdrawal code let someone drain 3.6 million ETH. Ethereum split in two over whether to undo it.
* **Black Thursday, 12 March 2020.** Ether crashed and the network jammed. Bidders took over \$8 million of MakerDAO collateral in auctions for a bid of zero.
* **Impermanent loss.** You give liquidity, one coin doubles, and you end 5.7% poorer than if you had just held. At four times the price it is 20%.

## Rules of survival

1. Self-custody. The seed phrase lives on paper or metal, never in a photo.
2. One wallet for savings, another for experiments. Never cross them.
3. Send a tiny transaction first. Always.
4. Prefer contracts that have held billions for years without breaking. Survival is the audit.
5. Revoke old approvals monthly. A forgotten "unlimited spend" is an open door.
6. Never put in more than you could watch disappear tonight.

---
Related: [[Free market capitalism]], [[Radical markets]], [[Asset Classes]], [[Merckel Tree]], [[LENS PROTOCOL]], [[game theory]], [[Information Security (InfoSec)]]
