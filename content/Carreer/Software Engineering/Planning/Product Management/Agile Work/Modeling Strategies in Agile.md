---
tags:
  - area/tech
  - context/product
---
[[Agile Work]]

**Pick the model by the question. The wrong diagram answers a question nobody asked.**

## The menu

| Question | Model |
|---|---|
| Who and what is around us? | Context diagram |
| What does the user do, in order? | Story map |
| Who calls whom, when? | Sequence diagram |
| What can this thing become? | State diagram |
| What do we store? | Entity sketch |
| Which combinations matter? | Decision table |
| What will it look like? | Paper wireframe |

## Two that find the most bugs

**State diagram.** Draw every status, then ask of each: how does it leave?

```
requested -> approved -> shipped -> delivered
    |            |          |
    v            v          v
 rejected    cancelled    lost ??  (nobody had a rule)
```

**Decision table.** Every combination, one row each.

| Paid | In stock | Fraud flag | Action |
|---|---|---|---|
| yes | yes | no | Ship |
| yes | no | no | Backorder, email |
| yes | any | yes | Hold for review |
| no | any | any | Wait 30 min, cancel |

## Story map in 40 minutes

Jeff Patton's method. Activities left to right across the top, tasks hanging below by priority. Draw a line under the thinnest row that works end to end. That row is release one.

## Choose size and timing

Small and urgent: [[Model Storming]]. Cross-cutting: an [[Agile Modeling Session]]. Coming soon: [[Look-Ahead Modeling]]. The full sequence is in [[Agile Modeling Strategies]].

## What kills it

- One giant diagram showing everything. Draw two small ones.
- Debating notation.
- Keeping a diagram nobody will update. Photograph, then erase.

---
Related: [[Mental models]]
