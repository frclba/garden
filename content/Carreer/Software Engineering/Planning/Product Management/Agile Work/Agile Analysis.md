---
tags:
  - area/tech
  - context/product
---
[[Agile Work]]

**Agile analysis: find the rules of the next piece of work, as concrete examples, just before you build it.**

The output is shared examples that developers, testers and the business agree on. A document is optional. The agreement is the deliverable.

## When

Each story, a few days before it enters a sprint. Never a phase for the whole product.

## Example mapping, 25 minutes

Matt Wynne's method. Three people: someone from the business, a developer, a tester. Four colours of index card.

1. **Yellow:** the story, on top.
2. **Blue:** each rule, in a row under it.
3. **Green:** examples under each rule, with real names, dates, amounts.
4. **Red:** questions nobody in the room can answer. Write it and move on.
5. **Vote** at minute 25: ready, or not ready.

```
[STORY]  Member borrows a book
[RULE] Max 5 loans          [RULE] No loans with fines > €10
 (ok)  Bia has 4, gets 1     (ok)  Leo owes €9.50, borrows
 (no)  Bia has 5, refused    (no)  Leo owes €10.50, refused
 (?)   Do reservations count?
```

## Read the map

- **Many red cards:** you don't know enough. Go ask, then map again.
- **Many blue cards:** the story is too big. Split it, one rule or two per slice.
- **A rule with no example:** nobody understands it yet.

The green cards become acceptance tests. They also feed [[Agile Design]]: the examples show which data and states must exist.

## Depth gauge

| Signal | Analyse |
|---|---|
| Team knows the domain, rule is reversible | A conversation |
| New domain, money or law involved | Full example map plus boundary cases |
| Nobody can name a user | Stop. Find one |

## What kills it

- Analysing work three months out. It will change.
- A business analyst who maps alone and hands over a PDF.
- Abstract rules ("handle late fees properly") with no number in them.
- No [[Active Stakeholder Participation]]: the red cards pile up and developers guess.

---
Related: [[Agile Requirements]], [[How to observe]]
