---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Modeling Sessions]]

**Stuck or disagreeing? Grab one person, draw for ten minutes, go back to work.**

No invite, no agenda. The question is hot and the context is loaded in both heads.

## The moves

1. **Ask in one sentence:** "What happens if the webhook arrives before we save the order?"
2. **Draw it** as time moving downward.
3. **Put a finger on the arrow that hurts.**
4. **Try one nasty case:** twice, late, never.
5. **Leave with a test name.**

## A storm, as drawn

```
App           Server          Payment
 |--- pay ----->|                |
 |              |--- charge ---->|
 |              |<-- webhook ----|   arrives first!
 |              |  save order    |
 |              |  (marks unpaid)|   BUG
```

Fix, agreed in 8 minutes: save the order as `pending` before charging. Test: `webhook_before_save_still_marks_paid`.

## Triggers

- You have reread the same code for 20 minutes.
- You are about to add a flag to work around something.
- Two people use one word for two things.
- You are inventing a business rule. Storm with the business, not with a developer.

## Remote version

Shared board link pinned in the team channel, call without scheduling, camera optional. Paste the final picture into the ticket.

## What kills it

- Asking permission or waiting for a slot.
- Passing 20 minutes. Turn it into an [[Agile Modeling Session]].
- Interrupting a colleague's deep work all day. Batch small questions, or agree on two quiet blocks.
- Walking away with no decision and no owner.

Questions you can see coming belong in [[Look-Ahead Modeling]].

---
Related: [[Inclusive Tools & Techniques]], [[Life as a Feedback Loop]]
