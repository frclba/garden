---
title: "Data Crunching"
tags:
  - area/tech
  - context/ai
---
[[Software & Technology]]

**Decide what you will do with each possible answer before you open the spreadsheet. If every answer leads to the same action, close it and go do the action.**

Write this on top of the file: *"If the number is above ___ we do A. Below, we do B."* Now you have a question. Before, you had a hobby.

## The five steps

1. **Collect.** Get the raw rows. A summary already hides somebody's decision.
2. **Clean.** Most of the hours go here. Count the rows before and after every step.
3. **Look.** Plot it before you average it.
4. **Compare.** A number alone means nothing. Against last year, against the other group, against doing nothing.
5. **Act.** Send one sentence and one chart to the person who can decide.

## Clean it like a detective

```sql
-- 1. Is one row one thing?
SELECT order_id, COUNT(*) FROM orders GROUP BY 1 HAVING COUNT(*) > 1;

-- 2. What is missing, and does it cluster?
SELECT date_trunc('month', created_at) AS month,
       COUNT(*) AS rows, COUNT(*) - COUNT(email) AS no_email
FROM orders GROUP BY 1 ORDER BY 1;

-- 3. Do the extremes make sense?
SELECT MIN(total), percentile_cont(0.5) WITHIN GROUP (ORDER BY total), MAX(total)
FROM orders;
```

A mean far above the median tells you a few whales are talking for everyone.

## Numbers that fooled smart people

* **The missing rows.** In autumn 2020 England lost nearly 16,000 positive Covid tests from its reports. The files used an old Excel format that stops at about 65,000 rows. Nobody counted.
* **The formula.** Reinhart and Rogoff's famous 2010 paper on debt and growth was used to defend austerity. In 2013 a student, Thomas Herndon, opened the spreadsheet. One average had skipped five countries, on top of other choices he disputed. Growth in the high-debt group went from −0.1% to 2.2%.
* **Simpson's paradox.** Berkeley, 1973: 44% of men admitted, 35% of women. Split it by department and the gap disappears or flips, because women applied to the harder departments. **Always split by the obvious group before you believe a total.**
* **Survivors.** In the Second World War, Abraham Wald told the Navy to think about the planes that didn't come home. The holes on the returning ones show where a plane can be hit and live.

## A/B test, honest version

You need, per group, about:

```
n = 16 × p × (1 − p) / d²

p = 5% conversion now, d = 1 point you want to detect
n = 16 × 0.05 × 0.95 / 0.01² = 7,600 people per group
```

Fix that number first. Then don't peek. Stopping the first day it looks good turns noise into a "win".

## Vanity and truth

| Vanity | Truth |
| --- | --- |
| Total signups | Signups who came back in week four |
| Page views | People who finished the thing |
| Average order | Median order, plus the top 10 clients by name |
| "Growth 40%" | 40% of what? |

## The sentence test

End with: *"Because of this, we should ___, and I'd bet ___ on it."* If you wouldn't bet lunch, get more data.

---
Related: [[Quant]], [[Machine Learning]], [[Data Agencies]], [[Critical Thinking]], [[Probability Is Subjective]], [[Data Science Shelf|Books on working with data]]
