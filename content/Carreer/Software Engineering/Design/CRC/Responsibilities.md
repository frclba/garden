---
tags:
  - area/tech
  - context/design
---
[[CRC Model]] | [[Purpose]]

**Responsibility is the obligation to carry an assigned task to a successful conclusion. With it goes the authority to act. Take one without the other and you are a scapegoat or a tyrant.**

## The noun

From [Wiktionary](https://en.m.wiktionary.org/wiki/responsibility):

1. **The state of being responsible, accountable, or answerable.** *Responsibility is a heavy burden.*
2. **The state of being liable or culpable** for something in particular.
3. **A duty, obligation or liability** for which someone is held accountable. *Why didn't you clean the house? That was your responsibility!*
4. **(Military)** The obligation to carry forward an assigned task to a successful conclusion. With responsibility goes authority to direct and take the necessary action to ensure success.
5. **(Military)** The obligation for the proper custody, care, and safekeeping of property or funds entrusted to the possession or supervision of an individual.

Read four and five again. The military version has two halves: finish the mission, and guard what was put in your hands.

## Jordan B. Peterson

His claim is that meaning is found by picking up a load. The bigger the responsibility you accept voluntarily, the more reason you have to get out of bed. Happiness comes and goes. A weight worth carrying holds you through the bad weeks.

* **Start small and close.** Clean your room. Fix the thing in front of you that you know is wrong and could fix today.
* **Then widen the circle.** Yourself, your family, your street, your trade.
* **Choose it.** The same weight crushes you when it is dropped on you and builds you when you lift it.

## In a design

In [[CRC Model]], a responsibility is something a class **knows** or **does**. The same law holds.

* **Give the job to the one with the information.** Craig Larman calls this the information expert. The order knows if it was paid, so the order decides if it can be cancelled.
* **One owner per rule.** Written on three cards, "handles cancellation" belongs to nobody.
* **Obligation plus authority.** A class that must keep a balance correct needs to be the only one that can change it.
* **Custody.** Guard your data. No outsider writes to your fields.

## In a team

| Weak | Strong |
| --- | --- |
| "Someone should look at the logs" | "Rafa reads the logs by noon" |
| "We own quality" | "I sign the release" |
| "I told them" | "I checked that it landed" |
| "It broke" | "I shipped it. Here is the fix." |

Apple's version of this is the DRI, the directly responsible individual. One name next to every line of the agenda.

## The load test

Finish these three lines in writing:

1. The thing everyone around me knows is broken and nobody owns: ___
2. The authority I need to fix it, and who grants it: ___
3. The first piece I will finish by Friday, and who can check it: ___

Ask for number two out loud: "I'll take this. I need the final call on X. Do I have it?"

---
Related: [[Classes]], [[Collaborations]], [[RADICAL ACCEPTANCE + RADICAL RESPONSIBILITY]], [[Embrace Accountability to Get Leverage]], [[authentic leadership]]
