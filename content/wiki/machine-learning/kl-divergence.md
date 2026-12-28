---
title: "KL divergence"
date: 2026-12-27
description: "Quick reference: definition, key facts and a worked example."
topics: [machine learning, maths]
---

For distributions \(Q\) and \(P\) with densities \(q\) and \(p\):

$$D_{\mathrm{KL}}(Q \,\|\, P) = \mathbb{E}_{x \sim Q}\!\left[\log \frac{q(x)}{p(x)}\right]$$

It is the average surprise you add by believing \(P\) when the truth is \(Q\).

## Key facts

- It is never negative, and is zero only when \(Q = P\) almost everywhere.
- It is not symmetric, so it is not a distance.
- It is infinite if \(Q\) puts mass somewhere \(P\) puts none.
- Cross-entropy is \(H(Q, P) = H(Q) + D_{\mathrm{KL}}(Q \,\|\, P)\). With the data fixed, minimising cross-entropy minimises KL.

## Example

Let \(P\) be a fair coin and \(Q\) one that lands heads 90% of the time. In nats:

| Direction                                | Value |
| ---------------------------------------- | ----: |
| \(D_{\mathrm{KL}}(Q \,\|\, P)\)            | 0.37  |
| \(D_{\mathrm{KL}}(P \,\|\, Q)\)            | 0.51  |

## See also

The ratio inside the logarithm is a [Radon–Nikodym derivative](/wiki/mathematics/measure-theory/radon-nikodym/).
