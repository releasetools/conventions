---
name: declared-plugins
status: draft
checked_by: []
superseded_by: null
---

# declared-plugins

A repository names the agent plugins its releases need in the settings file its agents read, such as
`.claude/settings.json`.

## Why

These conventions describe work somebody has to do: draft the note for a change, carry it through the merge, collate a
release from the notes. An agent without the plugin for one of those steps does the step by hand, differently each time,
or skips it, and nobody notices until the release is empty.

A declaration in the repository reaches everybody who works on it. A contributor whose client reads the declaration is
offered the install, and anyone else has a list to read.

## Examples

Good, `.claude/settings.json` in the repository:

```json
{
  "enabledPlugins": {
    "release@release-tools": true
  },
  "extraKnownMarketplaces": {
    "release-tools": {
      "source": { "source": "github", "repo": "releasetools/agent-plugins" }
    }
  }
}
```

Good, in CONTRIBUTING.md, for a reader whose client is something else:

```markdown
Release notes are drafted with `/release:write`, from the `release` plugin in the `release-tools` marketplace.
```

Bad, a sentence that names neither the plugin nor where to get it:

```markdown
Use the release notes plugin.
```

## Notes

These commands write the declaration:

```shell
claude plugin marketplace add releasetools/agent-plugins --scope project
claude plugin install release@release-tools --scope project
```

`--scope project` writes the repository's `.claude/settings.json` instead of the person's own configuration. Let the
client write the file, because a script has to merge its change into settings that are already there.

Declare only the plugins that a release step depends on. A plugin that one person likes to use belongs in that person's
own settings.
