---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Disciplines]]

**Architecture is the set of decisions that are expensive to undo. Make few of them, prove each with running code, and make the rest cheap to change.**

## The method

1. **Sort decisions by reversal cost.** A library: days. A primary database or a public API: months.
2. **Walking skeleton** (Alistair Cockburn's term): in week one, push one thin request through every layer to production.
3. **Attack the worst risk first** with a spike: 1–3 days, one question, throwaway code.
4. **Wait for the last responsible moment** on the rest: the day when not deciding starts to cost more than deciding.
5. **Write an ADR** (Architecture Decision Record, Michael Nygard's format) for every expensive one.

## ADR you can copy

```
ADR 007: Queue between checkout and invoicing
Status:   accepted
Context:  invoice provider is down ~1 h a month; checkout must not be
Decision: checkout writes an event; a worker sends the invoice
Cost:     invoices can lag; we need retry and a dead-letter alarm
Revisit:  if invoices must be shown on the payment screen
```

Six lines. The "Revisit" line is what stops it becoming law forever.

## Make quality a number

| Wish | Testable target |
|---|---|
| Fast | 95% of searches answer under 300 ms |
| Scalable | Holds 10× last December's peak |
| Reliable | Restore from backup in under 1 h, rehearsed |

Run these as automated checks in the pipeline.

## What kills it

- The architect who never commits code.
- Microservices for a team of five.
- A diagram standing in for a spike.
- "We'll refactor later" with no tests to make it safe.

Start with [[Architectural Envisioning]]. Data gets its own rules in [[Agile Data Modeling]], and many teams at once need [[Agile Enterprise Architecture]].

---
Related: [[Software Architecture Shelf|Books on architecture decisions]], [[Optionality]], [[Leverage Points]]
