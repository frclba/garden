---
tags:
  - area/tech
  - context/design
---
[[how_to_software_engineer|How to Software Engineer]]

**All designs are like troubleshooting. They are like a movie. You see it in your head, you visualize every step of the way, and only when you see it all clearly do you code any of it.**

That is the way I troubleshoot and the way I design: a movie playing endlessly in my head until I have it all. Then I sit down and spit it all out.

## What is design?

```
Beginning -> identify the needs and requirements -> (re)design
          -> build an interactive version -> evaluate -> final product -> beginning
```

- **Analysis:** study and plan the current situation.
- **Synthesis:** plan and execute an intervention on the current situation.
- **Evaluation:** verify the effect of the intervention. Compare the status you analyzed before with the new situation after it.

Herbert Simon put it in one line in *The Sciences of the Artificial*: everyone designs who devises courses of action aimed at changing existing situations into preferred ones. A surgeon, a general and a coder are doing the same job.

It's about knowing the elements involved and the relationships between them:

- **People.** Who touches it, and what they were doing ten seconds before.
- **Artifacts.** Screens, tables, files, forms, the sticky note on the monitor.
- **Process.** What must happen, in which order, and what happens when it doesn't.

## Run the movie

Nikola Tesla wrote in *My Inventions* that he built his machines in his mind first, ran them there, and changed the construction before he touched any metal. Do the same with a feature.

1. **Press play.** One person, one goal, from the first click to the result. No skipping.
2. **Pause on every cut.** Between two frames, something moved. What carried it?
3. **Play the disaster reel.** Double click. No signal. Empty list. Ten thousand rows. Two people editing the same thing.
4. **Say it aloud** to someone who hasn't seen it. Where you slow down, the picture is blurry.
5. **Draw the frames.** Five boxes on paper. If it doesn't fit, cut the movie.
6. **Now code it.** Typing is the easy part.

The movie finds logic errors. It can't find what a stranger will misread, because you wrote the script. That takes a real person and a [[Usability test]].

## The two tools

* [[CRC Model]] — sketch how the objects work together before they exist
* [[UX Process]] — [[How to Design Interactions]], from the user's needs to a working screen

## What good design looks like

* **The wrong move is impossible.** A USB-C plug has no upside down.
* **The state is visible.** Saved, saving, failed. The user never has to guess.
* **The common case takes one step.** The rare case is allowed to take four.
* **Something was removed.** If nothing got cut, you decorated.

## Avoid

* Coding to find out what you want
* Designing the happy path only
* Falling in love with version one
* Asking "do you like it?" Hand it over and watch.

---
Related: [[Design Thinking]], [[Simple Design]], [[Web design]], [[Aesthetics]], [[First Principles thinking]], [[OODA]]
