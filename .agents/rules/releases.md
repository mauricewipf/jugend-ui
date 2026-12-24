---
trigger: model_decision
description: Checklist for version bumps, tagging, and publishing releases in jugend-ui. Apply whenever bumping versions or releasing a new version.
---

# Release & Version Bump Checklist (`jugend-ui`)

When bumping the version or cutting a release for `jugend-ui`, always complete **all** steps below:

1. **Bump version:** Update `"version"` in `package.json` and update any pinned `@vX.Y.Z` jsDelivr CDN snippets (e.g., in `app/page.tsx`).
2. **Rebuild & verify:** Run `bun run build:standalone && bun run lint && bunx tsc --noEmit` (ensure `dist/` is freshly built and committed for jsDelivr).
3. **Commit & tag:** Commit changes, create an annotated git tag `vX.Y.Z`, and push both branch and tags (`git push origin main --tags`).
4. **Create GitHub Release:** Always publish a matching GitHub Release via `gh release create vX.Y.Z --title "vX.Y.Z — <summary>" --notes "<release notes>"` so `https://github.com/mauricewipf/jugend-ui/releases` stays up to date (pushing a git tag alone is not enough).
