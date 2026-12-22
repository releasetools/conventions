---
name: agent-index
status: draft
checked_by: []
superseded_by: null
---

# agent-index

A repository describes itself to agents in `context7.json`, and a project that publishes a site serves `llms.txt` from
it.

## Why

An agent that finds no description of a project makes one from whatever it happens to read: a directory listing, a test,
or a README written for somebody who already knows the project. Context7 is an index that agents query for
documentation, and it reads `context7.json`. That file is where a repository says what it is, what its commands do and
what an agent should repeat.

`llms.txt` is for websites. A site buries its content in navigation, scripts and markup, and one markdown file at its
root saves an agent from extracting it. A repository with no site needs no `llms.txt`: it would be a second index of
files the README already lists, kept in step by hand.

## Examples

Good, a `context7.json` at the root. The [library owners guide](https://context7.com/docs/library-owners) lists its
fields:

```json
{
  "$schema": "https://context7.com/schema/context7.json",
  "projectTitle": "multirepo",
  "description": "Manage multiple git repositories from one extended VSCode .code-workspace file.",
  "rules": [
    "To see which repositories are held and whether the holder is still alive, run `multirepo lock`. It reports; it takes nothing."
  ]
}
```

Good, for a project that publishes a site, an `llms.txt` at that site's root written to
[the specification](https://llmstxt.org): a title, a summary, and the links an agent should read first.

Bad, no `context7.json`, and a README that assumes its reader already knows what the project is for.

Bad, an `llms.txt` in a repository with no site, listing the files the README lists.

## Notes

Committing `context7.json` does not add the repository to Context7. Submitting the repository's URL does, as
[adding a library](https://context7.com/docs/adding-libraries) describes. The file controls where Context7 looks and
what it tells agents.

Agents read `.claude/settings.json` too. [`declared-plugins`](declared-plugins.md) covers what goes in it.
