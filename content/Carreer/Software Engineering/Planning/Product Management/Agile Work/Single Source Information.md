---
tags:
  - area/tech
  - context/building
---
[[Software Architecture]] | [[Executable Specifications]]

**Every fact gets one home. Everywhere else gets a link or a generated copy.**

Two copies agree on the day you make them. That is the only day you can count on. A person who reads the wrong one asks a colleague. An agent that reads the wrong one builds on it, fast, in forty files.

## The source map

| Fact | Home | Others |
| --- | --- | --- |
| Prices | Pricing table in the database | Site and emails read it |
| API shape | Types or the OpenAPI file | Docs and clients generated |
| Business rules | The test that runs them | Help pages link |
| Why we chose X | Decision record | Chat links to it |
| How we work here | `AGENTS.md`, in the repository | People and machines read the same page |

## Three names before you write a page

```
Reader:  on-call engineer, 3 a.m.
Action:  restart the payment worker without double-charging
Owner:   whoever changes the worker, in the same commit
```

A blank means don't write it.

## The kit that is worth it

* **README.** From clone to running, one screen.
* **AGENTS.md.** The commands, the rules, the traps. Short. Every line exists because somebody got it wrong once.
* **Decision records.** Ten lines each, never edited, only replaced.
* **Runbook.** One per alarm, numbered commands.

The rest can be asked from the code. Any agent will explain what a function does. None can tell you which option you rejected, or that you poll every five minutes because the supplier bans webhooks. **Write the why.**

## When

1. **The reason:** the day you decide. Reasons evaporate in weeks.
2. **The page:** in the same commit as the behaviour it describes.
3. **The polished guide:** when the thing has stopped moving.
4. **The answer:** the second time somebody asks.

## Hunt duplicates, one hour a month

Pick one number: trial length, fee, limit. Search for it everywhere.

```
$ rg -n "14.day|TRIAL_DAYS"
config.ts:3      TRIAL_DAYS = 14        <- home
email.html:40    "your 14-day trial"    <- use the variable
faq.md:12        "7-day trial"          <- already lying
```

## What kills it

* A home that is hard to reach. People copy what they can't find.
* "I'll paste it in the deck just for the meeting", and the deck lives for two years.
* A wiki with no owners and no delete button.
* A thousand-line rules file. Nobody follows it, and the machine doesn't either.

Delete on sight any page that lies. A wrong page costs more than a missing one, because people believe it.

---
Related: [[dociuverse]], [[knowledge]], [[Writing]], [[common knowledge game]], [[FullStack WebApp 2.0]]
