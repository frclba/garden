---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Disciplines]] | [[Agile Architecture]]

**Standardise what crosses team lines. Leave everything inside a team alone.**

Conway's law (1968): organisations ship designs that copy their communication structure. So enterprise architecture is as much about who talks to whom as about boxes.

## The method

1. **Draw one page:** every system, its owning team, every arrow between them. No owner means a fire waiting.
2. **Write guardrails**, ten at most, each with its automatic check.
3. **Build the paved road:** login, deploy, logs, payments offered as self-service. Teams take it because it is the easy way.
4. **Send architects into teams** at least two days a week, with commits.
5. **Meet monthly:** one engineer per team, 60 minutes, only cross-team decisions.

## Guardrail table

| Guardrail | Check | Exception |
|---|---|---|
| Services talk through published APIs, never another team's tables | DB permissions deny it | Named, with end date |
| One customer ID everywhere | Contract test | None |
| Personal data tagged in schema | CI fails untagged columns | Privacy lead |
| Every service has an owner and an alert | Catalogue scan nightly | None |

A standard without a check is a suggestion. A check without an exception path breeds shadow systems.

## The metric

Count the days a team waits for another team or a review board before it can ship. Drive that number down. The architecture group exists to shrink it.

## What kills it

- A review board that meets fortnightly and says "no".
- A 200-page target architecture dated three years ago.
- A platform made mandatory before it is good.

Read the map next to [[Squads]]: redraw a team boundary and half the integration problems move with it.

---
Related: [[Agile Data Modeling]], [[Complex systems]]
