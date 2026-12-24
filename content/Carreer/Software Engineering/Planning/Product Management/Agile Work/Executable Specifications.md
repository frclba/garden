---
tags:
  - area/tech
  - context/product
---
[[Requirements Engineering]] | [[Agile Working]]

**Write the rule so that a machine can run it and a business person can read it. When an agent writes the code, the spec is the part you own.**

Dan North described Behaviour-Driven Development in 2006, and Gojko Adzic's *Specification by Example* came out in 2011. For years it was a good habit that few teams kept. Then the machines learned to code, and the bottleneck moved from typing to saying exactly what you mean. Tools now start there: Kiro turns every feature into `requirements.md`, `design.md` and `tasks.md` before it writes a line.

## The spec that fits on one screen

```
GOAL      a tenant reports a repair with a photo, from a phone
WHY       the right tradesperson comes the first time
DONE WHEN
  - a photo up to 10 MB attaches on a phone
  - "gas smell" skips the queue and shows the emergency number
  - the tenant gets a reference number in under 1 minute
NOT NOW   chat, payments, landlords' view
DON'T TOUCH  the login, the billing tables
PROVE IT  run `npm test repairs`, then show me the screen
```

**NOT NOW** and **DON'T TOUCH** do the heavy work. An agent fills every silence with a guess, and so does a contractor.

## Examples beat adjectives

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

Four rows settle "from or above?" and leave one open: is the total before or after the discount code? That question is worth more than the code. Go and ask it.

## Find the rules in twenty-five minutes

1. **Take one real case.** Last week's order, invoice or complaint.
2. **Ask "and what if?"** until it hurts. Twice, late, empty, cancelled, on the 31st.
3. **Write each answer as a row.** Numbers and names, no adjectives.
4. **Park what nobody can answer.** One name and one date beside it.
5. **Stop** when new cases repeat old rows.

## Cut it thin

| Cut by | First slice |
| --- | --- |
| **Path** | The normal repair. The emergency comes next |
| **Rule** | One property type |
| **Data** | Text only, then photos |
| **Step** | Report now, track the status later |

Every slice must be useful to a tenant. "The database part" is useful to nobody.

## What kills it

* **A forty-page spec.** You rebuilt waterfall and gave it a new name. Spec the slice you ship this week.
* **A spec that says how.** No buttons, no CSS selectors, no class names.
* **A spec and a test that disagree.** Delete the prose. The test is the truth.
* **Reading the summary in place of the diff.** The agent says it's done. The test says whether.

---
Related: [[Test-Driven Development]], [[Single Source Information]], [[Prioritized Work]], [[First Principles thinking]], [[Good Explanations Are Hard to Vary]], [[REQUESTS]]
