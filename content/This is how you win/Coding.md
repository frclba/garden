---
tags:
  - area/tech
  - context/building
---
[[Software & Technology]] | [[This is how you win]]

**Code is an employee who works at three in the morning, never complains, and can be copied a million times for free. Learn to hire it.**

Naval's line is to learn to sell and learn to build. Do both and nobody can stop you. See [[Learn to Sell, Learn to Build]]. Code is the cheapest way to build, because it needs no permission and no factory.

## Your first useful program

Export your bank statement as a CSV. This shows where the money goes.

```python
import csv, sys
from collections import defaultdict

total = defaultdict(float)
for row in csv.DictReader(open(sys.argv[1])):
    amount = float(row["amount"])
    if amount < 0:
        total[row["description"]] -= amount

for name, spent in sorted(total.items(), key=lambda x: -x[1])[:10]:
    print(f"{spent:10.2f}  {name}")
```

```bash
python3 where.py statement.csv
```

Thirteen lines, and it has everything: input, a loop, a decision, memory, a sort, output. Most software is this with more clothes on.

## The ladder

Build each one for a problem you really have. Skip none.

1. **A script** that renames, sorts or adds up something. One evening.
2. **A script that runs alone.** Put it on a schedule with `cron`. The day it works while you sleep, you are hooked.
3. **Something that talks to an API.** It texts you when the flight gets cheap.
4. **A web page with a form** and a database behind it. Two weeks.
5. **Something a friend uses.** They will break it in four minutes. Best teacher you'll ever have.
6. **Something a stranger pays for.** One real is enough. Everything changes after the first one.

Start with Python for data and chores, JavaScript for things people click. Then stay. Changing language every month is a way to never build.

## How to get unstuck

1. **Read the error.** The last line says what, the line number says where.
2. **Print it.** What you believe is in the variable and what is in it are two different things. The bug lives in the gap.
3. **Cut in half.** Delete half the program. Still broken? It's in the half that's left.
4. **Say it to a rubber duck,** out loud, line by line. You will hear yourself lie.
5. **Sleep.** It sounds like a joke until the third time it works.

## With an AI beside you

It writes the first draft faster than you ever will. Your job moved: say exactly what you want, read every line, test the ugly cases.

* Ask for small pieces. Twenty lines you understand beat two hundred you don't.
* Make it explain any line you couldn't have written.
* Once a week, build something small with it switched off. The muscle is yours only if you use it.

## Where it pays most

A coder among coders is one of many. A nurse who codes, a lawyer who codes, a farmer who codes is alone in the room. Bring code to the trade you already know. That's [[Arm Yourself With Specific Knowledge|specific knowledge]] with an engine, and when many people use the same tool it becomes [[Leverage Stacking|stacked leverage]].

## What kills it

* **Tutorial hell.** Watching someone lift doesn't build your back. Close the video and type.
* **The perfect setup.** Editor, theme, keyboard. Zero lines written.
* **Starting with the app of your dreams.** Start with the script of your Tuesday.

**Tonight:** 30 minutes. Install Python, run the script above on your own statement.

---
Related: [[Development]], [[how_to_software_engineer|How to Software Engineer]], [[Machine Learning]], [[Web design]], [[deliberate practice]], [[Permissionless Execution]], [[Productize Yourself]]
