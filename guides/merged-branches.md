# Checking whether a branch has merged

Use these checks before deleting a branch, as [`delete-on-merge`](../conventions/delete-on-merge.md) asks. A squash
merge leaves the branch's commits out of the default branch, so ancestry alone cannot answer. The commands assume a
remote named `origin` and a default branch named `main`.

## Did the change land?

Fetch first. Then run these checks in order, cheapest first, and stop at the first that says yes.

1. Ask the forge. A merged pull request for the branch means yes.

   ```shell
   gh pr list --state all --head <branch>
   ```

2. Check whether the commits are in the default branch, for a merge that kept them. Exit status 0 means yes.

   ```shell
   git merge-base --is-ancestor <branch> origin/main
   ```

3. Check whether the content is in the default branch, for a merge that squashed. Replay the branch's tree as one commit
   on the merge base, and ask whether that patch is upstream. `-` means yes and `+` means no.

   ```shell
   base=$(git merge-base origin/main <branch>)
   synthetic=$(git commit-tree "$(git rev-parse '<branch>^{tree}')" -p "$base" -m _)
   git cherry origin/main "$synthetic"
   ```

The third check compares patch ids, so it still works after the default branch moves on. Nothing references the
synthetic commit, and `git gc` eventually collects it.

If every check says no, the branch holds work that never merged. Keep it.

## Does the branch hold anything else?

A merged pull request covers only the commits that were pushed. Count the ones that never left the clone:

```shell
git rev-list --count '<branch>@{upstream}..<branch>'
```

If the branch has no upstream, count the commits that no remote has:

```shell
git rev-list --count <branch> --not --remotes
```

If the count is above 0, look at those commits before you delete the branch.
