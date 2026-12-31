---
title: "Asset pricing III: Applications"
date: 2026-11-11
description: "Bond yields, mortgages, monetary policy, financial stability and Value at Risk."
topics: [finance]
weight: 3
---

## Bond Yields and the Term Structure

### Pricing zero-coupon bonds

Let \(p^{(n)}_t\) be the price of a zero-coupon bond paying $1 in \(n\) periods, and \(y^{(n)}_t=-\frac1n\ln p^{(n)}_t\) its (continuously compounded) yield. A bond is the simplest application of [(3)](/writing/finance/asset-pricing/foundations/#eq-pemx):

$$\begin{aligned}
p^{(1)}_t &= \mathbb{E}_t[m_{t+1}], \\
p^{(2)}_t &= \mathbb{E}_t\!\left[m_{t+1}\,p^{(1)}_{t+1}\right] = \mathbb{E}_t[m_{t+1}m_{t+2}].
\end{aligned}$$

A two-period bond is an asset whose payoff next period is the price of a one-period bond.

### Expectations and the term premium

<div class="box">

**Proposition.** Up to convexity (Jensen) terms,

$$y^{(2)}_t \approx \tfrac12\left(y^{(1)}_t + \mathbb{E}_t\!\left[y^{(1)}_{t+1}\right]\right) + \mathrm{TP}_t,
\qquad
\mathrm{TP}_t \approx -\frac{\operatorname{Cov}_t\!\left(m_{t+1},\,p^{(1)}_{t+1}\right)}{2\,p^{(1)}_t\,\mathbb{E}_t\!\left[p^{(1)}_{t+1}\right]}.$$

</div>

*Sketch of proof.* By the covariance identity,

$$p^{(2)}_t=\mathbb{E}_t[m_{t+1}]\,\mathbb{E}_t[p^{(1)}_{t+1}]+\operatorname{Cov}_t(m_{t+1},p^{(1)}_{t+1})=p^{(1)}_t\,\mathbb{E}_t[p^{(1)}_{t+1}]\,(1+\kappa_t),$$

with \(\kappa_t=\operatorname{Cov}_t(m_{t+1},p^{(1)}_{t+1})/\bigl(p^{(1)}_t\mathbb{E}_t[p^{(1)}_{t+1}]\bigr)\). Take \(-\frac12\ln\) of both sides, approximate \(-\ln\mathbb{E}_t[p^{(1)}_{t+1}]\approx\mathbb{E}_t[y^{(1)}_{t+1}]\) and \(\ln(1+\kappa_t)\approx\kappa_t\). ∎

> **Key idea.** Long yield \(\approx\) average expected future short rate \(+\) term premium. The first part reflects expected monetary policy; the term premium is pure asset pricing, determined by the covariance between bond prices and \(m\).

The sign of the term premium depends on what bad times look like:

- When recessions come with falling inflation and rate cuts, bond prices rise in bad times (\(\operatorname{Cov}>0\)). Bonds act as insurance and the term premium is low or even negative, as during much of the 2000s and 2010s.
- When inflation shocks dominate, bonds lose value in bad times and the term premium is positive, as in the 1970s and in 2022.

This explains why the pure expectations hypothesis, which sets \(\mathrm{TP}=0\), fails empirically.

### Tools and applications

- **Affine term-structure models** specify \(m\) as a function of a few latent factors and deliver closed-form yields. Estimates such as Adrian–Crump–Moench (Federal Reserve Bank of New York) and Kim–Wright (Federal Reserve Board) decompose yields into expectations and term premia.
- **Real rates and inflation.** Comparing nominal and inflation-protected yields gives break-even inflation, which combines expected inflation and an inflation risk premium.
- **Yield-curve inversion.** An inverted curve is a well-known recession signal, interpreted through the expectations component: markets anticipate rate cuts because they anticipate a downturn.

## Mortgage Rates and Housing

A mortgage is a bond with additional features, each priced with asset pricing tools.

- **Benchmark yield.** Canadian fixed-rate mortgages, usually with five-year terms, track the five-year Government of Canada yield. Variable rates follow the Bank of Canada policy rate through prime.
- **Prepayment option.** A U.S. 30-year fixed-rate mortgage can be refinanced when rates fall, so the borrower holds a call option. It is valued by risk-neutral (option) pricing and explains much of the spread over Treasury yields. Canadian prepayment penalties make this option less important.
- **Credit and liquidity risk.** Defaults and illiquidity are concentrated in bad times and therefore carry premia.
- **Intermediary capacity.** Mortgage spreads widen when lenders and holders of mortgage-backed securities are under strain, which is why central banks purchased such securities during quantitative easing.

House prices can be analysed with the present-value framework: the price-to-rent ratio plays the role of a price–dividend ratio, and, as for stocks, much of its variation reflects changing discount rates and risk premia rather than changing rents.

## Monetary Policy and Macro-Finance

### Monetary policy transmission

A central bank controls a very short interest rate, but the variables it cares about (mortgage rates, corporate borrowing costs, the exchange rate, equity prices) are asset prices.

- **Forward guidance** acts on the expectations component of long yields.
- **Quantitative easing** acts mainly on the term premium, by removing duration risk from private balance sheets; preferred-habitat models (Vayanos and Vila) formalise this.
- **Event studies** measure policy effects from asset price movements in narrow windows around announcements.
- **The risk-taking channel**: low rates appear to compress risk premia across markets.

### Links to macroeconomics

- **Asset prices discipline macro models.** The equity premium puzzle shows that standard macro models misprice risk. This motivated habit formation (Campbell and Cochrane), long-run risk (Bansal and Yaron), rare disasters (Rietz, Barro) and heterogeneous-agent models.
- **Government debt.** The real value of government debt equals the present value of future primary surpluses discounted with \(m\). This underlies debt-sustainability analysis, the fiscal theory of the price level, and the “\(r\) versus \(g\)” debate (Blanchard, 2019).
- **Convenience yields.** Safe, liquid government bonds yield less than their risk alone implies (Krishnamurthy and Vissing-Jorgensen), with implications for fiscal capacity and the international role of the dollar.
- **Exchange rates** are priced with country-specific discount factors; differences between them explain currency risk premia.

## The Financial System and Financial Stability

- **Intermediary asset pricing.** In these models the health of financial intermediaries drives \(m\): bad times are periods when banks and dealers lose capital and must shrink their balance sheets (He and Krishnamurthy; Adrian and Shin; Brunnermeier and Sannikov). They explain why risk premia and spreads spike in crises and why stress spreads across markets.
- **Credit spreads as signals.** The *excess bond premium* of Gilchrist and Zakrajšek, the part of corporate spreads not explained by default risk, is a strong predictor of downturns.
- **Systemic risk measures** such as CoVaR (Adrian and Brunnermeier) and SRISK (Acharya, Brownlees and Engle) ask how much an institution loses when the whole system is in distress, which is again a covariance with bad times.
- **Crises as pricing failures.** In 2008, mortgage-backed securities were priced with models that underestimated the correlation of defaults in a national housing downturn. In 2023, Silicon Valley Bank failed largely because rising yields reduced the value of the long-duration bonds it held, which triggered a run.

**Remark.** Asset pricing takes \(m\) as given, while in reality \(m\) is shaped by the macroeconomy, policy and the financial system. Frictionless models also struggle with liquidity, constraints and panics. Much current research adds these frictions back.

## Value at Risk

### Definition

<div class="box">

**Definition (Value at Risk).** For a horizon \(h\) and confidence level \(\alpha\) (e.g. 99%), the *Value at Risk* \(\mathrm{VaR}_\alpha\) is the loss that is exceeded with probability \(1-\alpha\) over the horizon. It is the \((1-\alpha)\)-quantile of the profit-and-loss distribution, reported as a positive number.

</div>

If the portfolio return is normal with volatility \(\sigma\) and the mean is ignored, a portfolio of value \(W\) has

$$\mathrm{VaR}_\alpha = z_\alpha\,\sigma\,W,$$

where \(z_{0.99}\approx 2.33\).

<div class="box">

**Example.** For \(W=\$10\) million and daily volatility \(1.5\%\), the one-day 99% VaR is \(2.33\times0.015\times10^7\approx\$350{,}000\). Under square-root-of-time scaling, the ten-day VaR is about \(\$350{,}000\times\sqrt{10}\approx\$1.1\) million.

</div>

Three computation methods are common:

1. **Parametric:** assume a distribution and use estimated volatilities and correlations.
2. **Historical simulation:** apply past returns to today’s portfolio and read off the empirical quantile.
3. **Monte Carlo:** simulate scenarios from a model and revalue the portfolio in each.

<figure class="plot">
<svg viewBox="0 0 600 230" role="img" aria-label="A bell curve of portfolio returns with the worst one per cent shaded. Value at Risk marks the edge of the shaded tail and expected shortfall lies further inside it."><path class="tail" d="M22.8 200.0L24.2 200.0L25.5 200.0L26.9 200.0L28.3 200.0L29.7 200.0L31.0 200.0L32.4 200.0L33.8 199.9L35.2 199.9L36.5 199.9L37.9 199.9L39.3 199.9L40.7 199.9L42.0 199.9L43.4 199.9L44.8 199.9L46.2 199.9L47.5 199.9L48.9 199.9L50.3 199.9L51.7 199.9L53.0 199.8L54.4 199.8L55.8 199.8L57.2 199.8L58.5 199.8L59.9 199.8L61.3 199.8L62.7 199.7L64.0 199.7L65.4 199.7L66.8 199.7L68.2 199.6L69.5 199.6L70.9 199.6L72.3 199.6L73.6 199.5L75.0 199.5L76.4 199.4L77.8 199.4L79.1 199.4L80.5 199.3L81.9 199.3L83.3 199.2L84.6 199.2L86.0 199.1L87.4 199.0L88.8 199.0L90.1 198.9L91.5 198.8L92.9 198.8L94.3 198.7L95.6 198.6L97.0 198.5L98.4 198.4L99.8 198.3L101.1 198.2L102.5 198.0L103.9 197.9L105.3 197.8L106.6 197.7L108.0 197.5L109.4 197.4L110.8 197.2L112.1 197.0L113.5 196.8L114.9 196.6L116.3 196.4L117.6 196.2L119.0 196.0L120.4 195.8L121.7 195.5L123.1 195.3L124.5 195.0L125.9 194.7L127.2 194.4L128.6 194.1L130.0 193.8L131.4 193.4L132.7 193.1L134.1 192.7L135.5 192.3L136.9 191.9L138.2 191.5L139.6 191.0L141.0 190.6L142.4 190.1L143.7 189.6L145.1 189.1L146.5 188.5V200H22.8z"/><path class="ax" d="M20 200H582"/><path class="ln" d="M22.8 200.0L29.0 200.0L35.1 199.9L41.3 199.9L47.4 199.9L53.6 199.8L59.8 199.8L65.9 199.7L72.1 199.6L78.2 199.4L84.4 199.2L90.6 198.9L96.7 198.5L102.9 198.0L109.0 197.4L115.2 196.6L121.4 195.6L127.5 194.4L133.7 192.8L139.8 191.0L146.0 188.7L152.2 186.0L158.3 182.9L164.5 179.2L170.6 174.9L176.8 170.0L183.0 164.4L189.1 158.2L195.3 151.3L201.4 143.7L207.6 135.6L213.8 126.9L219.9 117.8L226.1 108.4L232.2 98.7L238.4 89.0L244.6 79.5L250.7 70.2L256.9 61.4L263.0 53.4L269.2 46.2L275.4 40.0L281.5 35.0L287.7 31.4L293.8 29.2L300.0 28.5L306.2 29.2L312.3 31.4L318.5 35.0L324.6 40.0L330.8 46.2L337.0 53.4L343.1 61.4L349.3 70.2L355.4 79.5L361.6 89.0L367.8 98.7L373.9 108.4L380.1 117.8L386.2 126.9L392.4 135.6L398.6 143.7L404.7 151.3L410.9 158.2L417.0 164.4L423.2 170.0L429.4 174.9L435.5 179.2L441.7 182.9L447.8 186.0L454.0 188.7L460.2 191.0L466.3 192.8L472.5 194.4L478.6 195.6L484.8 196.6L491.0 197.4L497.1 198.0L503.3 198.5L509.4 198.9L515.6 199.2L521.8 199.4L527.9 199.6L534.1 199.7L540.2 199.8L546.4 199.8L552.6 199.9L558.7 199.9L564.9 199.9L571.0 200.0L577.2 200.0"/><path class="ax da" d="M146.5 200V92"/><path class="ax da" d="M124.1 200V132"/><text x="148" y="84" class="m">VaR (99%)</text><text class="e" x="117" y="140">ES (99%)</text><text x="29" y="184">worst 1%</text><text class="m" x="146" y="221">−2.33</text><text class="m" x="300" y="221">0</text><text class="m" x="440" y="221">portfolio return, in units of <tspan font-style="italic">σ</tspan></text></svg>
<figcaption>VaR is the cut-off of the worst 1% of outcomes; Expected Shortfall (ES) is the average loss within that tail.</figcaption>
</figure>

### VaR and asset pricing: the differences

**Physical versus risk-adjusted probabilities.** Pricing uses \(m\), or equivalently risk-neutral probabilities that overweight bad states. VaR concerns how often losses *actually* occur and must use physical probabilities. Option-implied distributions have much fatter left tails than realised returns because investors pay to insure against crashes; the gap between the two distributions *is* the crash risk premium.

**Total versus systematic risk.** Asset pricing rewards only covariance with \(m\); VaR counts all risk, including idiosyncratic risk. The two views apply to different agents. A diversified investor in frictionless markets cares only about systematic risk. A bank, fund or trading desk with limited capital, regulators and creditors cares about total losses, because a large loss forces asset sales, costly recapitalisation or failure. VaR is the natural risk measure in a world with frictions.

### How asset pricing feeds into VaR

- **Factor models** supply the covariance matrix: with \(R=\boldsymbol{\beta}^\top \boldsymbol f+\varepsilon\), portfolio variance is \(\boldsymbol{\beta}_p^\top\Sigma_f\boldsymbol{\beta}_p+\sigma^2_{\varepsilon,p}\).
- **Option pricing models** revalue derivatives in each scenario; parametric VaR uses the Greeks.
- **Term-structure models** describe how the whole yield curve can move for bond and mortgage portfolios.

### Marginal and component VaR

<div class="box">

**Proposition.** Under normality, with \(\mathrm{VaR}_p=z\,\sigma_p\) per dollar,

$$\frac{\partial\,\mathrm{VaR}_p}{\partial w_i} = z\,\frac{\operatorname{Cov}(R_i,R_p)}{\sigma_p} = z\,\beta_{i,p}\,\sigma_p,$$

and the component VaRs \(w_i\,\partial\mathrm{VaR}_p/\partial w_i\) sum to \(\mathrm{VaR}_p\).

</div>

*Proof.* From [(7)](/writing/finance/asset-pricing/portfolio-theory/#eq-portvar), \(\partial\sigma_p^2/\partial w_i=2\operatorname{Cov}(R_i,R_p)\), so \(\partial\sigma_p/\partial w_i=\operatorname{Cov}(R_i,R_p)/\sigma_p\). Since \(\sigma_p\) is homogeneous of degree one in \(\boldsymbol w\), Euler’s theorem gives \(\sum_i w_i\,\partial\sigma_p/\partial w_i=\sigma_p\). ∎

Marginal VaR is a beta measured against one’s own portfolio, the same marginal-risk logic that produced the CAPM. Under normality, minimising VaR for a given mean is equivalent to minimising variance, so mean–VaR and mean–variance frontiers coincide; they differ when returns are skewed or fat-tailed.

### Feedback: VaR moves prices

When intermediaries manage risk with VaR, VaR affects prices (Adrian and Shin; Danielsson, Shin and Zigrand):

1. In calm periods measured volatility is low, so VaR is low, leverage rises and asset prices are bid up.
2. A shock raises volatility and therefore VaR.
3. Institutions sell risky assets simultaneously to return within limits.
4. Fire sales depress prices and raise volatility further.

Risk premia therefore rise sharply in bad times, and intermediaries’ constraints become part of \(m\). Measured risk is *endogenous*, which is why VaR estimated in calm periods understated risk before 2008.

### Tail risk and pricing

- Rare-disaster models explain a large equity premium through small probabilities of catastrophic declines, in which \(m\) is very large.
- Downside beta and coskewness carry premia: investors care about assets that crash *with* the market.
- Strategies that sell tail insurance (writing out-of-the-money puts, carry trades) earn high average returns and attractive Sharpe ratios; tail measures reveal the crash risk that the Sharpe ratio conceals.

### Expected Shortfall

VaR has well-known weaknesses: it ignores the size of losses beyond the cut-off, it is not subadditive (combining positions can increase VaR, contradicting diversification), and it inherits model risk.

<div class="box">

**Definition (Expected Shortfall).** \(\mathrm{ES}_\alpha\) is the expected loss conditional on the loss exceeding \(\mathrm{VaR}_\alpha\). For normal returns, \(\mathrm{ES}_\alpha=\sigma\,\varphi(z_\alpha)/(1-\alpha)\), where \(\varphi\) is the standard normal density.

</div>

In the example above, the 99% ES is \(\approx 2.665\,\sigma W\approx\$400{,}000\), against a VaR of $350,000. ES is a *coherent* risk measure (Artzner, Delbaen, Eber and Heath, 1999), and the Basel Committee’s Fundamental Review of the Trading Book replaced 99% VaR with 97.5% ES for market-risk capital. Every coherent risk measure can be written as a worst-case expected loss over a set of probability measures, a structure parallel to pricing with a set of admissible discount factors.

|  | Asset pricing | VaR and risk management |
| --- | --- | --- |
| Question | What is it worth? What return should it earn? | How much could be lost, and how often? |
| Probabilities | risk-adjusted (\(m\) or \(\mathbb{Q}\)) | physical (\(\mathbb{P}\)) |
| Relevant risk | systematic (covariance with \(m\)) | total |
| Relevant agent | diversified investor, equilibrium | constrained institution, regulator |
| Shared tools | factor models, betas, option and term-structure models | the same |

## Summary

1. Money matters because of consumption; investing shifts consumption across time and states.
2. Diminishing marginal utility makes a dollar more valuable in bad times and makes agents risk-averse.
3. Optimal saving implies \(p=\mathbb{E}[mx]\) with \(m=\beta u'(c_{t+1})/u'(c_t)\).
4. \(m\) is a state-by-state price list for future dollars, common to all assets. Its average prices time, and its spread prices risk.
5. \(R^{f}=1/\mathbb{E}[m]\), determined by impatience, expected growth and precautionary saving.
6. \(\mathbb{E}[R]-R^{f}=-R^{f}\operatorname{Cov}(m,R)\): only covariance with bad times is rewarded.
7. Beta summarises that covariance against a benchmark; the CAPM uses the market.
8. Portfolio theory is the same condition seen from the investor’s side; efficient portfolios mirror \(m\) and Sharpe ratios bound its volatility.
9. The framework extends to bonds, mortgages, monetary policy, macroeconomics and financial stability.
10. VaR measures total risk under physical probabilities; intermediaries’ VaR constraints feed back into \(m\).

## Glossary of Notation

| Symbol | Meaning |
| --- | --- |
| \(c_t,\ c_{t+1}\) | consumption today and tomorrow |
| \(u(c),\ u'(c)\) | utility; marginal utility (high when consumption is low) |
| \(\beta\) (in \(m\)) | impatience factor, slightly below one; \(\beta=e^{-\delta}\) |
| \(\gamma\) | coefficient of relative risk aversion |
| \(p,\ x,\ R=x/p\) | price, payoff, gross return |
| \(m\) | stochastic discount factor: value today of $1 in each state |
| \(\pi(s),\ q(s)\) | probability and state price of state \(s\), \(q=\pi m\) |
| \(\mathbb{E},\ \operatorname{Var},\ \operatorname{Cov}\) | expectation, variance, covariance |
| \(R^{f},\ r^{f}\) | gross and log risk-free rate |
| \(\mathbb{E}[R]-R^{f}\) | risk premium |
| \(\beta_i\) | asset beta, \(\operatorname{Cov}(R_i,R^{\mathrm{mkt}})/\operatorname{Var}(R^{\mathrm{mkt}})\) |
| \(\lambda_k\) | price of risk of factor \(k\) |
| \(\mathrm{SR}\) | Sharpe ratio, \((\mathbb{E}[R]-R^{f})/\sigma\) |
| \(y^{(n)},\ \mathrm{TP}\) | \(n\)-period yield; term premium |
| \(\mathrm{VaR}_\alpha,\ \mathrm{ES}_\alpha\) | Value at Risk; Expected Shortfall |

## Further Reading

- J. H. Cochrane, *Asset Pricing*, revised ed., Princeton University Press. The standard graduate text, organised around \(p=\mathbb{E}[mx]\).
- J. Y. Campbell, *Financial Decisions and Market Prices*, Oxford University Press. Empirical puzzles and present-value models.
- Z. Bodie, A. Kane and A. J. Marcus, *Investments*, McGraw-Hill. An accessible treatment of portfolio theory, the CAPM and factor models.
- K. Back, *Asset Pricing and Portfolio Choice Theory*, Oxford University Press. A rigorous treatment including continuous time.
- P. Veronesi, *Fixed Income Securities*, Wiley. Yields, term premia and mortgage-backed securities.
- M. K. Brunnermeier and Y. Sannikov, “Macro, Money, and Finance: A Continuous-Time Approach,” *Handbook of Macroeconomics*, vol. 2.
- P. Jorion, *Value at Risk*, McGraw-Hill. The standard reference on VaR.
