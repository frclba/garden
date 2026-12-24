---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Specification Strategies]]

**Write a document only when you can name who reads it, what they do after reading, and who updates it.**

The Agile Manifesto ranks working software over *comprehensive* documentation. It keeps documentation on the list. Cut the volume, keep the pages that someone acts on.

## The three-name test

Before you start a page, fill this in. A blank means don't write it.

```
Reader:  on-call engineer, 3 a.m.
Action:  restart the payment worker without double-charging
Owner:   payments squad, updated in the same pull request
```

## The kit most teams need

| Page | Length | Updated when |
|---|---|---|
| README: run it locally | 1 screen | Setup changes |
| Decision records | 10 lines each | Never edited, only superseded |
| Runbook per alert | Numbered commands | After each incident |
| API contract | Generated from code | Every build |
| User help | Per task | The interface settles |

## Four rules

- **[[Document Continuously]]**: the page changes in the same commit as the behaviour.
- **[[Document Late]]**: wait for the thing to stop moving.
- **[[Single Source Information]]**: one fact, one home, links everywhere else.
- **[[Executable Specifications]]**: if a test can state it, let the test state it.

## Write the why

Code shows what happens. It cannot show the option you rejected. "We poll every 5 minutes because the supplier bans webhooks" saves the next person a week of "improving" it.

## What kills it

- Templates with 14 mandatory headings, 11 of them "N/A".
- A wiki with no owners and no delete button.
- Screenshots of an interface that changes weekly.

Delete on sight any page that lies. A wrong page costs more than a missing one, because people believe it. [[Test-Driven Development]] and [[Agile Requirements]] carry much of the load so prose doesn't have to.

---
Related: [[Writing]]
