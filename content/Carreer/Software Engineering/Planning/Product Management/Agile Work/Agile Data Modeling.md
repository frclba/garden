---
tags:
  - area/tech
  - context/product
---
[[Agile Work]] | [[Agile Disciplines]]

**Grow the schema one versioned migration at a time, and never break the code that is still running.**

Code can be rolled back in a minute. Deleted data cannot. So a database changes in steps that old and new code both survive. Scott Ambler and Pramod Sadalage catalogued these in *Refactoring Databases* (2006).

## Expand, migrate, contract

Task: split `name` into `first_name` and `last_name`.

| Release | Database | Application | Safe to roll back? |
|---|---|---|---|
| 1. Expand | Add two nullable columns | Writes all three, reads `name` | Yes |
| 2. Migrate | Backfill in batches of 1,000 | Reads new, still writes all | Yes |
| 3. Contract | Drop `name` | Uses new only | No: back up first |

Ship release 3 only after logs show nobody reads the old column, including reports and nightly jobs.

## Rules of the team

- Every change is a script in the repository (Flyway, Liquibase, Prisma, Rails migrations). No hand edits in production.
- Each developer has a private database, rebuilt from scripts in one command.
- Rehearse the migration on a production-sized copy and time it. A lock that lasts 2 seconds on your laptop can last 20 minutes live.
- Seed data holds the ugly cases: one-word names, nulls, accents, duplicates.

## Model before you migrate

20 minutes, a developer and someone who knows the business. Boxes and crow's feet on a whiteboard. Read every line aloud both ways: "a patient has many appointments; an appointment has one patient." Then ask: "Ever two? A family booking?"

## What kills it

- A shared database that six applications write to directly. Put views or an API in front first.
- Renaming in one step.
- A DBA who is a ticket queue. Pair with them.

Money, identity and history deserve more thought up front. A lost price history cannot be migrated back.

---
Related: [[Single Source Information]], [[Agile Legacy System Analysis]], [[Kelly Criterion Avoid Ruin]]
