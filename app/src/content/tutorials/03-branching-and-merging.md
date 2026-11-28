---
title: Branching and merging
description: Create branches, switch between them, and merge them back. This is the building block of every Git workflow.
seoTitle: "Git Branching and Merging Tutorial"
seoDescription: "Learn to create, switch and merge Git branches, understand fast-forward vs --no-ff merges, and resolve merge conflicts step by step."
level: beginner
order: 3
minutes: 12
published: 2026-11-28
updated: 2026-11-28
---

A **branch** is just a movable pointer to a commit. Creating one is instant and costs almost nothing. That's why every Git workflow, including Gitflow, is built on branches.

## Create and switch

```bash
git switch -c feature/greeting   # create + switch (older Git: git checkout -b)
git branch                        # list branches; * marks the current one
```

Make a commit on the new branch:

```bash
echo "Hello!" > greeting.txt
git add greeting.txt
git commit -m "Add greeting"
```

Switch back. `greeting.txt` disappears because `main` doesn't have it yet:

```bash
git switch main
```

## Merge

```bash
git merge feature/greeting
```

If `main` hasn't moved since you branched, Git does a **fast-forward**: it simply slides the `main` pointer forward. No merge commit is created.

To *always* record a merge commit (Gitflow does this, so a feature's history stays grouped):

```bash
git merge --no-ff feature/greeting
```

## Merge conflicts

If both branches changed the same lines, Git stops and marks the file:

```text
<<<<<<< HEAD
Hello from main
=======
Hello from the feature
>>>>>>> feature/greeting
```

To resolve it:

1. Edit the file to the version you want and delete the markers.
2. `git add <file>`
3. `git commit` (or `git merge --continue`)

Changed your mind? `git merge --abort` puts everything back as it was.

## Clean up

```bash
git branch -d feature/greeting    # deletes only if merged
```

## Next

You now know everything Gitflow is built from. See [the Gitflow workflow, step by step](/tutorials/04-gitflow-step-by-step/).
