---
tags:
  - area/tech
  - context/building
---
[[Software Architecture]] | [[Development]]

**Grow the schema one versioned migration at a time, and never break the code that is still running.**

Code can be rolled back in a minute. Deleted data can't. So a database changes in steps that old and new code both survive. Scott Ambler and Pramod Sadalage catalogued these in *Refactoring Databases* (2006), and they outlived every process fashion since.

## Expand, migrate, contract

Task: split `name` into `first_name` and `last_name`.

| Release | Database | Application | Safe to roll back? |
| --- | --- | --- | --- |
| 1. Expand | Add two nullable columns | Writes all three, reads `name` | Yes |
| 2. Migrate | Backfill in batches of 1,000 | Reads new, still writes all | Yes |
| 3. Contract | Drop `name` | Uses new only | No: back up first |

Ship release 3 only after logs show nobody reads the old column, including reports and nightly jobs.

## House rules

* **Every change is a script** in the repository. No hand edits in production.
* **No agent holds the production password.** It writes the migration. A person runs it, after a backup they have already restored once.
* **Rehearse on a copy** the size of production and time it. A lock that lasts 2 seconds on your laptop can last 20 minutes live.
* **Seed data holds the ugly cases:** one-word names, nulls, accents, duplicates.

## Draw it first

Twenty minutes with someone who knows the business. Read every line aloud both ways: "a patient has many appointments; an appointment has one patient." Then ask: "Ever two? A family booking?" This is the cheapest question you will ever ask.

## Think longer about these

* **Money.** Whole cents, never floating point.
* **Identity.** Emails change. People share phones.
* **History.** A price that was overwritten can't be migrated back.
* **Who owns the row.** Adding tenants later touches every query you have.

## What kills it

* One database that six applications write to directly. Put an API in front first.
* Renaming in one step.
* A backup nobody has restored. You own a hope.

---
Related: [[Single Source Information]], [[Legacy Systems]], [[Kelly Criterion Avoid Ruin]], [[Maintenance]], [[Information Security (InfoSec)]]
