---
tags:
  - area/science
  - context/nature
---
[[Mathematics]]

**Multiply two arrows and you get two answers at once: how much they agree, and the plane they span. Keep both. That one decision unifies vectors, complex numbers, quaternions and most of physics.**

$$ab = a \cdot b + a \wedge b$$

The first term is a plain number, large when the arrows point the same way. The second is a **bivector**, an oriented patch of plane, large when they stand apart. School teaches you to compute one or the other and throw the rest away. Because geometric algebra throws nothing away, you can *divide* by a vector. Ordinary vector algebra can't.

## What falls out for free

1. **The imaginary number becomes a plane.** Take two perpendicular unit arrows. Their product squares to minus one: $(e_1 e_2)^2 = -1$. The mysterious $i$ was a quarter turn all along.
2. **Rotation becomes two reflections.** Stand between two mirrors and look. To rotate by $\theta$, reflect twice in mirrors set $\theta/2$ apart. In symbols, $v' = R\,v\,\tilde{R}$, where the **rotor** $R$ is just the product of the two mirror directions. It works in any number of dimensions.
3. **Quaternions lose their magic.** They are rotors in 3D. That's all they ever were.
4. **Maxwell's four equations become one line:** $\nabla F = J$. Electricity and magnetism are two shadows of a single bivector field.

## The men who were ignored

* **Hermann Grassmann**, a schoolteacher in Stettin, published the core in 1844. Almost nobody read it. He gave up on mathematicians and became a respected scholar of Sanskrit.
* **William Kingdon Clifford** fused Grassmann with Hamilton's quaternions in 1878. He died of tuberculosis a year later, at 33.
* **Josiah Willard Gibbs** and Oliver Heaviside sold engineers a simpler kit, the dot and cross products. It won because it was easy. The cross product only behaves this way in three dimensions.
* **David Hestenes** dug the whole thing back up in 1966 and rebuilt spacetime physics on it.

The better idea lost for a century to the one that was easier to teach. Remember that whenever someone calls a standard "proven".

## Where it pays

Describe a spacecraft's attitude with three angles and you can hit **gimbal lock**: two axes line up and one direction of turning vanishes. The Apollo crews had to steer around it. Mike Collins, circling the Moon, joked to Houston that he'd like a fourth gimbal for Christmas. Rotors have no such trap. Games, robot arms and drones turn with quaternions for exactly this reason.

## Get it into your hands

1. Hold up two pens. Name the plane they span. That plane is a bivector.
2. Hold two hand mirrors at 45° and look at a coin. The double reflection is turned 90°.
3. Multiply $(1 + e_1e_2)/\sqrt{2}$ by itself on paper. You get $e_1e_2$. Two eighth-turns make a quarter-turn.
4. Then go to [[Linear Algebra]] and notice how much of it was geometry wearing a spreadsheet.

---
Related: [[Discrete Mathematics]], [[Physics]], [[Good Explanations Are Hard to Vary]], [[Science Advances One Funeral at a Time]], [[First Principles thinking]]
