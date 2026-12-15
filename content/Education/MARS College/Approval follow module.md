---
title: "Recommendations and follow requests"
tags:
  - area/tech
---
[[MARS COLLEGE|Mars College projects]]

A restaurant guide and a film club could use the same [[LENS PROTOCOL|social graph]] and still recommend different things. The restaurant guide might favor recent local reviews. The film club might favor people whose past ratings resemble yours.

Suppose a review scores 9 out of 10 for similarity and 3 for recency. Giving each signal half the weight yields 6. Giving recency three quarters of the weight yields 4.5. Ask which review moves above it and whether a reader would prefer the new order.

## A recommendation grants no permission

A suggested profile can accept a request, decline it, or leave it pending. Try the design with a pending request and then a revoked one. In both cases, even the highest ranking must leave restricted posts out of the feed.
