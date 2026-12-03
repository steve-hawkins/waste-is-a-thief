#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
SITE_DIR="$REPO_ROOT/docs/_site"

if [[ ! -d "$SITE_DIR" ]]; then
  echo "Error: $SITE_DIR does not exist. Run 'npm run verify' first." >&2
  exit 1
fi

echo "=== Waste is a Thief: Built Site Weight Audit ==="
echo
echo "Total built site size:"
du -sh "$SITE_DIR"
echo

echo "Top 15 largest files in docs/_site/:"
find "$SITE_DIR" -type f -printf "%s\t%P\n" | sort -rn | head -n 15 | awk -F'\t' '
  {
    kb = $1 / 1024;
    flag = ($1 > 307200) ? " [LARGE >300KB]" : ($1 > 153600 ? " [WARN >150KB]" : "");
    printf "  %7.1f KB  %s%s\n", kb, $2, flag;
  }
'
echo

echo "Asset filenames containing spaces:"
SPACED_FILES="$(find "$SITE_DIR/assets" -type f -name '* *' -printf '  %P\n' 2>/dev/null || true)"
if [[ -n "$SPACED_FILES" ]]; then
  echo "$SPACED_FILES"
else
  echo "  None"
fi
echo

echo "External script/iframe origins in generated HTML:"
SCRIPT_IFRAME_REFS="$(grep -RhoE '<(script|iframe)[^>]+src="https?://[^"]+"' "$SITE_DIR" --include='*.html' | sort -u || true)"
if [[ -n "$SCRIPT_IFRAME_REFS" ]]; then
  echo "$SCRIPT_IFRAME_REFS" | sed 's/^/  /'
else
  echo "  None"
fi
echo

echo "Iframes missing loading=\"lazy\":"
NON_LAZY_IFRAMES="$(grep -RnoE '<iframe[^>]*>' "$SITE_DIR" --include='*.html' | grep -v 'loading="lazy"' || true)"
if [[ -n "$NON_LAZY_IFRAMES" ]]; then
  echo "$NON_LAZY_IFRAMES" | sed 's/^/  /'
else
  echo "  None"
fi
echo

echo "Audit complete."
