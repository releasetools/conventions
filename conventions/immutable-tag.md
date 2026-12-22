---
name: immutable-tag
status: draft
checked_by: []
superseded_by: null
---

# immutable-tag

An exact version tag names one commit for good: once `v1.2.3` is published, the next release is `v1.2.4`, never `v1.2.3`
again.

## Why

Whoever pinned `v1.2.3` pinned what it named when they looked. A workflow's `uses: owner/action@v1.2.3`, a lockfile, a
`go.sum` and a Homebrew checksum all keep the old content or its hash. Moving the tag either changes what they run
without warning or breaks the checksum they recorded. Two machines that both say 1.2.3 can then differ, and the version
does not show it.

A broken release is cheaper to supersede than to replace: 1.2.4 says what 1.2.3 got wrong, and its changelog section
names it.

## Examples

Good, after a broken `v1.2.3`:

```text
v1.2.3  4c1e0aa  release: v1.2.3
v1.2.4  9b7d21f  release: v1.2.4     # supersedes 1.2.3, and its changelog says why
```

Bad, the same tag on two commits:

```text
v1.2.3  4c1e0aa  release: v1.2.3
v1.2.3  9b7d21f  release: v1.2.3     # the same name, now on different content
```

Good, a repository that moves tags and declares it:

```yaml
conventions:
  except:
    - immutable-tag
```

## Notes

A repository may want to move a tag when publication failed halfway and nobody could have installed the release.
Excepting this convention says so, and `.releasetools.yaml` then shows others which repositories' tags can move.
[FORMAT.md](../FORMAT.md#configuration) says when a workflow may replace a tag.

A floating major such as `v1` is not an exact version tag. It moves on every release, as
[FORMAT.md](../FORMAT.md#versions-and-tags) describes, whether or not this convention applies.

Excepting this convention does not make a registry accept the same version twice. npm refuses to publish a version it
already holds, so a repository that moves its tag still publishes the npm package once.
