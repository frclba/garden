---
tags:
  - area/tech
  - context/product
---
[[Agile Work]]

**Rank by value, then re-rank by what the old systems will let you do.** A backlog that ignores legacy is a wish list.

## The pair

1. **[[Prioritized Work]]** [*](http://agilemodeling.com/essays/prioritizedRequirements.html): one ordered list, highest cost of delay on top.
2. **[[Agile Legacy System Analysis]]** [*](http://agilemodeling.com/essays/agileLegacyIntegrationModeling.htm): what the existing systems really do at each boundary.

## Use them together, one hour

1. Take the top five items.
2. For each, list the old systems it touches.
3. Trace one real record through them.
4. Mark each item **free**, **wrapped** (needs an adapter) or **blocked**.
5. Re-rank.

## Worked example

A school adds online fee payment.

| Item | Old system touched | Finding | New order |
|---|---|---|---|
| 1. Pay by card | Accounts imports a CSV nightly | Balance lags a day | 2 |
| 2. See balance | Same | Would show paid fees as unpaid | 3 |
| 3. Export payments in the CSV format | Accounts | Small, unblocks both | **1** |

Before the analysis, item 3 did not exist.

## The contract line

For every boundary, write one line and turn it into a test:

```
payments.csv: student_id;amount_cents;date(YYYY-MM-DD);ref
duplicate ref -> importer rejects the WHOLE file
```

The second line is the kind of thing only a real trial run tells you.

## What kills it

- Trusting the old system's manual over its behaviour.
- Ranking all quarter's work once.
- Hiding integration work inside feature estimates, where nobody can see why it is late.

---
Related: [[Fix the System, Not the Symptom]]
