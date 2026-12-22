---
name: docs-with-change
status: draft
checked_by: []
superseded_by: null
---

# docs-with-change

Every change a user can observe includes the documentation update for the behaviour it touches.

## Why

A page that describes behaviour a tool no longer has misleads the people who follow it. Once the tool disagrees with one
page, they stop trusting the others too.

An update left for later tends not to happen, because whoever knew what changed has gone on to the next thing. The page
that is now wrong is often one they would not think to open: a command table three files away, a guide somebody else
wrote, a snippet in a quickstart. When the update is in the same change, a reviewer sees both while the reasoning is
still available.

## Examples

Good, one pull request:

```text
src/commands/lock.rs   the command
README.md              the command table a new reader scans
docs/tutorial.md       the task where somebody would reach for it
```

Bad, the same change with "docs to follow" in its description, or an issue filed to write them later:

```text
src/commands/lock.rs   the command
```

## Notes

Each repository decides which pages it keeps current, and names them where its contributors already look. A change
updates the ones that describe what it did.

Documentation in another repository is outside this convention, because one change cannot land in two repositories at
once. Update a separate website or handbook when the change is released.

The changelog records what changed, and [`changelog-per-change`](changelog-per-change.md) covers it.
[`agent-index`](agent-index.md) covers which files agents read, and this convention keeps those files current.

`checked_by` is empty: no tool checks this convention. Checking that a diff touched some documentation file would pass
too many wrong changes. One possible check is that every command in a tool's help output appears in the pages the
repository names.
