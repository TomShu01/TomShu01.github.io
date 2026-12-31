---
title: "A practical guide to econometrics"
date: 2026-12-29
description: "Choosing a method, defending its assumptions, and avoiding the usual mistakes."
topics: [economics]
---

Econometrics uses statistics to measure economic relationships, test theories and forecast. Its hardest problem is that most economic data come from people’s choices, not experiments, so correlation rarely equals cause. This guide assumes basic statistics and some algebra.

## Choosing a method

Start from the question and the source of variation in your data, then pick the estimator. Each method buys its answer with an assumption you must defend.

| Your situation | Method | What must be true |
| --- | --- | --- |
| You randomized the treatment | Difference in means, or OLS on a treatment dummy | Randomization held; little attrition or spillover |
| All important confounders are measured | OLS with controls, matching, weighting | No unmeasured confounders; comparable units in both groups |
| Something outside the system shifts treatment | Instrumental variables | It affects the outcome only through treatment |
| A policy hits some groups and not others | Difference-in-differences | Groups would have moved in parallel without it |
| Treatment switches at a cutoff score | Regression discontinuity | Units just either side are comparable |
| One treated unit, a long history | Synthetic control | A weighted mix of others tracks it well beforehand |
| Repeated observations of the same units | Fixed effects | No confounders that change over time |
| Yes/no, count or censored outcome | Logit, probit, Poisson, Tobit | The outcome model fits |
| You need a forecast | ARIMA, VAR, machine learning | The future resembles the past |

## Foundations

### Three kinds of question

- **Descriptive:** what is the wage gap between two groups?
- **Predictive:** what will inflation be next quarter?
- **Causal:** how much does a year of schooling raise wages?

A good predictor need not be a cause. Umbrella sales predict rain, but banning umbrellas will not keep you dry.

### Types of data

| Type | Structure | Example |
| --- | --- | --- |
| Cross-section | Many units, one time | A household survey |
| Time series | One unit, many times | Quarterly GDP |
| Pooled cross-sections | Different units sampled at each time | Repeated annual surveys |
| Panel | Same units followed over time | Firms tracked for 10 years |

### Potential outcomes

Each unit has two potential outcomes: Y(1) if treated and Y(0) if not. The causal effect is Y(1) − Y(0), but you only ever see one of them. Comparing group averages therefore mixes two things:

$$\begin{aligned}\underbrace{E[Y \mid D=1]-E[Y \mid D=0]}_{\text{observed difference}} ={}& \underbrace{E[Y(1)-Y(0) \mid D=1]}_{\text{effect on the treated}} \\ &+ \underbrace{E[Y(0) \mid D=1]-E[Y(0) \mid D=0]}_{\text{selection bias}}\end{aligned}$$

Selection bias is how different the groups would have been anyway. Randomization removes it on average; every other causal method is an attempt to remove it without randomizing.

### Identification, then estimation

**Identification** asks whether the data could reveal the effect even with an infinite sample. **Estimation** asks how to compute it well from a finite one. More data makes a biased design more precisely wrong, so settle identification first.

## Linear regression

Ordinary least squares (OLS) picks the coefficients that minimize the sum of squared residuals.

$$y_i = \beta_0 + \beta_1 x_{i1} + \dots + \beta_k x_{ik} + u_i, \qquad \hat{\beta} = (X'X)^{-1}X'y$$

The error u holds everything that affects y and is not in the model. Each coefficient is the average difference in y for a one-unit difference in that x, holding the other included variables fixed.

### The assumptions and what each one buys

| Assumption | Meaning | If it fails |
| --- | --- | --- |
| Linear in parameters | The model is a weighted sum of the regressors | OLS gives only the best linear approximation |
| Random sampling | Observations are independent draws | Usual standard errors are wrong |
| No perfect collinearity | No regressor is an exact combination of others | Coefficients cannot be computed |
| Exogeneity, \(E[u \mid X] = 0\) | Omitted factors are unrelated to X | **Coefficients are biased** |
| Homoskedasticity | The error variance is constant | Usual standard errors are wrong; coefficients stay unbiased |
| Normal errors | u is normally distributed | Matters only for exact tests in small samples |

The first five are the Gauss–Markov conditions, under which OLS has the lowest variance of any linear unbiased estimator. Exogeneity carries the causal interpretation, and no test on the data alone can prove it.

### Reading coefficients with logs

| Model | Reading of β | If β = 0.05 |
| --- | --- | --- |
| y on x | Units of y per unit of x | y rises 0.05 units |
| log y on x | About 100 × β percent per unit of x | y rises about 5% |
| y on log x | β ÷ 100 units per 1% of x | y rises 0.0005 units |
| log y on log x | Elasticity: percent per 1% of x | y rises 0.05% |

The log y approximation works for small coefficients. For larger ones, use 100 × (exp(β) − 1): a coefficient of 0.40 means 49%, not 40%.

### Useful extensions

- **Dummy variables:** each coefficient compares its category with the omitted one.
- **Interactions:** adding x × z lets the effect of x depend on z. The coefficient on x alone is then its effect when z = 0.
- **Quadratics:** with x and x², the slope at a given x is β₁ + 2β₂x.
- **R-squared:** the share of variation in y the model fits. A low value does not invalidate a causal estimate, and a high one does not support it.

## Inference

A standard error measures how much an estimate would vary across repeated samples. Report it, or a confidence interval, with every coefficient.

- **t-statistic:** the estimate divided by its standard error. In large samples, an absolute value above 1.96 is significant at 5%.
- **95% confidence interval:** the estimate ± 1.96 standard errors. Intervals built this way cover the true value in 95% of samples.
- **p-value:** the chance of a result at least this extreme if the null hypothesis were true. It is not the probability that the null is true.
- **F-test:** tests several coefficients at once, such as whether a set of controls matters jointly.

### Which standard errors to use

| Data | Use |
| --- | --- |
| Cross-section | Heteroskedasticity-robust (HC1; HC3 in small samples) |
| Treatment assigned by group, or a sample drawn by group | Clustered at that group level |
| Fewer than roughly 30–50 clusters | Wild cluster bootstrap |
| Time series | HAC (Newey–West) |
| Spatial data | Spatial (Conley) |

Cluster at the level where treatment was assigned. If a policy varies by state, a million workers in 50 states behave more like 50 observations than a million.

### Significance is not importance

With enough data, trivial effects become significant. With too little, large effects do not, so “not significant” does not mean “no effect”. Check whether the interval rules out effects big enough to matter.

Testing 20 true null hypotheses at 5% gives one false positive on average. Name your main outcome in advance, or adjust for multiple tests using Bonferroni, Holm or false-discovery-rate methods.

## What goes wrong

Problems split into two groups: those that bias the coefficient, and those that only distort the standard error. The first group is far more serious.

### Endogeneity: the coefficient is wrong

A regressor is endogenous when it is correlated with the error. The usual causes are:

- **Omitted variables.** Ability raises both schooling and wages, so OLS credits schooling with some of ability’s effect.
- **Simultaneity.** Price affects quantity and quantity affects price, so regressing one on the other traces neither supply nor demand.
- **Measurement error in x.** Random noise in a single regressor pulls its coefficient toward zero.
- **Sample selection.** Wages are observed only for people who work, and they differ from those who do not.

You can often sign omitted-variable bias:

$$\text{bias} = (\text{effect of omitted variable on } y) \times (\text{slope of omitted variable on } x)$$

If both terms have the same sign, OLS is biased upward; if they differ, downward.

### Good and bad controls

More controls are not always better. Decide by where the variable sits in the causal story:

| Variable | Example, for schooling and wages | Control for it? |
| --- | --- | --- |
| Confounder: causes both | Family background | Yes |
| Mediator: lies on the path | Occupation | No, if you want the total effect |
| Collider: caused by both | Being admitted to a selective job | No; it creates false correlation |
| Affects y only | Local wage level, if unrelated to schooling | Optional; improves precision |

A simple rule: prefer controls fixed before treatment.

### Problems that mainly affect precision or standard errors

| Problem | How to spot it | Response |
| --- | --- | --- |
| Heteroskedasticity | Residual plot; Breusch–Pagan or White test | Robust standard errors |
| Autocorrelation | Residual correlogram; Breusch–Godfrey test | HAC errors, or model the dynamics |
| Multicollinearity | Large standard errors; high variance inflation factors | More data, or accept it; dropping a confounder adds bias |
| Influential outliers | Leverage plots; Cook’s distance | Check for errors; report results both ways |

Autocorrelated errors combined with a lagged dependent variable usually bias the coefficients too.

## Causal designs

Each design finds a credible stand-in for what would have happened without treatment. The key assumption is never fully testable, so good papers spend most of their effort defending it.

### Randomized experiments

Random assignment makes the groups comparable on average, so a difference in means estimates the average treatment effect. Check balance, attrition, spillovers and compliance. If some people ignore their assignment, comparing groups as assigned gives the **intention-to-treat** effect.

### Matching and weighting

These compare treated units with untreated units that have similar measured characteristics, often through a propensity score: the probability of treatment given those characteristics. They handle functional form better than plain OLS but rest on the same assumption of no unmeasured confounders. Doubly robust estimators model both treatment and outcome, and stay consistent if either model is right.

### Instrumental variables

An instrument z shifts x but has no other link to y. With one instrument, the estimate is the instrument’s effect on y divided by its effect on x:

$$\hat{\beta}_{IV} = \frac{\widehat{\mathrm{Cov}}(z, y)}{\widehat{\mathrm{Cov}}(z, x)}$$

With several instruments or controls, use two-stage least squares (2SLS). Three conditions matter:

- **Relevance:** z strongly predicts x. This is testable. A first-stage F above 10 is the traditional rule of thumb, but newer work shows that it can be too lenient; Anderson–Rubin intervals stay valid with weak instruments.
- **Independence:** z is as good as randomly assigned.
- **Exclusion:** z affects y only through x. This rests on argument, not a test.

If effects differ across people and z never pushes anyone the opposite way, IV recovers the effect for **compliers**, those whose treatment the instrument changed. That local average treatment effect (LATE) may differ from the population average.

### Difference-in-differences

Compare the change over time in a treated group with the change in an untreated group:

| Average outcome | Before | After | Change |
| --- | --- | --- | --- |
| Treated | 20 | 27 | +7 |
| Untreated | 18 | 21 | +3 |
| **Estimated effect** |  |  | **+4** |

The assumption is parallel trends: without treatment, both groups would have changed equally. Plot an event study to see whether they moved together beforehand, though similar past trends do not prove the assumption.

> **Caution.** When groups adopt treatment at different times and effects vary, the standard two-way fixed effects regression can mislead, because it uses already-treated units as controls. Use an estimator built for staggered adoption, such as Callaway–Sant’Anna or Sun–Abraham.

### Regression discontinuity

When treatment switches at a cutoff, such as a scholarship for scores of 80 and above, compare units just either side. In a **sharp** design the cutoff fully determines treatment; in a **fuzzy** design it only shifts the probability and acts as an instrument.

- Fit local linear regressions near the cutoff, and avoid high-order polynomials.
- Show that results hold across bandwidths.
- Test for bunching at the cutoff, which suggests people manipulated their score.
- Check that pre-treatment characteristics do not jump there.

The result applies to units near the cutoff, not to everyone.

### Synthetic control

For one treated region or firm, build a weighted average of untreated units that tracks its past outcomes. The later gap is the estimated effect. Judge it by applying the same method to each untreated unit and asking whether the real gap is unusually large.

## Panel data

Following the same units over time lets you remove every confounder that stays constant within a unit, even those you cannot measure.

$$y_{it} = \beta x_{it} + \alpha_i + \lambda_t + u_{it}$$

Here α captures fixed traits of each unit and λ captures shocks common to everyone in a period.

| Estimator | Uses | Choose it when |
| --- | --- | --- |
| Pooled OLS | All variation | Unit traits are unrelated to x |
| Fixed effects | Changes within units | Unit traits may be related to x; the usual default |
| First differences | Period-to-period changes | Errors are highly persistent; same as fixed effects with two periods |
| Random effects | Within and between variation | Unit traits are unrelated to x; more precise if so |

The Hausman test compares fixed and random effects; a clear difference argues for fixed effects.

### Limits to remember

- Fixed effects cannot estimate the effect of anything constant within a unit, such as birthplace.
- Confounders that change over time still cause bias.
- Measurement error often does more damage, because within-unit variation is smaller.
- Standard errors should normally be clustered by unit, or by treatment group if that is larger.
- Adding a lagged outcome to fixed effects creates **Nickell bias** when there are few periods. Arellano–Bond style GMM is the usual alternative, but too many instruments weaken it.

## Binary, count and censored outcomes

When the outcome is not continuous, models fitted by maximum likelihood respect its limits.

| Outcome | Model | Note |
| --- | --- | --- |
| Yes/no | Linear probability model | OLS on a 0/1 outcome; simple, but can predict outside 0–1 |
| Yes/no | Logit or probit | Predictions stay within 0–1; the two usually agree closely |
| Ordered categories | Ordered logit or probit | Survey ratings, credit grades |
| Unordered choices | Multinomial or conditional logit | Assumes independence of irrelevant alternatives |
| Counts, or non-negative values with zeros | Poisson with robust errors | Needs only the mean to be right, not a true Poisson distribution |
| Piled up at a limit | Tobit | Sensitive to non-normal or heteroskedastic errors |
| Observed only for a selected group | Heckman selection model | Best with a variable that affects selection but not the outcome |
| Time until an event | Cox or other duration models | Handles spells that have not yet ended |

Logit and probit coefficients are not changes in probability. Report **average marginal effects**, which are directly comparable with linear probability estimates.

## Time series

Time series observations depend on their own past, so check for trends and persistence before running any regression.

### Stationarity comes first

A stationary series has a stable mean, variance and autocorrelation. A random walk does not: shocks never fade. Regressing one random walk on an unrelated one often gives a high R-squared and a large t-statistic, known as a **spurious regression**.

- **ADF test:** the null is a unit root, meaning non-stationary.
- **KPSS test:** the null is stationarity, so it complements ADF.
- **Usual fix:** take differences, or log differences for growth rates.

### Main models

| Model | Use it for |
| --- | --- |
| ARIMA(p, d, q) | Forecasting one series from its own lags (p), differencing (d) and past shocks (q) |
| ARDL | Effects of x on y that build up over several periods |
| VAR | Several series that affect one another |
| Error correction model | Non-stationary series that share a long-run relationship |
| GARCH | Volatility that clusters, as in asset returns |
| Local projections | Tracing a shock’s effect, one horizon at a time |

**Cointegration** means that a combination of non-stationary series is stationary, as when two prices drift but never far apart. Test with Engle–Granger or Johansen, then use an error correction model rather than plain differences.

**Granger causality** means only that past x helps predict y. It is not causation. Causal readings of a VAR need identifying assumptions about which shocks hit first or in which direction.

### Forecasting discipline

1. Plot the series and note trend, seasonality and breaks.
2. Make it stationary if the model needs it.
3. Choose lags by AIC or BIC; BIC picks smaller models.
4. Check that the residuals show no remaining autocorrelation.
5. Test on later data the model has not seen, using a rolling window. Never shuffle time.
6. Compare against a naive forecast, such as the last value. Many models fail to beat it.

## Machine learning in econometrics

Machine learning is built to predict y, while most econometrics aims to estimate a coefficient. The two combine well when prediction is one step inside a causal design.

- **Lasso and ridge** shrink coefficients to handle many regressors. Shrunken coefficients are biased, so do not read them as effects.
- **Double machine learning** predicts both outcome and treatment from the controls, then relates the leftovers. Fitting and estimating on separate folds avoids overfitting bias.
- **Causal forests** estimate how effects vary across people.

These tools choose functional form and controls flexibly. They do not solve unmeasured confounding, and they will happily use a bad control if you supply one.

## Worked example: returns to schooling

In this simulated data, the true return to a year of schooling is 0.08. OLS overstates it because ability is unobserved, and an instrument recovers it.

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

rng = np.random.default_rng(42)
n = 50000
ability = rng.normal(size=n)                 # never observed in real data
near_college = rng.binomial(1, 0.5, n)       # the instrument
educ = 12 + 1.0*near_college + 1.0*ability + rng.normal(size=n)
log_wage = 1 + 0.08*educ + 0.10*ability + rng.normal(0, 0.4, n)
df = pd.DataFrame(dict(log_wage=log_wage, educ=educ, near=near_college))

# OLS with robust standard errors
ols = smf.ols("log_wage ~ educ", df).fit(cov_type="HC1")

# IV by hand: reduced form divided by first stage
first = smf.ols("educ ~ near", df).fit(cov_type="HC1")
reduced = smf.ols("log_wage ~ near", df).fit(cov_type="HC1")
iv = reduced.params["near"] / first.params["near"]

print("OLS:", round(ols.params["educ"], 3), "SE", round(ols.bse["educ"], 3))
print("IV:", round(iv, 3))
print("First-stage F:", round(first.tvalues["near"]**2, 0))
```

| Estimate | Coefficient | Robust standard error |
| --- | --- | --- |
| True effect | 0.080 |  |
| OLS | 0.124 | 0.001 |
| IV | 0.077 | 0.004 |

OLS is precise and wrong; IV is noisier and close to the truth. The OLS error matches the bias formula: ability’s effect (0.10) times its slope on schooling (about 0.44) is 0.044.

In real work, use a package that computes IV standard errors for you, such as `linearmodels` in Python, `fixest` in R or `ivregress` in Stata. Real instruments are also far weaker, and distance to college may break the exclusion condition because families choose where to live.

## Project checklist

- [ ] State the question, the outcome, the treatment and the population in one sentence
- [ ] Describe the ideal experiment, and how your data fall short of it
- [ ] Draw the causal diagram and choose controls from it
- [ ] Write down the main specification before seeing results
- [ ] Inspect the raw data: missing values, duplicates, outliers, units
- [ ] Plot the key relationship before modelling it
- [ ] Choose standard errors that match how treatment was assigned
- [ ] Run placebo tests and sensible alternative specifications
- [ ] Report effect sizes in meaningful units, with intervals
- [ ] Say who the result applies to, and what could still be wrong
- [ ] Keep code that rebuilds every result from the raw data

## Learning path

1. **Probability and statistics:** expectations, sampling distributions, hypothesis tests.
2. **Regression:** OLS, inference and omitted-variable bias, until they are second nature.
3. **Causal designs:** start with difference-in-differences and IV, replicating a published paper for each.
4. **A specialty:** time series for macro and finance; panel and causal methods for micro and policy.
5. **Theory:** matrix algebra and asymptotics, if you plan to do research.

| Book | Level | Best for |
| --- | --- | --- |
| Wooldridge, *Introductory Econometrics* | Undergraduate | A complete first course |
| Stock and Watson, *Introduction to Econometrics* | Undergraduate | Intuition and applications |
| Angrist and Pischke, *Mastering ’Metrics* | Beginner | The logic of causal designs |
| Angrist and Pischke, *Mostly Harmless Econometrics* | Graduate | Applied microeconomics |
| Cunningham, [*Causal Inference: The Remix*](https://mixtape.scunning.com/) | Intermediate | Causal methods with R, Stata and Python code; free online |
| Hyndman and Athanasopoulos, [*Forecasting: Principles and Practice*](https://otexts.com/fpp3/) | Intermediate | Practical forecasting; free online |
| Hansen, *Econometrics* | Graduate | Modern theory |
| Hamilton, *Time Series Analysis* | Graduate | Time series theory |

For software, R and Stata have the widest coverage of new causal estimators. Python suits projects that also involve machine learning or data engineering.
