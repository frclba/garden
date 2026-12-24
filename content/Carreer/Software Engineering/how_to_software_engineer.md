---
title: "How to Software Engineer"
tags:
  - area/tech
  - context/building
---
[[Software & Technology]]

**People don't want to use your software. They want to lose weight, laugh, be entertained, get smarter, spend time with loved ones, go home on time, sleep adequately, eat good food, be happy. Your product is only as good as the [[Value Creation|experiences it enables]] people to have.**

Software engineering is a systematic way to plan, build, run and change software, used to solve processes that don't satisfy anybody. For fifty years the hard part was writing it. Now a machine writes it, and the engineer is the one who knows what to ask for, sees what is wrong, and answers for what ships.

## Who does what

| Step | The machine | You |
| --- | --- | --- |
| **Understand** | Summarizes the interviews | Sit with the person and watch |
| **Specify** | Finds the missing cases | Decide what the rule is |
| **Design** | Draws three options | Choose what is expensive to undo |
| **Build** | Types | Read every line that touches money, access or data |
| **Verify** | Runs the tests | Choose what must never break |
| **Maintain** | Reads the logs, drafts the fix | Delete, and say no |

## The process

Start with the person:

1. Gather user requirements.
2. Analyze what they think they want.
3. Study what they are doing.
4. Decide whether to commit to what they are asking.
5. Decide if you can go with existing solutions.
6. If not, design a solution.

Think about the other end: what they think the problem is, and [[NEEDS|what do they really need]]. It's better to double check. Then make a [[Lean Startup|proof of concept]] and from there iterate.

## [[Requirements Engineering]]

Software requirements express the needs and constraints placed on a product that contribute to the solution of some real-world problem. They keep moving while you build, so treat them as a conversation that lasts as long as the software. By thinking on the requirements it is possible to calculate what the cost is. End each one in an [[Executable Specifications|executable specification]].

## [[Design]]

A way of solving problems, in four layers:

* **Conceptual design.** The basic ideas that determine the rest.
* **User interface.** How a person performs the task. See [[UX Process]].
* **[[Software Architecture|Architecture]].** Components that talk to each other, and the choices that hurt to reverse.
* **Algorithms and data structures.** The solution, independent of the language. See [[Development]].

## Implementation

* It should reflect the structure and behavior described in the design.
* Components are built independently, then integrated early.
* It is fundamental to control and manage versions, so that one has a correct control of everything that is being codified. With agents this is your undo button. Commit at every green test.

## Verification and validation

**Verification:** the program is correct, it does what the spec says. A machine can check that, see [[Test-Driven Development]].

**Validation:** it meets the expectations of the people who use it. Only they can check that, see [[Usability test]].

You need both. A perfect program can solve nobody's problem.

## [[Maintenance]]

It takes 40% up to 80% of the cost of the project. Corrective, adaptive, evolutive, preventive, and support. Code that was free to write is not free to own.

## Learn it in this order

1. [[Coding]] by hand, until you can read any function and say what it does.
2. [[Computer Science & Quantum BIT|What a machine can and can't do]], and what each step costs.
3. [[Simple Design]], so you recognize a mess in someone else's draft.
4. [[Introduction to Cybersecurity|How it gets broken into]].
5. Ship something small that a stranger uses. It teaches more than the other four.

---
Related: [[Quality]], [[NEEDS|Needs]], [[Junior Software Engineer|Hiring Process]], [[Value Creation]], [[Automation & Artificial Intelligence (AI)]], [[Agile Working]]
