# releasetools conventions

Named, individually adoptable practices for writing release notes. Part of
[releasetools](https://github.com/releasetools).

Each convention is one sentence you can follow on its own, with a stable name you can link to. Tools in releasetools
enforce the conventions they know about.

## Adopting

A repository adopts the conventions by declaring `.releasetools.yaml` at its root and running the
[releasetools actions](https://github.com/releasetools/actions) that read it. That file is what a tool obeys: a name
under `conventions.except` turns off that convention's checks, and [FORMAT.md](FORMAT.md#configuration) gives the file
its shape.

`npx @releasetools/config adopt` writes a starter `.releasetools.yaml` from the manifests and changelog a repository
holds, and prints the commands that declare the agent plugins, which is what
[`declared-plugins`](conventions/declared-plugins.md) asks for. Pass `--dir` for another checkout, and repeat `--plugin`
to choose which plugins it names.

A line in a README or CONTRIBUTING is advisory. It tells a reader what to expect and changes nothing a tool does:

> This repo follows the [releasetools conventions](https://github.com/releasetools/conventions).

To say which ones you skip, name them there too, and in `conventions.except` where a tool will see it:

> This repo follows the [releasetools conventions](https://github.com/releasetools/conventions), except `note-or-none`.

## Release tags

The [tag template](FORMAT.md#tag-templates) names a release; [`release_tag_by`](FORMAT.md#release-tagging), under
`release` in `.releasetools.yaml`, says who creates the tag. A version change alone does not authorize publication.
These keys describe the contract for implementing tools; update configuration readers and release tools before adopting
them. The [`declared-release-tags`](conventions/declared-release-tags.md) convention gives configuration examples.

| Release flow                                          | `release_tag_by`     | Action after a review merges                                                   |
| ----------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------ |
| The user's machine signs the tag once the bump merges | `user`               | Sign and push each changed project's exact tag on its merge commit             |
| A tag push starts a separately requested release      | unset                | Leave the version ready for that request                                       |
| A workflow creates the tag with GitHub's credentials  | `github`             | Leave tagging to the workflow; do not dispatch it just because a review merged |
| A CI job signs the tag after the merge                | `ci`                 | Leave tagging to CI; do not dispatch it just because a review merged           |
| Several directories share one version and release     | Any applicable value | Declare one project with several manifests and use `v<version>`                |

Only repositories declaring several projects can use prefixes such as `dialogue/v0.19.0`. A single project uses
`v<version>`, even when several packages or directories share its release. A template does not set `release_tag_by`.

`release.trigger` remains the publication mechanism: a tag push, a workflow dispatch, or a declared choice of both. It
does not authorize a merge tool to start a release. Under `github` or `ci`, an explicit release uses the workflow's
supported dispatch path instead of creating its tag directly.

### Publication cases

The tag publisher follows these cases. They are acceptance requirements for implementations, not a claim that current
release tools already implement the new configuration.

| Case                                                           | Required result                                                                         |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| A `user` review changes several plugin versions                | One tag per changed project, all at that merge SHA                                      |
| Two merged reviews change different plugins                    | Each group uses its own merge SHA                                                       |
| A version is unchanged                                         | No tag candidate                                                                        |
| A generated manifest is absent but both client manifests agree | Use the present manifests and identify them in the evidence                             |
| A feature branch bumps a version twice before squash           | Only the version in the release-branch commit is a candidate                            |
| A valid tag exists remotely                                    | Skip the tag write. Check any configured publication workflow before reporting success. |
| A local signed tag remains after a rejected push               | Retry the exact tag without recreating it                                               |
| A tag has a different target or no valid required signature    | Refuse without replacing it                                                             |
| The remote changes during publication                          | Atomic push rejects conflicting refs; report the readback                               |
| Signing, checks, or a pre-push hook fails                      | No successful publication claim; keep the confirmed merge result                        |
| A workflow owns the tag                                        | No direct tag creation or automatic dispatch by the merge tool                          |
| `user` history contains several untagged versions              | Return every provable release commit, not only the latest version                       |
| History or the remote is unavailable                           | Refuse; do not report that nothing is missing                                           |
| A version bump merges with `release_tag_by` unset              | Wait for an explicit release request                                                    |
| A tag starts a publication workflow                            | Report publication pending until the workflow succeeds                                  |
| A batch merges only some reviews                               | Tag only the confirmed merges                                                           |
| A merge is queued, pending, or held                            | Create no release tag for that review                                                   |
| An audit finds older untagged versions with the key unset      | Report unreleased candidates without publishing them                                    |
| A template or `release_tag_by` is unsupported or ambiguous     | Refuse before writing tags                                                              |

### Other release flows

The same distinction applies when publication has more steps:

| Flow                                                                             | Treatment                                                                                               |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| CI publishes automatically on a branch push or schedule and creates its own tags | The workflow owns tagging; a merge tool does not start a second run                                     |
| CI tags a built tree outside the release branch                                  | Trace the tag through the built commit's `Source-Commit` trailer                                        |
| A source release publishes satellite repositories                                | The source workflow owns the satellite tags; shipping the source PR does not tag those repositories     |
| A prerelease or backport is selected explicitly                                  | Keep its project namespace and release branch; do not move floating tags as part of exact tagging       |
| Every main-branch commit publishes a development snapshot                        | A snapshot does not imply an exact release tag                                                          |
| Different projects in one repository need different publication owners           | The repository-wide setting cannot express that split; leave it unset and use explicit project releases |

The CI event that starts a workflow remains in its workflow file. `release.trigger` describes the tag or dispatch entry
points a release tool can invoke; it does not model schedules or upstream workflow events.

## What is here

- [CONVENTIONS.md](CONVENTIONS.md) — the index, one line per convention
- [conventions/](conventions/) — one file per convention, each at a stable URL, with what goes wrong without it
- [FORMAT.md](FORMAT.md) — what releasetools tools have to agree on exactly, the one file in normative language
- [guides/](guides/) — prose nothing checks: [writing a release note](guides/release-notes.md), running a repository
- [AGENTS.md](AGENTS.md) — how to add a convention
- [templates/](templates/) — the file a new convention starts from
- [scripts/](scripts/) — this repository's own checks: `npm run lint` runs them all but the check of external URLs,
  which runs weekly
- [CHANGELOG.md](CHANGELOG.md) — dated changes to this repository
