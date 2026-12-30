---
title: "One tile, two ways to turn it"
date: 2026-12-26
description: "How a single square and a coin flip can fill a wall without ever repeating."
topics: [maths, software]
---

Most wallpaper repeats. This kind need not: it is built from a single square tile that can sit in one of two positions.

## The tile

Take a square and cut a quarter circle out of two opposite corners. Each arc is centred on its corner and has a radius of half the side, so it always meets an edge exactly at the midpoint.

<figure>
<svg viewBox="0 0 130 50" role="img" aria-label="The tile in its two positions. In the first, arcs cut off the top left and bottom right corners. In the second, they cut off the top right and bottom left."><g fill="none" stroke="currentColor"><path stroke-width=".6" d="M5 5h40v40H5zM85 5h40v40H85z"/><path stroke-width="2" d="M25 5A20 20 0 0 1 5 25M45 25A20 20 0 0 0 25 45M105 5A20 20 0 0 0 125 25M85 25A20 20 0 0 1 105 45"/></g></svg>
<figcaption>The same tile, before and after a quarter turn.</figcaption>
</figure>

That is the whole trick. Because every arc ends at a midpoint, any tile lines up with any neighbour, whichever way each one is turned. The curves join up without anyone planning them.

The idea goes back to Sébastien Truchet, who wrote about patterns made from a diagonally split square in 1704. The version with arcs was popularised by Cyril Stanley Smith in 1987.

## How many patterns are there?

Each tile has two positions, so a grid of \(m \times n\) tiles can be arranged in

$$2^{mn}$$

ways. A modest panel, 9 tiles by 8, gives

$$2^{72} \approx 4.7 \times 10^{21}$$

possible pictures.

## Why two colours are enough

Label each corner of the grid by whether its row and column numbers add up to something even or odd. Neighbouring corners always get different labels.

Now colour the region around each corner by its label. Flipping a tile either joins its two even corners or its two odd corners, and never an even one to an odd one. So the colours never clash, however the tiles land.

## Choosing the coin flips

A real coin works, but you can never get the same wall twice. To make a pattern repeatable, run any piece of text through a hash function, which turns it into a long, scrambled number, and read one digit per tile:

```python
from hashlib import sha256

def flips(text, tiles):
    digits = sha256(text.encode()).hexdigest()
    return [int(d, 16) >= 8 for d in digits[:tiles]]
```

The same text always gives the same picture. One hash has 64 digits, so a panel larger than 64 tiles needs a second.
