<p align="center">
  <img src="public/favicon.svg" width="88" height="88" alt="Shubham's Notes logo"/>
  <h1 align="center">Shubham's Notes</h1>
  <p align="center"><strong>Building things, breaking things, writing it down.</strong></p>
  <p align="center">Robotics, machine learning, computer vision, and the homelab underneath them.<br/>Live at <a href="https://blog.shublab.com">blog.shublab.com</a></p>
</p>

---

## How it is hosted

The blog runs self-hosted on a bare-metal k3s homelab and is public through a Cloudflare Tunnel, so no ports are open on the home network.

<p align="center">
  <img src="public/architecture.svg" alt="Architecture diagram" width="100%"/>
</p>

## Writing a post

Posts live in `docs/posts/` as Markdown. The format is unchanged from the old MkDocs site:

```markdown
---
date: 2026-12-08
description: "One line, under 160 characters, no double quotes. Used in search results and link previews."
categories:
  - Robotics          # see TOPICS in src/config.ts for which categories map to which topic
series: Inside My Homelab   # optional
comments: true
---

# Post title

Intro paragraph shown as the preview on listing pages.

<!-- more -->

Rest of the post.
```

- The URL comes from the title, the same way MkDocs did it (`Patched & safe` becomes `patched--safe`). Add `slug:` to override.
- `!!! note "Title"`, `!!! tip`, `!!! warning` and `??? info` (collapsible) callouts work as before.
- Mermaid diagrams: use a ```` ```mermaid ```` block. Mark a node with `class X highlight` to emphasise it; colours follow the site theme, so don't hard-code `style` or `classDef` colours.
- Plain hyphens only, no em or en dashes.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # static site in dist/, plus the Pagefind search index
```

Push to a branch and open a PR; merging to `main` builds and pushes `ghcr.io/shubhamwagh/blog`.

## Stack

- [Astro](https://astro.build) - static site generator, posts loaded from `docs/posts/`
- [Pagefind](https://pagefind.app) - static search
- [Mermaid](https://mermaid.js.org) + ELK layout - diagrams
- [Geist](https://vercel.com/font) - type
- [giscus](https://giscus.app) - comments on GitHub Discussions
- [GitHub Actions](https://github.com/features/actions) + [ghcr.io](https://ghcr.io) - build and registry
- [k3s](https://k3s.io), nginx and [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) - hosting
