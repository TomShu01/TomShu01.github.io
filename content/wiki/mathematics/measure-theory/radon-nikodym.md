---
title: "Radon–Nikodym is an exchange rate"
date: 2026-12-27
description: "The theorem sounds forbidding. It says that one way of measuring can be converted into another."
topics: [maths, machine learning]
featured: true
weight: 2
---

Suppose two people measure the same things in different currencies. If you know the exchange rate, you only need one set of prices. The Radon–Nikodym theorem says the same is true of measures, with one twist: the rate can vary from place to place.

## Start with a die

Let \(P\) be a fair die, and \(Q\) a loaded one that lands on six half the time and splits the rest evenly.

<figure>
<svg viewBox="0 0 400 190" role="img" aria-label="Bar chart of the ratio Q over P for each face of a die. Faces one to five have ratio 0.6 and face six has ratio 3.">
<g class="c0"><rect x="20" y="130" width="46" height="30" rx="4"/><rect x="83" y="130" width="46" height="30" rx="4"/><rect x="146" y="130" width="46" height="30" rx="4"/><rect x="209" y="130" width="46" height="30" rx="4"/><rect x="272" y="130" width="46" height="30" rx="4"/><rect x="335" y="10" width="46" height="150" rx="4"/></g>
<g class="lab"><text x="43" y="122">0.6</text><text x="106" y="122">0.6</text><text x="169" y="122">0.6</text><text x="232" y="122">0.6</text><text x="295" y="122">0.6</text><text x="358" y="32" class="on">3</text><text x="43" y="180">1</text><text x="106" y="180">2</text><text x="169" y="180">3</text><text x="232" y="180">4</text><text x="295" y="180">5</text><text x="358" y="180">6</text></g>
</svg>
<figcaption>The exchange rate from the fair die to the loaded one, face by face.</figcaption>
</figure>

Divide one by the other on each face and you get a function, \(f = Q/P\). It equals \(0.6\) on faces one to five and \(3\) on face six. With it, you can answer any question about the loaded die using only the fair one:

$$\mathbb{E}_Q[X] = \mathbb{E}_P[X f] = \tfrac{1}{6}\bigl(0.6 \cdot 15 + 3 \cdot 6\bigr) = 4.5$$

That function \(f\) is the Radon–Nikodym derivative, written \(dQ/dP\).

## The theorem

On a continuous space you can’t divide point by point, because single points usually have measure zero. The theorem says a rate exists anyway.

> Let \(\mu\) and \(\nu\) be σ-finite measures on the same space, where \(\nu(A) = 0\) whenever \(\mu(A) = 0\). Then there is a measurable function \(f \ge 0\) such that, for every measurable set \(A\),
>
> $$\nu(A) = \int_A f \, d\mu,$$
>
> and any two such functions agree \(\mu\)-almost everywhere.

The first condition is called absolute continuity, written \(\nu \ll \mu\).

## Why the conditions are there

**Absolute continuity.** If \(\mu\) sees nothing somewhere that \(\nu\) sees something, no rate can help, because zero times anything is still zero. A point mass at \(0\) has no density with respect to length for exactly this reason.

**σ-finiteness.** Let \(\mu\) count points in \([0,1]\) and let \(\nu\) be length. Only the empty set has \(\mu(A) = 0\), so \(\nu \ll \mu\). But every single point has length zero, which forces \(f = 0\) everywhere, and then \([0,1]\) would have length zero. The counting measure is simply too big.

## A proof in four lines

This argument is due to von Neumann. Take both measures finite and let \(\rho = \mu + \nu\).

1. The map \(g \mapsto \int g \, d\nu\) is a bounded linear functional on \(L^2(\rho)\).
2. By the Riesz representation theorem, there is an \(h\) with \(\int g \, d\nu = \int g h \, d\rho\) for all \(g\).
3. Splitting \(\rho\) and rearranging gives \(\int g(1-h) \, d\nu = \int g h \, d\mu\).
4. Absolute continuity rules out \(h = 1\) except on a null set, so \(f = {h/(1-h)}\) works.

What I like here is that a statement about measures turns into one about projections in a Hilbert space.

## Where you have already met it

- **Probability densities.** A density is \(dP/d\lambda\), the rate between probability and length.
- **Importance sampling.** Drawing from \(P\) and reweighting to learn about \(Q\) uses \(dQ/dP\) as the weight.
- **KL divergence.** \(D_{\mathrm{KL}}(Q \,\|\, P) = \mathbb{E}_Q[\log dQ/dP]\), the average log exchange rate.
- **Conditional expectation.** Its existence, in full generality, is a corollary of this theorem.
