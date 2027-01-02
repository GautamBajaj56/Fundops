---
name: git
description: When the user sends the standalone command `git`, stage project changes, create an accurate commit, and push it to origin/main.
---

# Git

When the user's entire message is `git` after trimming whitespace, treat that command as explicit authorization to stage, commit, and push the current project changes to `origin/main`. Do not ask for another confirmation for those requested actions.

1. Confirm the repository root, current branch, `origin` remote, and working tree. Continue only on `main` with `origin` configured. Do not switch branches or change Git configuration.
2. Run `git add .`. Inspect the staged paths and staged diff before committing. If a likely credential, private key, or local secrets file is staged, stop and report only the path; never print secret contents.
3. If there are no staged changes, report that there is nothing to commit and stop.
4. Choose a concise, imperative commit message that accurately describes the staged changes. Prefer the repository's established style when it is clear.
5. Commit, then push with `git push origin main`. Never amend, rebase, force-push, or discard changes. Do not bypass a failing hook, verification gate, secret scan, or command-permission boundary. If a gate blocks the operation, report the exact gap and stop.
6. Report the commit hash, message, and push result.

Only the standalone `git` command triggers this workflow. For other Git requests, follow the user's stated request. This skill is separate from `$ship`, which has its own preflight and approval sequence.
