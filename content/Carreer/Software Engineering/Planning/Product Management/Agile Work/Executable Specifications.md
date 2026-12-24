---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Specification Strategies]]

**An executable specification is a business rule written so that a machine can run it and a business person can read it.**

Dan North described Behaviour-Driven Development in 2006; Gojko Adzic's *Specification by Example* (2011) collected how teams do it.

## Recipe

1. **Three amigos** (business, developer, tester), 30 minutes per story.
2. **Write examples**, mostly at the edges of each rule.
3. **Automate** before building the feature. Watch it fail.
4. **Run on every commit.**
5. **Show the report** to the person who owns the rule.

## A spec table

Rule: delivery is free from €50 for members, €80 for others.

```gherkin
Scenario Outline: delivery fee
  Given a <customer> with a basket of <total>
  When they check out
  Then delivery costs <fee>

  Examples:
    | customer | total | fee  |
    | member   | 49.99 | 4.90 |
    | member   | 50.00 | 0.00 |
    | guest    | 79.99 | 4.90 |
    | guest    | 80.00 | 0.00 |
```

Four rows settle "from or above?" and leave one open: is the total before or after the discount code? Add the fifth row once someone decides.

## Tools

Cucumber, behave (Python), Reqnroll (.NET), or a plain table-driven unit test if nobody outside the team reads it. The plain test is often the right call.

## Keep it healthy

- Say *what*, never *how*: no buttons, no CSS selectors.
- Test rules below the interface; a few end-to-end paths are enough.
- One scenario, one rule.

## What kills it

- Testers writing Gherkin alone, unread by the business. You bought a slower test language.
- 2,000 browser scenarios taking an hour and failing at random.

---
Related: [[Test-Driven Development]], [[Agile Documentation]], [[Document Continuously]], [[Science Is an Error-Correcting Mechanism]]
