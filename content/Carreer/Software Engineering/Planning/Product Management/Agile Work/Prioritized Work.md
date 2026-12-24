---
tags:
  - area/tech
  - context/product
---
[[Product Management]] | [[Kanban]]

**Keep one list, strictly ranked. Pull from the top. No ties.**

Two "priority one" items means somebody chooses at random, on a Tuesday. And now that anything can be built in a day, the list is the strategy. The cost of a bad idea used to be the month it took to build. Today it's the feature you support for five years.

## Rank by the cost of waiting

Don Reinertsen's rule: divide what a week of waiting costs by the weeks the job takes. Highest goes first.

| Item | Cost per week late | Size (weeks) | Score | Order |
| --- | --- | --- | --- | --- |
| Fix failed renewals | €4,000 | 1 | 4000 | 1 |
| New tax rule, due 1 April | €6,000 after deadline | 3 | 2000 | 2, start in time |
| Dark mode | €100 | 2 | 50 | 3 |

Rough numbers are fine. The argument they start is the point. A dated item must start early enough to finish, whatever its score says today.

## Count the whole cost

Size used to mean "how long to code it". Count this too:

* **Reading it.** Somebody must understand every change that ships.
* **Keeping it.** Every feature is a small mortgage: support, bugs, one more screen to explain.
* **What it hides.** The tenth button makes the other nine harder to find.

## The page that comes before the list

```
FOR       independent physiotherapists
WHO       lose money to no-shows
IT DOES   booking, reminders, deposit
IT DOES NOT  billing insurers, video calls
SUCCESS   no-shows from 15% to 5% in 6 months
UNKNOWN   will patients pay a deposit?
```

The "does not" line saves more weeks than any other. Then test the unknown before you build: ask ten clinics to take a deposit by payment link for two weeks. If patients refuse, you lost an afternoon.

## Fifteen minutes a week

1. **One person owns the order.** A committee is zero deciders.
2. A new item goes *above* or *below* a named neighbour.
3. Only the top three get detail.
4. Delete anything untouched for two months. The important ones come back.

## Say no, in words

> "Yes, if it goes above X and X moves to May. Do you want that trade?"

## What kills it

* The loudest person inserting work with nothing removed.
* Five things in progress per person.
* Ranking by who asked.
* Building it because it was easy.

---
Related: [[Hierarchy of Competing Goals]], [[Value Streams]], [[Role of a PM]], [[Net Present Value What Future Income Is Worth Today]], [[Reject Most Advice]], [[strategy]]
