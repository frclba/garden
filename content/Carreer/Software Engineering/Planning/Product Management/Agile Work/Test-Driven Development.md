---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Specification Strategies]]

**Red, green, refactor: write a failing test, pass it the dumbest way, then clean up.**

Kent Beck's *Test-Driven Development: By Example* (2002) set out the practice. A cycle should take minutes.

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

## What it buys

Teams at Microsoft and IBM using TDD shipped 40–90% fewer pre-release defects than comparable teams, with 15–35% more initial development time (Nagappan and colleagues, 2008).

## Start on a bug

Next bug: write the test that reproduces it, watch it fail, fix. Zero argument needed.

## What kills it

- Never seeing red. The test may check nothing.
- Mocking everything, so tests pass while the system is broken.
- Testing private methods: every refactor breaks the suite.
- Skipping step 4. You keep the green mess.

Spikes are exempt; throw them away, then build with tests. For rules the business reads, use [[Executable Specifications]].

---
Related: [[Agile Documentation]], [[Agile Design]], [[Make Bold Guesses and Weed Out the Failures]]
