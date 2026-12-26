---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date | time.Format "2006-01-02" }}
description: ""      # one sentence, shown on cards and in search
topics: []           # e.g. [maths, web]
featured: false      # true puts it in the "Start here" area of the homepage
draft: false         # true hides it from the published site
---

