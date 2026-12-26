---
title: "One tile, two ways to turn it"
date: 2026-12-26
description: "Every page here has its own pattern. They all come from a single square and a coin flip."
topics: [maths, web]
featured: true
---

The patterns on this site look hand-drawn, but nobody drew them. Each one is built from a single square tile that can sit in one of two positions.

## The tile

Take a square and cut a quarter circle out of two opposite corners. Each arc is centred on its corner and has a radius of half the side, so it always meets an edge exactly at the midpoint.

That is the whole trick. Because every arc ends at a midpoint, any tile lines up with any neighbour, whichever way each one is turned. The curves join up without anyone planning them.

The idea goes back to Sébastien Truchet, who wrote about patterns made from a diagonally split square in 1704. The version with arcs was popularised by Cyril Stanley Smith in 1987.

## How many patterns are there?

Each tile has two positions, so a grid of \(m \times n\) tiles can be arranged in

$$2^{mn}$$

ways. The picture on the homepage is 9 tiles by 8, which gives

$$2^{72} \approx 4.7 \times 10^{21}$$

possible pictures. Move your pointer over it and you are walking through them one flip at a time.

## Why two colours are enough

Label each corner of the grid by whether its row and column numbers add up to something even or odd. Neighbouring corners always get different labels.

Now colour the region around each corner by its label. Flipping a tile either joins its two even corners or its two odd corners, and never an even one to an odd one. So the colours never clash, however the tiles land.

## Choosing the coin flips

The flips come from the page’s own address. The site runs the address through a hash function, which turns any text into a long, scrambled number, and reads one digit per tile:

```python
from hashlib import sha256

def flips(address, tiles):
    digits = sha256(address.encode()).hexdigest()
    return [int(d, 16) >= 8 for d in digits[:tiles]]
```

The same address always gives the same picture, so each page keeps its own pattern for good.
