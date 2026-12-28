---
title: "Concurrency is not parallelism"
date: 2026-12-27
description: "One cook with two pans, or two cooks with one pan each. Knowing which you need saves a lot of wasted effort."
topics: [software]
featured: true
---

One cook starts the rice, chops vegetables while it simmers, then comes back to it. That is concurrency. Two cooks each make a dish at the same moment. That is parallelism.

Rob Pike put it neatly: concurrency is about *dealing with* lots of things at once, and parallelism is about *doing* lots of things at once.

<figure>
<svg viewBox="0 0 400 236" role="img" aria-label="Timeline. Concurrent: one worker alternates between tasks A and B. Parallel: two workers run A and B at the same time and finish sooner.">
<g class="lab start"><text x="0" y="18">Concurrent: one worker, taking turns</text><text x="0" y="122">Parallel: two workers, same moment</text></g>
<g class="c0"><rect x="0" y="32" width="94" height="36" rx="6"/><rect x="200" y="32" width="94" height="36" rx="6"/><rect x="0" y="136" width="194" height="36" rx="6"/></g>
<g class="c1"><rect x="100" y="32" width="94" height="36" rx="6"/><rect x="300" y="32" width="94" height="36" rx="6"/><rect x="0" y="178" width="194" height="36" rx="6"/></g>
<g class="lab"><text x="47" y="55" class="on">A</text><text x="247" y="55" class="on">A</text><text x="97" y="159" class="on">A</text><text x="147" y="55" class="dark">B</text><text x="347" y="55" class="dark">B</text><text x="97" y="201" class="dark">B</text></g>
</svg>
<figcaption>Time runs left to right. Both versions make progress on A and B, but only the second does two things in the same instant.</figcaption>
</figure>

## They are separate ideas

Concurrency is about how a program is structured. Parallelism is about how it is executed. You can have either one alone.

|                    | Not parallel                      | Parallel                               |
| ------------------ | --------------------------------- | -------------------------------------- |
| **Not concurrent** | A simple script                   | One vector instruction on many numbers |
| **Concurrent**     | An event loop on one core         | A web server on many cores             |

## Waiting: use concurrency

If your program spends its time waiting on a network or a disk, more cores won’t help. They would just wait together. What helps is doing something else in the meantime.

```python
import asyncio

async def fetch(name):
    await asyncio.sleep(1)      # stands in for a slow network call
    return name

async def main():
    return await asyncio.gather(fetch("a"), fetch("b"), fetch("c"))

asyncio.run(main())             # about 1 second, on a single thread
```

Three one-second waits overlap, so the total is about one second. No two lines of Python ever ran at the same time.

## Computing: use parallelism

If the processor is the bottleneck, taking turns gains nothing. The work is the same size however you slice it, so you need more workers.

```python
from concurrent.futures import ProcessPoolExecutor

def count_primes(limit):
    return sum(all(n % d for d in range(2, int(n**0.5) + 1))
               for n in range(2, limit))

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        print(list(pool.map(count_primes, [200_000] * 4)))
```

These are processes and not threads for a reason. In the standard build of Python, a global lock lets only one thread run Python code at a time.

## Adding workers has a limit

Suppose a fraction \(p\) of the work can be split up and the rest can’t. Amdahl’s law gives the best speedup from \(n\) workers:

$$S(n) = \frac{1}{(1 - p) + p/n}$$

With \(p = 0.9\), eight workers give a speedup of about \(4.7\). Infinitely many give \(10\). The part you can’t split ends up deciding everything.

## A quick test

Ask what the program is doing when it feels slow. If the answer is *waiting*, restructure it. If the answer is *computing*, add workers. If you don’t know, measure first.
