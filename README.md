# tomshu01.github.io

A personal site built with [Hugo](https://gohugo.io). Everything you read on it lives in `content/` as Markdown.

## See it on your computer

```
hugo server
```

Open <http://localhost:1313>. The page refreshes each time you save a file.

## Everyday changes

| To…                      | Do this |
| ------------------------ | ------- |
| Add a post               | `hugo new writing/my-post.md`, then edit the file |
| Add a project            | `hugo new projects/my-project.md` |
| Delete something         | Delete its `.md` file |
| Feature it on the homepage | Set `featured: true` in the file (the newest three are shown) |
| Hide it for now          | Set `draft: true` (`hugo server -D` still shows it to you) |
| Change the homepage intro | Edit `content/_index.md` |
| Add a page to the menu   | Add a file such as `content/reading.md`; `weight` sets its position |
| Add a new kind of content | Add a folder such as `content/talks/` with an `_index.md` copied from `writing/` |
| Change your links        | Edit `[[params.links]]` in `hugo.toml` |

The homepage, menu, topic pages, search and RSS feed update themselves. A post dated in the future stays hidden until the site is next built after that date.

`content/writing/sample-formatting.md` shows how to write maths, code, tables and images. It is a draft, so run `hugo server -D` to see it.

## Colours

A page takes the colour of its first topic. Choose topic colours in `hugo.toml` under `[params.topicColors]`, or set `color: plum` on a single page. The colours themselves are at the top of `assets/css/main.css`.

## Publishing

Pushing to `main` builds and publishes the site through `.github/workflows/deploy.yml`. This needs one setting, once: on GitHub, **Settings → Pages → Source → GitHub Actions**.

`static/og.png` is the picture shown when someone shares a link to the site.
