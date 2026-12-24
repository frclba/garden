---
tags:
  - area/tech
  - context/security
---
[[Software & Technology]] | [[how_to_software_engineer|How to Software Engineer]] | [[Coding]]

**The cheapest way in is a valid login. Guard identities, patch fast, and rehearse the bad day.**

## The three promises

* **Confidentiality.** Only the right people read it.
* **Integrity.** Nobody changed it without you knowing. See [[Merckel Tree]], and [[Blockchains]] for the extreme version.
* **Availability.** It's there when you need it. Ransomware attacks this one.

## How it really happens

| Case | The hole | The lesson |
| --- | --- | --- |
| **Equifax, 2017** | A known Apache Struts bug, with a patch out two months before | 147 million people exposed. Patch in days |
| **Colonial Pipeline, 2021** | One leaked password on an old VPN account with no second factor | Fuel stopped on the US East Coast. Kill dormant accounts |
| **MGM, 2023** | A phone call to the help desk | About 100 million dollars. Verify the human |
| **xz, 2024** | A "helpful" volunteer spent two years earning trust, then hid a backdoor | Caught because Andres Freund wondered why SSH was half a second slow |

A patch, a password, a phone call, a friend. No genius required.

## Your own life, one hour

1. **Password manager.** One long passphrase, everything else random.
2. **Passkeys or a hardware key** on your email first. Your email resets everything else. App codes are second best, SMS is last.
3. **PIN with your phone carrier,** against someone stealing your number.
4. **Backups, 3-2-1.** Three copies, two kinds of media, one somewhere else. Restore one file today.
5. **Updates on automatic.** Phone, browser, router.
6. **The family word.** Voices can be faked. Agree on a word for "send money now" calls.

## If you write software

The OWASP Top 10 of 2025 opens with broken access control, then misconfiguration, then the supply chain.

```python
# IDOR: change the number in the URL, read a stranger's invoice.
invoice = db.get("SELECT * FROM invoices WHERE id = %s", [invoice_id])

# Fixed: ownership lives in the query.
invoice = db.get(
    "SELECT * FROM invoices WHERE id = %s AND account_id = %s",
    [invoice_id, current_user.account_id])
```

* **Parameters, always.** Never glue user text into SQL, HTML or a shell command.
* **Argon2id for passwords.** OWASP's floor is 19 MiB of memory, 2 passes. Never plain SHA-256, it's built to be fast.
* **Secrets out of the repo.** If one gets committed, rotate it. Deleting the line changes nothing, git remembers.
* **Least privilege.** The app's database user can't drop tables.
* **Lock the dependencies** and read what changed when you upgrade.
* **Log the logins,** and have an alarm someone reads.

## Threat model in ten minutes

Adam Shostack's four questions:

1. What are we working on? Draw the boxes and arrows.
2. What can go wrong? Look at every arrow that crosses from "theirs" to "ours".
3. What are we going to do about it?
4. Did we do a good job?

## When it happens

**Contain, preserve, rotate, tell, learn.** Pull the network cable and leave the machine on, because memory is evidence. Change keys from a clean computer. Tell the people affected before a journalist does. Brazil's LGPD rules give you three working days to notify when there is real risk. Write it up with no blame, or nobody will report the next one.

Print the phone list. Your chat will be down.

---
Related: [[Open-source Intelligence (OSINT)]], [[Introduction to Cybersecurity]], [[Computer Science & Quantum BIT]], [[Automation & Artificial Intelligence (AI)]], [[Influence]], [[Situational Awareness]], [[Cybersecurity Shelf|Books on cybersecurity]]
