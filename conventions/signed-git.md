---
name: signed-git
status: draft
checked_by: []
superseded_by: null
---

# signed-git

Every commit and every tag is signed, including the commits that a rebase or a merge creates.

## Why

A commit's author field alone proves nothing about who created it. A signature binds the commit to a signing key.

A tag is a separate object with its own signature. Signing the commit it points to does not authenticate the tag's name
or message.

## Examples

Good, Git signs with the key its configuration selects. With that key already configured, these settings enable signing:

```shell
git config commit.gpgSign true
git config tag.gpgSign true
```

Good, a signed release tag, with both signatures checked:

```shell
git tag -s v1.2.3 -m "Release 1.2.3"
git verify-commit v1.2.3^{commit}
git verify-tag v1.2.3
```

Bad, each of these:

- Unsigned branch commits, even if the eventual squash commit is signed.
- An unsigned tag pointing at a signed commit.
- Signing disabled to get an amend or a rebase past a signing failure.

## Notes

Signing covers automated commits too. No workflow hardcodes a personal key.

[GitHub signs squash merges with its web-flow key][github-signing], and that signature satisfies this convention. The
contributor stays the author, and GitHub is the committer.

GitHub's **Rebase and merge** button creates unsigned commits, so it does not satisfy the convention. To keep individual
commits, rebase locally with [`git rebase --gpg-sign`][git-rebase] and merge those commits unchanged.
[`merge-by-pull-request`](merge-by-pull-request.md) covers the merge itself.

All tags are signed annotated tags, including floating tags. [FORMAT.md](../FORMAT.md#versions-and-tags) says how tags
are named and which can move.

`Signed-off-by` is a trailer, not a cryptographic signature.

`checked_by` is empty: no tool checks this convention. `git verify-commit` and `git verify-tag` check one commit or one
tag.

[github-signing]:
  https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification
[git-rebase]: https://git-scm.com/docs/git-rebase
