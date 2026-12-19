---
title: 'Hello, world'
description: 'Why I am starting a blog, what I plan to write about, and how this site is built.'
date: 2026-12-19
tags: ['Meta']
---

I have wanted a place to write things down for a while.
Most of what I learn ends up scattered across course notes, READMEs, and half-finished docs.
This blog is where the useful parts will live.

## What I'll write about

Mostly machine learning systems, since that is where I spend most of my time:

- **GPU kernels.** What actually makes a kernel fast, and what I got wrong along the way.
- **LLM inference.** Scheduling, KV-cache management, and serving tradeoffs.
- **Research notes.** Short write-ups of projects and papers I found interesting.
- **Everything else.** Tools, agents, tennis, markets.

## How this site works

The site is built with [Astro](https://astro.build) and hosted on GitHub Pages.
Each post is a Markdown file, so publishing is just a commit:

```bash
# write a post
touch src/content/blog/my-new-post.md

# preview locally
npm run dev

# publish
git add . && git commit -m "New post" && git push
```

| Piece     | Choice              |
| --------- | ------------------- |
| Framework | Astro               |
| Hosting   | GitHub Pages        |
| Fonts     | Inter, JetBrains Mono |

### Code looks like this

Inline code like `torch.compile` and fenced blocks are both supported:

```python
import torch

def topk_route(logits: torch.Tensor, k: int = 2):
    weights, experts = torch.topk(logits.softmax(-1), k, dim=-1)
    return weights / weights.sum(-1, keepdim=True), experts
```

More soon.
