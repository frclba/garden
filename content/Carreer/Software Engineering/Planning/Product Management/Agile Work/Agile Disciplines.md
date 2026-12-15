---
title: "Six questions behind a software change"
tags:
  - area/tech
---
[[Agile Work|Agile modeling and documentation]]

“Cancel my order” sounds like one requirement. Follow it from the customer to the warehouse and six different questions emerge.

1. [[Agile Requirements|Requirements]]. Does the customer need to stop shipment, recover payment, or both?
2. [[Agile Analysis|Analysis]]. At what point can the warehouse still intervene?
3. [[Agile Design|Design]]. What message should appear while the warehouse checks?
4. [[Agile Data Modeling|Data modeling]]. How will the system distinguish a request from a confirmed cancellation?
5. [[Agile Architecture|Architecture]]. Which service can confirm the parcel has stopped?
6. [[Agile Enterprise Architecture|Enterprise architecture]]. How will the website, support desk, and store agree on the same status?

Start with the question whose answer could invalidate the most work. If a parcel cannot be stopped once printed, a new confirmation screen will never solve that case.
