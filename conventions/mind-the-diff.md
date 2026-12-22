---
name: mind-the-diff
status: draft
checked_by: []
superseded_by: null
---

# mind-the-diff

A release that carries a breaking change ships an upgrade file, `.releasetools/mind-the-diff/<version>.md`, which says
for each break where to look, how to detect it, what to change and how to verify the change.

## Why

The `BREAKING CHANGE:` footer is one sentence for a person. That person takes a new release through a package manager,
and a setting or a command they rely on stops working. They now have an agent that can search their shell files, their
repositories and their CI for every use of the thing that moved, and change each one. For that the agent needs the
places to search, a test for whether a place is affected, the exact change, and a check that the change worked.

Without the file, the only place the upgrade can live is the software's own code. The software reads the previous format
beside the current one, keeps an alias for each renamed flag and holds a deprecation open across several releases, and
every later change to that code has to keep both paths working. An upgrade file is a second place for that knowledge,
outside the code that runs every day.

Some breaks fail nothing. A default that changed, or a setting that now means something else, runs without an error and
does the wrong thing, so nothing sends the person to the release notes. The detect step is the only alarm that such a
break has, and an agent can run the step before the person takes the release.

## Examples

Good, `.releasetools/mind-the-diff/0.13.0.md` in the release of a plugin that moved one of its settings to another file.
The entry says what each old value becomes, so an agent can reason from the value it finds:

````markdown
# 0.13.0

## release-toolfile-tag-by-1

The plugin refuses a `.releasetools.yaml` that declares `release.tagging`. `release_tag_by`, in the `[releasetools]`
table of the repository's `.toolfile`, now says who creates a release tag.

### Where

`.releasetools.yaml` and `.toolfile` at the root of each repository that releases with the plugin. Both are committed,
so every contributor and every CI job reads them.

### Detect

```shell
grep -n 'tagging:' .releasetools.yaml
```

### Ask first

- Confirm that every contributor runs the plugin at 0.13.0 or later. An older plugin does not read `release_tag_by`.
- Where the value is `manual`, ask whether a tool on the maintainer's machine may tag once a version bump merges, or
  whether each release still needs a separate request.
- Where the value is `workflow`, ask whether a GitHub workflow or another CI system creates the tag.

### Change

Delete the `tagging:` line under `release:`. Set `release_tag_by` in `.toolfile` from the value the line held:

| `release.tagging` | `release_tag_by`                                                          |
| ----------------- | ------------------------------------------------------------------------- |
| `after-merge`     | `"user"`: a tool on the maintainer's machine tags once the bump merges    |
| `manual`          | `"user"`, or leave the key unset where each release needs its own request |
| `workflow`        | `"github"` or `"ci"`: no tool on the machine tags                         |

### Verify

The `grep` from Detect prints nothing, and this prints the value that was set, or nothing where the key stays unset:

```shell
grep -n 'release_tag_by' .toolfile
```
````

Good, the change step of an entry that converts a signed file. Nobody can make this change by hand, so the step is a
command and names the release that provides the command:

````markdown
### Change

Run the conversion with `acme` 2.0.0, the last release that carries it:

```shell
acme store convert <file>
```
````

Good, a notice. `acme status --json` is called as before and prints something else, so no check can tell a corrected
script from one that still expects the old shape. The entry lists the callers and says what each has to handle:

````markdown
## acme-status-json-state-4

`acme status --json` prints `state` as an object, `{"name": "ready", "since": "<time>"}`. Before, `state` was the string
`"ready"`.

### Where

Scripts, CI steps and dashboards that read the output of `acme status --json`. A committed script is read by every
contributor and every CI job.

### Detect

```shell
grep -rnE 'acme[[:space:]]+status[^|;&]*--json' .
```

A hit is a call that reads the JSON output. It stays a hit after the caller is corrected.

### Review

A caller that reads `.state` as a string, such as `jq -r .state`, now gets the object. A correct caller reads
`.state.name`.
````

Bad, the footer and nothing else. The sentence is true, and no reader learns which of their repositories hold the key:

```
BREAKING CHANGE: release.tagging is refused. Set release_tag_by in .toolfile.
```

Bad, an entry with no detect step. An agent that cannot tell which places are affected changes all of them or none:

```markdown
### Change

Update your configuration to the new key.
```

## Notes

[`breaking-says-how`](breaking-says-how.md) still applies. The footer is the sentence that the release notes lead with,
and the upgrade file is the procedure behind the sentence.

A person with no agent reads the same file as a runbook. Each section is written so that a person can carry it out.

The files work where the person who takes the release controls every place the break touches: their machine, their
repositories and their CI. A file that teammates read with an older release, or a protocol between two services deployed
separately, has a second party that takes releases on its own schedule. An entry for such a break names that party under
Ask first, and the agent stops there for a person.

An agent reads the files at two moments. Before the person takes a newer release, it runs Detect and reports what that
release breaks for them, and it changes nothing. After they took one and something stopped working, it finds the entry
that explains the failure and makes that entry's change. A refusal that names its entry, as
[`breaking-refuses-old`](breaking-refuses-old.md) requires, leads the agent to the entry in one step.

An upgrade file is a set of instructions that an agent runs on somebody's machine. The agent takes the project's
repository from a record that names it, reads the file from a published release, runs Detect before any change, and
changes only the places that Where names.

A notice is for the break that an entry cannot describe: the call is written as before, and its output, its exit code or
its effect changed. The reader lists the callers and what to look at in each, and changes one only when the person asks.
It reports the same callers on its next run, because nothing records that somebody reviewed them. A break that has a
check which goes quiet after the change is an ordinary entry, never a notice.

A setting is a place like any other. An entry about a key in a settings file, such as `.toolfile`, names the key and
says what each affected value does from this release on. An agent then reasons from the value it finds, and the settings
file needs no schema for that.

This convention does not say which compatibility code a project keeps. [`breaking-refuses-old`](breaking-refuses-old.md)
does.

The layout of the directory, the sections of an entry and the steps an agent follows are in
[FORMAT.md](../FORMAT.md#upgrade-files).
