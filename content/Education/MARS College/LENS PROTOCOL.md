---
title: "Lens Protocol"
tags:
  - area/tech
---
[[MARS COLLEGE|Mars College projects]]

Imagine moving to a new social app. You can copy your posts, but can you still find the people you followed? That question motivated this Mars College design exercise around Lens Protocol.

Draw three profiles, Ana, Bo, and Cam. Ana follows Bo. Bo requests permission to follow Cam. One app shows a chronological feed and another ranks posts by topic.

## What should travel between apps?

A shared record of Ana’s follow lets both apps find Bo’s posts. Each app can still order those posts differently. Bo’s pending request creates a harder case. If the second app treats a request as a completed follow, Cam loses control over the relationship.

Sketch what each person sees before approval, after approval, and after revocation. Then separate [[Approval follow module|recommendation rules from follow permissions]].
