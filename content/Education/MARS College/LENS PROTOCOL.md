---
title: "Lens Protocol"
tags:
  - area/tech
  - context/web3
---
[[MARS COLLEGE]] | [[Blockchains]]

**Your followers belong to the platform. Lens moves them into your wallet, so you can walk out the door and take the audience with you.**

Leave Instagram and you lose every follower. That is the business model. The [[Network Effects|network effect]] is the wall, and you built it for free.

## The idea in objects

The team behind Aave launched Lens on Polygon in 2022. The first version was a small set of NFTs that point at each other:

| Object | What it is | Who holds it |
| --- | --- | --- |
| **Profile** | An NFT. Your name and your posts hang from it | You |
| **Follow** | An NFT minted when someone follows you | The follower |
| **Publication** | A post, a comment, or a mirror (a repost) | Lives under your profile |
| **Collect** | A minted copy of a post | The fan |

Then the clever part: **modules**. Small contracts you plug in to change the rules.

* **Follow module.** Free, paid, or by approval. See [[Approval follow module]].
* **Collect module.** Free, 5 dollars, the first 100 only, 24 hours only.
* **Reference module.** Who may comment or repost.

An app is only a window. Close it and open another. Same friends, same posts, new furniture.

## What it opens for a builder

1. **No cold start.** Your app has users with friends on day one.
2. **Taste as the product.** Everyone reads the same graph, so you compete on the feed. A film app and a restaurant app can rank the same people differently.
3. **Money inside the verb.** A follow can cost something. A repost can pay a share.
4. **Fans you can address.** Whoever holds the follow can get the ticket, the vote, the early copy.

## What bites

* **Permanent.** The chain remembers the photo you deleted.
* **Public.** Everyone can read who follows whom. An abusive ex can read it too.
* **Lost key, lost self.** Plan the recovery before the first post.
* **The app still holds the mirror.** Most people meet the graph through one or two apps, and whoever ranks the feed holds real power again.
* **Portable isn't popular.** Freedom to leave is worth little until somewhere better exists. Lens moved to its own chain in 2025, and in January 2026 Aave handed it over to Mask Network, who promised products people would really use.

## The hackathon question

The [[ETH AMsterdam hackaton]] notes circle around one problem: the recommendation engine needs to know the root where it starts, and then the path through the graph. That is a walk:

```
start at me            weight 1
people I follow        weight 0.5
people they follow     weight 0.25
collect what they collected, count it by weight, show the top 20
```

Ten lines, and it already beats a feed sorted by time.

---
Related: [[DAO]], [[NFT Hackaton]], [[dociuverse]], [[Status as a Service]], [[Headless Brands]], [[Pendulums]]
