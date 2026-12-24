---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Related Techniques in Agile]]

**The old system is the only complete specification you own. Read its behaviour before you replace any of it.**

Joel Spolsky called the from-scratch rewrite the single worst strategic mistake a software company can make (2000, about Netscape). Those ugly branches are years of bug fixes.

## Two-week reconnaissance

1. **Shadow a user** for half a day. Note every workaround and side spreadsheet.
2. **List the doors:** every input, output, scheduled job, report, shared table.
3. **Pull usage from logs.** Screens nobody opened in 90 days go on the "delete?" list. Check yearly jobs by hand.
4. **Pin behaviour** with characterisation tests (Michael Feathers, *Working Effectively with Legacy Code*): feed real inputs, record real outputs, even odd ones.

## Door inventory

| Door | Used by | Frequency | If it stops |
|---|---|---|---|
| Nightly price file | 40 shops | Daily 02:00 | Wrong shelf prices |
| `/export` CSV | Accountant | Month end | Books not closed |
| Screen 14 "manual override" | Unknown | 3 times a year | **Find out** |

## Then strangle it

Martin Fowler's Strangler Fig: put a router in front, move one capability behind it, compare old and new outputs on live traffic, switch, delete the old code. Repeat.

```
request -> router --> new: pricing
                 \--> old: everything else
```

## Why small steps

In April 2018 the British bank TSB moved its customers to a new platform in one weekend. Many were locked out for weeks, and regulators later fined it £48.65 million.

## What kills it

- "Parity with the old system" with no list of what the old system does.
- Running old and new forever. Each slice needs a delete date.
- Rewriting the stable part that nobody needs to change. Leave it.

Feed the slices into [[Prioritized Work]], riskiest door first.

---
Related: [[Agile Data Modeling]], [[Seeing Like a State]]
