---
tags:
  - area/tech
  - context/building
---
[[how_to_software_engineer|How to Software Engineer]] | [[UnB]]

**Architecture is the set of decisions that are expensive to undo. Make few of them, prove each with running code, and make the rest cheap to change.**

Code became cheap to write and cheap to throw away. Data, public promises and the borders between systems didn't. So this is where a human should be slow.

## Sort by the price of going back

| Two-way door, decide today | One-way door, sleep on it |
| --- | --- |
| Function and class names | The shape of a public API |
| Folder structure | Data you delete |
| UI library on one screen | Primary keys, and who owns which row |
| Which cache | What you promise in a contract |

Jeff Bezos sorted decisions this way in his 2015 letter to shareholders. The craft is turning the right column into the left one. Hide the payment provider behind your own small interface and it becomes a two-way door.

## The method

1. **Sketch the whole system in one hour.** Your system as one box, every person and outside system around it, arrows labelled with what flows. Write `??` where you don't know. That is the most valuable mark on the page.
2. **Put numbers on it.** Users at peak, downtime you accept, data that must never leak.
3. **Break it on paper.** "The payment provider is down. It is 20× traffic. A laptop is stolen."
4. **Walking skeleton** (Alistair Cockburn's term). In week one, push one thin request through every layer to production.
5. **Attack the worst risk first** with a spike: one question, one day, throwaway code.
6. **Leave the rest open** until not deciding starts to cost more than deciding.

```
[Patient app] --bookings--> [API] --> [Postgres]
                              |
                              +--> [Clinic calendar]  (vendor, ??)
                              +--> [SMS gateway]
```

## Write down why

An ADR, Architecture Decision Record, is Michael Nygard's format. One for each expensive choice.

```
ADR 007: Queue between checkout and invoicing
Status:   accepted
Context:  invoice provider is down ~1 h a month; checkout must not be
Decision: checkout writes an event; a worker sends the invoice
Cost:     invoices can lag; we need retry and a dead-letter alarm
Revisit:  if invoices must be shown on the payment screen
```

"Revisit" stops it from becoming law forever. The record also stops the next agent, or the next hire, from "improving" the thing you did on purpose.

## Make quality a number

| Wish | Testable target |
| --- | --- |
| Fast | 95% of searches answer under 300 ms |
| Scalable | Holds 10× last December's peak |
| Reliable | Restore from backup in under 1 h, rehearsed |

Run these as automated checks. A standard without a check is a suggestion.

## When there are many teams

Standardise what crosses team lines. Leave everything inside a team alone. Conway's law (1968): organisations ship designs that copy their communication structure. Redraw a team border and half the integration problems move with it.

## What kills it

* The architect who never commits code.
* Microservices for a team of five. Start with one well-cut program.
* Picking tools because someone wants them on a CV.
* A sixty-page document before any code runs.

---
Related: [[Database Migrations]], [[Legacy Systems]], [[Simple Design]], [[Software Architecture Shelf|Books on architecture decisions]], [[Optionality]], [[Leverage Points]], [[Anti-Fragility]], [[Architectural Sovereignty]], [[Systems thinking]], [[FullStack WebApp 2.0]]
