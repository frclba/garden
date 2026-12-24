---
title: "Merkle Tree"
tags:
  - area/tech
  - context/web3
---
[[Blockchains]] | [[Information Security (InfoSec)]]

**One small fingerprint can stand for a million files. Change a comma in any of them and the fingerprint changes. Prove one file belongs with about twenty short strings.**

Ralph Merkle filed the patent in 1979. Bitcoin, Git and half the internet's plumbing stand on it.

## How it works

```
                 root = H(AB + CD)
                /                 \
        AB = H(A + B)         CD = H(C + D)
         /        \            /        \
     A = H(a)  B = H(b)    C = H(c)  D = H(d)
        |         |           |         |
        a         b           c         d
```

1. Hash every piece of data. Those are the leaves.
2. Hash the hashes, two by two, going up.
3. The last one standing is the **Merkle root**. 32 bytes, whatever the size of the pile.

## The proof

To prove **c** is in the tree, you hand over two things: **D** and **AB**. The other side hashes `c`, joins D, joins AB, and checks that the result equals the root it already trusts. It never sees a, b or d.

| Pieces of data | Hashes in the proof |
| --- | --- |
| 1,000 | 10 |
| 1,000,000 | 20 |
| 1,000,000,000 | 30 |

A thousand times more data costs you ten more hashes. That is the magic of log₂.

```python
from hashlib import sha256
H = lambda b: sha256(b).digest()
leaf = lambda d: H(b"\x00" + d)          # leaves and nodes get
node = lambda l, r: H(b"\x01" + l + r)   # different prefixes

def verify(data, proof, root):
    h = leaf(data)
    for side, sibling in proof:          # from the bottom to the top
        h = node(sibling, h) if side == "L" else node(h, sibling)
    return h == root
```

The prefixes matter. Without them, someone can pass off an inner node as if it were a piece of data.

## Where you already use it

* **Git.** Every commit id covers the full contents of the project and all its history. Nobody can quietly edit last year.
* **Bitcoin.** Each block header is 80 bytes and holds the root of its transactions. A phone wallet can check a payment without the whole chain.
* **Certificate Transparency.** In 2011 attackers broke into DigiNotar and issued a fake certificate for Google. The answer was public logs, built as Merkle trees, where every new certificate can be seen and none can be erased. Search your own domain on [crt.sh](https://crt.sh).
* **Databases.** Cassandra compares two copies by their roots. If they match, done. If they don't, walk down only the branch that differs.
* **Airdrops.** Put 100,000 addresses in a tree, store one root in the contract, and let each person bring their own proof.

## When the root is wrong

In August 2022 the Nomad bridge shipped an upgrade that marked the root `0x00` as trusted. An unproven message also had the root `0x00`. So every message passed. The first thief needed skill. Hundreds after him copied his transaction and changed the address to their own. About 190 million dollars left in hours.

**A Merkle proof is only as good as the root you compare it with.** Always ask where the root came from.

## What it can't do

It proves the data didn't change. It says nothing about whether the data was true when it went in. Garbage gets a perfect fingerprint too.

## Try it

```bash
printf a | sha256sum; printf b | sha256sum     # shasum -a 256 on a Mac
```

Build the four-leaf tree above by hand. Change `c`. Watch which hashes move and which stay still.

---
Related: [[DAO]], [[NFT Hackaton]], [[dociuverse]], [[Discrete Mathematics]], [[Chaotic dynamics on Fractals]], [[unbiased judgment]]
