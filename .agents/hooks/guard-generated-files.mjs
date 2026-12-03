#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const BLOCKED_PREFIXES = [
  "docs/_site/",
  "docs/.jekyll-cache/",
  "docs/.bundle/",
  "node_modules/",
];

function respond(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (!raw) {
    respond({ decision: "ask" });
    process.exit(0);
  }

  const input = JSON.parse(raw);
  const args = input?.toolCall?.args ?? {};
  const target =
    args.Path ?? args.TargetFile ?? args.AbsolutePath ?? args.path ?? "";

  if (typeof target !== "string" || !target) {
    respond({ decision: "ask" });
    process.exit(0);
  }

  const repoRoot = path.resolve(
    input.workspacePaths?.[0] ?? input.cwd ?? process.cwd(),
  );
  const resolvedTarget = path.resolve(input.cwd ?? repoRoot, target);
  const rel = path
    .relative(repoRoot, resolvedTarget)
    .split(path.sep)
    .join("/");

  const isInsideRepo = rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);

  for (const prefix of BLOCKED_PREFIXES) {
    const dirName = prefix.slice(0, -1);
    if (rel === dirName || rel.startsWith(prefix)) {
      respond({
        decision: "deny",
        reason: `Blocked direct edit to generated/vendored path '${rel}'. Edit source files under docs/ or the repository root instead.`,
      });
      process.exit(0);
    }
  }

  respond({ decision: isInsideRepo ? "allow" : "ask" });
} catch {
  respond({ decision: "ask" });
}
