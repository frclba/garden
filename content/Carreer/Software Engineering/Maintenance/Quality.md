---
tags:
  - area/tech
  - context/building
---
[[Maintenance]]

**A good performing organization spends 80% of its effort in [[Fix the System, Not the Symptom|preventing problems]]. A low performing one spends most of its effort correcting symptoms instead of causes.**

Quality improvement must be focused on [[Systems thinking|processes, not people]]. A process of quality will lead to a product of quality. And it is the responsibility of everyone involved, so put it where nobody can skip it: in the checks that run on every change.

## Three ways to look at it

* **The user's.** The degree to which the customer realizes that the software meets their expectations. This includes subjective things that go beyond the function.
* **The product's.** Products with good internal quality will have good external quality. Mess inside becomes bugs outside, a few months later.
* **The value.** How much a customer is [[Lean Pricing|willing to pay]] for a given level of quality. A weekend tool and a pacemaker sit at different ends, and both can be right.

## McCall's questions

Jim McCall wrote the list for the US Air Force in 1977. It still works as a review of anything you ship, whoever typed it.

* **Correctness:** does it do what the customer wants?
* **Reliability:** does it do it accurately all the time?
* **Efficiency:** does it do it quickly?
* **Integrity:** is it safe?
* **Usability:** can I use it?
* **Maintainability:** can it be fixed?
* **Testability:** can it be tested?
* **Flexibility:** can it be changed?
* **Portability:** can it be used in another environment?
* **Reusability:** does it have parts that can be reused?
* **Interoperability:** can it talk to another system?

Pick the three that matter for this product and give each one a number. All eleven at once means none.

## Measure to decide

Measurement helps us to understand, control and improve. It must meet the need of someone who will make a decision with it. So write four lines before you collect anything:

1. The problem.
2. The number, and how it is calculated.
3. Who looks at it, and when.
4. What we will do if it is bad.

No line four, no metric.

| Worth watching | Tells you |
| --- | --- |
| Changes that broke something, out of all changes | Is the process safe? |
| Time from broken to working again | Can we survive a bad day? |
| Bugs found by users, out of all bugs | Do our checks look in the right place? |
| Customers who leave | Does any of it matter to them? |

**Never count lines of code, tickets closed or tests written.** A machine will give you a million of each by Friday.

## The gate

Every change, from a person or an agent, passes the same door: types, tests, a security scan, a preview somebody opened. Automatic, in under ten minutes. If the door is slow, people climb through the window.

---
Related: [[Usability test]], [[Test-Driven Development]], [[Fix the System, Not the Symptom]], [[Kaizen]], [[Simple Design]]
