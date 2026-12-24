---
title: "Approval Follow Module"
tags:
  - area/tech
  - context/web3
---
[[MARS COLLEGE]] | [[LENS PROTOCOL]]

**Two locks, two keys. The follow module decides who gets in. The recommender decides what they see first. Never let one do the other's job.**

## The recommender

```
avg of the weights, and how the recommender engine is going to interact
along the lines of the publication method
```

```
each frontend has different configurations. if we're talking about movies,
weight ratings. restaurants give more weight to the contents. so this would
be a consideration about the values of each one
```

One graph, many tastes. The posts live in the protocol. The weights live in the app.

```js
const weights = {
  movies:      { ratings: 0.6, content: 0.2, graph: 0.2 },
  restaurants: { ratings: 0.2, content: 0.6, graph: 0.2 },
};
const score = (post, w) =>
  Object.keys(w).reduce((sum, k) => sum + w[k] * post[k], 0);
```

| Post (0 to 10) | Ratings | Content | Graph | In movies | In restaurants |
| --- | --- | --- | --- | --- | --- |
| **A** | 9 | 3 | 5 | **7.0** | 4.6 |
| **B** | 5 | 9 | 5 | 5.8 | **7.4** |

Same two posts, opposite order. Nobody moved any data.

**Keep it honest:** weights add up to 1, every signal uses the same 0 to 10 scale, and `graph` fades with each hop. A friend counts 1, a friend of a friend 0.5, then 0.25.

## The approval

This is the heart of the real contract, `ApprovalFollowModule.sol`, from the first version of Lens. The [full source](https://github.com/code-423n4/2022-02-aave-lens/blob/main/contracts/core/modules/follow/ApprovalFollowModule.sol) fits on two screens.

```solidity
function processFollow(address follower, uint256 profileId, bytes calldata data)
    external override onlyHub
{
    address owner = IERC721(HUB).ownerOf(profileId);
    if (!_approvedByProfileByOwner[owner][profileId][follower])
        revert Errors.FollowNotApproved();
    _approvedByProfileByOwner[owner][profileId][follower] = false; // prevents repeat follows
}
```

Four good ideas in one small function:

1. **Deny by default.** No entry in the map means `false`, and the follow reverts.
2. **One use.** The approval is burned when it is spent.
3. **The map starts with the owner.** Sell the profile and the old guest list dies with the sale.
4. **`onlyHub`.** Nobody can call the module directly and skip the front door.

And what it leaves out: approving a follow doesn't hide anything. Posts on a public chain are public. Privacy needs encryption, and that is a different module.

## What a publication carries

```
name
description
url
etc
```

Add three and the recommender can live on it: `category`, so the app can pick its weights, `language`, and `rating` as a number from 0 to 10.

## Break it on purpose

* Approve Bo. Transfer the profile. Can Bo still follow? *(No.)*
* Bo follows, unfollows, and tries again. *(Needs a new approval.)*
* Buy a hundred accounts and rate your own restaurant 10. *(It works, unless `graph` weighs enough. That's why it is there.)*

---
Related: [[ETH AMsterdam hackaton]], [[Merckel Tree]], [[Machine Learning]], [[incentive design]], [[mimetic desire]]
