---
name: tag-version-to-release
status: draft
checked_by: []
superseded_by: null
---

# tag-version-to-release

A maintainer starts a release by pushing its signed version tag on the release commit, and no workflow creates or moves
that tag.

## Why

A tag signed by whoever cut the release names that person. GitHub verifies it against a key on their account, and
`git verify-tag` checks it offline.

A workflow cannot make that tag. `GITHUB_TOKEN` and App tokens create tags through the API as lightweight refs with no
signature. A key held in CI signs as whoever registered it, so the signature no longer says who released.

A workflow that creates its own tag also needs a second way to start and more checks. It takes the version and the
commit as inputs. It has to refuse a branch that moved after the merge and a manifest that disagrees. A tag created with
`GITHUB_TOKEN` starts no other workflow, so this one also has to run every job that a tag push would have started. A
pushed tag carries the version and the commit in one name, and the workflow reads both from it.

## Examples

Good, the release tool tags the verified release commit and pushes it:

```shell
git tag -s v1.2.3 -m "Release v1.2.3" a14226b
git push origin v1.2.3
```

and the publish workflow starts on that push:

```yaml
on:
  push:
    tags: ['v[0-9]+.[0-9]+.[0-9]+']
```

Bad, a workflow that makes the tag it publishes:

```yaml
on:
  workflow_dispatch:
    inputs:
      version:
        required: true
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - env:
          VERSION: ${{ inputs.version }}
        run: gh api "repos/$GITHUB_REPOSITORY/git/refs" -f ref="refs/tags/v$VERSION" -f sha="$GITHUB_SHA"
```

## Notes

The release tool pushes the tag only after `checks` passes on the release commit, as
[FORMAT.md](../FORMAT.md#configuration) requires, so a failing build shows up before the version exists. If publication
itself fails, the version is used up, and [`immutable-tag`](immutable-tag.md) says what follows.

A workflow may tag a mirror. When it copies a release into another repository, it tags that repository with the version
it read from the pushed tag.

This convention covers exact version tags. A floating major such as `v1` moves on every release, as
[FORMAT.md](../FORMAT.md#versions-and-tags) describes.

A repository that sets `release.trigger: dispatch` excepts this convention, because its publish workflow creates the
tag. That suits a repository whose tag names a commit built at release time, such as a GitHub Action that does not
commit its `dist/`. [FORMAT.md](../FORMAT.md#configuration) has the rules for `dispatch`.
