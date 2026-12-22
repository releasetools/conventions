---
name: mind-the-diff
status: draft
checked_by:
  - https://github.com/releasetools/actions/tree/main/mind-the-diff-guard
superseded_by: null
---

# mind-the-diff

For every breaking release, the tool owner publishes a Markdown file that shows users how to find and fix what the
upgrade breaks in their projects.

## Why

You upgrade a CLI and a deployment script fails. The error tells you which command to use now. It cannot tell you which
other scripts still call the old one.

The maintainer knows what changed. You or your coding agent can check how the change affects your project. The same
instructions work before you upgrade, when you want to know what might break, and after, when you need a fix.

## Examples

### Help users fix an upgrade failure

Declare your project in `.releasetools.yaml` at the repository root. Projects follow `mind-the-diff` by default. If you
previously disabled it, remove `mind-the-diff` from [`conventions.except`](../FORMAT.md#configuration).

For example, the fictional CLI `acme` keeps its version in `package.json`.

```yaml
projects:
  - path: ./
    manifest: package.json
conventions:
  except: []
```

Suppose `acme` replaces `put` with `store` in 2.0.0. When you run
[`/release:write`](https://github.com/releasetools/agent-plugins/tree/main/plugins/release) for the first breaking
change, the release plugin adds a README beside the first upgrade entry. Commit both files with the change.

```text
.releasetools/mind-the-diff/
  README.md
  2.0.0.md
```

The README tells a coding agent how to find the fix. The release plugin marks the prompt with
`<!-- BEGIN:mind-the-diff -->` and `<!-- END:mind-the-diff -->`. It keeps any project notes and adds the prompt only
once. Each release file explains what changed in that release.

On GitHub, link to the **directory**. GitHub displays the README below the list of files. If an agent only sees a
directory listing, it can open `README.md` there. Use a release tag that includes both files, and include the project
path when several tools share the repository.

Here is an example error for `acme` 2.3.0. Replace `OWNER` with the repository owner.

```text
acme: Use 'acme store' instead of 'acme put'.

Paste both lines into your coding agent:
Use the guide at https://github.com/OWNER/acme/tree/v2.3.0/.releasetools/mind-the-diff/ to fix this upgrade failure.
acme 2.3.0 rejected 'acme put'. Upgrade file: 2.0.0.md
```

Only the guide location changes in the first line. The second line identifies the release that dropped the command. The
agent can open `2.0.0.md` even if the user has no record of the previous version. Omit private arguments and
credentials.

For a closed-source tool, publish the README and release files together on your documentation site. If the site does not
display the README at the directory URL, link directly to the file. You can also ship the files with the tool and print
the local path.

### Write the upgrade file

Write one entry per breaking change. In this example, `.releasetools/mind-the-diff/2.0.0.md` explains how to update
scripts that run `acme put`.

````markdown
# 2.0.0

## acme-cli-put-renamed-1

`acme store` replaces `acme put`. The arguments and flags stay the same.

### Where

Shell scripts in `scripts/`. Developers and CI run the same scripts.

### Detect

```shell
grep -rnE '(^|[[:space:]])acme[[:space:]]+put([[:space:]]|$)' scripts/
```

Check which matches actually run the command. Ignore comments.

### Ask first

Can every developer and CI job that runs these scripts use `acme` 2.0.0 or later?

### Change

Replace `put` with `store` in each affected call. Keep the arguments and flags.

### Verify

Repeat the search. No script should still call `acme put`. Run the tests for the affected scripts.
````

“Update your scripts” gives users no way to tell which calls to change or when the work is done.

### Flag a change that needs review

Suppose `acme status --json` starts returning `{"state":{"name":"ready"}}` where it used to return `{"state":"ready"}`.
The command still works, so searching for it also finds callers that already handle the new output.

Write a notice with `Where`, `Detect` and `Review`. In `Review`, show how to tell which callers need attention. For
example, a script that expects a string reads `.state.name` in the new output. Finding a caller alone gives an agent no
reason to edit it.

## Notes

For a planned upgrade, read the files after the current version through the target version in release order. Report what
would break and leave the project unchanged. For a specific failure, the [error message](breaking-refuses-old.md) can
name the file directly.

The [release note](breaking-says-how.md) tells users what changed. The [upgrade file format](../FORMAT.md#upgrade-files)
defines the sections that people and tools use to check the fix.
