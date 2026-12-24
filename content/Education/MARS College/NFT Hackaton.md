---
title: "NFT Hackathon"
tags:
  - area/tech
  - context/web3
---
[[MARS COLLEGE]] | [[ETH AMsterdam hackaton]]

**Find every project's roadmap, draw a better one, sell the subscription, and give the first buyers a bag of loot.**

For the hackathon:

1. Do the frontend scrape to find roadmap pages.
2. Do a generative created one.
3. Do a paywall and subscription layer.
4. Mint an NFT loot.

[The hackathon page on Notion](https://www.notion.so/NFT-Hackthon-03c38b8f7584430689555c125b39fb45)

## 1. Scrape

Most sites hand you their own table of contents.

```python
import re, requests

def roadmap_pages(site):
    xml = requests.get(f"{site}/sitemap.xml", timeout=10).text
    urls = re.findall(r"<loc>\s*(.*?)\s*</loc>", xml)
    return [u for u in urls if re.search(r"road-?map|milestone|whats-next", u, re.I)]
```

Read `robots.txt` first, wait a second between requests, and store the link and the date beside every claim. A roadmap with no source is a rumour.

## 2. Generate

Feed the pages to a model and ask for structure, never for prose:

```json
{ "milestone": "", "date": "", "status": "done | promised | late", "source": "" }
```

Then draw it. The gold is in one column: **promised against delivered.** Nobody else shows that.

## 3. Paywall

* The user signs a message with the wallet. That is *Sign-In with Ethereum*, EIP-4361.
* The **server** checks the signature, then asks the contract for `balanceOf` or `ownerOf`.
* For a subscription, store an expiry on the token. ERC-5643 is the standard, with `expiresAt(tokenId)`.
* A check that lives only in the browser is a curtain. Anyone can pull it.

Decide out loud: when the pass is sold, does the access go with it? With `ownerOf` it does, on the next page load.

## 4. Loot

Dom Hofmann, who co-founded Vine, launched Loot in August 2021. Eight thousand bags, free to mint, gone in hours. No art. White words on black: a list of gear. Everyone else drew the game around it.

His contract keeps no list of who has what. It computes it.

```solidity
uint256 rand = uint256(keccak256(abi.encodePacked("WEAPON", tokenId)));
string memory item = weapons[rand % weapons.length];
uint256 greatness = rand % 21;   // above 14 the item earns a suffix
```

That is the pattern, simplified. The bag is a function of its number. The catch: anyone can compute every bag before the mint and grab the good ones. If rarity is worth money, use a random value nobody knows yet.

## Winning the weekend

| Hours | Do |
| --- | --- |
| 0–2 | Write the two-minute demo script. Build only what is in it |
| 2–12 | The one path that must work: scrape one site, show one roadmap |
| 12–24 | Paywall on that one page |
| 24–30 | Loot, only if the first three run |
| 30–34 | Record a video of it working. The wifi will die |
| 34–36 | Rehearse three times. Sleep |

Four features is three too many for a jury. **Lead with one line:** "This project promised twelve things. It delivered four. Here they are."

---
Related: [[LENS PROTOCOL]], [[DAO]], [[Merckel Tree]], [[Design Sprint]], [[Growth Hacking]], [[Status as a Service]]
