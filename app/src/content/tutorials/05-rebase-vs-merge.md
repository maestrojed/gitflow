---
title: Rebase vs merge
description: Two ways to combine work. What each does to history, when to use which, and the one rule you must never break.
seoTitle: "Git Rebase vs Merge: Differences and When to Use Each"
seoDescription: "Git rebase vs merge explained: what each does to your history, when to use which, interactive rebase, and the golden rule of never rebasing shared commits."
level: intermediate
order: 5
minutes: 12
published: 2026-11-28
updated: 2026-11-28
---

Both `git merge` and `git rebase` take changes from one branch and integrate them into another. They differ in **what history looks like afterward**.

## Merge: keep history as it happened

```bash
git switch feature/search
git merge main
```

This creates a merge commit that ties the two lines of history together. It's honest and safe, but frequent "Merge branch 'main' into …" commits can clutter the log.

## Rebase: replay your commits on top

```bash
git switch feature/search
git rebase main
```

Git sets your commits aside, moves the branch to the tip of `main`, and replays them one by one. The result is a straight line, as if you'd started your work today.

**The catch:** the replayed commits are *new* commits with new hashes.

## The golden rule

> **Never rebase commits that other people already have.**

If you've pushed a branch that others pulled, rebasing it rewrites history underneath them. For your *own* feature branch it's fine. You'll then need to force-push, and you should do it safely:

```bash
git push --force-with-lease
```

`--force-with-lease` refuses to overwrite the remote if someone else pushed in the meantime.

## Interactive rebase: tidy before you share

```bash
git rebase -i main
```

You get an editor listing your commits. Change `pick` to:

- `squash` / `fixup`: fold a commit into the one above
- `reword`: edit the message
- `drop`: remove it
- or reorder the lines

## Which should you use?

| Situation | Use |
| --- | --- |
| Updating *your* feature branch with the latest `main` | `rebase` |
| Cleaning up commits before opening a PR | `rebase -i` |
| Integrating a finished feature into a shared branch | `merge` (often `--no-ff`) or a squash-merge PR |
| Anything already pushed and shared | `merge` |

Gitflow traditionally uses `merge --no-ff` for features, releases and hotfixes. Many teams also rebase feature branches locally before merging.
