---
tags:
  - area/tech
  - context/building
---
[[how_to_software_engineer|How to Software Engineer]]

**Small functions you know by heart beat big frameworks you half understand. Write these three from memory, then ask what each one costs.**

- [[DAO]]
- [[Introduction to Cybersecurity]]
- [[Quant]] — programming applied to financial models
- [[Coding]] and [[Web design]] — the fundamentals

## Array diff

A difference function: it subtracts one list from another and returns the result. It should remove all values from list `a` which are present in list `b`, keeping their order.

```js
function arrayDiff(a, b) {
  return a.filter(e => !b.includes(e));
}
```

**The cost:** `includes` walks all of `b` for every item of `a`. Two lists of 10,000 means up to 100 million checks. A `Set` answers in one step.

```js
function arrayDiff(a, b) {
  const drop = new Set(b);
  return a.filter(e => !drop.has(e));
}
```

## Count occurrences

Vowels in a string, two ways.

```js
// The regex way. match() returns null when nothing is found, so || [] saves you.
const getCount = str => (str.match(/[aeiou]/ig) || []).length;

// The reduce way
function getCount2(str) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  return str.toLowerCase().split('').reduce((acc, char) => {
    if (vowels.includes(char)) acc += 1;
    return acc;
  }, 0);
}
```

**The trap:** `null.length` crashes on `"xyz"`. The empty case is where junior code dies.

## Fib O(n) with memoization

Here is a way to generically memoize any function, written in Python:

```python
def memoize(f):
    stored = {}
    def doit(arg):
        if arg not in stored:
            stored[arg] = f(arg)
        return stored[arg]
    return doit

def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

fib = memoize(fib)
fib(10)   # 55
```

Without the cache, `fib(40)` makes over 300 million calls. With it, about 40. The name `fib` has to be rebound, or the inner calls skip the cache. In real code, use `@functools.cache`.

The same idea, remember a result under a key, runs your browser cache, your CDN and React's `useMemo`. Store results under their own hash and you are one step from a [Merkle tree](https://en.wikipedia.org/wiki/Merkle_tree), see [[Merckel Tree]].

## Cost, by feel

| Shape | Name | 1,000 items | 1,000,000 items |
| --- | --- | --- | --- |
| Hash lookup | O(1) | 1 | 1 |
| Binary search | O(log n) | 10 | 20 |
| One loop | O(n) | 1,000 | 1,000,000 |
| Good sort | O(n log n) | 10,000 | 20,000,000 |
| Loop in a loop | O(n²) | 1,000,000 | a trillion, go home |

## The daily loop

1. Write the smallest failing test.
2. Make it pass, ugly.
3. Make it clean.
4. Commit with a message that says why.
5. Read your own diff before anyone else does. Half the bugs are sitting there.

**When it breaks:** read the error, all of it. Reproduce it in the smallest case. Change one thing at a time. When was it last fine? `git bisect` will find the exact commit for you.

---
Related: [[Test-Driven Development]], [[Simple Design]], [[deliberate practice]], [[Discrete Mathematics]], [[Maintenance]]
