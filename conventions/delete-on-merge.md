---
name: delete-on-merge
status: draft
checked_by: []
superseded_by: null
---

# delete-on-merge

A branch is deleted once its change has merged, judged by content because a squash merge leaves the branch's commits
behind.

## Why

A forge that squashes writes one new commit onto the default branch. The old branch stays on the forge and in every
clone that fetched it, and it looks like a branch whose work never landed. After a few months most of the branch list is
finished work, so nobody notices the one row that holds an unfinished change.

Git's own check does not help. `git branch --merged main` asks whether the branch tip is an ancestor of `main`, and
after a squash merge it is not. Once the remote branch is gone, `git branch -d` refuses the local one for the same
reason. Its warning is about work that shipped weeks ago, which teaches people to use `-D` without reading it.

## Examples

Good, the forge deletes the head branch when the change merges:

```shell
gh repo edit --delete-branch-on-merge
```

Good, a clone drops what the forge already dropped. `--prune` deletes the remote-tracking refs, which marks their local
branches `gone`:

```shell
git fetch --prune
git branch -vv
```

```text
  install-at-v1  937b33e [origin/install-at-v1: gone] docs: install the CLI at @1 rather than @latest
* main           445f764 [origin/main] feat: read the declaration, and stop where there is none (#25)
```

Bad, ancestry as the only test. After a squash merge, this does not list the merged branch:

```shell
git branch --merged main
```

## Notes

The [merged branches guide](../guides/merged-branches.md) gives the checks that show whether a branch's content landed
and whether the branch holds anything else.

Deleting the branch does not delete the change. A merged pull request keeps its commits and its diff, and a forge that
offers to restore the branch restores it from there.

This convention does not cover branches that are not a change: a release line that outlives its tag, `gh-pages`, or the
default branch.
