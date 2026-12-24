---
tags:
  - area/science
  - context/nature
---
[[Mathematics]]

**A matrix is a verb. It takes space and stretches it, turns it, tilts it or crushes it flat. Learn to see the motion and the grid of numbers becomes the most useful object in applied science.**

The whole subject rests on one promise. The transformation respects addition and scaling:

$$A(x + y) = Ax + Ay, \qquad A(cx) = c\,Ax$$

So if you know where it sends a few basic arrows, you know what it does to everything. That is why it's cheap, and why engineers bend every hard problem until it looks linear.

## The six ideas that carry the rest

1. **Vector.** A list of numbers that is also a place. A song, a face, a customer and a word can all be points in the same kind of space.
2. **Basis.** The axes you chose. Change them and an ugly problem turns simple. Most breakthroughs here are a better choice of axes.
3. **Rank.** How many truly different things the data says. A hundred columns with rank 3 is three facts and ninety-seven echoes.
4. **Determinant.** How much volume grows. Zero means space was crushed and there is no way back.
5. **Eigenvector.** The direction the transformation leaves alone: $Av = \lambda v$. Push a system through itself again and again and the biggest $\lambda$ takes over everything.
6. **SVD.** Every matrix, without exception, is a rotation, a stretch and another rotation: $A = U\Sigma V^{T}$. Keep the large stretches, drop the small ones, and you have compression.

## In the wild

* **Google.** In 1998 Page and Brin ranked the web by asking for one eigenvector: a page matters if pages that matter link to it. Two mathematicians later titled their paper on it *The \$25,000,000,000 Eigenvector*.
* **Netflix.** In 2006 it offered \$1 million for a 10% better guess at your ratings. The breakthrough was factoring one huge, mostly empty table into two thin ones: taste of the viewer, flavor of the film.
* **Language models.** GPT-3 is 175 billion numbers, nearly all of them sitting in matrices. Words become arrows, and early models did arithmetic with them: *king − man + woman* landed next to *queen*. See [[Machine Learning]].

## The strange country of many dimensions

Your intuition was raised in three dimensions. Up in a thousand, two random arrows are almost always nearly perpendicular. There is room for a colossal number of directions that barely touch each other. That is how one network stores so many ideas without mixing them up.

## Where it pays outside

Ask any repeated process for its eigenvector. A habit, a company culture and a rumor all get multiplied by themselves every day. The starting point fades. The dominant direction is what remains. Change the matrix, meaning the daily rule, and stop polishing the starting vector.

## The drill

1. Take $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ and draw where it sends the unit square.
2. Hit the point $(1, 0)$ with it six times. Watch it swing toward the diagonal $(1,1)$, the eigenvector with $\lambda = 3$.
3. In NumPy, run `np.linalg.svd` on a photo and rebuild it from the top 20 values, then 50. You will see how little of a picture is information.
4. Watch 3Blue1Brown's *Essence of Linear Algebra* before you open a textbook.

---
Related: [[Geometric Algebra]], [[Discrete Mathematics]], [[Quant]], [[Network Effects]], [[Signal-to-Noise Discipline]]
