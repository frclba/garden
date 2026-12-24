---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Session Types]]

**On day one of the sprint, agree how the stories fit together before anyone opens an editor.**

Whole team, 1–2 hours for a two-week sprint.

## Per story, 15 minutes

1. **Read the acceptance criteria aloud.**
2. **Sketch the path:** screen, call, data.
3. **Fix the contracts:** endpoint, fields, errors.
4. **Cut tasks** of one day or less.
5. **Name the scary part** and do it first.

## What the wall looks like

Story: "Join a waitlist for a full class."

```
[Button "Join waitlist"]
   -> POST /classes/{id}/waitlist
      200 {position: 3} | 409 already_booked
   -> table waitlist(class_id, member_id, joined_at)
   -> on cancellation: notify #1, hold 30 min
```

| Task | Owner | Note |
|---|---|---|
| Migration | Caio | Blocks the rest |
| Endpoint + tests | Caio | |
| Button and states | Ines | Mock the API, contract above |
| Hold timer | Sam | **Never done one: spike Monday** |

Ines can start immediately because the contract is on the wall. That is the payoff.

## Then check the set

- Do two stories change the same table or screen? Order them.
- Can each be demoed alone?
- Too much? Drop one now, openly, rather than on day nine.

## What kills it

- Modeling every story to the last field. Sketch until the builder says "I can start".
- A lead who designs, while others copy tasks.
- Stories seen for the first time today. Run [[Look-Ahead Modeling]] the sprint before.

Keep it distinct from [[Requirements Envisioning]] and [[Architectural Envisioning]], which look at the whole product. To run the room well, borrow the script from [[Agile Modeling Session]].

---
Related: [[After-Action Review]]
