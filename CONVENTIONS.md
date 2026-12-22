# Conventions

One line per convention. Each name links to its full entry.

| Name                                                              | Convention                                                                                                                                               | Status |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| [`note-or-none`](conventions/note-or-none.md)                     | Every change declares a release note, or explicitly declares that it has none.                                                                           | draft  |
| [`typed-change`](conventions/typed-change.md)                     | Every change declares what kind of change it is, in its subject line, using Conventional Commits.                                                        | draft  |
| [`semver-versions`](conventions/semver-versions.md)               | Every released version is a semantic version, and the version a release declares is the version its tag names.                                           | active |
| [`bump-from-type`](conventions/bump-from-type.md)                 | The types of the released changes decide between a minor and a patch; a person decides when to increment the major.                                      | active |
| [`breaking-says-how`](conventions/breaking-says-how.md)           | A breaking change says what to do instead, in a `BREAKING CHANGE:` footer, and the release notes lead with that footer.                                  | draft  |
| [`mind-the-diff`](conventions/mind-the-diff.md)                   | For every breaking release, the tool owner publishes a Markdown file that shows users how to find and fix what the upgrade breaks in their projects.     | draft  |
| [`breaking-refuses-old`](conventions/breaking-refuses-old.md)     | When you drop support for a command, flag, setting or file format, your tool rejects the old input and points users to the upgrade file for that change. | draft  |
| [`changelog-per-change`](conventions/changelog-per-change.md)     | Every change a user can observe includes its own changelog entry.                                                                                        | active |
| [`declared-plugins`](conventions/declared-plugins.md)             | A repository names the agent plugins its releases need in the settings file its agents read, such as `.claude/settings.json`.                            | draft  |
| [`backport-tag`](conventions/backport-tag.md)                     | A release whose version is lower than the newest takes a registry tag that names its line, such as `backport-1`, never `latest`.                         | draft  |
| [`shipped-only`](conventions/shipped-only.md)                     | A fix for a bug that never reached a release takes an internal type, such as `chore`.                                                                    | draft  |
| [`docs-with-change`](conventions/docs-with-change.md)             | Every change a user can observe includes the documentation update for the behaviour it touches.                                                          | draft  |
| [`agent-index`](conventions/agent-index.md)                       | A repository describes itself to agents in `context7.json`, and a project that publishes a site serves `llms.txt` from it.                               | draft  |
| [`delete-on-merge`](conventions/delete-on-merge.md)               | A branch is deleted once its change has merged, judged by content because a squash merge leaves the branch's commits behind.                             | draft  |
| [`signed-git`](conventions/signed-git.md)                         | Every commit and every tag is signed, including the commits that a rebase or a merge creates.                                                            | draft  |
| [`merge-by-pull-request`](conventions/merge-by-pull-request.md)   | A change reaches the default branch through a pull request, merged as one squashed commit or as its own rebased commits.                                 | draft  |
| [`reserved-main-worktree`](conventions/reserved-main-worktree.md) | Each writer works in its own linked worktree, and the main worktree stays clean on the default branch for syncing and releases.                          | draft  |
| [`traceable-tag`](conventions/traceable-tag.md)                   | Every version tag names the commit its release was cut from, or a built commit whose `Source-Commit` trailer names that commit.                          | draft  |
| [`immutable-tag`](conventions/immutable-tag.md)                   | An exact version tag names one commit for good: once `v1.2.3` is published, the next release is `v1.2.4`, never `v1.2.3` again.                          | draft  |
| [`tag-version-to-release`](conventions/tag-version-to-release.md) | A maintainer starts a release by pushing its signed version tag on the release commit, and no workflow creates or moves that tag.                        | draft  |
| [`declared-release-tags`](conventions/declared-release-tags.md)   | Release tools use the repository's declared tag names and tag only where its `release_tag_by` setting lets them.                                         | draft  |

Statuses: `draft` (proposed, and not yet judged settled), `active` (the maintainer's judgement that it is settled enough
to rely on), `deprecated` (kept for existing adopters; the entry names its successor).
