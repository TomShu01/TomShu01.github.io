---
title: "What is a measure?"
date: 2026-12-27
description: "Length, probability and counting are the same idea. Making it precise takes more care than you would expect."
topics: [maths]
weight: 1
---

Length, area, probability and counting all assign a size to a set. Measure theory asks what they have in common.

## The wish list

We would like a function \(\lambda\) that gives every subset of the real line a length, and that behaves sensibly:

1. The interval \([0,1]\) has length \(1\).
2. Sliding a set along the line doesn’t change its length.
3. Cutting a set into countably many disjoint pieces doesn’t change the total.

No such function exists. Assuming the axiom of choice, Vitali showed in 1905 how to build a set that can’t be given any length without breaking one of these rules.

## Measuring fewer sets

The way out is to give up on measuring *every* set, and choose a collection that is large enough to be useful.

> A **σ-algebra** on \(X\) is a collection of subsets that contains \(X\) and is closed under complements and countable unions.
>
> A **measure** is a function \(\mu\) from a σ-algebra to \([0, \infty]\) with \(\mu(\varnothing) = 0\) and, for disjoint sets \(A_1, A_2, \dots\),
>
> $$\mu\Bigl(\bigcup_{n} A_n\Bigr) = \sum_{n} \mu(A_n).$$

## Three examples

| Measure     | Size of a set              | Total size      |
| ----------- | -------------------------- | --------------- |
| Counting    | How many elements it has   | Can be infinite |
| Lebesgue    | Its length                 | Infinite        |
| Probability | How likely it is           | Exactly 1       |

Probability theory is measure theory with the total fixed at one, plus the idea of independence.

## Exercise

Show that the rational numbers have length zero.

<details>
<summary>Solution</summary>

List the rationals as \(q_1, q_2, \dots\) and pick any \(\varepsilon > 0\). Cover \(q_n\) with an interval of length \(\varepsilon / 2^n\). The total length of the cover is at most

$$\sum_{n=1}^{\infty} \frac{\varepsilon}{2^n} = \varepsilon.$$

Since \(\varepsilon\) was arbitrary, the length is zero. The rationals are dense in the line and take up none of it.

</details>
