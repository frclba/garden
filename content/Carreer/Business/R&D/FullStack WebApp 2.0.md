---
tags:
  - area/tech
  - context/building
---
[[Development]] | [[Software Architecture]]

**One schema, one web frontend, one shell for the phones. Rebuild behind the same endpoints, so nobody notices the day the engine changes.**

## The job

1. Process Stripe transactions.
2. Mimic all the endpoints from the rec API and do them in Node, with GraphQL and PSQL.
3. Do them in a way that is going to be easier to maintain.
4. Go back to the frontend React Native code. Maintain that code too, and change it with the other code from Lightning Leads.
5. Do it in a way that makes it easier to develop both the native app and the iOS app.

## Architectural goals and constraints

> There are some key requirements and system constraints that have a significant bearing on the architecture.

What am I trying to achieve here?

| Goal | What it forces |
| --- | --- |
| Easier to maintain | One typed GraphQL schema. Every client reads the same contract. |
| Same behaviour as the old API | Record real requests and responses, then replay them against the new code. |
| Payments never wrong | Webhooks are verified, stored once, and safe to receive twice. |
| Web and phones move together | Shared UI and shared queries, with native code only where the device demands it. |

## The stack

**Backend:** FastAPI with GraphQL and PSQL
* [Graphene](https://graphene-python.org/)
* [Strawberry](https://strawberry.rocks/), GraphQL from Python type hints
* [FastAPI's GraphQL guide](https://fastapi.tiangolo.com/advanced/graphql/?h=graphql)
* [FastAPI](https://fastapi.tiangolo.com/)

**Frontend:** Next with Chakra UI
* [Chakra getting started](https://chakra-ui.com/docs/getting-started)
* [Next learn, the basics](https://github.com/vercel/next-learn/tree/master/basics)

**Mobile:** Capacitor JS
* [Capacitor](https://capacitorjs.com/)
* [Mobile apps with Tailwind, Next, Ionic and Capacitor](https://capacitorjs.com/blog/mobile-apps-with-tailwind-css-nextjs-ionic-and-capacitor)

Node or FastAPI: pick one before the first endpoint. Two backend languages means two test suites, two deploys and two places to patch.

## Swap the engine in flight

This is the strangler fig, Martin Fowler's name for replacing a system one route at a time.

1. **List** every endpoint the app really calls. Read the logs. The docs lie.
2. **Record** a real request and response for each one.
3. **Rebuild** the read-only endpoints first. A bad read is a refresh. A bad write is a support ticket.
4. **Shadow** the traffic: send it to both, serve the old answer, log the differences.
5. **Cut over** one route at a time, with a switch to go back.
6. **Delete** the old route. Two live copies is the worst place to stop.

## The Stripe part

Stripe can send the same event twice, and out of order, and in live mode it keeps retrying a failed webhook for up to three days. Store the event id inside the same transaction as the work.

```python
@app.post("/stripe/webhook")
async def stripe_webhook(request: Request):
    payload = await request.body()               # raw bytes, or the signature fails
    sig = request.headers.get("stripe-signature")
    event = stripe.Webhook.construct_event(payload, sig, WEBHOOK_SECRET)

    async with db.transaction():
        new = await db.fetchval(
            "INSERT INTO stripe_events (id) VALUES ($1) "
            "ON CONFLICT DO NOTHING RETURNING id", event["id"])
        if new:
            await handle(event)
    return {"ok": True}
```

* Money is an integer in cents. Floats lose pennies.
* Send an `Idempotency-Key` with every charge you create.
* The webhook grants access. The success page only says thanks, because users close tabs.

## What kills a 2.0

* New features smuggled into the rewrite
* A big-bang launch day
* GraphQL resolvers that hit the database once per row. Batch them with a DataLoader.
* No way back

---
Related: [[Agile Legacy System Analysis]], [[Maintenance]], [[Producer-Consumer with a published interface.]], [[Coding]], [[Basic accounting]], [[Scaling a tech-startup]]
