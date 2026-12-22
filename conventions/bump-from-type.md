---
name: bump-from-type
status: active
checked_by:
  - https://github.com/releasetools/actions/tree/main/versions-guard
superseded_by: null
---

# bump-from-type

The types of the released changes decide between a minor and a patch; a person decides when to increment the major.

## Why

At release time, "is this a minor or a patch" is a question about a range of changes that nobody remembers one by one.
People answer it by the size of the diff, and they tend to pick whichever number makes the smaller claim.

The author of each change already answered a simpler question when they chose its type: is this a new ability, a fix, or
something no user can observe? A tool can work out the number from those answers.

## The types

| type                                                        | what it means                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------- |
| `feat`                                                      | a user can do something new                                   |
| `fix`                                                       | something that was wrong for a user is right                  |
| `perf`                                                      | the same result, materially faster or smaller                 |
| `deprecate`                                                 | something still works, and is announced for removal           |
| `remove`                                                    | something is gone, which is always breaking                   |
| `security`                                                  | a vulnerability is closed                                     |
| `refactor`, `test`, `docs`, `build`, `ci`, `chore`, `style` | an internal change: a user of the software sees no difference |

The last row holds the **internal types**. [FORMAT.md](../FORMAT.md#types) gives the increment and the changelog section
for each type.

A change marked breaking increments the minor, whatever its type. [`breaking-says-how`](breaking-says-how.md) covers
what else it owes its users.

A release increments by the largest increment in its range. One `feat` among forty `fix`es is a minor.

## Who decides the major

No tool derives the major. A release increments it when a person asks for that.

A renamed product, a protocol that old clients cannot speak and the end of a support line can each justify a major. A
commit subject shows none of them, so a person who knows what the release is for has to decide. The rule is the same
before and after `1.0.0`.

This has a cost. Above `1.0.0`, `^1.2.0` in a manifest resolves across a break, which Semantic Versioning promises it
will not do. The convention accepts that cost so that a major always marks a decision somebody made.

## Examples

Good, a range of `fix` and `docs` releases a patch, `0.2.0` to `0.2.1`:

```text
fix: refuse a base ref git cannot reach
docs: say which manifest kinds are read
```

Good, one `feat` in the range releases a minor, `0.2.0` to `0.3.0`:

```text
fix: refuse a base ref git cannot reach
feat(changelog-section): hand a version's section to the release
```

Good, a breaking change releases a minor, `0.2.0` to `0.3.0` and `1.2.0` to `1.3.0`:

```text
feat(cli)!: git::version_tag prints the tag with its v
```

Good, a person asks for a major, `1.7.3` to `2.0.0`:

```text
Tool:   The CLI is renamed and the old name is gone. Release this as 2.0.0?
Person: Yes, release 2.0.0.
```

Bad, a tool that releases `2.0.0` because it found a `!` in the range.

## Notes

A release that contains only internal types increments the patch, and still gets a version and a changelog entry. An
entry such as "Neither action changed" tells people why the release exists.
