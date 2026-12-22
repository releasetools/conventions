# Format

This is the machine-readable part of the conventions: what tools in releasetools have to agree on exactly. It is the
only file in this repo written in normative language. The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be
interpreted as described in RFC 2119.

**Status: proposal.** Nothing here is settled until a tool implements it.

## Terms

- **change** — the unit that carries a release note: a pull request or merge request, or a commit where those do not
  exist.
- **release note** — a short statement, written for the software's users, of one thing the change did.
- **declaration** — the block in a change's description that carries its release notes, or the word `NONE`.
- **project** — a directory with its own version. A repository is one project unless it declares several.

## The subject

A change's subject line follows [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>[(<scope>)][!]: <description>
```

1. A change MUST carry a type from the table below.
2. A change MAY carry a scope. In a repository declaring more than one project, the scope MUST be a project's name, and
   is what routes the change's release note to that project.
3. A `!` before the `:` marks the change breaking.
4. A tool MUST treat a type it does not recognise as observing nothing, and SHOULD say which type it did not recognise.
5. A scope naming one project while the diff touches another is not an error. The scope decides where the note lands,
   since it is what the author declared, and a tool SHOULD report the difference rather than fail the run. A change that
   owes a note to two projects is two changes.

Under a squash merge the pull request title becomes the subject, so the subject is declared once.

## Types

| type                                                        | version | changelog section |
| ----------------------------------------------------------- | ------- | ----------------- |
| `feat`                                                      | minor   | Added             |
| `fix`                                                       | patch   | Fixed             |
| `perf`                                                      | patch   | Changed           |
| `deprecate`                                                 | minor   | Deprecated        |
| `remove`                                                    | major   | Removed           |
| `security`                                                  | patch   | Security          |
| `refactor`, `test`, `docs`, `build`, `ci`, `chore`, `style` | none    | none              |

1. A change of type `remove` MUST be marked breaking.
2. A change marked breaking MUST increment the major, whatever its type.
3. Under `0.y.z`, a change that would increment the major MUST increment the minor instead, and every other change MUST
   increment the patch.
4. A release MUST increment by the largest increment among the changes in its range.
5. A release whose range contains no change that observes anything MUST still increment the patch.

## Breaking changes

1. A change marked breaking MUST carry a `BREAKING CHANGE:` footer.
2. The footer's value MUST say what to do instead.
3. A tool MUST fail a breaking change with no footer, or with an empty one.
4. Generated release notes MUST place breaking changes first, and MUST render each footer with its note.

## Upgrade files

An **upgrade file** tells a person, or the agent working for them, how to take what they own from the release before to
this one. An **entry** is the part of an upgrade file that covers one breaking change. A **place** is one thing an entry
can touch: a file on a machine, a file in a repository, a CI configuration, a key in a settings file. A **notice** is an
entry for a break that changes what the software gives back, such as its output or an exit code, while a call to it is
written as before.

Publishing them:

1. A project keeps its upgrade files in `.releasetools/mind-the-diff/`, in the project's own directory. The name is
   fixed, so a reader finds the directory without reading any configuration.
2. A release that contains a change marked breaking MUST carry `.releasetools/mind-the-diff/<version>.md`, where
   `<version>` is the version the release declares, with no leading `v`. A release that contains none carries no file
   for its version.
3. A change marked breaking MUST add its entry in the change itself, to the file for the version that change claims.
   Where the project's manifest still declares a released version, the change claims none, and the entry goes in
   `.releasetools/mind-the-diff/unreleased.md`. A tool MUST fail a breaking change that adds no entry.
4. A release MUST rename `unreleased.md` to `<version>.md` and set its title. It MUST do the same to the file of a
   version that a change claimed and no release carried, such as `1.3.0.md` at the release of 2.0.0. A release commit
   MUST NOT carry `unreleased.md`, or a file named for a version that was not released.
5. A release's upgrade file MUST NOT be deleted, so the directory at any release holds the file of every earlier release
   that has one.
6. A file MAY be corrected after its release. A correction MAY change an entry's id.
7. Generated release notes for a release that has an upgrade file MUST link the file on the release branch, where rule 5
   keeps it and a correction reaches the link. A tag on a built tree does not carry the file.
8. Software that refuses input which an earlier release accepted SHOULD name the upgrade file's version in its message.
   It SHOULD NOT name an entry's id, because rule 10 lets the id change after the release.

The file:

9. The file MUST open with `# <version>`, or with `# Unreleased` in `unreleased.md`. Prose that applies to the whole
   upgrade, such as the order of the work, MAY follow the title.
10. An entry MUST open with `## <id>`. An id holds only lowercase letters, digits and hyphens, and MUST be unique among
    the project's upgrade files. It SHOULD have the shape `<project>-<part>-<break>-<n>`: the project's name, the part
    that the break affects, the break in one or two words, and a number one above the highest that ends an id in the
    project's upgrade files. A tool that writes entries SHOULD generate it. An id is a reference that people and tools
    use to point at an entry. An author MAY change it, so nothing MUST depend on its value.
11. The first paragraph of an entry MUST say what changed for somebody who runs the software.
12. An entry MUST carry the four sections below as `###` headings, in this order:

    | Section  | Holds                                                                                      |
    | -------- | ------------------------------------------------------------------------------------------ |
    | `Where`  | The places the break can touch. It MUST say which of them somebody else also reads.        |
    | `Detect` | Commands or checks that tell whether one place is affected. They MUST NOT change anything. |
    | `Change` | What to do to an affected place. A step that has one right result MUST be a command.       |
    | `Verify` | A check that passes only when the change to a place is complete.                           |

    A notice MUST carry `Where`, `Detect` and `Review` instead, in this order, and MUST NOT carry `Change`, `Verify` or
    `Ask first`. A caller that was corrected for such a break is written like one that was not, so no check can meet
    rule 13. `Review` says what to look at in each place that `Detect` finds, and what a correct caller does there. It
    quotes what the software gave back before the release and what it gives back from the release on. An entry MUST NOT
    be a notice where a `Detect` that meets rule 13 can be written.

13. Where `Change` alters a place, `Detect` MUST find nothing there afterwards. An upgrade file applied twice changes
    nothing the second time.
14. A command MUST name the release that runs it, when that release is not the one the file belongs to.
15. A `Change` that converts data nobody can edit safely by hand, such as a signed or an encrypted file, MUST be a
    command, and MUST name one exact release of the project that provides the command.
16. An entry MUST carry `### Ask first`, between `Detect` and `Change`, when its `Change` cannot be undone, when it
    alters a place that somebody else also reads, or when it offers a choice. The section lists what a person decides or
    confirms before `Change` runs. For a place that somebody else reads, it names the version those readers need.
17. An entry about a key in a settings file MUST name the key, and MUST say what each affected value does from this
    release on.
18. An entry MUST NOT ask for a credential. Its commands MUST NOT download or install anything except a release of the
    project.

Reading them. These rules bind a tool or an agent that reads a project's upgrade files for a person who uses the
project. It **checks** before the person takes a newer release, to report what that release breaks for them. It
**heals** after they took one, to change the places that the release broke:

19. It MUST establish an upper version: the version the person would take, when it checks, and the version they have,
    when it heals. A check that names no version takes the project's newest release that is not a pre-release. It MUST
    ask for an upper version it cannot establish. It SHOULD establish a lower version: the version the person has, when
    it checks, and the version they had before, when it heals. It MUST NOT guess a lower version, and MAY go without
    one. The files of a repository were last brought to a version that the software on the same machine does not show.
20. It MUST take the project's repository from the person, or from a record that names it, such as a package's manifest,
    a package manager's record or a clone's remote. It MUST NOT follow an upgrade file from a repository it guessed. It
    MUST read `.releasetools/mind-the-diff/` in that repository, at the release commit of one of the project's exact
    version tags, found as [Versions and tags](#versions-and-tags) says. It MUST NOT read the directory from an
    unreleased branch, and a built artifact is not required to carry it. It SHOULD read the newest release that is not a
    pre-release, which holds every correction, or the upper version's own release when that one is newer.
21. It MUST select the files whose version is not greater than the upper version and, when it has a lower version,
    greater than that one, compared by semantic version rules. With no lower version it selects every file up to the
    upper version, and MUST say so. It MUST take the files in ascending order, and the entries of a file in the order
    the file gives them.
22. It MUST read the prose under the title of each selected file. It MUST run the `Detect` of every selected entry over
    the places that the entry's `Where` names, before it changes anything. A `Detect` that needs a release the person
    does not have MUST be reported as not run, and a check MUST NOT install a release to run one. It MUST then show the
    person what it found, and what `Change` does to each place found. For a notice it shows what `Review` says, and
    calls each place found a place to review, since `Detect` cannot tell whether the place is affected.
23. A check ends there: it MUST NOT run a `Change`. When it heals, it MUST NOT run a `Change` on a place that `Detect`
    did not find, and MUST NOT change anything that `Where` does not name. A notice has no `Change`: it MUST NOT alter a
    place that a notice found until the person has seen that place and asked for the alteration.
24. It MUST stop for the person's answer on each item under `Ask first`. With no lower version, it MUST also wait for
    the person to confirm what it showed before the first `Change`, since an old entry can find a place that a later
    release introduced.
25. It MUST run `Verify` after each `Change`. When `Verify` fails it MUST stop and report the failure.
26. It MUST end with a report of what it changed, what `Detect` found that it left alone, what it could not check, and
    what waits for a person. The places a notice found wait for a person on every run that selects the notice, since
    nothing records that somebody reviewed one, and the report MUST say so. It MUST NOT report that nothing breaks for a
    project with no upgrade files, or for releases older than the project's oldest upgrade file: neither says anything
    about its breaking changes.

Refusing what a break replaced. These rules bind a project that follows
[`breaking-refuses-old`](conventions/breaking-refuses-old.md):

27. From the release an entry belongs to, the software MUST refuse the input that the entry replaced, such as a format
    or a name. It MUST NOT accept that input under an alias, and MUST NOT convert it as a side effect of another
    command. It MAY ignore input whose removal changes no result, such as a setting left at the value that the release
    now always uses. A notice replaces no input, so this rule and rule 28 do not bind it; rule 31 is how such a project
    avoids needing one.
28. The refusal MUST name the upgrade file of the entry, which makes the first sentence of rule 8 a requirement for such
    a project.
29. A conversion command that an entry names MAY read the replaced format. The entry names one exact release that
    carries the command, and no later release is required to carry it.
30. A format that outlives the release that wrote it MUST carry a version marker. A release MUST refuse a marker it does
    not know.
31. A change that gives existing input a new meaning SHOULD give that input a new name, so that rule 27 applies to the
    old one.

## The block

A release note is declared in a fenced code block tagged `release-note` in the change's description:

````
```release-note
Batch mode processes up to 10,000 records per request. Enable it with the
batch=true query parameter.
```
````

1. A change MUST contain at most one `release-note` block.
2. The block MUST contain either one release note, as Markdown, or the single word `NONE`.
3. The block carries prose only. The type, the scope and the breaking marker are read from the subject, so nothing is
   declared in two places.
4. Text outside the block MUST NOT be treated as a release note.
5. Leading and trailing whitespace, and leading and trailing empty lines, SHOULD be ignored.
6. A change needing notes under two different sections is two changes.
7. The block and the change's changelog entry are separate declarations and MAY differ. The block is what one change
   claims about itself, and a guard reads it there. What a release publishes comes from the changelog, where an entry
   can be rewritten as the version takes shape without reopening a merged change.

A change whose type observes nothing SHOULD declare `NONE` rather than omit the block, so that a missing block is always
a mistake and never a judgement.

## Versions and tags

1. A version MUST be a [semantic version](https://semver.org/spec/v2.0.0.html), and MUST be compared by that
   specification's rules, so a pre-release precedes the release it names and build metadata is ignored.
2. A version MUST NOT carry a leading `v`. The version component of a tag MUST carry one.
3. The version a project's manifest declares, the version its changelog's newest section names, and the version its tag
   names MUST be the same.
4. A repository declaring one project MUST name its exact release tags `v<version>`. A repository declaring more than
   one project MAY prefix that shape through the project's `tag` template in [Tag templates](#tag-templates). Several
   manifests in one project do not make it several projects. A tool MUST NOT infer a prefix from the repository name, an
   existing tag, or a pull request title.
5. An exact version tag MUST NOT be moved once published, unless the repository excepts
   [`immutable-tag`](conventions/immutable-tag.md). One that does MAY move a tag to publish the same version again, and
   a tool moving one MUST report the commit it named before.
6. A floating major tag, `v<major>` with the project's prefix when it has one, MAY be moved, and MUST point at the
   newest release of that project on that major line. A backport MUST NOT move it backwards. Creating an exact version
   tag MUST NOT imply creating or moving a floating major tag.
7. A published release is not withdrawn. A release found to be wrong is superseded by another, and the superseding
   version's section says so.
8. A release's **release commit** is the commit on the release branch it was cut from, whose manifests and changelog
   declare its version. A version tag MUST name its release commit, or a commit built from it that carries a
   `Source-Commit:` trailer naming the release commit's full SHA. A floating major names no release, and MAY name a
   built commit where the exact tags name release commits.
9. A tool finding a tag's release commit MUST take the tagged commit when the release branch contains it, and otherwise
   the commit its `Source-Commit` trailer names. It MAY read a `Workflow-Commit` trailer from a tag that carries no
   `Source-Commit`, which is what tags published before this rule carry. A tag that leads back to neither MUST be
   reported rather than guessed at.

## Distribution tags

A registry's mutable tags, such as npm's dist-tags, point at immutable versions.

1. The tag meaning newest, `latest` on npm, MUST point at the highest version published, compared by semantic version
   rules.
2. A release lower than what that tag names MUST NOT be published to it. It MUST be published to `backport-<major>`.
3. A line tag MUST only move forwards within its line. A release lower than what its own line tag names is published
   under no mutable tag.
4. A pre-release MUST NOT be published to the tag meaning newest.

## Judging a version

A tool deciding whether a version was incremented enough:

1. The **baseline** is the newest exact version tag for the project whose release commit, found as "Versions and tags"
   says, the commit being judged contains. A tool MUST match the project's declared tag template before comparing
   versions. Another project's tag, a floating major, and a tag whose release commit is not an ancestor MUST NOT be the
   baseline. A repository declaring one project uses `v<version>` when no template is given.
2. The **required increment** is the largest that the types in the range imply, by the table above.
3. The version being judged MUST be greater than or equal to the baseline incremented by the required increment,
   compared by semantic version rules.
4. Greater than is not a failure. A minor already claimed by an earlier unreleased change absorbs every patch that
   follows it.
5. With no baseline, any version is a first release and MUST pass.
6. A baseline that is a pre-release of X.Y.Z is a step towards X.Y.Z, so rules 2 to 4 do not apply to it. The version
   being judged MUST be a later pre-release of X.Y.Z, or X.Y.Z itself, whatever the types in the range: after
   `1.0.0-rc.1` come `1.0.0-rc.2` and `1.0.0`, and neither `1.0.1` nor `1.1.0`.
7. Pre-release identifiers are compared as Semantic Versioning says: numeric ones as numbers and the rest as text. So
   `rc.10` follows `rc.2`, while `rc10` precedes `rc2`, and a project expecting more than nine candidates separates the
   number with a dot.

## The changelog

A project's changelog follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/).

1. A change a reader can observe MUST write its entry in the changelog, in the section naming the version that change
   claims, rather than leave it to be reconstructed at release time.
2. Every released version MUST have a section.
3. A version's section MUST open with `## <version> - <date>`, the date in ISO 8601.
4. A project that carries no version dates its sections instead, `## <date>` in ISO 8601, and an entry goes in the
   section for the day it lands. Those sections hold one list rather than the groups below, which shape a release that a
   project with no version never cuts.
5. Sections MUST be ordered newest first.
6. Notes in a version's section MUST be grouped under the section names in the types table, as `###` headings, and only
   those with something under them.
7. A section MUST NOT carry pull request numbers, issue numbers or author handles. The release page carries those.
8. A section MAY close with `### Choices`, recording what was chosen and what the alternative failed to do.

## Release notes

1. Generated release notes MUST begin with the changelog section for the version being released.
2. They MUST render that section's entries as a flat list, dropping the `###` headings the changelog groups them under.
   The changelog groups because it holds every version; a release note holds one.
3. They MAY be followed by generated material: contributors, merged changes, a comparison link.
4. A release whose section is empty MUST publish a configured default rather than nothing.
5. A release whose section is missing MUST fail rather than publish empty notes.

## Configuration

Adopters declare exceptions in `.releasetools.yaml` at the repo root. The file SHOULD open with a comment naming these
conventions, so a reader who has not seen one before can find out what reads it:

```yaml
# How this repository releases, read by every releasetools tool.
#
# Conventions: https://github.com/releasetools/conventions
# Tools:       https://github.com/releasetools
conventions:
  except:
    - <name>
```

1. The file is YAML, in the subset of it that mappings, lists, scalars and flow lists of scalars make up. A tool MAY
   refuse an anchor, a tag, a block scalar or anything else outside that subset, and MUST say which line it refused.
2. `conventions.except` is a list of convention names. Each MUST match the `name` of a file in `conventions/`.
3. A tool MUST NOT check a convention listed in `except`.
4. A missing file is equivalent to an empty `except` list.
5. Tools MAY ignore keys they do not recognise.

The same file declares what the repository holds:

```yaml
projects:
  - path:
      - packages/api
      - packages/web
    manifest: package.json
    changelog: CHANGELOG.md
    bump: npm version {version} --no-git-tag-version
ignore-files:
  - CHANGELOG.md
  - README.md
  - LICENSE
case-sensitive: false
```

6. `projects` is a list of groups. `path` is one directory or a list of them, each named: a project is opted in and
   never found, so a path MUST NOT be a pattern and a tool MUST refuse one. What a run checks is what this file says,
   rather than what the tree happens to hold when the run starts.
7. `manifest` is one file or a list. A project that carries a version MUST name the file it lives in rather than leave
   it to be inferred from what a directory holds, and every file named MUST declare the same version, since whichever
   one a client reads is the one that decides whether it updates. A project that carries no version omits the key and is
   not released: nothing bumps it, no tag names it, and a tool asked to release it MUST say so and stop. `changelog`
   names one file, and a group without it owes no section. Both are names inside the project's own directory, so
   `manifest: package.json` under `packages/api` is `packages/api/package.json`, and `.claude-plugin/plugin.json` is one
   a directory below that.
8. A `path` that is not a directory MUST fail the run. A project that was declared and is not there is a mistake, not
   nothing to check.
9. `bump` is the command that sets a project's version, with `{version}` where the version goes. Every ecosystem ships
   one, so no tool writes a manifest it was not told how to write. A project without it is set by hand, or by whatever
   knows that manifest's shape.
10. A directory two groups both name belongs to the first.
11. A file's edits do not count as its project changing when it is that project's manifest, its changelog, or matched by
    `ignore-files`, which defaults to `CHANGELOG.md`, `README.md` and `LICENSE` and is replaced rather than extended by
    what an adopter writes.
12. An `ignore-files` pattern matches the end of a path on segment boundaries, and matches without regard to case unless
    `case-sensitive` is true.
13. A `path`, a `manifest` or a `changelog` that is absolute, or that leaves the repository, MUST fail the run rather
    than be resolved.
14. A version is read from a `.json` file's top-level `version`, a `.toml` file's `package`, `project`, `tool.poetry` or
    `workspace.package` table, a `.yaml` or `.yml` file's top-level `version:`, a `.properties` file's `version=` line,
    or from a file of any other name holding the version and nothing else.
15. A file keeping its version in XML or in code is none of those kinds. `pom.xml`, a `.csproj` and a `.gemspec` MUST
    NOT be read, since reading them means an XML parser or an interpreter in every tool. A project of that shape
    declares a `VERSION` file its build reads, which is a file holding the version and nothing else.
16. A tool that needs this file and does not find one MUST say so and stop, rather than assume a project. A guess is
    reported on as though somebody asked for it.

And how a release is cut:

```yaml
release:
  branch: main
  merge: squash
  checks: tests.yml
  publish: publish.yml
  trigger: tag
  registry: https://registry.example/<name>/{version}
```

17. `branch` is the branch a release is cut from. Absent, it is the repository's default branch.
18. `checks` names the workflow that MUST be green on a release commit before its release is published. Absent, nothing
    is waited for.
19. `publish` names the workflow that publishes a release. Absent, the tag is the release and nothing is watched. A
    repository whose `trigger` includes `dispatch` MUST name it.
20. `registry` is a URL that MAY be checked before a release, with `{version}` where the version goes. Where it is
    checked it MUST answer 404 for a version nobody has released. Not every registry answers a question like that, and a
    repository whose does not leaves it out.
21. `merge` is how a release's pull request lands: `squash`, `rebase` or `merge`. Absent, it is `squash`, which is the
    only one a branch requiring both signed commits and linear history accepts.
22. A tool MUST NOT publish a release, by pushing its tag or by dispatching `publish`, before `checks` has passed on its
    release commit.
23. [Tag templates](#tag-templates) supplies the tag's name. [Release tagging](#release-tagging) says when a release
    tool may create it. A tag template or a version change alone MUST NOT authorize publication.
24. `trigger` says what starts `publish`: `tag`, pushing the version tag, or `dispatch`, starting `publish` by hand,
    which then creates the tag. A list of both means either starts it, and the first is what a tool cutting a release
    does unless asked for the other. Absent, it is `tag`. This setting selects publication mechanics, not approval to
    start them. A repository whose `trigger` includes `dispatch` MUST except
    [`tag-version-to-release`](conventions/tag-version-to-release.md).
25. Under `tag`, whoever cuts the release creates the version tag, signed, on the release commit. `publish` MUST NOT
    create or move it.
26. Under `dispatch`, `publish` takes two inputs. `version` is the version being released, with no `v`. `commit` is the
    release commit's full SHA, or `HEAD` for whatever the dispatched ref names when the run starts, which is its
    default. A tool cutting a release MUST pass the SHA, because the branch can move between the merge it verified and
    the run.
27. A dispatched `publish` MUST refuse, before it publishes anything, when the commit it checked out is not `commit`,
    when a manifest there declares a version other than `version`, or when the exact tag resolved for the selected
    project already exists. It then creates that tag as "Versions and tags" requires. A dispatch for a repository with
    several projects MUST also identify its project by declared path; a version alone is not a project selector. Where
    the repository excepts `immutable-tag`, it MAY replace an existing exact tag only when the dispatch asks it to.
28. Both triggers MAY be listed only where a dispatched `publish` tags the release commit itself. Where it tags a built
    commit, a pushed tag would name the source of one release and a built tree for every other, so `dispatch` is listed
    alone.
29. A tag created with a workflow's own `GITHUB_TOKEN` starts no workflow. Under `dispatch`, whatever a tag push would
    have started after publication runs inside `publish` instead. Where both triggers are listed, `publish` MUST create
    the tag with that token, so the tag it creates does not start `publish` a second time.

## Tag templates

The `tag` key belongs to a project group in `.releasetools.yaml`:

```yaml
projects:
  - path: [plugins/dialogue, plugins/decisions]
    manifest: .claude-plugin/plugin.json
    tag: '{project}/v{version}'
```

1. A template MUST end in `v{version}`, with `{version}` occurring exactly once. The optional prefix MUST end in `/` and
   is allowed only when the repository declares more than one distinct project path. Without `tag`, a repository
   declaring one project uses `v{version}`. A tool selecting a project in a repository with several projects MUST
   require an explicit template before reading that project's release tags or creating one.
2. `{version}` is the version the selected project's manifests declare, without `v`. `{project}` is the final path
   component of the declared project directory, after removing a leading `./` and a trailing `/`. For
   `plugins/dialogue`, it is `dialogue`. A root project MUST use a literal prefix or `v{version}`; `{project}` MUST NOT
   depend on the checkout directory's name. Other substitutions MUST be refused.
3. Templates MAY use literal prefixes, such as `backend/api/v{version}`. A tool MUST validate the resulting full tag ref
   with Git's ref rules. It MUST refuse prefixes that overlap another declared project's tag namespace, even when the
   projects currently have different versions. Duplicate project paths follow the first declaration as
   [Configuration](#configuration) specifies.
4. A prefix is part of the tag's identity, not part of the semantic version. Version ordering, prereleases, and
   release-baseline selection MUST operate within the selected project's tag namespace. A changed template MUST NOT
   cause an existing tag to be renamed or moved. A tool unable to map historical tags to a project MUST report that
   limit instead of treating another project's tags as its history.

## Release tagging

`release_tag_by`, in the `[releasetools]` table of the repository's [`.toolfile`](https://github.com/toolfile/toolfile),
says who creates a release tag. It accepts `user`, `github` or `ci`. Unset, the repository has no requirement. The
setting is independent of the project's tag template and of `release.trigger`.

```toml
# Settings for developer tools: https://github.com/toolfile/toolfile
[releasetools]
release_tag_by = "user"
```

1. A tool reads `release_tag_by` from the `.toolfile` at the repository's root, in the commit or tree whose release
   configuration it pins. A `.toolfile` outside the repository, the user file included, does not set it. A tool MUST
   refuse a `.releasetools.yaml` that declares `release.tagging`, and name `release_tag_by` in its refusal.
2. Under `user`, the user's machine creates the tag, signed with the user's key. Once a review that changes a version
   merges, any tool on that machine MAY create and push the exact tags for the versions that review releases, including
   the tool that shipped the review. The merge MUST be confirmed on `release.branch`, and the version at its merge
   commit MUST be greater than the version at its first parent, or be the first version of a new project. A tool MUST
   read the declared manifests and changelog at that commit; all available manifests MUST agree. No readable manifest, a
   decreased version, or conflicting declarations MUST stop tagging. An unchanged version creates no tag. A repository
   whose release becomes available at merge time MUST except
   [`tag-version-to-release`](conventions/tag-version-to-release.md), since the tag records that release.
3. `user` requires `release.trigger: tag`, or its default. When `publish` is absent, pushing the tag requires no
   publication workflow. When `publish` is present, the tag starts it, and the tool MUST report publication as pending
   until the workflow succeeds. `checks`, when configured, MUST pass on each exact release commit before its tag is
   pushed. PR checks on a different SHA do not satisfy that requirement.
4. Unset, shipping a review MUST NOT create or push release tags or dispatch a publication workflow. A separate release
   request MUST identify the version and, when several projects are declared, the project to release. A version bump, a
   release branch name, or a pull request title is not that request. An explicit release request MAY authorize a tool to
   prepare, merge, and publish the selected release in one invocation, using the declared trigger. Under `user`, the
   same request MAY do the same.
5. Under `github`, a workflow creates the exact tag with GitHub's credentials, such as the workflow's own
   `GITHUB_TOKEN`. Under `ci`, a CI job creates and signs it after the merge, with a key that CI holds. Under either,
   `publish` MUST name the owning workflow, and a merge tool MUST NOT create or push the tag, or dispatch publication
   merely because a review merged. An explicitly requested dispatch follows the existing `dispatch` contract, and a
   workflow already started by its own configured event is observed rather than started again. An explicit release tool
   MUST refuse direct tagging under either value, even when the workflow also accepts tag pushes. Repositories using
   them MUST except `tag-version-to-release`.
6. A tool MUST pin the release configuration and release branch tip it uses. It MUST verify that each merge commit is in
   that branch's history, deduplicate repeated merge results, and map each project's version to its own merge SHA. A
   later stack tip MUST NOT replace an earlier member's merge commit. A queued or pending merge is not confirmation. A
   partial batch MAY publish only the reviews whose merges have been confirmed. Holding the merge also holds tags.
7. A release tool creating tags MUST use signed annotated tags and the configured signing key. It MUST compare local and
   remote refs before writing, and verify each existing tag's target and signature before reusing it. A publisher that
   tags after a merge MUST report and refuse a tag at a different target or with an invalid required signature. A failed
   remote query MUST NOT be treated as evidence that a tag is absent. Workflow-owned tags follow their declared
   workflow's provenance and signing requirements; a signed commit alone does not prove that its tag object is signed.
8. A tag publisher MUST push only the selected exact refs and MUST honor pre-push hooks. A publisher that tags after a
   merge MUST never force a tag update. Explicit dispatch follows the tag replacement rules above. A batch of tags MUST
   be atomic; a remote that cannot provide that guarantee is a refusal. After an uncertain push result, the tool MUST
   read remote refs before retrying. A failed push MAY leave valid signed local tags for a retry. A tag failure MUST NOT
   cause a confirmed review to be merged again.
9. An audit of earlier releases MUST be separate from publishing the current invocation's tags. Under `user`, an audit
   MAY enumerate missing tags from version transitions on the release branch's first-parent history. Unset, an untagged
   version transition is an unreleased candidate, not proof of a missed release. Under `github` or `ci`, the tool MUST
   check the owning workflow's outcome before calling a tag missing. Incomplete history, ambiguous project paths, and
   version reuse MUST be reported. Applying a current setting to history that predates it requires an explicit audit
   scope, and publishing that history requires a separate request.
10. A tool reading `release_tag_by` MUST reject unknown values and incompatible settings before publication. It MUST NOT
    treat an unknown value or an unsupported template as the key being unset. These settings grant no right to bypass
    the user's command permissions, signing requirements, or repository protections.
