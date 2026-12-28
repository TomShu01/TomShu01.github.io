---
title: "Why attention divides by √d"
date: 2026-12-27
description: "A small constant in the transformer, explained with one line of probability."
topics: [machine learning, maths]
---

Every transformer contains this formula:

$$\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d}}\right)V$$

Most of it has an intuitive story: compare queries with keys, then average the values. The \(\sqrt{d}\) usually gets a passing mention. It deserves a little more, because it falls out of a first course in probability.

## One line of probability

Take a query \(q\) and a key \(k\), each with \(d\) independent entries of mean \(0\) and variance \(1\). Each product \(q_i k_i\) also has mean \(0\) and variance \(1\), and variances of independent terms add:

$$\operatorname{Var}(q \cdot k) = \sum_{i=1}^{d} \operatorname{Var}(q_i k_i) = d$$

So a typical score has size around \(\sqrt{d}\). Divide by \(\sqrt{d}\) and it is back to around \(1\), whatever the dimension.

## Why big scores are a problem

Softmax exponentiates its inputs, so it reacts to the *differences* between them. When those are large, the biggest score takes nearly all the weight.

You can watch this happen. Score one random query against ten random keys, and record the largest attention weight, averaged over many trials:

| Dimension | Without scaling | With scaling |
| --------: | --------------: | -----------: |
| 4         | 0.49            | 0.30         |
| 64        | 0.87            | 0.32         |
| 1024      | 0.97            | 0.32         |

Without scaling, a wide model attends to almost one thing at random before it has learned anything. With scaling, dimension stops mattering.

```python
import numpy as np

def top_weight(d, scale, keys=10, trials=1000):
    rng = np.random.default_rng(0)
    total = 0
    for _ in range(trials):
        scores = rng.normal(size=(keys, d)) @ rng.normal(size=d)
        if scale:
            scores /= np.sqrt(d)
        w = np.exp(scores - scores.max())
        total += w.max() / w.sum()
    return total / trials
```

## The part that hurts training

The derivative of softmax weight \(w_i\) with respect to its own score is \({w_i(1 - w_i)}\). When one weight is near \(1\) and the others are near \(0\), this is close to zero for all of them. The gradient vanishes and the layer barely learns.

So the \(\sqrt{d}\) keeps the scores in the range where softmax still responds to being corrected.

## What the argument assumes

The entries are independent with unit variance. That is roughly true at initialisation and stops being true as training goes on. The scaling gives the model a fair start, and what it does afterwards is up to the data.
