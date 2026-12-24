---
tags:
  - area/tech
  - context/product
---
[[how_to_software_engineer]]

**You are an optimist, so your estimate is a wish. Plan from what happened last time, cut the scope until it fits, and decide in advance what will make you stop.**

* [[Before software development]] — the first release, from a problem to an acceptance test and a cost
* [[Product Management]] — what to build and why
* [[Project Managment]] — how, when and with whom
* [[Agile Work]] — planning in short cycles
* [[Planning 1]] — the same skill applied to your life

## Why plans fail

In 1994 psychologists asked students when they would finish their thesis. Their average guess was 34 days. If everything went badly, 49. The real average was 55. The worst case was too cheerful.

Projects do the same with more zeros. The Sydney Opera House was budgeted at 7 million dollars and four years. It took 102 million and fourteen. Bent Flyvbjerg studied thousands of IT projects and found the danger in the tail: 18% of them run more than 50% over budget, and those run over by 447% on average. Your project is either roughly on time or a catastrophe.

## The five moves

1. **Take the outside view.** Find three finished projects like this one. How long did they take? That is your estimate. Then argue up or down from there.
2. **Set the appetite.** Flip the question from "how long will it take?" to "how much is it worth?" Basecamp gives a problem six weeks at most and shapes the solution to fit.
3. **Run a premortem.** Gary Klein's trick. "It is one year from now and this failed. Write why." Ten silent minutes. People say in the past tense what they won't say in the future.
4. **Do the scariest piece first.** The payment gateway, the data migration, the thing nobody has done. If it kills the project, let it be in week one.
5. **Write the kill line.** "If fewer than 10 of 50 testers come back by 1 March, we stop." Write it while you are calm.

## The estimate

Three numbers beat one. Optimistic, likely, pessimistic:

```
expected = (O + 4 × M + P) / 6

O = 3 days, M = 5 days, P = 19 days
expected = (3 + 20 + 19) / 6 = 7 days
```

You were about to say five.

**What to say to the boss:** "Probably seven working days. If the bank's API is as bad as last time, nineteen. I'll know which by Wednesday."

## Detail fades with distance

| Horizon | Plan it as |
| --- | --- |
| This week | Tasks, names, hours |
| This month | Results |
| This quarter | Two or three bets |
| This year | A direction |

[[Requirements Envisioning]] gives you the far column in days. [[Agile Requirements]] fills the near one, just in time. Detail about October written in March is fiction with a date on it.

Eisenhower ran the largest landing in history and said that plans are worthless, but planning is everything. You throw the paper away. You keep the hours you spent thinking about what could go wrong, and that is why you move first when it does.

## Signs the plan is dead

* A date promised before the work was understood
* 100% of the team's hours booked. A road at full capacity is a parking lot
* A plan nobody changed for a month. It died and nobody buried it
* Hiding the bad news until the demo

---
Related: [[Feasibility study]], [[Work breakdown structure]], [[OODA]], [[The Grand Life Plan]], [[The One-Page Life Plan]], [[Military Science]]
