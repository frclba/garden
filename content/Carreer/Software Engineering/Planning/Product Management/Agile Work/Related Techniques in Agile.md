---
title: "Planning a change to a legacy system"
tags:
  - area/tech
---
[[Agile Work|Agile modeling and documentation]]

A support team wants a “Cancel order” button. The old warehouse system prints a packing slip every hour. After printing, removing an order from the website leaves a paper instruction to ship it.

Use [[Agile Legacy System Analysis|legacy system analysis]] to follow a single order across that boundary. Ask a packer what happens if the customer cancels at 9:59 and what happens at 10:01. Check the actual handoff time on the slip.

That answer changes [[Prioritized Work|what to build first]]. Start with orders the warehouse has yet to print. For later requests, show customers how to contact the warehouse and avoid promising a cancellation until someone confirms it.

A timed example belongs in the acceptance tests. It is the case most likely to disappear when a team sketches only the website.
