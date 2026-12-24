---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile People]]

**Use the simplest tool that lets the person who knows the most about the problem move things with their own hands.**

In a UML class diagram, a nurse nods politely. With index cards, she takes one away from you.

## Pick the tool

| You need to learn | Tool | Time |
|---|---|---|
| The order of events | Sticky notes on a wall | 45 min |
| What a screen needs | Paper sketch, 3 versions | 20 min |
| Who is responsible for what | CRC cards | 40 min |
| Where the rules are | Examples in a table | 25 min |
| What the user goes through | Six-frame storyboard | 30 min |

## CRC cards

Kent Beck and Ward Cunningham, 1989. One card per object: **Class**, **Responsibilities**, **Collaborators**.

```
+----------------------------------+
| Prescription                     |
|----------------------+-----------|
| knows dose           | Patient   |
| knows refills left   | Pharmacy  |
| refuses if expired   | Doctor    |
+----------------------+-----------+
```

Hand the cards around. Each person plays one and acts out "a refill request arrives". A duty nobody picks up is a missing card.

## Paper test

Draw the screen. A user "taps" with a finger, a teammate swaps the paper. Ask them to think aloud and stay quiet. Five users will surface most of the big confusions; Jakob Nielsen made that case.

## What kills it

- Jargon on the cards. Write "parcel", as the warehouse says, not `ShipmentAggregate`.
- One person owning the marker.
- A remote call where only the host can edit the board.
- Polishing the sketch until people are afraid to scratch it.

Works best with [[Active Stakeholder Participation]] and [[Generalizing Specialists]] who can translate on the spot.

---
Related: [[Usability test]], [[Communication]]
