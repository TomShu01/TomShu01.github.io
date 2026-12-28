---
title: "Sample: what a page can contain"
date: 2026-12-20
description: "A formatting reference. Kept as a draft, so visitors never see it."
topics: [software]
draft: true            # only visible with: hugo server -D
---

Open this page’s `.md` file next to the finished page to see how each piece is written.

## Text

Write in **bold**, in *italics*, or [link to another page](/about/). A blank line starts a new paragraph.

> A quotation, or a point you want people to notice.

1. Numbered lists
2. work like this

## Maths

Inline maths goes between `\(` and `\)`, like \(e^{i\pi} + 1 = 0\). Put displayed maths between double dollar signs:

$$\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$$

## Code

```js
// Name the language after the backticks to get colours
const greet = (name) => `Hello, ${name}`;
```

## Tables

| You type        | You get     |
| --------------- | ----------- |
| `**bold**`      | **bold**    |
| `*italics*`     | *italics*   |

## Images

Put a picture in `static/images/`, then write `![What the picture shows](/images/name.jpg)`.

## Hidden solutions

Useful for exercises. Leave a blank line after the summary and before the end.

<details>
<summary>Solution</summary>

Anything can go here, including maths: \(1 + 1 = 2\).

</details>
