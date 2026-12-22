---
name: merge-by-pull-request
status: draft
checked_by: []
superseded_by: null
---

# merge-by-pull-request

A change reaches the default branch through a pull request, merged as one squashed commit or as its own rebased commits.

## Why

A pull request records the change being reviewed. A commit pushed straight to the default branch has no such record, and
nobody had a chance to object before it landed.

A squash merge makes the accepted change one commit in the default branch's history. A rebase keeps the individual
commits when they are useful to read separately.

## Examples

Good, a pull request squash-merged on GitHub, with a commit body that describes the behaviour in plain language:

```text
Downloads retry when the server closes the connection. Retries stop after five attempts.
```

Good, a pull request whose commits are worth keeping. The author rebases them locally with signing enabled, and the
repository's permitted merge procedure fast-forwards the base branch to them.

Bad, a change committed directly to the default branch.

## Notes

Squash is the usual method. `release.merge` in [FORMAT.md](../FORMAT.md#configuration) declares the one that a release's
pull request uses.

A merge procedure for rebased commits respects the repository's branch protections. [`signed-git`](signed-git.md) says
which merges keep commits signed.

The [pull requests guide](../guides/pull-requests.md) covers how to shape and describe a change.

A repository that commits straight to its default branch excepts this convention and can still follow `signed-git`.

`checked_by` is empty: no tool checks this convention.
