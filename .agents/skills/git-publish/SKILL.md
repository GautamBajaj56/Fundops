---
name: git-publish
description: Stage all project changes, create a clear commit, and push to origin/main when the user sends the standalone command `git`.
---

# Git publish

When the user's message is exactly `git` (ignoring surrounding whitespace), stage all project changes, create a descriptive commit, and push the commit to `origin/main`.

1. Check the repository root, current branch, remote, and working tree. Continue only when the current branch is `main` and `origin` is configured. Do not switch branches or alter Git configuration.
2. Stage all changes with `git add .`, as requested. Inspect the staged file list and staged diff. If a likely credential, private key, or local secrets file is staged, stop before committing and tell the user which path needs attention. Do not print any secret values.
3. If there are no staged changes, report that there is nothing to commit and stop.
4. Write a concise commit message that accurately describes the staged changes. Prefer the repository's existing commit style; if none is clear, use an imperative summary such as `Build dashboard navigation shell`.
5. Commit the staged changes, then push with `git push origin main`. Do not amend, rebase, force-push, or discard changes. If commit or push fails, report the exact failure and stop rather than trying a risky workaround.
6. Report the commit hash, message, and push result.

Only treat the standalone `git` command as this workflow trigger. For other Git requests, follow the user's stated request instead.
