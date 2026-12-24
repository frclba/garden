---
title: "Grasshopper Midterms"
tags:
  - area/tech
  - context/web3
---
[[MARS COLLEGE]] | [[Architectural Sovereignty]]

**Stop drawing the object. Draw the rule that makes the object, then turn the knob and watch a thousand of them walk by.**

* [Midterm card: Digital design midterms](https://trello.com/c/ioeTuZnV/110-digital-design-midterms)
* [Modeling a planter in Rhino](https://www.youtube.com/watch?v=-Wj3FZnOjs0), by Brendan Harmon

## Grasshopper

Rhino is the clay. Grasshopper is the wiring diagram next to it. David Rutten built it at McNeel and released it in 2007 under a better name, *Explicit History*: every step you took stays on the canvas, and you can go back and change step two without redoing step nine.

Boxes are operations. Wires are data. A slider at the far left moves everything at the far right.

## A planter in eight boxes

1. **Number Slider** ×4 — radius, height, twist, wall thickness
2. **Circle** — the base, from the radius
3. **Series** — ten heights from zero to the top
4. **Move** along **Unit Z** — ten circles in a stack
5. **Graph Mapper → Scale** — a curve that says how fat each ring is. This is the hand of the designer
6. **Rotate** — each ring a little more than the last. Use a polygon in place of the circle, or the twist is invisible
7. **Loft → Cap Holes** — a solid
8. **Solid Difference** with a thinner copy — now it holds soil

Drag the twist from 0 to 90 degrees. You have just designed ninety planters. Your new job is choosing.

## Hold the right thing still

A shelf: 1,000 mm wide, four panels of 25 mm, three equal openings.

```
opening = (width − 4 × panel) / 3

panel 25 → (1000 − 100) / 3 = 300 mm
panel 28 → (1000 − 112) / 3 = 296 mm
```

Change the panel. If the openings shrink, good. If the shelf grows past the wall, you fixed the wrong number. **Decide first what the world fixes:** the wall, the plywood sheet, the size of a book. Those are inputs. The rest is formula.

## Before computers

Antoni Gaudí hung strings with little bags of shot from a ceiling. Gravity pulled each one into a perfect curve. He photographed it, turned the picture upside down, and had a church that stands by compression alone. Move one bag and the whole building updates. That is a parametric model made of string. The one for the Colònia Güell took him about ten years.

## When it goes wrong

* **Spaghetti.** Group the boxes, color them, name the sliders. You will be the stranger who opens this in March.
* **Lists that don't match.** Ten circles and nine angles. Put a **Panel** on the wire and read the data. Then learn **Graft** and **Flatten**.
* **Pretty and impossible.** Check the smallest radius the tool can cut before you fall in love.
* **A slider for everything.** Four good ones beat forty.

## The test

Give the file to someone who has never seen it. Five minutes. If they can make it fit *their* balcony without asking you anything, you pass.

---
Related: [[Design]], [[Geometric Algebra]], [[Emergence]], [[Aesthetics]], [[Generalizing Specialists]], [[Coding]]
