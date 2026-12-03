---
name: sustainability-audit
description: >-
  Use this skill when the user asks to audit page weight, asset size, carbon
  footprint, third-party scripts, or web sustainability of the built Jekyll
  site in docs/_site/.
---

# Site Sustainability & Page-Weight Audit

*Waste is a Thief* targets a minimal carbon footprint (~0.02 gCO2e per visit). Use this skill to detect asset bloat, uncompressed media, or unnecessary third-party requests before publishing.

## Steps

1. **Build the site**:
   ```bash
   npm run verify
   ```
2. **Run the built-site weight and request audit script**:
   Execute [check_weights.sh](./scripts/check_weights.sh):
   ```bash
   bash ./.agents/skills/sustainability-audit/scripts/check_weights.sh
   ```
3. **Review the report** for:
   * Total size of `docs/_site/` and largest individual assets (flag images over 150 KB or any asset over 300 KB).
   * Image files using uncompressed formats or filenames containing spaces.
   * External `<script>`, `<iframe>`, or `<link>` references added to built HTML pages (verify YouTube uses `youtube-nocookie.com` with `loading="lazy"` and the carbon badge remains self-hosted at `/assets/js/b.min.js`).
   * Images in built posts missing `alt` attributes or lazy loading where appropriate.
4. **Summarise actionable improvements** with exact file paths, byte sizes, and concrete reduction suggestions.
