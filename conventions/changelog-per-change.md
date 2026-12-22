---
name: changelog-per-change
status: active
checked_by:
  - https://github.com/releasetools/actions/tree/main/changelog-guard
superseded_by: null
---

# changelog-per-change

Every change a user can observe includes its own changelog entry.

## Why

An entry written at release time comes from whoever cut the release, working from a diff of something they may not have
written. The result restates the diff: "fixed worktree handling" does not tell a user whether the bug was theirs.

The author of the change still knows why it was made and which obvious approach was rejected. No later reader can
recover that from the patch.

Entries written per change also keep a release short. Twenty changes batched into one version are twenty entries to
reconstruct in an afternoon, and the ones that get dropped are the ones that were hard to describe.

## Examples

Good, in the pull request that makes the change:

```markdown
## 0.4.2 - 2026-09-19

### Fixed

Removing a worktree no longer deletes ignored files. It used to remove them at exit 0 and without a word, so a `.env`
beside the checkout was gone with it.
```

Bad, the same change described by somebody reading it back later:

```markdown
### Fixed

Fixed worktree handling.
```

Bad, a comparison link and no entry:

```text
Compare: v0.4.1...v0.4.2
```

## Notes

The entry goes in the section for the version that the change claims. A change a user can observe increments the
version, so `changelog-guard` looks for a section that names the version the manifest declares.

A project that keeps no changelog owes no entry. `.releasetools.yaml` declares which projects keep one.

An internal change writes no entry, by the same test that the [`release-note` block](note-or-none.md) applies. The block
is what one change declares about itself, and the changelog collects the changes of a whole project.

[FORMAT.md](../FORMAT.md#the-changelog) gives the shape and order of the sections. The
[release notes guide](../guides/release-notes.md) says what makes a good entry.
