---
tags:
  - area/tech
  - context/product
---
[[Product Management]] | [[Kanban]]

**Your feature took three days of work and six weeks to arrive. Speeding up the three days is pointless. Attack the waiting.**

![[Pasted image 20220713130612.png]]

A value stream is every step between "a customer wants something" and "the customer has it". Toyota mapped it with a pencil on the factory floor. Software has the same pipe, with invisible inventory: open branches, tickets in review, designs nobody built.

[The Scaled Agile Framework](https://www.scaledagileframework.com/value-streams/) splits it in two:

* **Operational value stream.** How the customer gets served. Order, pick, pack, deliver.
* **Development value stream.** How you build the systems that do the serving. Idea, code, release.

## The map

Take one real ticket that shipped last month. Write the dates.

| Step | Work | Wait before it |
| --- | --- | --- |
| Approved | 1 h | 9 days |
| Designed | 6 h | 5 days |
| Coded | 12 h | 7 days |
| Reviewed | 1 h | 3 days |
| Tested | 3 h | 6 days |
| Released | 1 h | 8 days |
| **Total** | **24 h** | **38 days** |

Three working days inside about forty-one. **Flow efficiency: 7%.** Hire a coder twice as fast and you save less than one day. Release every day in place of every two weeks and most of those last eight days vanish.

These numbers are an example. Do yours. Most first maps are uglier.

## Little's law

```
lead time = work in progress / throughput

20 open items, 4 finished per week -> 5 weeks each
 8 open items, 4 finished per week -> 2 weeks each
```

Nobody typed faster. You stopped starting. John Little proved it in 1961 and it holds for a bank queue, a hospital and a Jira board.

## Find the one bottleneck

Eli Goldratt's *The Goal* gives the order of attack:

1. **Find** the step with the longest queue in front of it.
2. **Squeeze it.** The bottleneck person does nothing except the bottleneck job. Take away his meetings.
3. **Slow the others** to its pace. Work piled before it is waste with a nice chart.
4. **Then spend** on more capacity.
5. **Go back to one.** The bottleneck moved.

An hour saved anywhere else is an hour of prettier queue.

## Cut the waiting

* **Handoffs.** Each one loses days and half the story. One team, from idea to production, as *Team Topologies* argues.
* **Batches.** Ten changes in one release means ten suspects when it breaks. Ship one.
* **Approvals.** Replace "ask permission" with a written rule and a spending limit.
* **Big tickets.** Slice until it fits in two days.
* **Review.** Agree on it: no pull request sleeps overnight.

## Watch these four numbers

The DORA research tracks deploy frequency, lead time for a change, change failure rate, and time to recover. Its surprise finding: the fast teams are also the stable ones. Small batches buy both.

---
Related: [[Prioritized Work]], [[Service blueprinting]], [[Squads]], [[Lean Startup]], [[Leverage Points]], [[Business management]]
