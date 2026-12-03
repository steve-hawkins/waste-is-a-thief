---
name: dependency-update
description: >-
  Use this skill when the user asks to update Ruby gems, npm packages, GitHub
  Actions, or Dev Container dependencies, or to review and test Dependabot
  updates in this repository.
---

# Update Dependencies Safely

This repository tracks four Dependabot ecosystems in `.github/dependabot.yml`: Bundler (`docs/`), npm (root), GitHub Actions, and Dev Containers.

## Steps

1. **Ruby / Jekyll gems (`docs/Gemfile` and `docs/Gemfile.lock`)**:
   * Run updates from inside `docs/`:
     ```bash
     (cd docs && bundle update --conservative)
     ```
   * Never commit `docs/.bundle/config` (CI enforces frozen lockfiles via `BUNDLE_FROZEN=true` in `scripts/verify_site.sh`).
   * Verify `docs/Gemfile` stays compatible with the Ruby version in `.github/workflows/jekyll.yml` and `.devcontainer/devcontainer.json`.
2. **Node / markdownlint (`package.json` and `package-lock.json`)**:
   * Update devDependencies and regenerate `package-lock.json` via `npm update` or `npm install --save-dev <pkg>@<ver>`.
   * Keep Node version aligned across `.github/workflows/lint.yml` and `.devcontainer/devcontainer.json`.
   * Run `npm audit` to check for security advisories.
3. **GitHub Actions (`.github/workflows/*.yml`)**:
   * Always pin every `uses:` reference to a full 40-character commit SHA followed by a `# vX.Y.Z` comment.
   * Preserve least-privilege `permissions` and `persist-credentials: false`.
4. **Dev Container (`.devcontainer/devcontainer.json`)**:
   * Keep image Ruby version and Node feature version aligned with CI workflows.
5. **Verify everything**:
   ```bash
   npm run lint:md
   npm run verify
   ```
   Review `git diff` to ensure lockfiles and SHA pins are clean before committing.
