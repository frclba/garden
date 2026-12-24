---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Specification Strategies]] | [[Agile Documentation]]

**Record decisions the day you make them. Write the polished guide only after the thing stops moving.**

Every page you write early, you pay to rewrite. The one you forget to rewrite misleads someone.

## The stability test

Write the full version when all three are true:

1. The interface has not changed for one full sprint.
2. Real users or callers have used it.
3. No open question would alter it.

## Two speeds

| Now, rough | Later, polished |
|---|---|
| Decision and reason | Architecture overview |
| Photo of the whiteboard | Clean diagram |
| Example request and response | API guide |
| Support note: "beta, ask #payments" | Help articles with screenshots |

## In practice

A team builds hotel self check-in.

```
Sprint 3  QR code at door    -> 5-line note
Sprint 4  QR fails in glare  -> switch to PIN
Sprint 6  PIN stable 2 weeks -> write guest guide + desk runbook
```

A guide written in sprint 3, with photos and translations, would have gone in the bin.

## Protect the slot

"Late" turns into "never" without a date. Add the guide to the release checklist with a named writer. Block half a day.

## What kills it

- Using "document late" to skip the reason behind a choice. Reasons evaporate within weeks.
- The author leaving before the thing stabilises, with no notes.
- Regulated work where evidence is due with each release. There, write as you go.

The daily half of this discipline is [[Document Continuously]]. Put the final page in one place, as [[Single Source Information]] demands.

---
Related: [[Optionality]]
