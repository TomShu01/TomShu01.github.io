---
title: "Asset pricing I: Foundations"
date: 2026-11-11
description: "Why a dollar is worth more in bad times, and how that one idea prices every asset."
topics: [finance]
weight: 1
---

## Introduction

Why does one asset cost more than another today, when both pay off at some uncertain point in the future? Why have stocks historically earned several percentage points per year more than government bills? Asset pricing answers both questions with a single idea.

> **The central idea.** An asset’s price is what its future payoffs are worth to investors today. A dollar is worth more in bad times than in good times, so assets that pay off in good times and let investors down in bad times are cheaper and must offer higher average returns.

Two adjustments are involved in valuing a future payoff:

1. **Time.** A dollar tomorrow is worth less than a dollar today. This is ordinary discounting.
2. **Risk.** A dollar that arrives in bad times is worth more than a dollar that arrives in good times. This is the deep insight of the field.

In asset pricing, “risk” does *not* mean volatility. It means paying off badly precisely when money is most needed.

## Consumption and Utility

### Consumption

<div class="box">

**Definition (Consumption).** *Consumption* is the amount an agent spends on goods and services in a period: food, rent, travel and so on. We write \(c_t\) for consumption today and \(c_{t+1}\) for consumption next period. Tomorrow’s consumption is uncertain.

</div>

The theory starts with consumption because money is valuable only for what it lets us consume. An asset converts money today into money later, and that money is eventually spent.

Consumption is distinct from *income*. Income is what comes in; consumption is what one chooses to spend; the difference is saving or borrowing. Investing does not create spending power. It *shifts consumption across time*. An uncertain asset shifts it into different amounts depending on how the future turns out.

### Utility and marginal utility

<div class="box">

**Definition (Utility).** A *utility function* \(u(c)\) assigns a number to each level of consumption, representing how satisfied the agent is. Higher consumption gives higher utility: \(u'(c)>0\).

</div>

Utility is never observed directly. It is a modelling device, and only its *shape* matters.

<div class="box">

**Definition (Marginal utility).** *Marginal utility* \(u'(c)\) is the extra utility from one more dollar of consumption, given that the agent already consumes \(c\). Geometrically, it is the slope of \(u\).

</div>

The key assumption is **diminishing marginal utility**, \(u''(c)<0\): each extra dollar helps, but by less and less. An extra $100 matters a great deal to someone spending $1,000 a month and very little to someone spending $50,000.

<figure class="plot">
<svg viewBox="0 0 600 285" role="img" aria-label="A curve of utility against consumption that rises steeply at first and then flattens, with tangent lines at a low and a high level of consumption."><path class="ax" d="M40 12V250H590"/><path class="ln" d="M53.0 238.5L58.8 218.3L64.6 203.5L70.3 191.9L76.1 182.3L81.9 174.1L87.7 167.0L93.4 160.7L99.2 155.1L105.0 150.0L110.8 145.3L116.6 141.0L122.3 137.0L128.1 133.2L133.9 129.7L139.7 126.5L145.4 123.4L151.2 120.4L157.0 117.6L162.8 115.0L168.6 112.5L174.3 110.0L180.1 107.7L185.9 105.5L191.7 103.4L197.4 101.3L203.2 99.3L209.0 97.4L214.8 95.6L220.6 93.8L226.3 92.0L232.1 90.4L237.9 88.7L243.7 87.1L249.4 85.6L255.2 84.1L261.0 82.7L266.8 81.2L272.6 79.9L278.3 78.5L284.1 77.2L289.9 75.9L295.7 74.6L301.4 73.4L307.2 72.2L313.0 71.0L318.8 69.9L324.6 68.8L330.3 67.6L336.1 66.6L341.9 65.5L347.7 64.5L353.4 63.4L359.2 62.4L365.0 61.4L370.8 60.5L376.6 59.5L382.3 58.6L388.1 57.7L393.9 56.8L399.7 55.9L405.4 55.0L411.2 54.1L417.0 53.3L422.8 52.4L428.6 51.6L434.3 50.8L440.1 50.0L445.9 49.2L451.7 48.4L457.4 47.7L463.2 46.9L469.0 46.2L474.8 45.4L480.6 44.7L486.3 44.0L492.1 43.3L497.9 42.6L503.7 41.9L509.4 41.2L515.2 40.5L521.0 39.9L526.8 39.2L532.6 38.6L538.3 37.9L544.1 37.3L549.9 36.7L555.7 36.1L561.4 35.4L567.2 34.8L573.0 34.2"/><path class="hi" d="M55.6 211.1L102.4 145.1"/><circle class="hp" cx="79.0" cy="178.1" r="5"/><path class="hi" d="M313.0 67.9L547.0 34.9"/><circle class="hp" cx="430.0" cy="51.4" r="5"/><text x="118" y="196">steep: <tspan font-style="italic">u′(c)</tspan> high</text><text x="395" y="92">flat: <tspan font-style="italic">u′(c)</tspan> low</text><text x="315" y="278" class="m">consumption <tspan font-style="italic">c</tspan></text><text x="52" y="24">utility <tspan font-style="italic">u(c)</tspan></text></svg>
<figcaption>A concave utility function, here <em>u</em>(<em>c</em>) = ln <em>c</em>. Its slope, marginal utility, is high when consumption is low and low when consumption is high.</figcaption>
</figure>

<div class="box">

**Example.** With \(u(c)=\ln c\) we have \(u'(c)=1/c\). At \(c=1{,}000\), \(u'=0.001\); at \(c=10{,}000\), \(u'=0.0001\). A dollar is ten times as valuable to the first person as to the second.

</div>

### Risk aversion

Diminishing marginal utility automatically makes agents dislike risk.

<div class="box">

**Example (A fair gamble).** Compare $100 for sure with a coin flip paying $50 or $150. With \(u=\ln c\):

$$\begin{aligned}u(100)&=4.605, \\ \tfrac12 u(50)+\tfrac12 u(150)&=\tfrac12(3.912)+\tfrac12(5.011)=4.461 .\end{aligned}$$

The gamble gives lower utility although its mean is the same. The certain amount with the same utility is \(e^{4.461}\approx 86.60\), so the agent would give up about $13.40 of expected value to avoid the risk.

</div>

The loss of $50 hurts more than the gain of $50 helps because the loss pushes the agent into the steep part of the curve. The more curved \(u\) is, the more risk-averse the agent.

> **Key idea.** A dollar is worth more when one is poor or in a bad situation, and less when one is doing well. Marginal utility is the exchange rate between dollars and well-being, and that exchange rate is high in bad times.

## The Basic Pricing Equation

### The trade-off between today and tomorrow

An investor has income \(e_t\) today and \(e_{t+1}\) tomorrow. An asset costs \(p\) today and pays an uncertain amount \(x\) tomorrow (for a stock, the dividend plus the resale value). If the investor buys \(\xi\) units,

$$c_t = e_t - p\,\xi, \qquad c_{t+1} = e_{t+1} + x\,\xi .$$

Each unit lowers spending today by \(p\) and raises spending tomorrow by \(x\). The same dollar cannot be spent twice; buying the asset moves consumption from today to tomorrow.

<figure class="plot">
<svg viewBox="0 0 585 248" role="img" aria-label="Paying p today leads to one of two futures: good times, when an extra dollar adds little utility, or bad times, when it adds a lot."><rect class="bx" x="4" y="82" width="196" height="84" rx="3"/><text class="m b" x="102.0" y="107">Today (<tspan font-style="italic">t</tspan>)</text><text class="m" x="102.0" y="129">pay <tspan font-style="italic">p</tspan> for one unit</text><text class="m" x="102.0" y="151">utility lost ≈ <tspan font-style="italic">p u′(c</tspan>ₜ<tspan font-style="italic">)</tspan></text><rect class="bx" x="330" y="8" width="250" height="84" rx="3"/><text class="m b" x="455.0" y="33">Tomorrow: good times</text><text class="m" x="455.0" y="55">receive <tspan font-style="italic">x</tspan>(good)</text><text class="m" x="455.0" y="77"><tspan font-style="italic">u′</tspan> low: each $ adds little</text><rect class="bx" x="330" y="156" width="250" height="84" rx="3"/><text class="m b" x="455.0" y="181">Tomorrow: bad times</text><text class="m" x="455.0" y="203">receive <tspan font-style="italic">x</tspan>(bad)</text><text class="m" x="455.0" y="225"><tspan font-style="italic">u′</tspan> high: each $ adds a lot</text><path class="ax" d="M200 112L326 50"/><path class="ah" transform="translate(326 50) rotate(-26.2)" d="M0 0L-10-5V5z"/><path class="ax" d="M200 136L326 198"/><path class="ah" transform="translate(326 198) rotate(26.2)" d="M0 0L-10-5V5z"/><text class="m" x="240" y="62">prob. <tspan font-style="italic">π</tspan>(good)</text><text class="m" x="240" y="200">prob. <tspan font-style="italic">π</tspan>(bad)</text></svg>
<figcaption>Buying one unit trades a certain sacrifice today for an uncertain payoff tomorrow. The value of the payoff depends on which future it arrives in.</figcaption>
</figure>

### The investor’s problem

The investor chooses \(\xi\) to maximise

<span class="at" id="eq-objective"></span>

$$U = u(c_t) + \beta\, \mathbb{E}_t\!\left[u(c_{t+1})\right], \tag{1}$$

where \(\mathbb{E}_t[\cdot]\) is the expectation (probability-weighted average) given today’s information, and \(\beta<1\) captures *impatience*: a unit of utility tomorrow is worth slightly less than one today.

**Two different betas.** The \(\beta\) in [(1)](#eq-objective) is a time-preference parameter, typically around \(0.97\). It is unrelated to the *beta of an asset* introduced in [Beta and the CAPM](#beta-and-the-capm). Unfortunately both use the same Greek letter.

### Cost, benefit and the first-order condition

Consider buying one more unit.

- **Cost today.** Spending falls by \(p\); each dollar is worth \(u'(c_t)\), so utility falls by approximately \(p\,u'(c_t)\).
- **Benefit tomorrow.** In each future spending rises by \(x\), and each dollar is worth \(u'(c_{t+1})\) *in that future*. Averaging and discounting gives \(\beta\,\mathbb{E}_t[u'(c_{t+1})\,x]\).

The payoff and the marginal utility are multiplied *inside* the expectation, state by state. A large payoff in a future where the investor is already rich counts for little; a large payoff in a future where the investor is struggling counts for a lot.

If the benefit exceeds the cost, the investor buys more. As they do so, \(c_t\) falls and \(u'(c_t)\) rises, while \(c_{t+1}\) rises and \(u'(c_{t+1})\) falls, until cost and benefit are equal. At the optimum,

<span class="at" id="eq-euler"></span>

$$p\,u'(c_t) = \beta\,\mathbb{E}_t\!\left[u'(c_{t+1})\,x\right]. \tag{2}$$

This is the *Euler equation* (first-order condition).

**Remark.** \(u'\) is *not* the utility gained from buying a unit of the asset. It belongs to consumption: it converts dollars of spending into utility at the current spending level. The asset matters only because it changes how many dollars are spent today and tomorrow.

Dividing [(2)](#eq-euler) by \(u'(c_t)\), which is known today, gives the central equation of the field.

<div class="box">

**Proposition (Basic pricing equation).** <span class="at" id="eq-pemx"></span>

$$\boxed{\,p_t = \mathbb{E}_t\!\left[m_{t+1}\,x_{t+1}\right], \qquad m_{t+1} = \beta\,\frac{u'(c_{t+1})}{u'(c_t)}\,} \tag{3}$$

</div>

In words: *the price is the amount of today’s consumption that exactly matches the value of the future payoff.* The random variable \(m_{t+1}\) is the **stochastic discount factor** (SDF), also called the *pricing kernel*.

## The Stochastic Discount Factor: Intuition

The SDF is the most important object in asset pricing and the least intuitive at first. This section builds the intuition in steps.

### From the ordinary discount factor to *m*

**Step 1: the familiar discount factor.** With a 5% interest rate, $100 next year is worth \(100/1.05\approx \$95\) today. The number \(1/1.05\approx0.95\) is a discount factor: it converts future dollars into today’s dollars. This approach implicitly assumes that *every future dollar is worth the same*, whatever happens next year.

**Step 2: future dollars are not all alike.** Consider two lottery tickets, each paying $100 with probability \(\frac12\):

- Ticket 1 pays if you *lose your job* next year.
- Ticket 2 pays if you *receive a large promotion*.

The amounts and odds are identical, yet almost everyone would pay more for Ticket 1. A dollar in the job-loss future and a dollar in the promotion future are different goods with different values, just as an umbrella is worth more on a rainy day.

**Step 3: one discount factor per future.** Instead of a single discount factor for “next year”, assign one to each possible future state \(s\):

$$m(s) = \text{value today of \$1 delivered in state } s .$$

Pricing an asset is then bookkeeping:

$$p = \sum_{s} \pi(s)\, m(s)\, x(s) = \mathbb{E}[m\,x],$$

where \(\pi(s)\) is the probability of state \(s\). The SDF is “stochastic” only because which state will occur is not known today, so the value of \(m\) that will apply is not known either.

**Step 4: good and bad times are built in.** Since \(m=\beta\,u'(c_{t+1})/u'(c_t)\) and \(u'\) is high when consumption is low,

> **Key idea.** \(m\) is high in bad times and low in good times. “Bad times” are not added to \(m\) separately; they are what makes \(m\) vary across states.

**Remark.** \(m\) is *the same for every asset*. It describes investors and the economy, not any particular security. What differs across assets is the payoff \(x\).

### The level and the spread of *m*

\(m\) does two jobs at once:

| Feature of \(m\) | What it prices | Effect |
| --- | --- | --- |
| Average level \(\mathbb{E}[m]\) | The price of *time* | Determines the risk-free rate |
| Spread across states | The price of *risk* | Determines risk premia |

<div class="box" id="ex-levelspread">

**Example (Level versus spread).** Suppose there are two equally likely states and consider three assets that each pay $100 on average: a stock-like asset paying $120 in good times and $80 in bad times, a safe bond paying $100 in both, and an insurance-like asset paying $80 in good times and $120 in bad times. Hold the average of \(m\) fixed at \(0.95\) and vary the spread:

| *m*, good | *m*, bad | Stock price | Safe price | Insurance price | Stock return | Safe return | Insurance return |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.95 | 0.95 | 95 | 95 | 95 | 5.3% | 5.3% | 5.3% |
| 0.80 | 1.10 | 92 | 95 | 98 | 8.7% | 5.3% | 2.0% |
| 0.60 | 1.30 | 88 | 95 | 102 | 13.6% | 5.3% | \(-2.0\%\) |

With no spread, all assets earn the same return and risk is irrelevant; this is the ordinary discount factor as a special case. As the spread widens, the stock becomes cheaper and the insurance more expensive, while the risk-free rate is unchanged because the average of \(m\) is unchanged.

</div>

### One price list for the whole market

The traditional approach assigns each asset its own risk-adjusted discount rate. The SDF approach inverts this:

- there is a *single price list*, \(m\) across states, for the whole market;
- every asset is a *bundle of state-contingent dollars*;
- an asset’s price is the cost of its bundle at that price list.

A stock appears to have a “higher discount rate” only because its dollars are concentrated in good-times states, where dollars are cheap. The analogy is a grocery store: there is one price per item, and baskets cost different amounts because they contain different items.

<div class="box">

**Definition (State prices).** The product \(q(s)=\pi(s)\,m(s)\) is the *state price*: the cost today of a security paying $1 in state \(s\) and nothing otherwise (an Arrow–Debreu security). Then \(p=\sum_s q(s)\,x(s)\).

</div>

### Where *m* shows up in practice

The SDF is not directly observable, but its effects are:

- Insurance and put options sell for more than their expected payout, revealing that \(m\) is high in the states where they pay.
- State prices can be recovered from option prices on a stock index; they are consistently highest for crash scenarios.
- The equity premium is evidence of a substantial spread between \(m\) in good and bad times.

> **Summary.** \(m\) is the price tag today on a dollar delivered in each possible future. Its average sets the price of waiting, its variation sets the price of risk, and bad times are the futures in which that price tag is high.

## Returns, the Risk-Free Rate and Risk Premia

### From prices to returns

Define the gross return \(R=x/p\) (so \(R=1.08\) is an 8% gain). Dividing [(3)](#eq-pemx) by \(p\), which is known today,

<span class="at" id="eq-emr"></span>

$$\boxed{\,1 = \mathbb{E}[m\,R]\,} \tag{4}$$

for every asset.

### The risk-free rate: meaning

<div class="box">

**Definition (Risk-free asset).** A *risk-free asset* pays the same amount in every state. Its gross return is the *risk-free rate* \(R^{f}\); we write \(r^{f}=\ln R^{f}\) for the continuously compounded rate.

</div>

Because its payoff does not depend on how the future turns out, the risk-free rate is the *pure price of time*: compensation for waiting, with no reward for risk. It serves as the benchmark against which every risky return is measured:

$$\begin{aligned}\text{expected return} ={}& \text{risk-free rate (reward for waiting)} \\ &+ \text{risk premium (reward for risk)}.\end{aligned}$$

**In practice.** No asset is perfectly risk-free. The standard proxy is a short-term government bill (a 3-month U.S. Treasury bill or Government of Canada T-bill). Such a bill guarantees *dollars*, not purchasing power, so inflation can erode it. Since the theory concerns consumption, inflation-protected bonds (TIPS, Real Return Bonds) come closer to the theoretical concept.

### The risk-free rate: derivation

<div class="box">

**Proposition.** \(R^{f} = 1/\mathbb{E}[m]\).

</div>

*Proof.* Apply [(4)](#eq-emr) to the risk-free asset: \(1=\mathbb{E}[m\,R^{f}]\). Since \(R^{f}\) is the same in every state it is a constant, so \(1=R^{f}\,\mathbb{E}[m]\). ∎

When future dollars are valuable on average (high \(\mathbb{E}[m]\)), agents are willing to save and the interest rate is low. In the [level versus spread example](#ex-levelspread), \(\mathbb{E}[m]=0.95\) gives \(R^{f}=1.0526\), a 5.26% rate.

To see what determines \(\mathbb{E}[m]\) we impose two assumptions.

**Assumption A (power utility).**

$$u(c)=\frac{c^{1-\gamma}}{1-\gamma}, \qquad u'(c)=c^{-\gamma}.$$

The parameter \(\gamma\) is the *coefficient of relative risk aversion*; it governs the curvature of \(u\). With \(\gamma=2\), doubling consumption cuts marginal utility to one quarter. Log utility is the case \(\gamma=1\).

**Assumption B (lognormal consumption growth).** Let \(\Delta c=\ln(c_{t+1}/c_t)\) be normally distributed with mean \(\mu\) and variance \(\sigma^2\).

<div class="box">

**Proposition.** Under Assumptions A and B, with \(\beta=e^{-\delta}\),

<span class="at" id="eq-rf"></span>

$$\boxed{\,r^{f} = \delta + \gamma\,\mu - \tfrac12\,\gamma^2\sigma^2\,} \tag{5}$$

</div>

*Proof.* Under power utility, \(m=\beta\,(c_{t+1}/c_t)^{-\gamma}=e^{-\delta-\gamma\Delta c}\). If \(X\) is normal, \(\mathbb{E}[e^X]=e^{\mathbb{E}[X]+\frac12\operatorname{Var}(X)}\); the \(\frac12\operatorname{Var}\) term arises because \(e^X\) is convex. Here \(X=-\delta-\gamma\Delta c\) has \(\mathbb{E}[X]=-\delta-\gamma\mu\) and \(\operatorname{Var}(X)=\gamma^2\sigma^2\). Hence \(\mathbb{E}[m]=e^{-\delta-\gamma\mu+\frac12\gamma^2\sigma^2}\), and \(R^{f}=1/\mathbb{E}[m]=e^{\delta+\gamma\mu-\frac12\gamma^2\sigma^2}\). Taking logs gives [(5)](#eq-rf). ∎

| Term | Name | Interpretation |
| --- | --- | --- |
| \(\delta\) | impatience | If agents prefer the present, they must be paid to wait. |
| \(+\gamma\mu\) | consumption smoothing | If agents expect to be richer, future dollars matter less to them; they would like to borrow, so the rate must rise to induce saving. |
| \(-\tfrac12\gamma^2\sigma^2\) | precautionary saving | Uncertainty raises the demand for a safe buffer, which lowers the rate. |

<div class="box">

**Example.** With \(\delta=0.01\), \(\gamma=2\), \(\mu=0.02\) and \(\sigma=0.02\): \(r^{f}=0.01+0.04-0.0008=0.0492\), about 4.9%. Expected growth dominates; the precautionary term is small because consumption is not very volatile.

</div>

### Risk premia

<div class="box">

**Definition.** The *risk premium* of an asset is \(\mathbb{E}[R]-R^{f}\).

</div>

Recall that covariance measures whether two random variables move together:

$$\operatorname{Cov}(m,R)=\mathbb{E}[mR]-\mathbb{E}[m]\,\mathbb{E}[R].$$

<div class="box">

**Proposition (Risk premium).** For every asset,

<span class="at" id="eq-premium"></span>

$$\boxed{\,\mathbb{E}[R]-R^{f} = -R^{f}\,\operatorname{Cov}(m,R)\,} \tag{6}$$

</div>

*Proof.* From the definition of covariance, \(\mathbb{E}[mR]=\mathbb{E}[m]\mathbb{E}[R]+\operatorname{Cov}(m,R)\). Using [(4)](#eq-emr), \(1=\mathbb{E}[m]\mathbb{E}[R]+\operatorname{Cov}(m,R)\). Dividing by \(\mathbb{E}[m]\) and using \(1/\mathbb{E}[m]=R^{f}\) gives \(R^{f}=\mathbb{E}[R]+R^{f}\operatorname{Cov}(m,R)\). Rearranging yields [(6)](#eq-premium). ∎

The only economic input is [(4)](#eq-emr); the rest is the definition of covariance. The result therefore holds for any asset under any model of \(m\).

| The asset pays well… | \(\operatorname{Cov}(m,R)\) | Risk premium |
| --- | --- | --- |
| in good times (\(m\) low) | \(<0\) | Positive: it disappoints when money is most needed (stocks). |
| in bad times (\(m\) high) | \(>0\) | Negative: it acts as insurance. |
| independently of \(m\) | \(=0\) | Zero, however volatile: the risk is diversifiable. |

Applying the same steps to [(3)](#eq-pemx) gives the price form

$$p = \frac{\mathbb{E}[x]}{R^{f}} + \operatorname{Cov}(m,x).$$

The first term is the present value at the risk-free rate; the second is a risk adjustment, typically negative for risky assets.

<div class="box">

**Example (Numerical check).** Let \(m=0.80\) in good times and \(1.10\) in bad times, each with probability \(\frac12\). A stock returns \(1.20\) in good times and \(0.9455\) in bad times, so that \(\mathbb{E}[mR]=1\). Then \(\mathbb{E}[R]=1.0727\), \(R^{f}=1.0526\) and the actual premium is \(0.0201\). Also \(\operatorname{Cov}(m,R)=1-0.95\times1.0727=-0.0191\), and \(-R^{f}\operatorname{Cov}(m,R)=0.0201\), as required.

</div>

## Where Risk Lives

It is natural to ask whether risk resides in \(m\) or in the payoff \(x\). The answer is neither alone.

- \(x\) describes what *this asset* pays in each state; it differs across assets.
- \(m\) describes what *a dollar* is worth in each state; it is common to all assets.

Risk lies in *how the two line up*, which is exactly what \(\operatorname{Cov}(m,x)\) measures.

<div class="box">

**Example (Same payoffs, different timing).** With \(m=0.80\) (good) and \(1.10\) (bad):

| Asset | Good | Bad | Price \(=\mathbb{E}[mx]\) | Expected return |
| --- | --- | --- | --- | --- |
| A (stock-like) | 120 | 80 | 92 | 8.7% |
| Safe | 100 | 100 | 95 | 5.3% |
| B (insurance-like) | 80 | 120 | 98 | 2.0% |

A and B have identical means and volatilities, yet A carries a premium of \(+3.4\) points and B a premium of \(-3.2\) points. A delivers its large payoff when dollars are cheap; B delivers it when dollars are precious.

</div>

> **Key idea.** Risk is not volatility. Two assets with identical volatility can have opposite risk. An asset’s risk cannot be judged from its payoffs alone; they must be compared with \(m\).

## What Drives *m* and *R*

Both \(m_{t+1}\) and \(R_{t+1}\) are stochastic processes, and in realistic models both can be complicated. This section asks what moves each of them and, more importantly, how they overlap.

### Factors for *m*

A variable belongs in \(m\) if it changes how badly the typical investor needs an extra dollar, that is, if it moves *aggregate* marginal utility. Natural candidates include:

- aggregate consumption, income and unemployment;
- the value of the overall stock market;
- inflation surprises that erode real purchasing power;
- energy price shocks that squeeze household budgets;
- credit conditions and the health of the financial sector;
- uncertainty and volatility.

Three qualifications apply.

1. **Surprises, not levels.** Expected inflation is already reflected in prices and wages. What makes a state bad is an *unexpected* change.
2. **Signs can change.** In stagflation (the 1970s, or 2022), inflation coincides with bad times. In a demand-driven boom, rising inflation coincides with good times. This is one reason the correlation between stock and bond returns changes sign across decades.
3. **Symptoms versus causes.** A mortgage rate is itself an asset price, determined by \(m\). It is informative about financing conditions, but it is better viewed as a state variable that *signals* bad times than as a primitive driver.

**Remark.** Chen, Roll and Ross (1986) tested which macroeconomic surprises carry risk premia in U.S. stock returns. Industrial production, unexpected inflation, changes in expected inflation, the default spread and the term spread were priced. Oil price changes did not earn a separate premium once the other factors were included.

### What moves *R*

Company events and earnings move returns, but \(R=x/p\) and \(p\) is set by \(m\), so \(m\) is partly inside \(R\). To a first approximation (Campbell and Shiller),

$$\text{unexpected return} \approx \text{cash-flow news} - \text{discount-rate news}.$$

Cash-flow news includes earnings surprises and company events. Discount-rate news is a change in what investors require: if investors become more fearful, all future payoffs are discounted more heavily and prices fall even if nothing about the firm has changed. Empirically, discount-rate news accounts for most of the variation in aggregate stock prices.

### The overlap is what is priced

Decompose any return into a systematic and an idiosyncratic part:

| Component | Example | Moves with \(m\)? | Risk premium? |
| --- | --- | --- | --- |
| Systematic | Sales collapse in recessions | yes | yes |
| Idiosyncratic | A failed drug trial, a factory fire | no | no |

Idiosyncratic shocks dominate a single stock’s day-to-day volatility and matter for anyone holding a concentrated position, but they do not affect its *expected* return.

<div class="box">

**Example (Oil).** Suppose oil price spikes are bad times, so \(m\) is high when oil spikes. An airline’s profits collapse in that state: its return is low when \(m\) is high, so it must offer a *higher* expected return. An oil producer’s profits rise in that state, so it partially hedges bad times and earns a *lower* premium than its volatility suggests. The same factor produces opposite premia.

</div>

### How models approximate *m*

| Model | Specification of \(m\) |
| --- | --- |
| Consumption-based | aggregate consumption growth |
| CAPM | linear in the market return |
| Macro factor models | surprises in output, inflation, credit and term spreads |
| Empirical factor models | traded portfolios: market, size, value, profitability, investment, momentum |
| Option-implied | state prices recovered directly from option markets |

In each case an asset’s beta on a factor measures the overlap between \(R\) and that component of \(m\), and the factor’s premium measures how bad the states are in which that factor moves.

## Beta and the CAPM

Covariance determines premia but is measured in awkward units. *Beta* converts it into a comparable number. It is a property of an asset, but it measures a *relationship*: the asset against a benchmark for bad times.

### Derivation

The Capital Asset Pricing Model (CAPM) assumes that bad times are periods when the market falls:

$$m = a - b\,R^{\mathrm{mkt}}, \qquad b>0.$$

<div class="box">

**Proposition (CAPM).** If \(m=a-bR^{\mathrm{mkt}}\), then for every asset \(i\)

$$\boxed{\,\mathbb{E}[R_i] = R^{f} + \beta_i\left(\mathbb{E}[R^{\mathrm{mkt}}]-R^{f}\right), \qquad \beta_i = \frac{\operatorname{Cov}(R_i,R^{\mathrm{mkt}})}{\operatorname{Var}(R^{\mathrm{mkt}})}\,}$$

</div>

*Proof.* By [(6)](#eq-premium), \(\mathbb{E}[R_i]-R^{f}=-R^{f}\operatorname{Cov}(m,R_i)=R^{f}\,b\,\operatorname{Cov}(R_i,R^{\mathrm{mkt}})\), since the constant \(a\) does not covary. The market is itself an asset, so \(\mathbb{E}[R^{\mathrm{mkt}}]-R^{f}=R^{f}\,b\operatorname{Var}(R^{\mathrm{mkt}})\). Dividing the first equation by the second eliminates \(R^{f} b\). ∎

Expected return equals the risk-free rate plus beta times the market risk premium. Beta counts the units of market risk an asset carries; the market premium is the reward per unit.

### Interpretation

Beta is the slope from regressing the asset’s return on the market’s return.

| \(\beta_i\) | Behaviour | \(\mathbb{E}[R_i]\) if \(R^{f}=4\%\), premium \(=6\%\) |
| --- | --- | --- |
| \(2.0\) | moves twice as much as the market | 16% |
| \(1.0\) | moves with the market | 10% |
| \(0.5\) | moves half as much | 7% |
| \(0\) | unrelated to the market; diversifiable | 4% |
| \(-0.5\) | rises when the market falls; a hedge | 1% |

### Multifactor models

With several sources of bad times, \(m=a+b_1f_1+b_2f_2+\cdots\) and

$$\mathbb{E}[R_i]-R^{f} = \beta_{i,1}\lambda_1 + \beta_{i,2}\lambda_2 + \cdots,$$

where \(\lambda_k\) is the price of risk of factor \(k\). The Fama–French models add size, value, profitability and investment factors to the market. The logic is unchanged: beta measures exposure to a source of bad times, and the premium rewards bearing it.
