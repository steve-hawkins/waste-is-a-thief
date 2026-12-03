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

  // Only check on normal turn completion and never loop if already continuing.
  if (input.terminationReason !== "NO_TOOL_CALL" || input.continuationActive) {
    respond({ decision: "stop" });
    process.exit(0);
  }

  const repoRoot = path.resolve(
    input.workspacePaths?.[0] ?? input.cwd ?? process.cwd(),
  );

  // Skip if markdownlint is not installed yet.
  const lintBin = path.join(repoRoot, "node_modules", ".bin", "markdownlint");
  if (!fs.existsSync(lintBin)) {
    respond({ decision: "stop" });
    process.exit(0);
  }

  // Only run markdownlint when markdown files under docs/ are modified or untracked.
  let statusOut = "";
  try {
    statusOut = execFileSync(
      "git",
      ["status", "--porcelain", "--", "docs"],
      { cwd: repoRoot, encoding: "utf8", timeout: 5000 },
    );
  } catch {
    respond({ decision: "stop" });
    process.exit(0);
  }

  const hasModifiedDocsMd = statusOut
    .split("\n")
    .some((line) => line.trim() && line.trimEnd().endsWith(".md"));

  if (!hasModifiedDocsMd) {
    respond({ decision: "stop" });
    process.exit(0);
  }

  try {
    execFileSync("npm", ["run", "--silent", "lint:md"], {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 10000,
    });
    respond({ decision: "stop" });
  } catch (err) {
    const details = `${err.stdout ?? ""}\n${err.stderr ?? ""}`.trim();
    const truncated =
      details.length > 1500 ? `${details.slice(0, 1500)}\n... (truncated)` : details;
    respond({
      decision: "continue",
      reason: `markdownlint failed on modified docs/**/*.md files. Please fix these violations and re-run 'npm run lint:md':\n\n${truncated}`,
    });
  }
} catch {
  respond({ decision: "stop" });
}
