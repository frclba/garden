---
tags:
  - area/tech
  - context/building
---
[[Maintenance]] | [[Software Architecture]]

**The old system is the only complete specification you own. Read its behaviour before you replace any of it.**

Joel Spolsky called the from-scratch rewrite the single worst strategic mistake a software company can make (2000, about Netscape). Those ugly branches are years of bug fixes. Rewriting got cheaper since then. Knowing what the old thing really does didn't.

## Two weeks of reconnaissance

1. **Shadow a user** for half a day. Note every workaround and side spreadsheet.
2. **List the doors:** every input, output, scheduled job, report, shared table.
3. **Let an agent read the code** and write what each door does. Then check it against the logs, because comments lie and so do summaries.
4. **Pull usage.** Screens nobody opened in 90 days go on the "delete?" list. Check yearly jobs by hand.
5. **Pin the behaviour** with characterisation tests (Michael Feathers, *Working Effectively with Legacy Code*): feed real inputs, record real outputs, even the odd ones.

## The door list

| Door | Used by | Frequency | If it stops |
| --- | --- | --- | --- |
| Nightly price file | 40 shops | Daily 02:00 | Wrong shelf prices |
| `/export` CSV | Accountant | Month end | Books not closed |
| Screen 14 "manual override" | Unknown | 3 times a year | **Find out** |

## Then strangle it

Martin Fowler's Strangler Fig: put a router in front, move one capability behind it, compare old and new outputs on live traffic, switch, delete the old code. Repeat.

```
request -> router --> new: pricing
                 \--> old: everything else
```

With pinned behaviour on one side and a router on the other, a machine can rewrite the middle all night and you will know by morning whether it's the same.

## Why small steps

In April 2018 the British bank TSB moved its customers to a new platform in one weekend. Many were locked out for weeks, and regulators later fined it £48.65 million.

## What kills it

* "Parity with the old system" with no list of what the old system does.
* Running old and new forever. Each slice needs a delete date.
* Rewriting the stable part that nobody needs to change. Leave it.

---
Related: [[Database Migrations]], [[Test-Driven Development]], [[Prioritized Work]], [[Seeing Like a State]], [[FullStack WebApp 2.0]]
