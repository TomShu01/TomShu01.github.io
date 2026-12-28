---
title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
date: {{ .Date | time.Format "2006-01-02" }}
# lastmod: 2027-01-31   # optional: set this when you revise the note
description: ""         # one sentence, shown in lists and search
topics: []              # e.g. [maths, software]; links notes across folders
# weight: 1             # optional: position in the sidebar, for lessons in order
featured: false         # true puts it in the "Start here" area of the homepage
draft: false            # true hides it from the published site
---

