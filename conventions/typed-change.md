---
name: typed-change
status: draft
checked_by: []
superseded_by: null
---

# typed-change

Every change declares what kind of change it is, in its subject line, using
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

## Why

A release note says what changed. The type says what kind of change it was. Two things depend on the type: which part of
the version increments, and which section of the changelog the note belongs under.

A diff does not show the kind. A rename is a fix or a break depending on whether anybody called the old name. The author
knows, in one word, at the moment they write the subject.

Conventional Commits is a specification somebody else maintains, with tooling that already exists.

## Examples

Good, the type comes first:

```text
feat(versions-guard): read a version out of Cargo.toml
fix: refuse a base ref git cannot reach
security: stop following a symlink out of the repository
```

Good, a scope names the project in a repository that holds several:

```text
feat(mutex): take a lock for a whole workflow run
```

Bad, subjects with no type:

```text
Update versions-guard
Various fixes
```

## Notes

[`bump-from-type`](bump-from-type.md) says what each type means. FORMAT.md has the
[exact grammar](../FORMAT.md#the-subject), including the scope and the `!` marker, and the
[version increment and changelog section](../FORMAT.md#types) for each type.

The scope is optional in a repository that releases as one thing. Where projects version independently, the scope names
the project and routes the release note to its changelog.

A squash merge makes the pull request title the commit subject, so the type is declared once, in the place a reviewer
already reads.
