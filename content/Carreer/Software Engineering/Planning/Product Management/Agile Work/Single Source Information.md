---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Specification Strategies]] | [[Agile Documentation]]

**Every fact gets one home. Everywhere else gets a link or a generated copy.**

Two copies agree on the day you make them. That is the only day you can count on.

In 1999 NASA lost the Mars Climate Orbiter: one team's software produced thrust data in pound-force seconds, another read it as newton-seconds. The interface spec called for metric. State the unit once, and let code enforce it.

## The source map

Write this table in your README.

| Fact | Home | Others |
|---|---|---|
| Prices | Pricing table in the database | Site and emails read it |
| API shape | OpenAPI file or types | Docs and clients generated |
| Business rules | Executable specs | Help pages link |
| Why we chose X | Decision record | Chat links to it |
| Task status | The board | No status slides |

## Hunt duplicates, 1 hour a month

1. Pick one number: trial length, fee, limit.
2. Search code, wiki, help centre, email templates.
3. Count the hits.
4. Choose the home. Replace the rest with a variable or link.

```
$ rg -n "14.day|TRIAL_DAYS"
config.ts:3      TRIAL_DAYS = 14        <- home
email.html:40    "your 14-day trial"    <- use the variable
faq.md:12        "7-day trial"          <- already lying
```

## What kills it

- A home that is hard to reach. People copy what they cannot find.
- "I'll paste it in the deck just for the meeting", and the deck lives for two years.
- Generated files edited by hand.

Back it with [[Executable Specifications]] for rules, [[Document Continuously]] for freshness, and [[Document Late]] so you create fewer copies to begin with.

---
Related: [[common knowledge game]]
