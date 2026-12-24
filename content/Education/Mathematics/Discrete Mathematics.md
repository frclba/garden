---
tags:
  - area/science
  - context/nature
---
[[Mathematics]]

**Everything a computer has ever done is counting. Discrete mathematics is the study of things that come in whole pieces: bits, people, moves, connections. It runs the machine, the network and the lock on your bank account.**

Calculus asks how fast. Discrete math asks *how many*, *is it possible*, and *who is connected to whom*.

## The five tools

1. **Logic.** In 1937 a 21-year-old master's student, Claude Shannon, showed that switches wired in circuits obey Boole's algebra of true and false. Every chip descends from that thesis. The rule to own is De Morgan's: $\lnot(A \land B) = \lnot A \lor \lnot B$. It fixes half the broken `if` statements you will ever write. See [[Logic]].
2. **Counting.** Choices multiply. $n$ items can be ordered in $n!$ ways. A deck of 52 cards has $52! \approx 8 \times 10^{67}$ orders, so every good shuffle you have ever held was almost surely the first of its kind in history.
3. **Graphs.** Dots and lines. Euler invented them in 1736 to prove that no walk crosses all seven bridges of Königsberg exactly once. He threw away the city and kept the connections. Maps, supply chains, friendships and money laundering all reduce to the same drawing.
4. **Number theory.** Multiplying two primes takes a microsecond. Undoing it can take centuries. RSA (1977) turned that gap into a lock. In 2020 a team broke a 250-digit key, and it cost about 2,700 years of computing on a single core. Real keys run past 600 digits.
5. **Induction.** Prove the first case. Prove that each case knocks over the next. You have just handled infinity in two moves.

## Results that beat your intuition

* **The birthday problem.** Put 23 people in a room and two of them probably share a birthday. People: 23. Pairs: 253. Always count the pairs. It is why teams get slow and why [[Network Effects]] get violent.
* **The pigeonhole.** Put 13 people in a room and two share a birth month. With this one stupid rule you can prove that two people in São Paulo have exactly the same number of hairs on their heads.
* **The bottleneck.** The most that can flow through a network equals the narrowest cut across it. Improving anything outside that cut buys you nothing.

## In the wild

Alvin Roth matched kidneys to patients with a graph. Your wife wants to give you a kidney and doesn't match. Another couple has the same problem. Draw the arrows, find the loops, and strangers save each other. He won the 2012 Nobel in economics for the theory of matching behind it.

## How to use it

1. **Draw it.** When a problem has people, tasks or places, make dots and lines before you make opinions.
2. **Count the space.** Three options for each of ten decisions is $3^{10} = 59{,}049$ plans. You will never compare them. Fix two decisions first.
3. **Check whether it grows by $n$, $n^2$ or $2^n$.** At 50 items, that is the difference between a blink, a moment and a lifetime.
4. **Hunt the counterexample.** One kills the claim. A thousand friendly examples prove nothing.

---
Related: [[Computer Science & Quantum BIT]], [[Linear Algebra]], [[game theory]], [[Blockchains]], [[Merckel Tree|Merkle trees]], [[Is the Universe Discrete or Continuous]]
