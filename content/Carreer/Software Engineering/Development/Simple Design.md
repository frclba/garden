---
tags:
  - area/tech
  - context/building
---
[[Development]] | [[Software Architecture]]

**Design for the change you have today and keep the code soft enough for the one you can't see. Every guess about the future is code you will maintain and never use.**

[[Software Architecture]] is the handful of choices that hurt to reverse: the language, the database, who owns which data. Design is everything else, and it happens every hour, at the keyboard.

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

## Habits that keep it soft

* **Rule of three.** Copy once. On the third copy, extract. An early abstraction costs more than two duplicates.
* **YAGNI.** You aren't gonna need it. The "flexible" parameter with one caller is a lie in the signature.
* **Tests before surgery.** [[Test-Driven Development]] is what lets you cut without fear.
* **Ten minutes with a pen** before a gnarly piece. One question, two people, one drawing. Then wipe it. The code carries the design.
* **Pay the debt you touch.** Clean the file you are in. Skip the grand cleanup, because it never gets approved twice.

## How code goes hard

* **Fear.** When people whisper "don't touch that file", design has stopped. That file is your next job.
* **"We'll refactor later."** Later has no ticket.
* **Pattern collecting.** A factory that builds one thing. Agents love these. Ask for the version with half the files.
* **Refactoring as a hobby.** If no feature got easier, you moved furniture.

---
Related: [[Classes]], [[Single Source Information]], [[Maintenance]], [[how_to_software_engineer|How to Software Engineer]], [[Optionality]], [[Kaizen]]
