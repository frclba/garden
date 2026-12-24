---
tags:
  - area/tech
  - context/building
---
[[how_to_software_engineer|How to Software Engineer]] | [[Quality]]

**Software is never finished, only fed. More than half of what a system costs comes after launch, so write version one for the person who gets the pager.**

Meir Lehman studied how large programs age and turned it into laws in the 1970s. A system in use must keep changing or it becomes less useful. As it changes, its complexity grows, unless somebody does work to reduce it. Entropy is free. Order has a payroll.

## The four kinds

| Kind | You are | Healthy share |
| --- | --- | --- |
| **Corrective** | Fixing what broke | Small and falling |
| **Adaptive** | Following the world: new OS, new law, new API | Steady |
| **Perfective** | Making it do more | Largest |
| **Preventive** | Making the next change cheap | Never zero |

Cut the preventive work and the corrective work eats the team. That is the death spiral, and nobody feels it until it is steep.

## The bill arrives

* **Southwest, December 2022.** A winter storm hit every airline. Southwest's crew-scheduling software couldn't keep up, so staff matched pilots to planes by phone. Nearly 17,000 flights were cancelled. Unions had warned about that software for years. The government fine alone was $140 million.
* **Netscape.** It threw its browser away and rewrote it from zero. That took about three years with no major release, while Internet Explorer took the market. Joel Spolsky called it the single worst strategic mistake a software company can make.
* **left-pad, March 2016.** One developer removed eleven lines from npm and builds broke all over the world. Every dependency is an employee you never interviewed.

## Touching code you're afraid of

Michael Feathers defines legacy code as code without tests. His recipe:

1. **Pin it.** Write a test that records what it does today, bugs included.
2. **Find a seam.** A place where you can swap a part without editing the rest.
3. **Change one thing.** Run the pins.
4. **Strangle the big stuff.** New behaviour goes in a new module beside the old one. Move callers across one at a time. See [[Legacy Systems]].

And Chesterton's fence: never remove a line until you can say why someone put it there.

```bash
git log -S "retry_twice" --oneline   # the commit that added it, and why
git blame -w -C path/to/file         # ignores whitespace and moved lines
git bisect start HEAD v2.3           # which commit broke it?
git bisect run ./test.sh             # git finds it while you get coffee
```

## The weekly hour

* **Update** the small versions. Thirty tiny upgrades beat one terrifying one.
* **Read** the top error in the logs and kill it.
* **Restore** a backup to an empty machine. Until you do that, you own a hope.
* **Delete** one dead flag, file or endpoint.
* **Check dates.** Certificates, domains, tokens. Expired certificates take down giants every year.

## Write for the next one

* Comments say **why**. The code already says what.
* A README that takes a newcomer from clone to running in fifteen minutes. Time it.
* Boring technology. A tool with ten years of answered questions beats the one from last month.

---
Related: [[Simple Design]], [[Test-Driven Development]], [[Information Security (InfoSec)]], [[Operational Discipline]], [[Anti-Fragility]], [[Recovery Is the Foundation]]
