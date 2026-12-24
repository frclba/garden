---
tags:
  - area/tech
  - context/ai
---
[[Software & Technology]] | [[Physics]]

**Computer science is the study of what can be computed and at what price. The bit made it possible. The qubit changes the price list, for a few items only.**

## The bit

In 1937 Claude Shannon, twenty-one years old, wrote a master's thesis showing that switches in a circuit can do logic. In 1948 he showed that anything you can say can be measured in bits, one bit being one fair yes-or-no question.

Twenty questions separate about a million things. That's all of information theory in a children's game.

## The price list

| n = 1,000,000 | Steps | Feels like |
| --- | --- | --- |
| log n | 20 | Instant |
| n | 1 million | A blink |
| n log n | 20 million | A sigh |
| n² | 1 trillion | Lunch |
| 2ⁿ | A number with 301,030 digits | The end of the universe, many times |

The locks on the internet hide near the bottom of that table. Multiplying two big primes is a blink. Undoing it, with the best method known for ordinary computers, would outlast the sun. Alan Turing proved in 1936 that some problems aren't on the list at any price.

## The qubit

A bit is a coin lying on the table. A qubit is described by two numbers, called amplitudes, one for 0 and one for 1. Measure it and you get a plain 0 or 1, with chances set by those numbers.

1. **Superposition.** Fifty qubits need 2⁵⁰ amplitudes to describe, about a quadrillion.
2. **Interference.** Amplitudes can be negative. Wrong answers cancel each other, right answers add up. **This is the whole trick.**
3. **Entanglement.** Two qubits with one shared description. Measure one and you know something about the other at any distance. It carries no message, so nothing beats light.

"It tries every answer at once" is the popular version, and it misleads. You only get to read one answer. The art is arranging the waves so the right one is loud.

## What gets cheaper

* **Breaking RSA and elliptic curves.** Peter Shor, 1994. From impossible to hours or days, on a machine nobody has yet.
* **Searching a pile.** Lov Grover, 1996. A million tries become about a thousand. Useful, not magic.
* **Simulating molecules.** Feynman's idea from 1981. Nature is quantum, so use a quantum thing to copy it.

Your spreadsheet, your game and most of your AI stay on ordinary chips.

## Where it stands

In December 2024 Google's Willow chip, with 105 qubits, showed errors going *down* as the code grew. That was the thirty-year-old question. In May 2025 Craig Gidney cut the estimate for breaking RSA-2048 from twenty million noisy qubits to under one million. The estimates kept falling through 2026.

## Do this now

Somebody can record your encrypted traffic today and open it in ten years. It's called **harvest now, decrypt later**.

1. **List your secrets** that must hold for ten years. Health, legal, identity.
2. **Turn on hybrid key exchange,** X25519 with ML-KEM. Modern browsers and TLS libraries already speak it.
3. **Know the new names.** NIST published them in August 2024: ML-KEM (FIPS 203) for keys, ML-DSA (204) and SLH-DSA (205) for signatures.
4. **Know the dates.** NIST's plan deprecates today's public-key algorithms after 2030 and disallows them after 2035.
5. **Relax about AES-256.** Grover brings it down to about 128 bits of strength, and that is plenty.

---
Related: [[Information Security (InfoSec)]], [[Merckel Tree]], [[Development]], [[Is Light a Particle or a Wave]], [[The Multiverse]], [[Discrete Mathematics]], [[Automation & Artificial Intelligence (AI)]], [[Future tech]]
