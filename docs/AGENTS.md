# Blog Content & Jekyll Guidelines (`docs/`)

These rules apply whenever authoring, editing, or reviewing content and templates under `docs/`.

## Post Structure & Naming

* **Published posts**: `docs/_posts/YYYY-MM-DD-kebab-case-slug.md`
* **Drafts**: `docs/_drafts/kebab-case-slug.md` (or dated filename)
* **Required frontmatter**:

```yaml
---
layout: post
title: "lowercase post title"
date: YYYY-MM-DD
tags: snake_case_tag another_tag
---
```

* Reuse existing `snake_case` tags from `docs/_posts/` wherever possible (for example: `green_software`, `carbon`, `energy`, `grid`, `carbon_intensity`, `green_energy`, `open_data`, `website_carbon_calculator`, `jekyll`, `github_pages`). Avoid inventing near-duplicate hyphenated tags.

## Editorial Style & Voice

* Use **British English** spelling (e.g., `decarbonising`, `optimisation`, `practise` as verb, `whilst`, `localised`, `equitable`).
* Match the site's **lowercase titles and section headings** style (preserving proper nouns and acronyms like `SME`, `GitHub Pages`, `Perseus`, `REGOs`).
* Write in a practical, grounded, first-person engineering voice focused on measurable impact and reducing waste.

## Media, Links & Includes

* **YouTube embeds**: Always use `{% include youtube.html id="VIDEO_ID" title="Descriptive title" %}` (uses `youtube-nocookie.com` and `loading="lazy"`). Never paste raw YouTube `<iframe>` tags.
* **Internal post links**: Use Jekyll's `{% post_url YYYY-MM-DD-slug %}` tag so `html-proofer` and Jekyll catch broken references at build time.
* **Images & assets**: Place under `docs/assets/` using **lowercase kebab-case filenames without spaces** (e.g., `2026-01-15-grid-mix.png`). Keep images compressed/lightweight and always include descriptive alt text.
* **Relative URLs**: In Liquid templates (`docs/_includes/`, `docs/tags.md`), use `| relative_url`. In Markdown posts, use `{{site.baseurl}}/assets/...` or `{{ '/assets/...' | relative_url }}`.

## Markdown Linting

* All `docs/**/*.md` files are checked in CI by `npm run lint:md` using `.markdownlint.json` (`MD013` line-length and `MD033` inline HTML are disabled; all other markdownlint rules are enforced).
* Always run `npm run lint:md` and `npm run verify` after editing anything under `docs/`.
