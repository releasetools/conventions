# Working in worktrees

How to work in a repository that follows [`reserved-main-worktree`](../conventions/reserved-main-worktree.md). The
commands assume a remote named `origin` and a default branch named `main`.

## Start a change

If the task already has its own linked worktree, continue there.

1. Fetch the default branch. If the fetch fails, report it and stop: cached refs do not show that the base is current.

   ```shell
   git fetch origin
   ```

2. Create a linked worktree on a new branch from the fetched tip. If this fails, report it and stop before editing.

   ```shell
   git worktree add -b <branch> <path> origin/main
   ```

3. Install dependencies, edit and run tests in that worktree.

[git-worktrees](https://github.com/MihaiBojin/worktrees) does the first two steps with `gw add <branch>`, and its other
commands handle status and removal.

Linked worktrees share the repository's refs. Leave other writers' branches and worktrees alone.

## Update a pushed branch

After a rebase, push with a lease, so that the push fails if the remote branch holds commits you have not fetched:

```shell
git push --force-with-lease
```

## Sync the main worktree

Sync when a task starts and after each merge. One agent or person at a time owns the main worktree.

1. Check that the main worktree is clean and on the default branch. If it holds uncommitted files or local commits,
   report them and stop. Do not stash, reset or discard them.

   ```shell
   git status --short --branch
   ```

2. Fast-forward it to the fetched tip. If the fetch fails, report it and stop.

   ```shell
   git fetch origin
   git merge --ff-only origin/main
   ```

## Release

1. Prepare the version and the changelog in a linked worktree. Branch from the fetched tip of
   [`release.branch`](../FORMAT.md#configuration), which defaults to the default branch.
2. Submit a pull request and wait for it to merge.
3. Take ownership of the main worktree, and keep it until publication ends, so that no other task moves the checkout
   while you verify it.
4. Sync the main worktree. For a release branch other than the default, use a separate linked worktree instead.
5. Verify the version and the required checks on the exact merged commit. If the branch has advanced, either verify the
   new tip or release the earlier verified commit explicitly.
6. Build any artifacts from that commit, with the output outside the main worktree.
7. Publish that commit, as [release tagging](../FORMAT.md#release-tagging) describes.

To fix a problem, start again in a linked worktree with another pull request.
