---
name: traceable-tag
status: draft
checked_by: []
superseded_by: null
---

# traceable-tag

Every version tag names the commit its release was cut from, or a built commit whose `Source-Commit` trailer names that
commit.

## Why

Release tools need to know where on the release branch a release happened. Release notes count the changes since then, a
version guard judges the next version against it, and a release tool checks that it published the commit it verified.
When the tag names a commit on the branch, Git's history gives the answer.

A GitHub Action whose `dist/` is never committed to `main` tags a built commit on `release/v1` instead, and `main` never
contains it. `git describe` on `main` then skips every such release and returns an older tag, or none. Preparing mutex
1.5.1 counted 82 changes from `v1.1.0` when 12 were new.

Only the workflow that built the tree knows which commit it built from, so it records that commit in the trailer.

## Examples

Good, a tag on the release commit:

```text
v0.4.5  b2e0f55  chore(release): 0.4.5 (#68)        on main
```

Good, a tag on a built commit:

```text
v1.5.1  937b569  release: v1.5.1                    on release/v1

        Source-Commit: <https://github.com/releasetools/mutex/commit/ae79f366154fb069916f67e29502029c749977db>
```

Bad, a built commit that does not say where it came from:

```text
v2.0.0  4c1e0aa  release: v2.0.0                    on release/v2
```

## Notes

This convention holds whatever starts a release. Under `release.trigger: tag`, somebody pushes the tag on the release
commit itself. Under `dispatch`, the publish workflow creates the tag, on the release commit or on a built one that
carries the trailer. [FORMAT.md](../FORMAT.md#configuration) says which, and what each refuses.

A floating major is not a release, so it may name a built commit while the exact tags name release commits:
releasetools/cli tags `v0.4.5` on `main` and moves `v0` to the built tree on `release/v0`.

A `Workflow-Commit` trailer names the commit that the publishing workflow ran on.
[FORMAT.md](../FORMAT.md#versions-and-tags) says when a tool may read it in place of `Source-Commit`.
