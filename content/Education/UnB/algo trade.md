---
title: "Algo Trading"
tags:
  - area/wealth
  - context/markets
---
[[Processamento de Sinais Financeiros]] | [[Investing]]

**A trading algorithm is a small edge, repeated thousands of times, by something that never gets scared. The edge pays the bills. Position size decides whether you live to collect.**

Renaissance's Medallion fund is the proof. From 1988 to 2018 it averaged about 66% a year before fees. Robert Mercer, who helped run it, said they were right on barely more than half their trades. A casino makes its living the same way.

## The math of a small edge

$$E = p \cdot W - (1-p) \cdot L - \text{costs}$$

Win 51% of the time, make or lose \$100 each trade: $0.51 \times 100 - 0.49 \times 100$, so \$2 per trade. Do it 5,000 times and you have \$10,000. Now charge \$2 of commission and spread per trade. You have nothing. Costs come first, signals second.

## Six machines

1. **Trend following.** Buy what rises, sell what falls. Loses often, wins huge. It earns its year in a few weeks, usually while everyone else panics.
2. **Mean reversion.** Buy the drop, sell the pop. Wins often, then one day the drop keeps dropping.
3. **Arbitrage.** Same asset, two prices, one free lunch. The fastest cable eats it.
4. **Market making.** Quote both sides, earn the spread. You are the shop. The danger is a customer who knows more than you.
5. **Statistical arbitrage.** Two stocks that walk together drift apart. Short one, buy the other, wait. Morgan Stanley's quants ran pairs trades in the 1980s.
6. **Sentiment.** Read news and filings faster than humans can. Decays the quickest, because everyone buys the same feed.

## Steal this: the Turtle rules

In 1983 Richard Dennis bet his partner William Eckhardt that trading could be taught. He trained a group of beginners on a rule sheet, and they made a fortune.

* **Entry:** buy a break above the 20-day high.
* **Unit size:** let N be the average daily range. Size so that a move of 1N costs 1% of the account.
* **Stop:** 2N below entry, so each unit risks 2%.
* **Exit:** a 10-day low. Let everything else run.

Worked: account of \$100,000, N of \$2.50. One percent is \$1,000, so you buy $1000 / 2.5 = 400$ shares. Stop at \$5 below. Worst planned loss: \$2,000. Volatile things get small positions, quiet things get large ones, and no trade can hurt you.

## Forty-five minutes

On 1 August 2012 Knight Capital shipped new code to seven of its eight servers. The eighth still held a dead function called Power Peg, and a reused flag woke it up. It bought high and sold low, thousands of times a minute. Knight lost about \$440 million before lunch and never recovered as an independent firm.

**Build the kill switch before the strategy.** One button, flat in ten seconds, tested every week.

## Order of work

1. Write the reason the edge exists. Who is on the other side, and why does he keep losing?
2. Fake data, then real data, then tiny money, then size.
3. Hard limits in code: per trade, per day, per market.
4. Log every trade against the backtest. When live results sit far below the test for months, turn it off.
5. Keep three strategies that lose at different times.

## What kills it

* Overfitting: forty parameters, one beautiful chart
* Dead companies missing from your data
* Leverage on a strategy that wins 95% of the time. See [[ergodicity]]
* Overriding the machine on the day it hurts, which is the day it was built for

---
Related: [[Quant]], [[Data crunching]], [[Machine Learning]], [[Kelly Criterion Avoid Ruin]], [[OODA]], [[Actuarial Science & Quantitative Analysis]]
