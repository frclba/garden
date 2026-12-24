---
tags:
  - area/tech
  - context/product
---
[[Product Management]] | [[how_to_software_engineer|How to Software Engineer]]

**The client tells you a solution. Your job is to dig until you hit the problem, then write it so clearly that a stranger could test it.**

## Phases

- Elicitation
- Modeling
- Prioritization
- Verification
- Validation

### Module 00: Brainstorming
* Start with why
* Vision: what is the system, what is the problem we are solving?
* Which characteristics are stronger?

### Module 01: Conceptualization
* Rich picture: the premature idea, drawn as a cartoon with people, arrows and conflicts
* Research and knowledge gathering
* Enhancement of the general rich picture

### Module 02: Argumentation
* Support for decision making
* Helps to build the documentation
* Define focus and priorities

### Module 03: Elicitation
* **Brainstorming**
  - Create the interview and questionnaire questions
  - Abstract the requirements that come out of the other techniques
* **Interviews**
  - Questions come from the brainstorm
  - Interview the more "experienced" people
  - Let the conversation change the interview
  - More heartfelt answers
* **Questionnaire, observation and contemplation**
  - Questions generated from the brainstorm
  - Reach a larger audience
  - More quantitative data
  - Anonymity gets the truth

### Module 04: Modeling
* Scenarios and lexicons
* Use cases: specification and diagram
* Supplementary specification: requirements that were not stated in the use cases
* Product backlog: theme, epic, features
* Traceability matrix
  - Forward-from: requirement to code to test
  - Backward-from: code back to the reason it exists

### Prioritization: MoSCoW

Run it on the requirements after elicitation.

| | Test |
| --- | --- |
| **Must** | Without it we cancel the launch |
| **Should** | Painful to leave out, with a workaround |
| **Could** | Nice, first to be cut |
| **Won't, this time** | Written down, so nobody can say they forgot |

Keep the musts under 60% of the effort. When everything is a must, nothing has been decided.

### Analysis

**Verification: are we building the product right?** Read each requirement against five words: clear, complete, consistent, testable, traceable.

**Validation: are we building the right product?** Put a prototype in the client's hands and watch. A perfect document can describe a useless system.

## Features, an example

| ID | Description | Related ID (Epics) |
| --- | --- | --- |
| FT01 | Publish a new opportunity | EP01, EP03 |
| FT02 | Search a specialist | EP01, EP03, EP04 |
| FT03 | Make a recommendation | EP02 |

## Write it so it can fail

> **Bad:** The search must be fast and easy.
> **Good:** When a user searches for a specialist, the system shall show the first ten results within 2 seconds on a 4G phone.

The pattern is EARS, from Alistair Mavin's team at Rolls-Royce: **when** *trigger*, the system **shall** *response*. For trouble, **if** *problem*, **then** the system shall *response*.

Ban these words: fast, easy, modern, user-friendly, flexible, etc. A person asks you what they mean. A coding agent picks a meaning and builds it.

## The 300 million dollar unit

NASA lost the Mars Climate Orbiter in September 1999. One team's software gave thruster data in pound-force seconds. The other team's software expected newton seconds. The interface document said metric. Nobody checked the numbers against it. The spacecraft came in too low and was gone. That is a failed verification with a price tag of over 300 million dollars for the mission.

## Questions that open a client

* "Show me how you do it today."
* "What happened the last time it went wrong?"
* "If you could only have one of these, which one?"
* "Who will hate this?"
* "What would make you say, a year from now, that this was worth it?"

---
Related: [[Executable Specifications]], [[Prioritized Work]], [[Role of a PM]], [[UX Process]], [[Stakeholder]], [[Good listening]], [[1. {The Third Proclamation} - We Will Diagnose Before We Prescribe|We Will Diagnose Before We Prescribe]]
