# Waste is a Thief — Agent Guidelines

**Waste is a Thief** (`wiat.io`) is Steve Hawkins' personal Jekyll blog focused on sustainable software engineering and decarbonisation of energy, deployed to GitHub Pages.

## Repository Layout

* `docs/`: Jekyll site source (`_config.yml`, `Gemfile`, `_posts/`, `_drafts/`, `_includes/`, `assets/`).
* `package.json` & `.markdownlint.json`: Root Node tooling (`markdownlint-cli`) and convenience npm scripts.
* `scripts/`: Setup and verification scripts (`devcontainer-setup.sh`, `verify_site.sh`).
* `.github/workflows/`: CI for markdown linting (`lint.yml`) and GitHub Pages builds (`jekyll.yml`).
* `.devcontainer/`: Jekyll + Node + `agy` CLI Dev Container configuration.
* `.agents/`: Project skills (`.agents/skills/`), custom subagents (`.agents/agents/`), and lifecycle hooks (`.agents/hooks.json`).

## Required Verification

Always verify changes before completing a task:

```bash
npm run lint:md
npm run verify
```

* `npm run lint:md` runs `markdownlint 'docs/**/*.md'` using `.markdownlint.json`.
* `npm run verify` runs `bash ./scripts/verify_site.sh` (Bundler check, `jekyll build`, and `htmlproofer ./_site --disable-external --enforce-https`).
* For local live previews, run `npm run serve` (serves `docs/` with `--drafts --baseurl=''` on port 4000).

## Hard Rules

* **Never edit generated or vendored output**: Do not manually modify `docs/_site/`, `docs/.jekyll-cache/`, `docs/.bundle/`, or `node_modules/`.
* **Keep lockfiles clean**: Never mutate `docs/.bundle/config` to enforce frozen installs; CI uses `BUNDLE_FROZEN=true` via `scripts/verify_site.sh`.
* **Security & CI hygiene**:
  * Pin all GitHub Actions in `.github/workflows/` to full commit SHAs with version comments (e.g., `# v7.0.1`).
  * Keep least-privilege `permissions` blocks in workflows (`persist-credentials: false` on checkout).
  * Prefer self-hosted or privacy-respecting embeds (e.g., `docs/_includes/youtube.html` using `youtube-nocookie.com`, self-hosted `docs/assets/js/b.min.js`, and `strict-origin-when-cross-origin` referrer policy).
* **Sustainability first**: Avoid adding unnecessary JavaScript, third-party trackers, or uncompressed assets that degrade the site's ~0.02 gCO2e per-visit footprint.

## Workspace Skills & Subagents

* **Skills** (`.agents/skills/`): `new-post`, `verify-site`, `sustainability-audit`, `dependency-update`.
* **Subagents** (`.agents/agents/`): `editorial-reviewer` (read-only prose/style review), `site-verifier` (fast lint/build verification), `security-ci-auditor` (read-only CI/supply-chain audit).
