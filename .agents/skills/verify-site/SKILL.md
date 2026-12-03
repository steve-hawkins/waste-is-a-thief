---
name: verify-site
description: >-
  Use this skill when the user asks to verify, lint, build, test, or check
  links across the Jekyll site, or after making changes to docs/, layouts,
  includes, or dependencies.
---

# Verify the Jekyll Site

Run deterministic lint, build, and HTML link verification matching GitHub Actions CI.

## Steps

1. **Run Markdown linting**:
   ```bash
   npm run lint:md
   ```
   Fix any violations reported under `docs/**/*.md` (config is in `.markdownlint.json`).
2. **Run the full site build and internal link check**:
   ```bash
   npm run verify
   ```
   This executes `bash ./scripts/verify_site.sh`, which checks Ruby gems, builds the site into `docs/_site/`, and runs `htmlproofer ./_site --disable-external --enforce-https`.
3. **Optional production/baseurl check** (when testing GitHub Pages deployment parity):
   ```bash
   JEKYLL_ENV=production bash ./scripts/verify_site.sh --baseurl ""
   ```
4. **Optional external link audit** (only when explicitly requested or reviewing outbound links in a post, since it requires network access):
   ```bash
   (cd docs && bundle exec htmlproofer ./_site --enforce-https --ignore-status-codes 403,429)
   ```
5. **Inspect output**: Confirm `docs/_site/` built cleanly with zero broken internal links, no `AGENTS.md` leaked into `docs/_site/`, and no unintended changes to `docs/Gemfile.lock` or `docs/.bundle/`.
