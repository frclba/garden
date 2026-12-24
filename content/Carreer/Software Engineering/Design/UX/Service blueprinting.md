---
tags:
  - area/tech
  - context/design
---
[[UX Process]] | [[UX Mapping Methods]]

**Every rude waiter has a broken kitchen behind him. Blueprint the kitchen.**

G. Lynn Shostack, a banker, invented the method and published it in the *Harvard Business Review* in 1984. Her example was a corner shoeshine. She drew each step, gave it a standard time, two minutes in all, and marked the spot where it goes wrong: the wrong color of wax. She also wrote the longest time the customer would accept, five minutes, and what each extra minute did to the profit. A service had become something you could engineer.

## The five lanes

| Lane | Example: a clinic visit |
| --- | --- |
| **Evidence** — what they see and hold | Sign, SMS, receipt |
| **Customer** — what they do | Books, arrives, waits, talks, pays |
| **Frontstage** — who they meet | Receptionist, doctor, app |
| **Backstage** — who they never meet | Nurse prepares file, billing codes the visit |
| **Support** — what holds it up | Booking system, insurer's API, staff rota |

Three lines cut across it:

1. **Line of interaction.** Customer meets you. Every crossing is a chance to delight or annoy.
2. **Line of visibility.** The curtain. Decide what goes above it.
3. **Line of internal interaction.** Your own people waiting for each other. Most delays live here.

## Move the curtain

Domino's put the line of visibility inside the oven. In January 2008 it launched the Pizza Tracker, wired to the store's own system, so the customer could follow the order from click to door. The pizza took the same time. The waiting changed, because silence became progress.

Raise the curtain where the hidden work is impressive. Lower it where the customer only sees chaos.

## Build one

1. **Walk it as a customer.** Buy your own product with your own card.
2. **Walk it as staff.** Sit one full shift beside the person who answers the phone.
3. **Fill the lanes** left to right, one vertical slice at a time.
4. **Write the clock** on each step. Standard time, and the time at which people leave.
5. **Mark F and W.** F for each fail point, W for each wait.
6. **Trace each F down.** The complaint is at the top. The cause is two lanes lower.
7. **Give each F a recovery.** "If the file is missing, reception says X, offers Y, and may spend up to Z without asking."

## Read the arrows

* One customer click that triggers five backstage steps has a real price. Now you know it.
* A step where one named person is the only arrow is your next outage. He goes on holiday in July.
* A loop that returns to the customer twice for the same data is a missing database field.

## Bad blueprints

* Drawing the official process. Draw what they do at 6 p.m. on a Friday.
* Leaving out the staff's workarounds. Those are the real design.
* Doing it with no one from operations in the room

A [[Customer journey mapping|journey map]] tells you where it hurts. The blueprint tells you which pipe burst. A [[Value Streams|value stream]] then tells you how long the water has been running.

---
Related: [[Experience mapping]], [[Service Innovation sprint]], [[Systems thinking]], [[Business management]], [[Fix the System, Not the Symptom]]
