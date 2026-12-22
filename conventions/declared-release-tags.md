---
name: declared-release-tags
status: draft
checked_by: []
superseded_by: null
---

# declared-release-tags

Release tools use the repository's declared tag names and tag only where its `release_tag_by` setting lets them.

## Why

A version-changing merge can make a plugin available immediately, prepare a later release, or supply a commit to a
workflow that creates its own tag. Tagging every such merge starts publication early in the second case and competes
with the workflow in the third.

Independent projects can release the same version number. A declared prefix identifies the project without making a
reader infer it from the repository's directory layout or the contents of a pull request.

## Examples

Good, a plugin repository releases when a version bump merges, and the user's machine signs each tag:

```yaml
# .releasetools.yaml
projects:
  - path: [plugins/dialogue, plugins/decisions]
    manifest: .claude-plugin/plugin.json
    tag: '{project}/v{version}'
release:
  trigger: tag
conventions:
  except: [tag-version-to-release]
```

```toml
# .toolfile
[releasetools]
release_tag_by = "user"
```

Good, a repository sets no `release_tag_by`, so a version bump waits for a separate release request:

```yaml
release:
  trigger: tag
  publish: release.yml
```

Good, a requested dispatch starts the publication workflow, which creates the tag with GitHub's credentials:

```yaml
release:
  trigger: dispatch
  publish: publish.yml
conventions:
  except: [tag-version-to-release]
```

```toml
[releasetools]
release_tag_by = "github"
```

Bad, a tool that reads `tag: '{project}/v{version}'` as permission to publish. The template supplies a name, and
`release_tag_by` says who creates the tag.

## Notes

[FORMAT.md](../FORMAT.md#tag-templates) defines templates and [release tagging](../FORMAT.md#release-tagging) defines
ownership, exact commit selection, and retry behaviour.

[`tag-version-to-release`](tag-version-to-release.md) describes repositories whose release starts with a maintainer's
tag push. A repository that releases on merge or delegates tagging to CI excepts that convention.

`release_tag_by` works only with tools that read it. Update those tools before setting it in a repository.
