---
title: "How to plan the first software release"
tags:
  - area/tech
  - context/product
---
[[Planning]] | [[Project Management]] | [[Lean Startup]]

**Before a team commits to a release, choose one task a person should be able to finish, and agree on how you will recognize success.**

A university asks for a campus map. A student arrives at the right building and still misses class because they cannot find the room. A map of buildings would have solved nothing. The steps below adapt the project work taught at the [[UnB]]. The campus example draws on [Onde É? UnB](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki). The proposed trial, numbers and scope decisions are exercises.

[Copy the project brief in Markdown](https://garden.frclba.com/static/fga-project-brief.md) · [Compare original documents in Excel](https://garden.frclba.com/static/fga-artifacts.xlsx)

## 1. Find the person who can authorize the work

Ask a student to show you the last route they took. Note the point where they had to ask for help. Ask the university which office maintains room assignments, how often they change and who can authorize a trial.

Write a short **termo de abertura do projeto** (TAP, project charter). Name the sponsor, the problem, the reason to act now, the spending limit and a reason to stop. In this example, try a printed directory in one building before agreeing to build software. If room assignments change faster than staff can update signs, the case for a searchable directory gets stronger.

Give each unresolved question an owner. A student can tell you whether a room is easy to find. Facilities can tell you whether the room list is accurate. The sponsor decides whether solving the problem in one building justifies the cost.

## 2. Turn the request into a testable promise

Write a product vision in the language of the person doing the work. Then draw a prototype and watch someone use it without coaching.

> A student with a room code can identify the right entrance and floor before class. The first trial covers one building. Route planning and live location can wait.

Try two room codes, one current and one obsolete. If the user confidently follows a stale result, record that as a failure. It gives the team a concrete question for the data owner. How will we know when a room has been renamed?

Choose a measure before changing the interface. For example, count how many of ten first-time visitors find the room unaided within five minutes using today's signs. Repeat with a comparable group using the prototype. Agree with the sponsor on the improvement worth pursuing. A small trial can reveal an obstacle even when it cannot establish a reliable effect size.

## 3. Trace the promise into a test

The original project gives enough detail to reconstruct a chain across three documents. This is one reading of the files. The links below let you check each step.

| Source | What the team recorded |
| --- | --- |
| [Project requirements](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Requisitos-do-Projeto) | NE01 describes orientation on campus. CA01 proposes a map. R03 requires locating rooms. |
| [Use case UC08](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/UC08---Pesquisar-Locais-do-Campus) | A user searches for a place. The system presents information about it. The exception covers an unknown or unregistered place. |
| [Test cases TC01 and TC02](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Pesquisar-Locais-do-Campus) | A valid search zooms to the place. An invalid search produces an error message. |

There is a useful gap here. A screen that shows a place name could satisfy the main scenario and still fail the zoom test. A map that zooms to the building could pass a demonstration while leaving the student stranded in the lobby.

Bring the author of the use case and the tester together. Agree on what a room result must show. Update the requirement, prototype and both tests under the same identifier. This is the practical benefit of [[Requirements Engineering|requirements traceability]].

## 4. Estimate the work behind the promise

Build an **estrutura analítica do projeto** (EAP, [[Planning|work breakdown structure]]) around what the team must deliver. The backlog then puts the work in an order that lets the team learn early.

| Deliverable | Who reviews it | Evidence | Example effort |
| --- | --- | --- | --- |
| Verified room directory | Facilities | Current and retired room codes with a revision date | 6–10 hours |
| Search and result screen | Student representative | A visitor finds a valid room and recognizes an obsolete code | 12–18 hours |
| Repeatable trial | Test lead | A second person can run the trial and record outcomes | 4–6 hours |
| Staging build | Release lead | A fresh install passes both tests and can be rolled back | 4–6 hours |

That is **26–40 hours**. If two people can each give the project 12 hours this week, even the low estimate exceeds their combined capacity. An approval that takes five days can delay the trial even if the team has hours to spare.

Ask which decision the sponsor needs by Friday. If it is whether students understand the result screen, test the prototype with sample data. If it is whether the directory stays accurate, spend the week testing updates with Facilities. Each choice buys different evidence.

## 5. Test the most expensive assumption first

Write the risk as a cause, an event and a consequence. If Facilities sends an undated list, a renamed room may appear current and send a visitor to the wrong place. Assign a person to check for a revision date before each import. If the check fails, keep the last verified directory visible with its date and ask Facilities to resolve the discrepancy.

Now choose a small technical experiment. Import a handful of records, change one room, retire another and repeat the import. Check the result screen and rollback. This tests the connection between the data source, application and user before the team adds more buildings.

The original team chose a different first experiment. Its [iteration plan](https://github.com/fga-eps-mds/2017.1-OndeE-UnB/wiki/Plano-de-Itera%C3%A7%C3%A3o) put building maintenance first because it exercised the architecture and mattered to the client. The map and route came later.

## 6. Make the decision at the first review

Have someone other than the author set up the project, demonstrate the ordinary and failure cases, and show the evidence behind the estimate. Ask the sponsor to choose among three actions.

1. **Proceed** if the trial solves the observed problem, the data owner can maintain the directory and the work fits the agreed limits.
2. **Revise** if the trial reveals a different obstacle. If visitors reach the right floor but cannot identify the door, try better signage before adding routing.
3. **Stop** if a simpler intervention works or reliable data remains out of reach.

Record the decision, rejected alternative, evidence, owner and next review date. If the scope changes, revise the estimate, tests and risk register together.

Continue with [[FGA project artifacts|who prepares each project document]] or inspect [[FGA curriculum|how the assignments changed across semesters]].
