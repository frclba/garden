---
tags:
  - area/tech
  - context/web3
---
[[Blockchains]]

**DAOs sit a level above NFTs. DAOs can own NFTs and create NFTs, plus do a whole lot of other non-NFT things, and they have more transformative potential. An NFT is a piece of digital media. A DAO could be a whole media company.**

Source: [Kinjal's essay](https://kinjal.mirror.xyz/eD3-Sgv2h50j-kwjHQCOnwqMKqSLTfnrqrtNypU-P5k)

A decentralized autonomous organization is a shared bank account with rules in code. Members vote, and the vote itself moves the money.

## The film DAO

Get funding to content creators. Build a launch platform for the directors to get their movie going. The goal of the platform would be to buy the NFT and make them related to specific projects (animeDAO).

Each one would be a different DAO, so a DAO with other DAOs as its sub-network. A percentage waterfall from the whole revenue goes to the main participants of the movie.

```
            FILM DAO  (treasury, brand, platform)
           /        |         \
     animeDAO   horrorDAO    docDAO      <- genre, own votes
      /    \
  Movie A  Movie B                       <- own NFT, own budget, own split
```

## The waterfall

Film money has always poured in an order. Write it before the first frame is shot.

| Order | Who | Example, on 1,000,000 of revenue |
| --- | --- | --- |
| 1 | Costs of selling the film | 100,000 → 900,000 left |
| 2 | Backers, until they get back 500,000 plus 20% | 600,000 → 300,000 left |
| 3 | The rest: 50% cast and crew | 150,000 |
| 4 | 30% backers again | 90,000 |
| 5 | 20% treasury, for the next film | 60,000 |

The code part is easy. A splitter contract takes money in and pushes shares out, and everyone can read the shares. The hard part is getting ticket money onto the chain at all. Someone still signs with the cinema.

## The parts

1. **Treasury.** A multisig, for example 4 signatures of 7, before anything fancier.
2. **Membership.** A token you buy, or a badge you earn and can't sell. Crew badges keep the power with the people who made the film.
3. **Proposals.** Anyone with a stake can ask for money. One page, one amount, one owner.
4. **Votes.** A quorum, a deadline, and then a waiting period.
5. **Timelock.** Two days between "passed" and "paid", so people can see an attack and leave.

## Four that made history

* **The DAO, 2016.** Raised about 150 million dollars in ether. In June an attacker used a reentrancy bug, calling withdraw again before the balance was updated, and took 3.6 million ether. Ethereum split in two over whether to undo it.
* **ConstitutionDAO, 2021.** About 17,000 people raised 47 million dollars in a week to buy a first printing of the US Constitution. They lost the auction to one man, Ken Griffin, at 43.2 million. Everyone knew their maximum, because the treasury was public.
* **Beanstalk, April 2022.** An attacker borrowed a voting majority for a few seconds with a flash loan, passed his own proposal, and drained it. Vote and payout fit in one transaction.
* **Stoner Cats.** An animated series paid for with NFTs. It sold about 8 million dollars of them in 35 minutes in 2021. In 2023 the American SEC called it an unregistered sale of securities and took a 1 million dollar penalty. Read that one twice before you launch animeDAO.

## What kills it

* **Voter sleep.** Most holders never vote, and three whales run the place
* **No legal shell.** Without a company around it, a court may treat members as partners, each one liable
* **Directing by vote.** The DAO chooses *which* film. The director makes the film

---
Related: [[NFT Hackaton]], [[Merckel Tree]], [[LENS PROTOCOL]], [[Crowdfunding a business]], [[Holocracy]], [[incentive design]], [[principal-agent problem]], [[Headless Brands]]
