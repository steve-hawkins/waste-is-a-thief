#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function respond(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

try {
  const raw = fs.readFileSync(0, "utf8").trim();
  const input = raw ? JSON.parse(raw) : {};
  const repoRoot = path.resolve(
    input.workspacePaths?.[0] ?? input.cwd ?? process.cwd(),
  );

  const missing = [];

  if (!fs.existsSync(path.join(repoRoot, "node_modules", ".bin", "markdownlint"))) {
    missing.push("npm dependencies (markdownlint-cli)");
  }

  try {
    execFileSync("bundle", ["check"], {
      cwd: path.join(repoRoot, "docs"),
      stdio: "ignore",
      timeout: 5000,
    });
  } catch {
    missing.push("Ruby gems in docs/");
  }

  if (missing.length === 0) {
    respond({});
    process.exit(0);
  }

  respond({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: `Workspace setup notice: missing ${missing.join(" and ")}. Run 'bash ./scripts/devcontainer-setup.sh' (or 'npm ci' and 'cd docs && bundle install') before running verification commands.`,
        },
      },
    ],
  });
} catch {
  respond({});
}
