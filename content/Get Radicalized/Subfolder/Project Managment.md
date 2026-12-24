---
title: "Project Management (Triple Constraint)"
tags:
  - area/tech
  - context/product
---
[[Project Management]] | [[Management]] | [[how_to_software_engineer]]

**Scope, time, money. You may fix two. The third one moves, and if you pretend it doesn't, quality pays in secret.**

Martin Barnes drew the triangle in 1969. Every project fight since then is one person pulling a corner and denying that the other two moved.

## Choose the corner that gives

Settle it on day one, in writing, before anybody is tired.

| Project | Fixed | Fixed | Flexes |
| --- | --- | --- | --- |
| Conference website | Date | Money | **Scope** |
| Pacemaker firmware | Scope | Quality | **Time, then money** |
| Moon landing | Date | Scope | **Money** |
| Side project | Money | Scope | **Time** |

For software the default is simple: fix the date and the team, flex the scope. You can demo half the features. You can't demo half the date.

## Brooks's law

Fred Brooks ran OS/360 at IBM and wrote the scar down in 1975: **adding manpower to a late software project makes it later.** The new people need teaching from the only ones who know, and every head adds conversations.

```
channels = n × (n − 1) / 2

 4 people ->  6
 8 people -> 28
12 people -> 66
```

He added that nine women can't make a baby in one month. Some work doesn't split.

## Four ways to run it

* **Waterfall.** All the plan first. Right for a bridge, or any case where changing your mind costs concrete.
* **Agile.** Short loops, real users, plan again. Right when you will learn what you want by seeing it. See [[Agile Mindset]].
* **Lean and [[Kanban]].** Limit what is open. Right for a stream of requests that never ends.
* **Hybrid.** A fixed date outside, loops inside. What most good teams really do.

## The website that enrolled six people

HealthCare.gov went live on 1 October 2013 with a date fixed by law, a scope that kept changing, 55 contractors and no single person in charge. Full testing came in the last two weeks. Six people managed to enroll on the first day. The rescue team that followed was tiny. It held open stand-up meetings every day, let the person who knew the problem speak in place of the manager, fixed the worst item first, and had the site working in about two months.

## Scope creep has a script

It arrives as "one small thing". Never answer yes or no. Answer with the triangle.

> "Happy to. It's about four days. Do we drop the reports, move the date to the 18th, or save it for version two?"

You stay helpful. They choose, and they see the price. Do it three times and the small things stop coming.

## Weekly checks

1. What finished? Working and tested. "90% done" is zero.
2. What is the one thing on the critical path today, and who is on it?
3. Which risk got closer? See [[Active Stakeholder Participation]] for who hears it first.
4. What can we cut? Ask it every week, even when green. See [[Prioritized Work]].

---
Related: [[Product Management]], [[Planning]], [[Stakeholder]], [[Business management]], [[principal-agent problem]], [[How To Conduct Meetings]]
