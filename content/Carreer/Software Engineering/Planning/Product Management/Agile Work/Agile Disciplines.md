---
tags:
  - area/tech
  - context/product
---
[[Agile Work]]

**Six disciplines, six different questions. One feature needs all of them, and a team that only knows how to code answers five by accident.**

## The six

| Discipline | Its question | Smallest artifact |
|---|---|---|
| [[Agile Requirements]] [*](http://agilemodeling.com/essays/agileRequirements.htm) | What outcome does the user need? | A story card |
| [[Agile Analysis]] [*](http://agilemodeling.com/essays/agileAnalysis.htm) | What rules and exceptions apply? | Examples with numbers |
| [[Agile Design]] [*](http://agilemodeling.com/essays/agileDesign.htm) | How does this piece work? | A sequence sketch |
| [[Agile Architecture]] [*](http://agilemodeling.com/essays/agileArchitecture.htm) | What is expensive to undo? | A decision record |
| [[Agile Enterprise Architecture]] [*](http://agiledata.org/essays/enterpriseArchitecture.html) | What must all teams share? | A one-page guardrail list |
| [[Agile Data Modeling]] [*](http://agiledata.org/essays/agileDataModeling.html) | What must be remembered, and how? | A migration script |

## One feature, run through all six

"Let a patient reschedule an appointment."

1. **Requirements:** move it without phoning the clinic.
2. **Analysis:** allowed until 24 h before; after that, a €20 fee.
3. **Design:** hold the new slot, then release the old one.
4. **Architecture:** the clinic calendar is the source of truth; we call it, we don't copy it.
5. **Enterprise:** use the company's single patient ID.
6. **Data:** keep every move as a history row, so a fee dispute can be settled.

## How to use it

In refinement, walk the six in 10 minutes. Mark each **known**, **guess** or **n/a**. Start work on the guess that would destroy the most code if wrong. Here: whether the calendar allows a hold at all.

## What kills it

- One specialist per row, handing documents downward. That is waterfall with shorter names. Hold all six in one team.
- Skipping rows 2 and 6. Fees and history are where the lawsuits and rewrites live.

---
Related: [[Systems thinking]]
