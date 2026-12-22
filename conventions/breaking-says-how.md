---
name: breaking-says-how
status: draft
checked_by: []
superseded_by: null
---

# breaking-says-how

A breaking change says what to do instead, in a `BREAKING CHANGE:` footer, and the release notes lead with that footer.

## Why

A version number cannot say what broke or what to type instead. The person who needs to know is in the middle of an
upgrade and their build has just failed.

Keep a Changelog has no slot for this. Its six types say what kind of change happened, and none of them carries the
migration. Conventional Commits has one: the `BREAKING CHANGE:` footer, whose value describes the break.

A tool can check that the footer is there and is not empty. Whether it helps is for a reviewer to judge.

## Examples

Good, the footer says what each caller has to do:

```text
feat(cli)!: git::version_tag prints the tag with its v

BREAKING CHANGE: git::version_tag now prints v1.2.3 where it printed
1.2.3, and git::latest_version prints 1.2.3 where it printed v1.2.3.
Callers stripping a leading v from version_tag can drop the strip;
callers adding one to latest_version now need it.
```

Bad, the break is announced and the reader is left to work it out:

```text
feat(cli)!: rename version helpers

BREAKING CHANGE: the version helpers changed.
```

Bad, a change marked breaking with no footer. The release notes have a break to announce and nothing to say about it.

## Notes

The footer belongs to the change. A release that gathers three breaking changes leads with three footers, in the order
the changes landed.

`remove` is always breaking, so it always carries a footer. The footer names what replaces the thing that is gone, or
says that nothing does.

When a break needs more than a paragraph, the footer says what to do in a sentence and the
[upgrade file](mind-the-diff.md) carries the procedure.

[FORMAT.md](../FORMAT.md#breaking-changes) says how a tool checks the footer and how release notes render it.
