---
title: "Producer–Consumer With a Published Interface"
tags:
  - area/tech
  - context/design
---
[[CRC Model]] | [[Software Architecture]]

**Never be concerned with who needs the information. Never be concerned with where the information is coming from. You are a consumer and a producer of information.**

When you start wondering where the data comes from or where it goes, you create dependencies, and those are to be avoided at all costs.

When the data is needed, you build an interface to get that data, and a means for others to get the data from you.

**The most important thing is to know what you are responsible for and produce that.**

This creates an extensible and scalable system. You can see what's used and what isn't, and parts can be taken out or inserted with no impact on the system.

* Each class must be responsible for a specific thing and ONLY that thing.
* It must have an interface of some sort, which others use to get the data from you without you knowing who or what they are.

If you do that, you will be fine. Changes to the system will not cause massive rework because you tied all the entities together.

## In code

```ts
type OrderPaid = { v: 1; orderId: string; cents: number; paidAt: string };

// The producer knows its job and the shape it publishes.
bus.publish("order.paid", { v: 1, orderId, cents, paidAt } satisfies OrderPaid);

// Consumers come and go. The producer never hears about it.
bus.subscribe("order.paid", sendReceipt);
bus.subscribe("order.paid", updateLedger);
```

Adding a loyalty program is one new `subscribe`. Nobody opens the order code.

## In the wild

* **David Parnas, 1972.** His paper on splitting systems into modules gave the rule its name, information hiding: draw each boundary around a decision that is likely to change.
* **The Bezos mandate.** Around 2002 he ordered every Amazon team to expose its data and functions through service interfaces, with no back doors into another team's database. Steve Yegge told the story in 2011. The company that had to talk to itself through interfaces was ready to sell them, and AWS followed.
* **Unix pipes.** `sort` has no idea `uniq` exists. That is why they have worked together for fifty years.
* **Kafka.** LinkedIn built a log that producers write to and any number of consumers read at their own pace.

## Rules for the interface

1. **Publish facts in the past tense.** `order.paid` leaves the reader free. `sendReceiptEmail` is an order in disguise.
2. **Version it from day one.** Add fields freely. Never rename or repurpose one.
3. **Keep your tables private.** A shared database is an interface nobody agreed to.
4. **Expect duplicates.** Most queues deliver at least once. The consumer checks the id.
5. **Bound the queue.** A fast producer fills memory. Choose now: block, drop or spill to disk.
6. **Document what you promise.** Hyrum's Law says that with enough users, every observable behaviour will be depended on by somebody. Even the bugs.

## It breaks when

The consumer needs an answer right now. A login has to say yes or no, so use a direct call there. It also breaks when nobody can trace a message across six services, so put a correlation id in every event from the first day.

---
Related: [[Classes]], [[Responsibilities]], [[Collaborations]], [[Systems thinking]], [[Holocracy]]
