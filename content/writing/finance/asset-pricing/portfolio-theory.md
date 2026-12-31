---
title: "Asset pricing II: Portfolio theory"
date: 2026-11-11
description: "The same theory from the investor’s side: diversification, the efficient frontier and the CAPM."
topics: [finance]
weight: 2
---

## Two Sides of One Theory

Portfolio theory and asset pricing read the same equation in two directions.

- **Portfolio theory** asks the investor’s question: given prices and expected returns, what should I hold?
- **Asset pricing** asks the market’s question: given what investors want to hold, what must prices and expected returns be?

In equilibrium the answers must agree: prices adjust until investors are willing to hold exactly the assets that exist.

## Mean–Variance Analysis

### Portfolio mean and variance

Markowitz (1952) proposed evaluating a portfolio by its expected return \(\mathbb{E}[R_p]\) and its standard deviation \(\sigma_p\). With weights \(w_i\) summing to one, the expected return is a weighted average,

$$\mathbb{E}[R_p] = \sum_i w_i\,\mathbb{E}[R_i],$$

but the variance is not:

<span class="at" id="eq-portvar"></span>

$$\sigma_p^2 = \sum_i\sum_j w_i w_j \operatorname{Cov}(R_i,R_j). \tag{7}$$

For two assets, \(\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\operatorname{Cov}(R_1,R_2)\). The covariance terms determine how much risk remains.

### Diversification

<div class="box">

**Example (Two assets).** Two assets each have expected return 8% and volatility 20%. An equally weighted portfolio has expected return 8% regardless of correlation \(\rho\), but \(\sigma_p=\sqrt{0.02+0.02\rho}\):

| \(\rho\) | \(+1\) | \(+0.5\) | \(0\) | \(-1\) |
| --- | --- | --- | --- | --- |
| \(\sigma_p\) | 20.0% | 17.3% | 14.1% | 0% |

Unless assets move in perfect lockstep, combining them lowers risk without lowering expected return.

</div>

<div class="box">

**Proposition (Limits of diversification).** For an equally weighted portfolio of \(N\) assets,

$$\sigma_p^2 = \frac1N\,\overline{\sigma^2} + \left(1-\frac1N\right)\overline{\operatorname{Cov}},$$

where \(\overline{\sigma^2}\) is the average variance and \(\overline{\operatorname{Cov}}\) the average pairwise covariance. As \(N\to\infty\), \(\sigma_p^2\to\overline{\operatorname{Cov}}\).

</div>

<div class="box">

**Example.** With individual volatility 40% and average correlation 0.3 (\(\overline{\operatorname{Cov}}=0.048\)): \(\sigma_p=40\%\) for one stock, \(24.3\%\) for ten, \(22.2\%\) for one hundred, and \(21.9\%\) in the limit.

</div>

Risk therefore splits into two kinds:

- **idiosyncratic** (diversifiable) risk, which averages out across many holdings;
- **systematic** (market) risk, which cannot be diversified away.

This is the first point of contact with Part I. If idiosyncratic risk can be eliminated at no cost, the market will not pay for bearing it, which is the portfolio counterpart of \(\operatorname{Cov}(m,R)=0 \Rightarrow\) zero premium.

### The efficient frontier and the tangency portfolio

The set of portfolios of risky assets with the lowest variance for each level of expected return traces a hyperbola in \((\sigma,\mathbb{E}[R])\) space. Its upper branch is the *efficient frontier*. Individual assets lie inside it.

With a risk-free asset available for lending and borrowing, combinations of \(R^{f}\) and any risky portfolio lie on a straight line. The steepest attainable line is tangent to the frontier.

<div class="box">

**Definition (Sharpe ratio).** The Sharpe ratio of portfolio \(p\) is \(\mathrm{SR}_p=(\mathbb{E}[R_p]-R^{f})/\sigma_p\), the excess return per unit of risk.

</div>

<div class="box">

**Definition (Tangency portfolio and capital market line).** The *tangency portfolio* \(T\) is the risky portfolio with the highest Sharpe ratio. The line from \(R^{f}\) through \(T\) is the *capital market line* (CML).

</div>

<figure class="plot">
<svg viewBox="0 0 615 320" role="img" aria-label="Expected return against risk. The efficient frontier curves up and to the right from the minimum variance portfolio. A straight line from the risk-free rate touches it at the tangency portfolio."><path class="ax" d="M44 10V290H590"/><path class="ln da" d="M282.1 261.2L279.6 259.8L277.1 258.3L274.6 256.9L272.2 255.4L269.8 254.0L267.5 252.6L265.2 251.1L263.0 249.7L260.8 248.2L258.6 246.8L256.5 245.4L254.5 243.9L252.5 242.5L250.6 241.0L248.7 239.6L246.8 238.2L245.1 236.7L243.4 235.3L241.7 233.8L240.2 232.4L238.6 231.0L237.2 229.5L235.8 228.1L234.5 226.6L233.3 225.2L232.1 223.8L231.0 222.3L230.0 220.9L229.0 219.4L228.2 218.0L227.4 216.6L226.7 215.1L226.1 213.7L225.5 212.2L225.1 210.8L224.7 209.4L224.4 207.9L224.2 206.5L224.0 205.0L224.0 203.6"/><path class="ln" d="M224.0 203.6L224.1 202.0L224.2 200.4L224.5 198.8L224.8 197.2L225.3 195.6L225.9 194.0L226.5 192.4L227.3 190.8L228.2 189.2L229.1 187.6L230.2 186.0L231.3 184.4L232.6 182.8L233.9 181.2L235.4 179.6L236.9 178.0L238.5 176.4L240.2 174.8L241.9 173.2L243.7 171.6L245.7 170.0L247.7 168.4L249.7 166.8L251.8 165.2L254.0 163.6L256.3 162.0L258.6 160.4L261.0 158.8L263.5 157.2L266.0 155.6L268.5 154.0L271.2 152.4L273.8 150.8L276.5 149.2L279.3 147.6L282.1 146.0L285.0 144.4L287.9 142.8L290.8 141.2L293.8 139.6L296.8 138.0L299.9 136.4L303.0 134.8L306.1 133.2L309.3 131.6L312.5 130.0L315.7 128.4L319.0 126.8L322.2 125.2L325.6 123.6L328.9 122.0L332.3 120.4L335.7 118.8L339.1 117.2L342.5 115.6L346.0 114.0L349.5 112.4L353.0 110.8L356.5 109.2L360.1 107.6L363.6 106.0L367.2 104.4L370.8 102.8L374.5 101.2L378.1 99.6L381.7 98.0L385.4 96.4L389.1 94.8L392.8 93.2L396.5 91.6L400.3 90.0L404.0 88.4L407.8 86.8L411.5 85.2L415.3 83.6L419.1 82.0L422.9 80.4L426.7 78.8L430.5 77.2L434.4 75.6L438.2 74.0L442.1 72.4L446.0 70.8L449.8 69.2L453.7 67.6L457.6 66.0L461.5 64.4L465.4 62.8L469.3 61.2L473.3 59.6"/><path class="hi" d="M44 261.2L539 19.2"/><circle class="gp" cx="404" cy="174.8" r="3.5"/><circle class="gp" cx="449" cy="146.0" r="3.5"/><circle class="gp" cx="374" cy="225.2" r="3.5"/><circle class="gp" cx="509" cy="117.2" r="3.5"/><circle class="gp" cx="554" cy="189.2" r="3.5"/><circle class="gp" cx="479" cy="218.0" r="3.5"/><circle class="dp" cx="224" cy="203.6" r="5"/><circle class="hp" cx="318.9" cy="126.8" r="5"/><circle class="hp" cx="44" cy="261.2" r="5"/><text x="54" y="279"><tspan font-style="italic">R</tspan>ᶠ</text><text x="234" y="209">minimum variance</text><text x="332" y="140">tangency portfolio <tspan font-style="italic">T</tspan></text><text x="488" y="98">efficient frontier</text><text class="h" x="322" y="94">CML</text><text class="g" x="396" y="247">individual assets</text><text class="m" x="317" y="312">risk <tspan font-style="italic">σ</tspan></text><text x="54" y="22">expected return</text></svg>
<figcaption>The efficient frontier (solid), the inefficient lower branch (dashed), and the capital market line from <em>R</em><sup>f</sup> through the tangency portfolio.</figcaption>
</figure>

<div class="box">

**Result (Two-fund separation; Tobin 1958).** Every mean–variance investor holds the same risky portfolio \(T\), combined with lending or borrowing at \(R^{f}\). Investors differ only in the proportion held in \(T\).

</div>

With risk aversion \(\gamma\), the optimal share in the risky portfolio is

<span class="at" id="eq-merton"></span>

$$w^* = \frac{\mathbb{E}[R_T]-R^{f}}{\gamma\,\sigma_T^2}. \tag{8}$$

With a premium of 6% and volatility of 20%, an investor with \(\gamma=3\) holds 50% in \(T\); with \(\gamma=1.5\), 100%.

## From Portfolio Theory to the CAPM

### Optimality implies a beta representation

Let the investor maximise \(\mathbb{E}[R_p]-\frac{\gamma}{2}\operatorname{Var}(R_p)\) with \(R_p=R^{f}+\sum_i w_i(R_i-R^{f})\). The key fact is that the marginal contribution of asset \(i\) to portfolio variance is

$$\frac{\partial \operatorname{Var}(R_p)}{\partial w_i} = 2\,\operatorname{Cov}(R_i,R_p),$$

not \(\operatorname{Var}(R_i)\). An asset that moves against the rest of the portfolio *reduces* risk at the margin.

<div class="box">

**Proposition.** At the optimum, for every asset \(i\),

$$\mathbb{E}[R_i]-R^{f} = \beta_{i,p}\left(\mathbb{E}[R_p]-R^{f}\right), \qquad \beta_{i,p}=\frac{\operatorname{Cov}(R_i,R_p)}{\operatorname{Var}(R_p)}.$$

</div>

*Proof.* The first-order condition for \(w_i\) is \(\mathbb{E}[R_i]-R^{f}=\gamma\operatorname{Cov}(R_i,R_p)\). Multiplying by \(w_i\) and summing over \(i\) gives \(\mathbb{E}[R_p]-R^{f}=\gamma\operatorname{Var}(R_p)\). Dividing eliminates \(\gamma\). ∎

Any efficient portfolio therefore prices all assets through betas measured against it. No equilibrium argument has been used.

### Market clearing

If investors share beliefs and are mean–variance optimisers, all hold the same tangency portfolio. Aggregating holdings gives the market, so in equilibrium the tangency portfolio *is* the market portfolio, and

$$\mathbb{E}[R_i] = R^{f} + \beta_i\left(\mathbb{E}[R^{\mathrm{mkt}}]-R^{f}\right).$$

This is the CAPM of Sharpe (1964), Lintner (1965) and Mossin (1966), obtained here from portfolio choice and in [Beta and the CAPM](/writing/finance/asset-pricing/foundations/#beta-and-the-capm) from the SDF.

## Portfolio Choice and the SDF

The investor’s first-order condition in Part I, [(2)](/writing/finance/asset-pricing/foundations/#eq-euler), *is* the first-order condition of a portfolio problem. Choosing holdings optimally and having every asset satisfy \(1=\mathbb{E}[mR]\) are the same statement.

| Portfolio theory | Asset pricing |
| --- | --- |
| optimal holdings | the condition \(1=\mathbb{E}[mR]\) |
| mean–variance preferences | \(m\) linear in the portfolio return, \(m=a-bR_p\) |
| mean–variance efficient portfolio | a portfolio whose return is perfectly correlated with \(m\) |
| “is the market portfolio efficient?” | “is the CAPM true?” |
| maximum Sharpe ratio | bounded by \(\sigma(m)/\mathbb{E}[m]\) |
| marginal risk contribution \(\operatorname{Cov}(R_i,R_p)\) | risk premium driven by \(\operatorname{Cov}(R_i,m)\) |
| diversifiable risk | risk uncorrelated with \(m\) |

<div class="box">

**Proposition (Hansen–Jagannathan bound).** For any asset,

$$\frac{|\mathbb{E}[R]-R^{f}|}{\sigma(R)} \le \frac{\sigma(m)}{\mathbb{E}[m]}.$$

</div>

*Proof.* By [(6)](/writing/finance/asset-pricing/foundations/#eq-premium), \(|\mathbb{E}[R]-R^{f}|=R^{f}|\operatorname{Cov}(m,R)|\le R^{f}\,\sigma(m)\sigma(R)\) since correlations are bounded by one. Divide by \(\sigma(R)\) and use \(R^{f}=1/\mathbb{E}[m]\). ∎

The highest attainable Sharpe ratio therefore sets a lower bound on the volatility of \(m\). With power utility, \(\sigma(m)/\mathbb{E}[m]\approx\gamma\sigma(\Delta c)\). The U.S. equity Sharpe ratio of roughly \(0.4\)–\(0.5\) and consumption growth volatility of 1–2% require implausibly high risk aversion: this is the *equity premium puzzle* (Mehra and Prescott, 1985).

**Roll’s critique.** Because testing the CAPM is equivalent to testing whether the market portfolio is mean–variance efficient, a proper test requires the *entire* market portfolio, including human capital, real estate and private businesses. A stock index is only a proxy.

## Beyond Markowitz

**Intertemporal hedging.** Merton (1969, 1973) showed that long-horizon investors hold, in addition to the myopic demand [(8)](#eq-merton), a *hedging demand* for assets that pay off when investment opportunities deteriorate. On the pricing side this yields the intertemporal CAPM (ICAPM), with several betas, and is the theoretical basis of multifactor models.

**Factor investing.** If several sources of bad times are priced, the efficient portfolio combines several factor portfolios (multi-fund separation). Asset pricing determines which risks earn premia; portfolio theory determines how much of each to hold.

**Estimation error.** Markowitz optimisation requires expected returns, which are estimated very imprecisely, and optimisers amplify estimation errors. DeMiguel, Garlappi and Uppal (2009) found that equal weighting often outperformed optimised portfolios out of sample. Responses include the Black–Litterman model, which starts from the expected returns implied by the CAPM and tilts them towards the investor’s views; shrinkage estimators; and minimum-variance or risk-parity strategies that avoid estimating expected returns.

**Index funds.** If the market portfolio is the tangency portfolio, the optimal risky holding is the capitalisation-weighted market, which is what an index fund holds.

**Frictions.** Investors in practice hold few stocks, favour domestic assets and face borrowing constraints. Frazzini and Pedersen (2014) argue that leverage constraints push investors towards high-beta stocks and flatten the relation between beta and return, an example of realistic portfolio behaviour changing a pricing prediction.
