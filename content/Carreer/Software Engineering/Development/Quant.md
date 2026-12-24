---
tags:
  - area/tech
  - context/ai
---
[[Development]] | [[algo trade]]

**The market pays you for a small edge, repeated thousands of times, by a machine that can't panic. Your first enemy is your own backtest.**

> Sempre que iniciamos um projeto de aprendizado de máquina (ML) ou modelagem estatística, precisamos primeiro fazer uma análise exploratória de dados (EDA). Isso inclui coisas como: plotagens de dados brutos, histogramas e muito mais ...

## Look before you model

Francis Anscombe built four datasets in 1973 with the same mean, the same variance and the same correlation. Plot them: a line, a curve, a line with one outlier, and a vertical stack. The table said twins. The picture said strangers.

```python
import pandas as pd

px = pd.read_csv("prices.csv", parse_dates=["date"], index_col="date")
r = px["close"].pct_change()

print(px.isna().sum(), px.index.is_monotonic_increasing, px.index.duplicated().sum())
print(r.describe(), r.skew(), r.kurt())     # fat tails show up here
r.hist(bins=100)                            # does it look normal? it never is
r.abs().rolling(20).mean().plot()           # calm and storm come in clusters
print(r.nsmallest(5), r.nlargest(5))        # real crash, or an unadjusted split?
```

## The pipeline

1. **Hypothesis.** Who loses the money you make, and why will they keep losing it? No answer, no trade.
2. **Data.** Point-in-time and with the dead companies included. A backtest on today's S&P 500 members bought only survivors.
3. **Signal.** One number per asset per day.
4. **Size.** The [[Kelly Criterion Avoid Ruin|Kelly criterion]], cut in half. Most people use less.
5. **Costs.** Spread, fees, slippage, tax. They eat most edges alive.
6. **Out of sample.** Data the model has never seen, touched once.
7. **Small money.** Live, tiny, for months.

## How backtests lie

* **Look-ahead.** Trading at today's close on a signal that uses today's close. Fix it with one word: `signal.shift(1)`.
* **Overfitting.** Test a hundred random strategies at 5% significance and about five will look brilliant. Count every try and raise the bar.
* **Regime.** It worked from 2010 to 2020, when rates were near zero.
* **Capacity.** Beautiful with R$10,000. With ten million, you are the price.

## One genius, two funerals

* **Medallion.** Jim Simons hired mathematicians, physicists and codebreakers, and avoided Wall Street people. His fund returned about 66% a year before fees from 1988 to 2018, by Gregory Zuckerman's count. Bob Mercer, one of its heads, reportedly said they were right about 50.75% of the time.
* **LTCM, 1998.** Two Nobel winners, leverage above 25 to 1, correlations measured in calm years. Russia defaulted and everything fell together. It lost about $4.6 billion in four months.
* **Knight Capital, 1 August 2012.** New code went to seven of eight servers. The eighth woke up a dead feature. In 45 minutes it lost over $440 million. The deploy script was the risk model that mattered.

## Kill switch checklist

* Maximum loss per day, enforced by a separate process
* Maximum order size and orders per minute
* One command that cancels everything, tested this month
* An alarm when live results drift from the backtest

---
Related: [[Data crunching]], [[Machine Learning]], [[Actuarial Science & Quantitative Analysis]], [[Investing]], [[ergodicity]], [[Processamento de Sinais Financeiros]]
