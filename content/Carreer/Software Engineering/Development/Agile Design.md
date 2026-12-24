---
tags:
  - area/tech
  - context/building
---
[[Development]] | [[Agile Architecture]]

**Design for the change you have today and keep the code soft enough for the one you can't see. Every guess about the future is code you will maintain and never use.**

[[Agile Architecture]] is the handful of choices that hurt to reverse: the language, the database, who owns which data. Design is everything else, and it happens every hour, at the keyboard.

## Kent Beck's four rules

In order. When two collide, the higher one wins.

1. **Passes the tests.** It works, and you can prove it.
2. **Reveals intention.** A stranger reads it once and gets it.
3. **No duplication.** Every rule lives in one place.
4. **Fewest elements.** No class, layer or option without a job today.

## The move

Beck again: make the change easy (this may be hard), then make the easy change. Two steps, two commits.

```python
# Today: one more shipping company, one more branch.
def cost(company, kg):
    if company == "correios": return 12 + 3 * kg
    if company == "jadlog":   return 9 + 4 * kg

# Commit 1: same behaviour, new shape. Tests stay green.
RATES = {"correios": (12, 3), "jadlog": (9, 4)}
def cost(company, kg):
    base, per_kg = RATES[company]
    return base + per_kg * kg

# Commit 2: the feature is now one line.
RATES["loggi"] = (10, 3)
```

Never mix the two in one commit. When something breaks, you need to know which one did it.

## One-way and two-way doors

Jeff Bezos sorted decisions this way in his 2015 letter to shareholders. A two-way door lets you walk back, so decide fast. A one-way door doesn't, so slow down.

| Two-way, decide today | One-way, sleep on it |
| --- | --- |
| Function and class names | Public API shape |
| Folder structure | Data you delete |
| UI library in one screen | Primary keys and tenancy |
| Which cache | What you promise in a contract |

The craft is turning the right column into the left one. Hide the payment provider behind your own small interface and it becomes a two-way door.

## Habits that keep it soft

* **Rule of three.** Copy once. On the third copy, extract. An early abstraction costs more than two duplicates.
* **YAGNI.** You aren't gonna need it. The "flexible" parameter with one caller is a lie in the signature.
* **Tests before surgery.** [[Test-Driven Development]] is what lets you cut without fear.
* **Ten minutes at the whiteboard.** An [[Agile Modeling Session]] before a gnarly piece, then wipe it. The code carries the design.
* **Pay the debt you touch.** Clean the file you are in. Skip the grand cleanup sprint, because it never gets approved twice.

## How code goes hard

* **Fear.** When people whisper "don't touch that file", design has stopped. That file is your next job.
* **"We'll refactor later."** Later has no ticket.
* **Pattern collecting.** A factory that builds one thing.
* **Refactoring as a hobby.** If no feature got easier, you moved furniture.

---
Related: [[Classes]], [[Look-Ahead Modeling]], [[Maintenance]], [[how_to_software_engineer]], [[Optionality]], [[Kaizen]]
