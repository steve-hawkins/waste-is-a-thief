---
name: new-post
description: >-
  Use this skill when the user asks to create, scaffold, or draft a new blog
  post for Waste is a Thief under docs/_posts/ or docs/_drafts/.
---

# Create a New Blog Post

Follow this procedure when scaffolding a new article or draft so it matches the blog's conventions and passes CI on the first try.

## Steps

1. **Gather existing tags**: Inspect the `tags:` lines across `docs/_posts/*.md` so the new post reuses existing `snake_case` tags wherever appropriate instead of creating near-duplicates.
2. **Choose the file path**:
   * Published post: `docs/_posts/YYYY-MM-DD-kebab-case-slug.md` (use today's date unless specified).
   * Draft post: `docs/_drafts/kebab-case-slug.md` (create `docs/_drafts/` if it does not exist).
3. **Write frontmatter and structure**:
   ```yaml
   ---
   layout: post
   title: "lowercase post title"
   date: YYYY-MM-DD
   tags: existing_tag another_tag
   ---
   ```
   * Use British English spelling and the blog's lowercase title/heading convention (keeping proper nouns and acronyms capitalised).
   * For YouTube videos, use `{% include youtube.html id="VIDEO_ID" title="Descriptive title" %}`.
   * For links to other posts, use `{% post_url YYYY-MM-DD-slug %}`.
   * For images, store compressed files in `docs/assets/` with lowercase kebab-case names (no spaces) and include meaningful alt text.
4. **Verify**:
   * Run `npm run lint:md` to check markdownlint compliance against `.markdownlint.json`.
   * Run `npm run verify` to confirm Jekyll builds cleanly and `html-proofer` passes (note: drafts are excluded from default builds unless verified with `cd docs && bundle exec jekyll build --drafts`).
5. **Optional review**: Offer to run the `editorial-reviewer` subagent on the draft for spelling, tone, and citation checks.
