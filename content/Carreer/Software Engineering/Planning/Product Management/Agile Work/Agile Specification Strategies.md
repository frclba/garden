---
tags:
  - area/tech
  - context/product
---
[[Agile Work]]

**Every rule needs one home. Put it where it will break loudly if it goes false.**

## Choose the home

| The fact | Home | How you learn it is stale |
|---|---|---|
| Business rule | [[Executable Specifications]] [*](http://agilemodeling.com/essays/executableSpecifications.htm) | Build goes red |
| Code behaviour | [[Test-Driven Development]] [*](http://agiledata.org/essays/tdd.html) | Build goes red |
| Reason for a choice | [[Agile Documentation]] [*](http://agilemodeling.com/essays/agileDocumentation.htm) | Review |

## Three timing rules

- **[[Document Continuously]]** [*](http://agilemodeling.com/essays/documentContinuously.htm): the doc changes with the code.
- **[[Document Late]]** [*](http://agilemodeling.com/essays/documentLate.htm): polish only what has settled.
- **[[Single Source Information]]** [*](http://agilemodeling.com/essays/singleSourceInformation.htm): state it once, link the rest.

## One rule, all the way down

"Free cancellation until 24 hours before check-in."

```gherkin
Scenario: cancel 25 hours before
  Given a booking with check-in Friday 15:00
  When the guest cancels Thursday 14:00
  Then the refund is 100%

Scenario: cancel 23 hours before
  Given a booking with check-in Friday 15:00
  When the guest cancels Thursday 16:00
  Then the first night is charged
```

Writing it exposes two questions: whose time zone, and what about exactly 24 hours? Ask before coding. Then add both as scenarios.

The help page says "see the cancellation time on your booking", which the system computes. The number 24 lives in one config value.

## What kills it

- The same rule in the code, the FAQ, a slide and a support macro.
- Specs that describe clicks ("press blue button") instead of rules.
- Writing the spec after the code, so it confirms whatever was built.

---
Related: [[Logic]]
