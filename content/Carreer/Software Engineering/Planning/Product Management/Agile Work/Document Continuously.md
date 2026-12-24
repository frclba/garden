---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Specification Strategies]] | [[Agile Documentation]]

**The story is done when the code, the test and the page that describes them merge together.**

Documentation saved for the release is written from memory, under deadline, by people already thinking about the next thing.

## Wire it into the pipe

1. **Docs live in the repository**, next to the code, in Markdown.
2. **Definition of done** names them.
3. **The reviewer checks** the page like the code.
4. **Generate** what you can: API reference from types, schema diagrams from migrations.
5. **Build fails** on broken links and on examples that no longer run.

## Pull request block

Paste into your template:

```
Docs
- [ ] Behaviour changed: help or README updated
- [ ] Choice hard to reverse: decision record added
- [ ] New alert: runbook entry added
- [ ] None needed, because: ________
```

The last line forces a sentence instead of a silent skip.

## Right moment for each

| Event | Write | Time |
|---|---|---|
| Decision made | 10-line record | 10 min |
| Incident closed | Runbook step | 15 min |
| Question asked twice | Answer in README | 5 min |

The third row is the cheapest documentation strategy there is: let demand choose the topics.

## What kills it

- A separate "docs ticket". It sits at the bottom of the backlog until it dies.
- Docs in a tool that developers need another login for.
- Writing pages for features still behind a flag and changing daily. That is what [[Document Late]] is for.

Let [[Executable Specifications]] do the updating where a test can speak, and keep [[Single Source Information]] so one edit is enough.

---
Related: [[Compound Habits]]
