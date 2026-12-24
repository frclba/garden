---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Session Types]] | [[Agile Architecture]]

**Before sprint one, find the few choices that could sink the project, and plan how to test each.**

Half a day for a small product, a week for a big one. Three to five builders plus one person who knows the business.

## The session

1. **Quality numbers (45 min).** Users at peak, acceptable downtime, data that must never leak.
2. **Context sketch (45 min).** Your system as one box, with every person and outside system around it. Simon Brown's C4 model calls this level 1.
3. **Big boxes (60 min).** Apps, services, stores, arrows labelled with what flows.
4. **Break it (45 min).** "The payment provider is down. It is 20× traffic. A laptop is stolen."
5. **Risk list (30 min).** Each risk gets a spike, an owner, a date.

## What you leave with

```
[Patient app] --bookings--> [API] --> [Postgres]
                              |
                              +--> [Clinic calendar]  (vendor, ??)
                              +--> [SMS gateway]
```

| Risk | Spike | By |
|---|---|---|
| Does the calendar vendor allow writes? | Book one fake slot | Week 1 |
| SMS cost at 50k a month | Quote from two vendors | Week 1 |
| Health data must stay in region | Confirm hosting options | Week 2 |

The `??` is the most valuable mark on the page.

## Leave open

Caching, internal class design, the message broker you may never need. Write "not yet" beside them.

## What kills it

- Picking tools because someone wants them on a CV.
- A 60-page document before any code runs.
- Spikes that are listed and never run.

Pair it with [[Requirements Envisioning]]; revisit both at each [[Iteration Sprint Modeling]] when a fact changes.

---
Related: [[Anti-Fragility]]
