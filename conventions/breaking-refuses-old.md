---
name: breaking-refuses-old
status: draft
checked_by: []
superseded_by: null
---

# breaking-refuses-old

When you drop support for a command, flag, setting or file format, your tool rejects the old input and points users to
the upgrade file for that change.

## Why

Six months after you rename `acme put` to `acme store`, a CI job fails. The person fixing the build sees
`unknown command: put`. Which command should they use now? Which other scripts will fail?

Keeping `put` as an alias hides the rename from everyone who still uses it. You have to maintain both names, and the
next person to copy the script picks up the old one.

## Examples

### Rename a command

You remove `put` in `acme` 2.0.0. The command parser still recognizes `put` so it can print a useful error and exit
before it reads from stdin.

```text
acme: Version 2.0.0 removed 'acme put'. Use 'acme store' instead.
See .releasetools/mind-the-diff/2.0.0.md in the acme repository.
```

Even if the CI job runs 2.3.0, the error points to 2.0.0. That release's [upgrade file](mind-the-diff.md) shows how to
find and update the other scripts that call `acme put`.

To help users update those scripts, include a
[prompt they can paste into a coding agent](mind-the-diff.md#help-users-fix-an-upgrade-failure).

To test the old command, run `acme put` with a sample value. Check that the command exits with an error and prints the
path to the upgrade file. Verify that it stored nothing.

### Remove a setting

You remove the `sort` setting. Now `acme` always lists builds in alphabetical order.

- The config reader can ignore `sort: name` because deleting that line changes nothing.
- It rejects `sort: newest` and points to the upgrade file. Otherwise, a script that deploys the first build in the list
  could deploy the wrong one.

If you change what a setting means, give it a new name so your config reader can flag the old one.

### Retire a file format

A user runs `acme check team.store`. The reader rejects the old format and points to the upgrade file. If `check`
quietly converted `team.store`, teammates running the older version might no longer be able to open it.

For files users can't safely edit by hand, the upgrade instructions name a separate conversion command and the
[exact release](immutable-tag.md) that provides it. Later releases can drop that command.

Give the file a format version from the start. Even the first release can then reject a newer format it doesn't
recognize.

## Notes

If only the output changes, the command is still valid. A [notice](mind-the-diff.md#flag-a-change-that-needs-review)
tells users which scripts to review.

You can remove support in one release. To warn users earlier, use the `deprecate` change type.

Use this convention when users can update all their scripts together. If another team reads the same files or runs a
service on a different release schedule, keep the versions compatible until that team can upgrade. Name the other
readers under `Ask first` in the upgrade file.

[FORMAT.md](../FORMAT.md#upgrade-files) gives the rules for rejecting old input.
