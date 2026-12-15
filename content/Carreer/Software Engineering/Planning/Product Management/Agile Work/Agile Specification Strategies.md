---
title: "Writing specifications that survive a change"
tags:
  - area/tech
---
[[Agile Work|Agile modeling and documentation]]

A support handbook says “cancel before dispatch.” The warehouse treats printing the packing slip as dispatch. The website treats handing a parcel to the courier as dispatch. Which meaning will survive the next software release?

Agree on one example. An order printed at 10:00 and cancelled at 10:01 needs manual confirmation. Record that outcome in [[Executable Specifications|an executable specification]]. With [[Test-Driven Development|test-driven development]], run the failing case before changing the implementation.

Use [[Agile Documentation|the support guide]] to explain what an agent should say while waiting. [[Document Continuously|Update that wording with the change]]. You can [[Document Late|delay screenshots]] until the interface settles.

Give the cutoff [[Single Source Information|one authoritative home]]. If each guide restates it, a later change can leave the agent and the software making different promises.
