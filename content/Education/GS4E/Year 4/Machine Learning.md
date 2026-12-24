---
tags:
  - area/tech
  - context/ai
---
[[Software & Technology]] | [[Data crunching]]

**You stop writing the rule and start showing examples. The machine will learn exactly what is in them, including the thing you didn't notice.**

In 2016 researchers built a wolf-or-husky classifier that was secretly bad, and showed its answers to machine learning students. About a third trusted it. Then they showed where the model was looking. It was looking at the snow. The wolf photos had snow behind the wolf. Keep that picture in your head for the rest of your career.

## Three ways to learn

| | You give | It finds | Real one |
| --- | --- | --- | --- |
| **Supervised** | Examples with answers | The rule | Spam, credit, X-rays |
| **Unsupervised** | Examples without answers | The groups | Client segments, odd transactions |
| **Reinforcement** | A score | A strategy | AlphaGo Zero, robots |

**2012.** AlexNet cut the error in the ImageNet contest to 15.3%. The runner-up had 26.2%. The deep learning era starts there.

**2016 and 2017.** AlphaGo studied human games and beat Lee Sedol 4 to 1. AlphaGo Zero then learned only by playing itself and beat the older one 100 to 0. Three thousand years of human Go had been a ceiling.

**Now.** Language models start by predicting the next piece of text, over and over, on a huge part of what people have written. Then they are trained again to be useful.

## The recipe

1. **Beat the dumb baseline.** "Tomorrow equals today." "Always say no." Plenty of projects never do, and nobody mentions it.
2. **Split by time or by person.** Random splits let the same client sit in both sides.
3. **Start simple.** Logistic regression, then gradient boosting. On tables, trees are still very hard to beat.
4. **Read the errors.** Open fifty mistakes by hand. This hour teaches more than a week of tuning.
5. **Fix the data, then the model.**
6. **Watch it live.** The world moves and the model doesn't.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import TimeSeriesSplit, cross_val_score

# The scaler lives inside the pipeline, so it never sees the test fold.
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
print(cross_val_score(model, X, y, cv=TimeSeriesSplit(5), scoring="average_precision"))
```

## Accuracy is a trap

One transaction in a thousand is fraud. A model that always says "fine" is 99.9% accurate and useless.

* **Precision.** Of the alarms, how many were real?
* **Recall.** Of the real ones, how many did you catch?
* **Price it.** A missed fraud costs R$900. A false alarm costs R$4 of someone's time. Now the threshold sets itself.

## Two expensive models

* **Zillow, 2021.** It bought houses at prices its models forecast. The market turned, and in one quarter it wrote off 304 million dollars, closed the business and cut a quarter of the staff. A machine that bids on everything wins most often where it is most wrong.
* **A sepsis alarm.** A hospital model sold across the United States was checked by outsiders in 2021. It missed two thirds of the sepsis cases and still raised the alarm on nearly one patient in five.

## Should you use it at all?

Yes, if there are many examples, the pattern is stable, mistakes are cheap, and you can't write the rule by hand. If twenty lines of `if` do it, write the `if`.

---
Related: [[Automation & Artificial Intelligence (AI)]], [[Quant]], [[Future tech]], [[Computer Science & Quantum BIT]], [[Linear Algebra]], [[Soros on Reflexivity]]

Books: [[Machine Learning Shelf|applied machine learning]], [[Deep Learning Shelf|neural networks]]
