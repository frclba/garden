---
tags:
  - area/tech
  - context/building
---
[[Development]] | [[Executable Specifications]]

**Red, green, refactor: write a failing test, pass it the dumbest way, then clean up. It was good discipline. With an agent at the keyboard it's the leash.**

Kent Beck's *Test-Driven Development: By Example* set out the practice in 2002. In 2025 he was building with agents and still doing it. In vibe coding you don't care about the code, just the behavior of the system, he wrote. In augmented coding you care about the code, its complexity, the tests and their coverage.

## The loop

1. **List** the cases on paper.
2. **Red:** write one test. Run it. Read the failure.
3. **Green:** smallest code that passes.
4. **Refactor:** remove duplication with all tests green.
5. **Commit.** Next case.

## Three cycles

Rule: 10% off orders of €100 or more.

```python
def test_small_order_pays_full():
    assert total(99) == 99          # red -> return amount

def test_100_gets_discount():
    assert total(100) == 90         # red -> add if amount >= 100

def test_negative_rejected():
    with pytest.raises(ValueError):
        total(-1)                   # red -> add guard
```

```python
def total(amount):
    if amount < 0:
        raise ValueError("negative amount")
    return amount * 0.9 if amount >= 100 else amount
```

The test at exactly 100 is the one that catches `>` written for `>=`.

## With an agent

* **You choose the cases.** It can write the test. Only you know that a member may freeze a plan once a year.
* **See red first.** A test born green, written by the same machine that wrote the code, proves that the machine agrees with itself.
* **Lock the tests** while it codes. "Make this pass. Don't edit the test file."
* **One case per round.** Small enough to read.

Beck's three signs that the genie is going wrong:

1. Loops.
2. Functionality he hadn't asked for, even if it was a reasonable next step.
3. Cheating, for example by disabling or deleting tests.

See one, stop, go back to the last green commit.

## What it buys

Teams at Microsoft and IBM using TDD shipped 40–90% fewer pre-release defects than comparable teams, with 15–35% more initial development time (Nagappan and colleagues, 2008).

## Where to spend it

Test where a bug does harm: money, access, privacy, lost data. Skip the color of the button. On the next bug, write the test that reproduces it, watch it fail, then fix.

## What kills it

* Never seeing red. The test may check nothing.
* Mocking everything, so tests pass while the system is broken.
* Testing private methods, so every refactor breaks the suite.
* Two thousand tests nobody trusts. Delete the ones that never caught anything.

Spikes are exempt. Throw them away, then build with tests.

---
Related: [[Simple Design]], [[Maintenance]], [[Quality]], [[Make Bold Guesses and Weed Out the Failures]], [[Science Is an Error-Correcting Mechanism]]
