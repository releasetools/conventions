# Changelog

Dated entries, newest first.

## 2026-12-29

- `allow_no_changes`, under `release:` in `.releasetools.yaml`, says whether a release may hold no change since the
  previous one. Absent or `true`, a release tool warns and goes on. Under `false`, it refuses.
- A tool that writes a note or cuts a release may go on without a `.releasetools.yaml`. It takes the repository's root
  as the one project and asks for what it cannot read. FORMAT told every tool to stop. A check still does.

## 2026-12-22

- The [markdown guide](guides/docs-style.md) asks for relative links to every file in the same repository. It asked for
  links from the repository root before, which `scripts/check-links.mjs` reports as broken.
- `release_tag_by` moves to `release:` in `.releasetools.yaml`, from the `[releasetools]` table of `.toolfile`. A tool
  that creates tags refuses a root `.toolfile` that still holds that table.
- `release_tag_by: user` is no permission by itself. A tool that tags under it also needs the user's approval for that
  checkout, in a file outside the repository.
- [`mind-the-diff`](conventions/mind-the-diff.md) gives each project a README with its first upgrade entry. CLI errors
  can point to the GitHub directory where users and coding agents can read the guide.
- [`breaking-refuses-old`](conventions/breaking-refuses-old.md) shows how to report a removed command and when a tool
  can safely ignore an obsolete setting.
- FORMAT increments the minor for a change marked breaking, `remove` included, above `1.0.0` and below it, and no tool
  derives the major. That is what [`bump-from-type`](conventions/bump-from-type.md) says and what `versions-guard`
  checks. FORMAT asked for a major before.
- [`merge-by-pull-request`](conventions/merge-by-pull-request.md) is new: a change reaches the default branch through a
  pull request, squashed or rebased. It comes out of [`signed-git`](conventions/signed-git.md), which now covers
  signatures only. A repository that commits straight to its default branch excepts the new convention and can keep
  signing.
- `declared-plugins` names the `release` plugin and `/release:write`. The `release-notes` plugin its examples named no
  longer exists.
- `delete-on-merge` says when `git branch -d` refuses a squash-merged branch: once its remote branch is gone.
- `semver-versions` no longer lists `0.4.2-SNAPSHOT` as an invalid version, because it is a valid one.
- FORMAT calls the types that need no release note internal, and accepts a commit URL in the `Source-Commit` trailer.
- Two guides hold steps that conventions carried: [working in worktrees](guides/worktrees.md) and
  [checking whether a branch has merged](guides/merged-branches.md).
- The other conventions are reworded for clarity, and every row of the index copies the convention's opening sentence.
- `mind-the-diff`: an entry's id is a reference and may change. It has a recommended shape,
  `<project>-<part>-<break>-<n>`, and a tool that writes entries generates it. A refusal names the upgrade file and no
  longer the id.
- `breaking-refuses-old`: a release may ignore replaced input whose removal changes no result.
- `mind-the-diff`: an upgrade file can hold a notice, an entry for a break that changes what the software gives back
  while a call to it is written as before. A notice carries `Where`, `Detect` and `Review`, with no `Change` and no
  `Verify`. A reader shows each place found as a place to review, alters one only when the person asks, and reports the
  same places on its next run.

## 2026-12-20

- `mind-the-diff`: a release that carries a breaking change ships `.releasetools/mind-the-diff/<version>.md`. Each entry
  says where to look, how to detect the break, what to change and how to verify the change. FORMAT defines the
  directory, the sections of an entry, and the steps a tool or an agent follows to check the files before a person takes
  a release and to heal what a release broke.
- `breaking-refuses-old`: after a breaking change, a release refuses the input that the change replaced and names the
  upgrade entry. A conversion that nobody can do by hand is one command in one named release. A project that follows the
  convention needs no deprecation release before a removal.

## 2026-12-15

- `release_tag_by`, in the `[releasetools]` table of the repository's root `.toolfile`, says who creates a release tag:
  `user`, `github` or `ci`. Unset, the repository has no requirement and a merge alone does not authorize publication.
  Under `user`, any tool on the user's machine may sign and push the exact tag once the version bump merges. A tool
  refuses a `.releasetools.yaml` that still declares `release.tagging`, which `release_tag_by` replaces: `manual` and
  `after-merge` become `user`, and `workflow` becomes `github` or `ci`.

## 2026-11-29

- Repositories declaring several projects can name their release tags with project templates. Version comparisons and
  release baselines stay within each project's tag namespace; a single project uses `v<version>`.
- `declared-release-tags` separates tag names from `release.tagging`: `after-merge`, `manual`, or `workflow`. Manual
  tagging is the default. FORMAT defines exact commit selection, signed publication, and historical audits; the README
  lists the publication cases and other release flows.

## 2026-11-22

- `tag-version-to-release` no longer says a ruleset refuses an unsigned version tag. A ruleset's "Require signed
  commits" rule checks commits, not the tag object.
- A repository whose `release.trigger` includes `dispatch` excepts `tag-version-to-release`, since its `publish`
  workflow creates the version tag.

## 2026-11-17

- `tag-version-to-release`: a release starts when a maintainer pushes the version tag, annotated and signed, on the
  release commit, and no workflow creates or moves a repository's own exact version tags.

## 2026-11-13

- After a pre-release, the next version is a later pre-release of the same version or that version itself: after
  `1.0.0-rc.1` come `1.0.0-rc.2` and `1.0.0`, whatever the types of the changes in between.
- Pre-release identifiers compare as Semantic Versioning says, so `rc10` precedes `rc2`; `rc.10` follows `rc.2`.

## 2026-11-08

- `traceable-tag`: `signed-push` leaves `Workflow-Commit` out of a commit whose `Source-Commit` names the same commit,
  so a tag on a built commit names its release commit once.

## 2026-11-04

- `immutable-tag`: an exact version tag is never moved once published, and a broken release is superseded by the next
  version. It applies unless a repository excepts it, which is now the only way FORMAT allows a tag to move. A
  dispatched publish there may replace an existing tag only when the dispatch asks it to.
- `traceable-tag`: every version tag leads back to the commit its release was cut from, by naming it or through a
  `Source-Commit` trailer on the built commit it names. The baseline a version is judged against is found through that
  commit rather than by `git describe`, which never reaches a tag on a built tree and returns a floating major where one
  shares the release commit.
- `release.trigger` says what starts a release: `tag`, the default, where whoever cuts it pushes the signed tag, or
  `dispatch`, where the publish workflow is started by hand with `version` and `commit` and creates the tag itself. It
  refuses a branch that moved past `commit`, a manifest declaring another version, and a tag that already exists. A list
  of both is allowed where a dispatch tags the release commit, not a built tree.
- `checks` passes on the release commit before a release is published, whichever of the two publishes it.

## 2026-09-28

- `reserved-main-worktree` gives each concurrent writer a linked worktree and branch. The main checkout stays clean on
  the current default branch for synchronization and publication of verified merged releases. Release preparation uses a
  linked worktree based on the configured release branch and a pull request; one operator owns the main checkout through
  release verification and publication. Release artifacts are built from the verified commit.

## 2026-09-22

- `bump-from-type` increments the minor for a `feat` and for a breaking change alike, above `1.0.0` and below it, and
  the patch for everything else. `0.y.z` stops being a special case. A caret range now resolves across a break, which
  Semantic Versioning does not promise, and the rule says so where it is written. What it used to say, that everything
  but a breaking change increments the patch under `0.y.z`, its own example already contradicted: one `feat` in a range
  takes `0.2.0` to `0.3.0` there.
- Nothing derives the major. A tool computes the minor or the patch from the types in a range and stops, and a release
  incrementing the major does it because somebody was asked and said so. That is the one question about size worth
  asking, and a commit subject cannot answer it.
- A tag naming a release is `v<version>` and carries no prefix. `<project>/v<version>` is gone: no repository in the org
  ever produced one, every release workflow there triggers on `v*`, and the format never said what filled `<project>`.

## 2026-09-21

- `release.merge` says how a release's pull request lands: `squash`, `rebase` or `merge`, and `squash` where the file
  leaves it out. A branch that requires signed commits and linear history takes no other, so a tool choosing for itself
  was choosing against [`signed-git`](conventions/signed-git.md) on every repository that had not said otherwise.

## 2026-09-20

- `delete-on-merge` asks for the branch's content by patch id rather than by text: replay its tree as one commit on the
  merge base and ask `git cherry` whether that patch is upstream. The textual check it replaces,
  `git apply --reverse --check`, fails on a default branch that moved on, which is every branch worth asking about. A
  fourth question joins the three: a commit that never left the clone leaves the branch unfinished, whatever the merged
  pull request says.
- `signed-git` describes a workflow using branches and pull requests, signed commits and tags, and worktrees managed
  with `git-worktrees`. Squash merges are the default; rebase merges retain signed commits. The convention explains
  GitHub's squash signatures and why its unsigned rebase merges do not qualify. Each new branch attempts to fetch the
  latest remote default branch, and pushes after rebasing use a lease. Pull request descriptions and merge commit bodies
  describe the final change briefly in natural language.
- `delete-on-merge` asks that a branch be deleted once the change it carried has merged, and that the test be the
  content the branch holds rather than its commits. A squash merge leaves the branch's commits reachable from nothing
  else, so `git branch --merged` lists nothing and the safe check calls finished work unmerged.
- Every rule in `context7.json` fits the 255 characters its schema allows. Two ran over, so Context7 refused the whole
  file and the repository indexed with none of them. The schema caps `projectTitle` at 100, `description` at 200 and
  each rule at 255, and each `excludeFiles` entry is a bare filename.
- `agent-index` says what each file is for. `context7.json` is what a repository commits, and `llms.txt` belongs to a
  site: it stands in for pages that bury their content in navigation and markup, which a repository of markdown does not
  do, so a project without a site owes none. Asked for as a pair, the second was a file with no consumer and no reader
  to notice.
- `context7.json` describes this repository to agents: what it is, what to exclude, and the rules an agent should repeat
  about declaring a note, typing a change, footnoting a break and writing the entry. It excludes `CHANGELOG.md`, so a
  question about a convention is answered by the convention rather than by a history of edits to it. There is no
  `llms.txt`: that file stands in for a website, and this repository is markdown already, indexed by its own README.
- `docs-with-change` asks that a change a reader can observe updates the documentation of the behaviour it touches, in
  the change that makes it. Documentation left for a follow-up is documentation nobody writes, and the surface that went
  wrong is rarely the one its author would have thought to open.
- `agent-index` asks a repository to describe itself to agents in a `context7.json` and an `llms.txt`, and links the
  guidance for writing each rather than restating it. Without them an agent describes the project from whatever it
  happens to read.
- `bin/adopt.mjs` is gone, and `npx @releasetools/config adopt` replaces it. Running the old one meant cloning the
  repository adoption is about, and it carried its own copy of the manifest reader that `@releasetools/config` publishes
  for the guards that read what it wrote.
- `semver-versions` is active. A released version being a semantic version, and naming the version its tag names, is
  settled enough to rely on, and `versions-guard` checks the first half of it. Three conventions are active and six are
  drafts.
- `semver-versions` names `versions-guard`, which refuses a manifest version it cannot parse and two manifests of one
  project that disagree. That is the first half of the convention. The second half, that the tag names what the release
  declares, is checked by nothing, and the entry says so.
- A changelog for a project that carries no version dates its sections, `## <date>`, and holds one list under each
  rather than the groups a release is shaped into. A version became optional when a project without one stopped being
  released, and nothing said what its changelog looked like. This repository's own is the example.
- `bump-from-type` and `changelog-per-change` are active. Each is settled enough to rely on and each names the action
  that checks it, so an adopter reading either one is reading a practice a tool already enforces rather than a proposal.
  The other seven stay draft.
- `checked_by` names what checks a convention, each entry an `https://` URL to the tool itself. `bump-from-type` names
  `versions-guard`, which fails a pull request whose version did not move far enough for the types in its range, and
  `changelog-per-change` names `changelog-guard`, which fails one that changed a project and wrote nothing down.
  `active` is the maintainer's judgement that a convention is settled enough to rely on, rather than something the list
  filling up decides.
- A scope naming one project while the diff touches another is not an error. The scope decides where the note lands,
  because it is what the author declared, and a tool reports the difference rather than failing the run. A change owing
  a note to two projects is two changes, which the block already says. That was the format's last open question, and the
  section goes with it.
- `node bin/adopt.mjs` reports `no manifest declares a version, so none is named` where it used to ask for one. A
  project that carries no version omits the key, so the run no longer asks for what the format does not want, and it
  still says where to name the file for a project that has a version somewhere the run could not read.
- `manifest` is required of a project that carries a version and omitted by one that does not. A project with no version
  is not released: nothing bumps it, no tag names it, and a tool asked to release it says so and stops. Required of
  everything, the key forced a repository with nothing to name, such as this one, to either invent a version or write a
  declaration the format rejects.
- `node bin/adopt.mjs` outside a git repository stops with `adopt: <path> is not in a git repository` and exit 1. It
  used to print git's own `fatal:` line, then write `.releasetools.yaml` into whatever directory it had been pointed at,
  where no tool reading the file would ever find it.
- `node bin/adopt.mjs` names every manifest that declares a version, reading each the way FORMAT.md says that kind of
  file carries one: `package.json`, `composer.json`, `deno.json`, `pyproject.toml`, `Cargo.toml`, `pubspec.yaml`,
  `Chart.yaml`, `gradle.properties`, a plugin's `plugin.json`, `VERSION` and `version.txt`. A candidate that declares
  none is skipped and named, two that disagree are reported, and a repository with none is told to name the file by
  hand. It took the first candidate that existed before, so a private tooling `package.json` was written in as the file
  carrying a version it does not have.
- The format says which manifests it does not read. A version kept in XML or in code, in a `pom.xml`, a `.csproj` or a
  `.gemspec`, is out of scope, because reading one means an XML parser or an interpreter in every tool. A project of
  that shape declares a `VERSION` file its build reads.
- `shipped-only` says what it means in a repository that has never tagged. There is no baseline, so the convention does
  not apply: somebody is running the branch because that is the only thing there is to run, and a fix to it is a `fix`.
  It starts mattering at the first tag.
- The README is an index: what a convention is, how to adopt one, and where everything else lives. What a good release
  note reads like is in [`guides/release-notes.md`](guides/release-notes.md), and `guides/README.md` carries the guides'
  own index, their provenance, and the rule about serving files from a `.github` repository.
- The entry template is `templates/convention.md`, so every file in `conventions/` is a convention and an `except` name
  matches one of them. `AGENTS.md` says where the template is and what adding a convention involves.
- Prose wraps at 120 characters, and Prettier both applies it and checks it: `npm run format` rewraps, `npm run lint`
  fails on a file that drifted, and the version is pinned in `package.json`. The rule in `guides/docs-style.md` is
  enforced rather than remembered.
- `guides/` joins the repository: six short guides for running one, on pull requests, reviewing, issues, AI-assisted
  contributions, security reports and markdown. They are cut down from the Kubernetes contributor guide, which
  coordinates thousands of maintainers and carries machinery none of these repositories need. They are prose, so nothing
  checks them and nothing excepts them.
- `shipped-only` joins the drafts: a change that fixes something no released version carried takes a type that observes
  nothing. Typed `fix`, a regression introduced and fixed between two tags increments the patch and writes an entry
  about a problem nobody could have hit. The baseline that decides it is the one "Judging a version" already defines.
- The block and the changelog entry are separate declarations and may differ on purpose. The block is what one change
  claims about itself and a guard reads it there; what a release publishes comes from the changelog, where an entry can
  be rewritten as the version takes shape without reopening a merged change.
- Generated release notes render a version's entries as a flat list. The changelog groups them under `###` headings
  because it holds every version at once; a release note holds one, and the headings buy nothing there.
- A project is opted in, never found: `path` names a directory, and a pattern is refused. A declaration that resolved
  against the filesystem meant what a run checked depended on what the tree held at that moment, so two tools at two
  commits could check different things and a directory created today arrived as a failed check rather than as a
  decision. `ignore-files` keeps its patterns, since those match paths rather than discovering projects.
- `manifest` is required, and a project names every file that carries its version: `.claude-plugin/plugin.json` and
  `.codex-plugin/plugin.json` are one project keeping it in two places, and both have to say the same thing. Which files
  a version can be read out of is written down rather than guessed at.
- A tool that needs the file and does not find one says so and stops. A guessed project is reported on as though
  somebody had asked for it.
- The format says where `manifest` and `changelog` are found: inside each project's own directory. A `path` that is not
  a directory now fails the run, so an entry left behind by a rename is heard about.

## 2026-09-19

- `declared-plugins` joins the drafts: a repository names the agent plugins its release workflow expects, in the place
  the agent already reads. `node bin/adopt.mjs` writes a starter `.releasetools.yaml` and prints the commands that
  declare them: `claude plugin install <name>@<marketplace> --scope project` writes the repository's own configuration,
  and `codex plugin add` does the same for Codex. The clients write their own settings; a script editing them by hand
  gets the merge wrong on the day it matters.
- The configuration file is `.releasetools.yaml`, and it opens with a comment naming these conventions, so somebody who
  finds one in a repository can tell what reads it.
- `backport-tag` joins the drafts: a release older than the newest one is published under a mutable tag naming its line,
  `backport-1`, and never under `latest`. Publishing 1.2.4 as `latest` after 2.0.0 hands the older code to everybody who
  asked for no version at all, and nothing about what they receive says they were downgraded.
- `changelog-per-change` joins them too, naming the rule the changelog guard checks: every change a reader can observe
  writes its own entry, in the change that makes it. Written at release time instead, an entry is written by whoever cut
  the release, from a diff, about work they may not have done, and what comes out is the diff restated.
- The file says how a release is cut: the branch it comes from, the workflow that has to be green on the commit a tag
  will name, the workflow a tag starts, and a registry URL that must answer 404 for a version nobody released. The
  registry check is optional, because not every registry answers that question. The tag's shape stays where it already
  was: a release declares what is its own and nothing that is settled elsewhere.
- A project declares `bump`, the command that sets its version, with `{version}` where the version goes:
  `uv version {version}`, `npm version {version} --no-git-tag-version`, `cargo set-version {version}`. Every ecosystem
  ships one, so nothing has to write a manifest it was not told how to write, and a release that coordinates several
  projects runs what each declared.
- The format says which YAML the file is written in: mappings, lists, scalars and flow lists of scalars, and a tool may
  refuse anything else as long as it says which line. One reader serves the guards and the release-notes plugin, and a
  subset both can parse is what keeps them from disagreeing about a file.
- The format says what `.releasetools.yaml` declares beyond the exception list: the projects a repository holds, where
  each keeps its version and changelog, and which files do not count as a project changing. Guards read it instead of
  taking their configuration from a workflow.
- The README gains a Guide: what a good release note reads like, which no tool can check. Write for somebody deciding
  whether to upgrade, name the symptom rather than the cause, one test decides whether there is a note at all, and a
  breaking change owes more.
- The format settles two of its open questions. A version is compared by semantic versioning's own rules, so a
  pre-release precedes the release it names. A published release is not withdrawn: one found to be wrong is superseded,
  and the superseding section says so.
- It gains how a version is judged: the baseline is the newest tag reachable from the commit, which is what keeps a
  backport on another line from being mistaken for the last release, and the version being judged has to reach the
  baseline plus the largest increment its types imply, not match it exactly.
- `typed-change`, `semver-versions`, `bump-from-type` and `breaking-says-how` join `note-or-none` as drafts.
  Conventional Commits supplies the type, semver supplies the arithmetic, and the `BREAKING CHANGE:` footer supplies the
  one thing Keep a Changelog has no slot for.
- The format settles the block tag as `release-note` with `NONE`, and says the block carries prose only: the type, the
  scope and the breaking marker are read from the subject, so nothing is declared twice. It gains the type table, the
  version and tag rules, the changelog shape, and what generated release notes must begin with.
- First shape: README, index, format proposal, entry template, and `note-or-none` as a draft convention.
