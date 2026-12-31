# tomshu01.github.io

A personal site built with [Hugo](https://gohugo.io). Everything you read on it lives in `content/` as Markdown.

## See it on your computer

```
hugo server
```

Open <http://localhost:1313>. The page refreshes each time you save a file.

## The wiki

The folders in `content/wiki/` are the left sidebar. Folders can go inside folders, as deep as you like.

```
content/wiki/
  mathematics/
    _index.md                  the folder's title, description, colour and position
    measure-theory/
      _index.md
      what-is-a-measure.md     weight: 1
      radon-nikodym.md         weight: 2
  software/
  blog/
```

| To… | Do this |
| --- | --- |
| Add a note | `hugo new wiki/mathematics/my-note.md`, then edit the file |
| Move a note | Move the file to another folder (its address changes too) |
| Add a folder | Create it, and copy an `_index.md` from another folder into it |
| Put lessons in order | Give them `weight: 1`, `weight: 2` and so on |
| Delete something | Delete its file or folder |

Notes without a `weight` come after those with one, newest first. Empty folders stay hidden. The sidebar, breadcrumbs, previous/next links, search and homepage update themselves.

`content/wiki/formatting-guide.md` shows how to write maths, code, tables, images and hidden solutions. It is a draft, so run `hugo server -D` to see it.

## Everything else

| To… | Do this |
| --- | --- |
| Add a project | `hugo new projects/my-project.md` |
| Feature a page on the homepage | Set `featured: true` in the file (the newest three are shown) |
| Hide a page for now | Set `draft: true` (`hugo server -D` still shows it to you) |
| Change the homepage intro | Edit `content/_index.md` |
| Add a page to the top menu | Add a file such as `content/reading.md`; `weight` sets its position |
| Change your links | Edit `[[params.links]]` in `hugo.toml` |

A page dated in the future stays hidden until the site is next built after that date.

## Colours

A wiki folder's colour is set in its `_index.md`. Other pages take the colour of their first topic, set in `hugo.toml` under `[params.topicColors]`. Any page can override this with `color: red`. The colours themselves are at the top of `assets/css/main.css`.

## Publishing

Pushing to `main` builds and publishes the site through `.github/workflows/deploy.yml`. This needs one setting, once: on GitHub, **Settings → Pages → Source → GitHub Actions**.

Visits are counted by [GoatCounter](https://www.goatcounter.com), at the address set as `goatcounter` in `hugo.toml`. Local previews are not counted.

`static/og.png` is the picture shown when someone shares a link to the site.

`static/headshot.jpg` is the photo on the About page, shown as a circle. To change it, replace the file; to remove it, delete the `photo:` line in `content/about.md`. Remove the photo's metadata first: phone photos usually record where they were taken.

Each colour has its own wallpaper, stored in `static/patterns/`: green is roses, blue is Greek palmettes, red is pomegranates, gold is tracery. The homepage has its own: owls and roses on an olive branch (`wisdom.svg`) with a Greek key border (`key.svg`). The colours, patterns and font are set at the top of `assets/css/main.css`.

The gold flower in the browser tab is `static/favicon.svg`, with `favicon.ico` for older browsers and `apple-touch-icon.png` for phone home screens.
