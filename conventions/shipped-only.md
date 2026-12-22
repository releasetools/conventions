---
name: shipped-only
status: draft
checked_by: []
superseded_by: null
---

# shipped-only

A fix for a bug that never reached a release takes an internal type, such as `chore`.

## Why

A bug introduced and fixed between two tags never reached anybody. Typed `fix`, the change increments the patch and
writes an entry under `### Fixed`, so the release announces a problem no user could have hit.

That entry makes the ones that matter to an upgrade harder to find. The extra version tells users that something changed
for them when nothing did.

To tell whether a bug shipped, find the newest tag reachable from the commit, which is the baseline that
[FORMAT.md](../FORMAT.md#judging-a-version) defines. If the code being fixed arrived after that tag, the bug never
shipped.

## Examples

Good, a regression in an unreleased feature, caught before the tag:

```text
chore: stop the new batch parser panicking on an empty body
```

Good, the same bug after 2.3.0 shipped it:

```text
fix: stop the batch parser panicking on an empty body
```

Bad, an unreleased regression typed as a fix. The release notes would announce a panic that no release had:

```text
fix: stop the new batch parser panicking on an empty body
```

## Notes

[`bump-from-type`](bump-from-type.md#the-types) lists the internal types. Any of them satisfies this convention.

An internal change declares `NONE` in its [`release-note` block](../FORMAT.md#the-block), and
[`note-or-none`](note-or-none.md) asks for that declaration.

A bug in a released pre-release did ship. Somebody was running `2.4.0-rc.1`, so its fix is a `fix`.

This convention does not apply before a repository's first tag. People can only be running the branch, so a fix to it is
a `fix`.
