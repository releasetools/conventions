---
name: reserved-main-worktree
status: draft
checked_by: []
superseded_by: null
---

# reserved-main-worktree

Each writer works in its own linked worktree, and the main worktree stays clean on the default branch for syncing and
releases.

## Why

Agents editing the same worktree share its files and index. A branch switch changes the files beneath every process
using that directory, and staging can collect another agent's unfinished edits. Separate linked worktrees give each
writer its own files and index.

A release command run among unfinished changes can build or tag the wrong state. A clean main worktree gives the release
operator a copy of merged work whose exact commit can be verified before publication.

## Examples

Good, two agents start separate branches from the freshly fetched default branch. Each edits and runs its checks in its
own linked worktree. Neither switches branches or stages files in the main worktree.

Good, an agent prepares a release in a linked worktree and submits a pull request. After it merges, one release operator
fast-forwards the clean main worktree, verifies the release commit and publishes that commit.

Bad, an agent edits the main worktree and creates a branch only when it is ready to commit.

Bad, two agents share a linked worktree because they expect to edit different files.

## Notes

The main worktree is the first one that `git worktree list` reports, whatever its directory is called. The default
branch is the one the remote declares, whatever its name.

A release from a branch other than the default uses its own linked worktree, because the main worktree stays on the
default branch. CI can use an isolated checkout of the release commit.

The [worktrees guide](../guides/worktrees.md) gives the steps for starting a change, syncing the main worktree and
publishing from it. [`delete-on-merge`](delete-on-merge.md) covers branch cleanup.

`checked_by` is empty: no tool checks who uses a worktree or reserves the main one for releases.
