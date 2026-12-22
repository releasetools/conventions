# Conventions

One line per convention. Each name links to its full entry.

| Name                                                              | Convention                                                                                                                        | Status |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------ |
| [`note-or-none`](conventions/note-or-none.md)                     | Every change declares a release note, or explicitly declares that it has none.                                                    | draft  |
| [`typed-change`](conventions/typed-change.md)                     | Every change declares what kind of change it is, in its subject line, using Conventional Commits.                                 | draft  |
| [`semver-versions`](conventions/semver-versions.md)               | Every released version is a semantic version, and the version a release declares is the version its tag names.                    | active |
| [`bump-from-type`](conventions/bump-from-type.md)                 | The part of the version that increments follows from the types of the changes being released.                                     | active |
| [`breaking-says-how`](conventions/breaking-says-how.md)           | A breaking change says what to do instead, in a `BREAKING CHANGE:` footer, and the release notes lead with it.                    | draft  |
| [`mind-the-diff`](conventions/mind-the-diff.md)                   | A breaking release includes a guide that shows users and their coding agents how to find and fix affected code.                   | draft  |
| [`breaking-refuses-old`](conventions/breaking-refuses-old.md)     | When users try a command or setting the tool no longer supports, it stops and points them to the upgrade file.                    | draft  |
| [`changelog-per-change`](conventions/changelog-per-change.md)     | Every change a reader can observe writes its own changelog entry, in the change that makes it.                                    | active |
| [`declared-plugins`](conventions/declared-plugins.md)             | A repository names the agent plugins its release workflow expects, in the place the agent already reads.                          | draft  |
| [`backport-tag`](conventions/backport-tag.md)                     | A release older than the newest one is published under a mutable tag naming its line, and never under the one that means newest.  | draft  |
| [`shipped-only`](conventions/shipped-only.md)                     | A change that fixes something no released version carried takes a type that observes nothing.                                     | draft  |
| [`docs-with-change`](conventions/docs-with-change.md)             | Every change a reader can observe updates the documentation of the behaviour it touches, in the change that makes it.             | draft  |
| [`agent-index`](conventions/agent-index.md)                       | A repository describes itself to agents in `context7.json`, and a project that publishes a site serves `llms.txt` from it.        | draft  |
| [`delete-on-merge`](conventions/delete-on-merge.md)               | A branch is deleted once the change it carried has merged, and content decides whether it merged.                                 | draft  |
| [`signed-git`](conventions/signed-git.md)                         | Branches use PRs and git-worktrees; merges squash or retain signed rebased commits; every commit and tag is signed.               | draft  |
| [`reserved-main-worktree`](conventions/reserved-main-worktree.md) | Each writer uses a linked worktree; the main checkout stays clean on the current default branch for synchronization and releases. | draft  |
| [`traceable-tag`](conventions/traceable-tag.md)                   | Every version tag names the commit its release was cut from, or a built commit whose `Source-Commit` trailer does.                | draft  |
| [`immutable-tag`](conventions/immutable-tag.md)                   | An exact version tag names one commit for good; a broken release is superseded by the next version, never re-tagged.              | draft  |
| [`tag-version-to-release`](conventions/tag-version-to-release.md) | A maintainer pushes the signed version tag on the release commit, and no workflow creates or moves it.                            | draft  |
| [`declared-release-tags`](conventions/declared-release-tags.md)   | Release tools use declared tag names and tag only where the repository's `release_tag_by` lets them.                              | draft  |

Statuses: `draft` (proposed, not yet enforced by any tool), `active` (the maintainer's judgement that it is settled
enough to rely on), `deprecated` (kept for existing adopters; the entry names its successor).
