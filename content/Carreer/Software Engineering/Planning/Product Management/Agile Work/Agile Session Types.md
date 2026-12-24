---
tags:
  - area/tech
  - context/product
---
[[Agile Work]]

**The further away the work, the blurrier the model should be.**

A project models at four distances. Each has its own budget and its own stop sign.

## The four distances

| Distance | Session | Budget | Stop when |
|---|---|---|---|
| Whole product | [[Requirements Envisioning]] [*](http://agilemodeling.com/essays/initialRequirementsModeling.htm) | Days | You can rank the big features |
| Whole system | [[Architectural Envisioning]] [*](http://agilemodeling.com/essays/initialArchitectureModeling.htm) | Days, alongside | The costly choices have a test plan |
| This sprint | [[Iteration Sprint Modeling]] [*](http://agilemodeling.com/essays/iterationModeling.htm) | 1–2 hours | Every story has tasks |
| This minute | Model storming | Minutes | Fingers go back to the keyboard |

## Same feature, four resolutions

Food delivery, "tip the courier":

```
Product:  [order] [pay] [track] [tip]        one word
System:   app -> payments -> courier payout  three boxes
Sprint:   tip screen, presets 0/1/2 EUR,
          POST /orders/{id}/tip              fields and calls
Minute:   tip sent after courier unassigned? one sequence
```

Drawing the sprint level during week zero wastes the work: "tip" may be cut before anyone reaches it.

## Calendar

- **Week 0:** both envisioning sessions.
- **Each sprint, day 1:** sprint modeling.
- **Mid-sprint:** a short look one or two sprints ahead.
- **Any time:** storm.
- **Every quarter:** redo the envisioning sketches. An hour is enough.

## What kills it

- Envisioning that stretches to months.
- Skipping the sprint session, then discovering on day 8 that two people built two APIs.
- Treating the week-0 sketch as a contract.

To choose between tomorrow's meetings, use [[Agile Modeling Sessions]].

---
Related: [[It’s Impossible to Predict the Growth of Knowledge]]
