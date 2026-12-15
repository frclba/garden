---
title: "Giving a class a clear responsibility"
tags:
  - area/tech
---
[[CRC Model|Class–responsibility–collaboration cards]]

In a software design, a responsibility describes something a class should know or do. A good test is to act out a request and ask which object has enough information to answer.

## Who can cancel an order?

The order knows whether it has already been cancelled. The warehouse knows whether the parcel has left. The payment service knows whether the charge went through. Writing “handle cancellation” on all three cards leaves the team guessing who makes the decision.

Give the order the job of recording a cancellation once the warehouse confirms it can stop the parcel. Give the payment service the job of returning a captured payment.

Now play the request twice. Which object remembers the first refund? If two teammates point to different cards, you have found a design question while it still costs a pencil mark to fix.
