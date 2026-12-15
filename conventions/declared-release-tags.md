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

A plugin repository records versions after their reviews merge. The user's machine signs each tag:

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

A version bump waits for a separate release request when the repository sets no `release_tag_by`:

```yaml
release:
  trigger: tag
  publish: release.yml
```

A requested dispatch lets the publication workflow create the tag with GitHub's credentials:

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

Treating `tag: '{project}/v{version}'` as permission to publish is incorrect: the template supplies a name, while
`release_tag_by` supplies the owner.

## Notes

[FORMAT.md](../FORMAT.md#tag-templates) defines templates and [release tagging](../FORMAT.md#release-tagging) defines
ownership, exact commit selection, and retry behavior. The existing
[`tag-version-to-release`](tag-version-to-release.md) convention still describes repositories whose release starts with
a maintainer's tag push. A repository that releases on merge or delegates tagging to CI excepts that convention.

The setting is a contract for tools that implement it. A reader that does not support `release_tag_by` needs an update
before the repository adopts it.
