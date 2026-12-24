---
tags:
  - area/tech
  - context/product
---
[[Product Management]] | [[how_to_software_engineer|How to Software Engineer]]

**Agile won and then died of its own ceremonies. Keep the loop: build a small piece, show it to the person who needs it, change your mind. Bury the rest.**

Seventeen programmers wrote the manifesto in 2001, on one page. Then it was sold back to them as certificates, coaches and two-hour meetings. Dave Thomas, one of the seventeen, published *Agile Is Dead* in 2014. Ron Jeffries, another one, says that he may have invented story points, and that if he did, he's sorry now.

## The whole method, in Dave Thomas's four lines

1. Find out where you are.
2. Take a small step towards your goal.
3. Adjust your understanding based on what you learned.
4. Repeat.

And one tie-breaker: when two paths give about the same value, take the one that makes future change easier. That is [[Optionality]].

## What died

| Ritual | It existed because | Why it's dead |
| --- | --- | --- |
| **Two-week sprint** | Building was slow, so you batched it | A small feature takes an afternoon. Ship when it's ready |
| **Story points, velocity** | Managers wanted a forecast | Code got cheap to type. Typing speed forecasts nothing |
| **Daily stand-up** | Nobody could see the work | The board, the commits and the preview link show it |
| **Backlog grooming** | Ideas piled up faster than hands | Six hundred tickets are a museum. Keep ten |
| **Scrum master** | The process needed a priest | A process that needs a priest is too big |
| **Modeling workshops** | A wrong build cost a month | Build three versions, throw two away |

In January 2023 Capital One removed its whole agile job family, 1,100 roles according to Bloomberg, and gave the work to its engineers and product managers. The bank kept building in short loops. It stopped paying a separate person to watch.

## What got more valuable

* **Saying what you want.** A machine writes whatever you ask for. A vague wish now becomes a wrong product in ten minutes. See [[Executable Specifications]].
* **Proof.** Code you didn't type needs a test you trust. See [[Test-Driven Development]].
* **Order.** When everything can be built, choosing is the job. See [[Prioritized Work]].
* **Doors you can't walk back through.** See [[Software Architecture]].
* **Reach.** One person with agents covers what used to be five job titles. See [[Generalizing Specialists]].
* **Small batches.** DORA's 2025 research found that AI raises throughput, often at the cost of stability when the foundation is weak. A change you can read in ten minutes is the cure.

## Fast is a feeling, so measure it

METR timed experienced open-source developers in early 2025. With AI they took 19% longer, and believed they had been faster. A second round later that year pointed the other way, with estimates of 18% and 4% faster, and margins so wide that METR calls the evidence very weak. Many developers refused to do tasks without AI at all, which spoiled the experiment.

So count one thing: days from "somebody asked" to "somebody uses it".

## The loop today

1. **Morning.** Take the top item. Write what "done" looks like in five lines, with the ugly cases.
2. **Build.** An agent drafts, tests judge, you read the diff.
3. **Afternoon.** Put it in front of one real user. Say nothing. Watch.
4. **Evening.** Keep, change or delete. Reorder the list.

## A gentle introduction, the lines that hold

* [[Single Source Information|A document]] can have plenty of information, but real knowledge is hard to put on paper.
* When asking questions is difficult or slow the knowledge gap grows.
* We can learn so much more about the project requirements in the context of a working system.
* If working software is what you will deliver then measure your progress by how much you have right now.
* Instead let the customer make scope decisions a little at a time throughout the project.
* If you find yourself running short on money you will not have wasted your money on analysis and design for features that will never be coded and tested.
* We can also stop at any time and have the most important features done.

**Don't panic.** Any activity needed with any combination of people will just get done without any further scheduling or ceremony.

## The test for any ritual

Cancel it for two weeks and tell nobody why. If no user notices and nothing breaks, it was theater. If somebody asks for it back, keep it and thank them.

---
Related: [[Agile Process Proverbs]], [[Lean Startup]], [[Kaizen]], [[OODA]], [[Autonomy and motivation]], [[Science Is an Error-Correcting Mechanism]]
