# Dev Container

This dev container uses the official Jekyll dev container image with Node.js, Bundler, `markdownlint-cli`, and the Antigravity CLI (`agy`).

## Usage

1. Open this repository in a Dev Container or GitHub Codespace.
2. Container setup runs `scripts/devcontainer-setup.sh`, which installs `agy`, Node dependencies (`npm ci`), and Ruby gems (`docs/Gemfile`).
3. Common local commands (run from the repository root):

```bash
# Preview the site locally (port 4000 is forwarded automatically)
npm run serve

# Lint markdown under docs/
npm run lint:md

# Build the Jekyll site and verify links with html-proofer
npm run verify

# Start Antigravity CLI
agy
```

## Notes for `agy` CLI in Containers

* **Authentication**: On first launch in a remote container or Codespace, `agy` prints an authorization URL you can open in your local browser.
* **Terminal sandboxing**: `agy`'s default Linux namespace sandbox can fail inside restricted Docker/Codespaces containers (`operation not permitted` when unprivileged user namespaces are blocked). Because the dev container itself already isolates the workspace from your host machine, you can adjust `agy` permissions/sandbox settings in `~/.gemini/antigravity-cli/settings.json` if needed, or run with container capabilities that permit user namespaces locally.
