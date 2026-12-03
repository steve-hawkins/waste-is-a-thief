# Waste is a Thief

Personal blog ([wiat.io](https://wiat.io/)) sharing findings and thoughts on sustainable software engineering, low-impact software products, and the transition to green energy.

Built with [Jekyll](https://jekyllrb.com/) (Minima theme) and deployed to [GitHub Pages](https://pages.github.com/), with a focus on keeping page weight and per-visit carbon footprint minimal.

## Repository Structure

- `docs/`: Jekyll site source (`_config.yml`, `Gemfile`, `_posts/`, `_drafts/`, `_includes/`, `assets/`, pages)
- `scripts/`: Dev container bootstrap (`devcontainer-setup.sh`) and site build/link verification (`verify_site.sh`)
- `.devcontainer/`: Dev Container / GitHub Codespaces configuration (Ruby 3.4, Node.js 26, VS Code extensions, and `agy` CLI)
- `.github/`: GitHub Actions CI/CD workflows (`lint.yml`, `jekyll.yml`) and Dependabot configuration (`dependabot.yml`)
- `.agents/` & `AGENTS.md`: Agent instructions, reusable skills, custom subagents, and lifecycle hooks
- `package.json` & `.markdownlint.json`: Root npm convenience scripts and Markdown lint configuration

## Local Development

### Dev Container / GitHub Codespaces (Recommended)

This repository includes a [Dev Container](.devcontainer/devcontainer.json) and works out of the box with [GitHub Codespaces](https://github.com/features/codespaces).

Opening the container automatically runs `scripts/devcontainer-setup.sh` to install npm packages (`npm ci`), Ruby gems (`docs/Gemfile`), and the Antigravity CLI (`agy`), and forwards port `4000`. See [.devcontainer/README.md](.devcontainer/README.md) for container-specific notes.

### Manual Setup

If running outside the dev container, ensure Ruby 3.4 (with Bundler) and Node.js 26 are installed, then run:

```bash
npm ci
cd docs && bundle install
```

### Common Commands

Run these from the repository root:

```bash
# Serve the site locally with drafts at http://localhost:4000
npm run serve

# Lint Markdown files under docs/
npm run lint:md

# Build the Jekyll site and verify internal links & HTTPS with html-proofer
npm run verify
```

If you need specific Jekyll serve flags, run Bundler directly inside `docs/`:

- `bundle exec jekyll serve` — build and serve published posts only
- `bundle exec jekyll serve --drafts --baseurl=''` — include draft posts
- `bundle exec jekyll serve --future --baseurl=''` — include future-dated posts

## Writing Posts

Create a Markdown file in:

- `docs/_posts/YYYY-MM-DD-kebab-case-slug.md` for published posts
- `docs/_drafts/kebab-case-slug.md` for drafts

Start each post with YAML frontmatter:

```yaml
---
layout: post
title: "lowercase post title"
date: 2026-01-15
tags: green_software carbon
---
```

### Authoring Conventions

- **Style**: Write in British English and use lowercase titles and section headings (keeping proper nouns and acronyms capitalised).
- **Tags**: Reuse existing `snake_case` tags wherever possible; tags power the [tags](https://wiat.io/tags/) page.
- **YouTube embeds**: Use the privacy-enhanced, lazy-loaded include instead of raw `<iframe>` tags:
  `{% include youtube.html id="VIDEO_ID" title="Descriptive title" %}`
- **Internal post links**: Use Jekyll's `{% post_url YYYY-MM-DD-slug %}` tag so broken references fail at build time.
- **Images**: Store compressed, lightweight images under `docs/assets/` using lowercase kebab-case filenames without spaces and include descriptive alt text.

See [docs/AGENTS.md](docs/AGENTS.md) for the complete authoring checklist.

## CI/CD & Dependency Maintenance

- **Markdown Lint** ([.github/workflows/lint.yml](.github/workflows/lint.yml)): Runs `npm run lint:md` on pushes and pull requests targeting `main`.
- **Build & Deploy** ([.github/workflows/jekyll.yml](.github/workflows/jekyll.yml)): Runs `scripts/verify_site.sh` (`jekyll build` + `htmlproofer ./_site --disable-external --enforce-https`) and deploys `docs/_site/` to GitHub Pages on pushes to `main` (and via manual `workflow_dispatch`).
- **Dependabot** ([.github/dependabot.yml](.github/dependabot.yml)): Checks Dev Containers, GitHub Actions (pinned to full commit SHAs), Bundler (`docs/`), and npm weekly with a 7-day cooldown.

## Agentic Coding Support

The repository is configured for agent-assisted workflows:

- **Guidelines**: [AGENTS.md](AGENTS.md) (repository-wide rules) and [docs/AGENTS.md](docs/AGENTS.md) (blog content rules, excluded from Jekyll output).
- **Skills** (`.agents/skills/`): `new-post`, `verify-site`, `sustainability-audit`, and `dependency-update`.
- **Subagents** (`.agents/agents/`): `editorial-reviewer`, `site-verifier`, and `security-ci-auditor`.
- **Hooks** (`.agents/hooks.json`): Guards against editing generated/vendored directories, runs Markdown linting on stop, and performs session health checks.

## License

[MIT](LICENSE)
