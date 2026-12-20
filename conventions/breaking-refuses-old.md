---
name: breaking-refuses-old
status: draft
checked_by: []
superseded_by: null
---

# breaking-refuses-old

After a breaking change, a release refuses the input that the change replaced and names the upgrade entry, and its code
keeps no second path for that input.

## Why

Code that still accepts the old input has to be read, tested and kept working by everybody who changes that code
afterwards. A format reader for last year's files, an alias for a renamed flag and a deprecation that spans several
releases are each a second path through the same logic. The person the path protects pays nothing for it, and every
later change pays a little.

A second path also guesses. A release that reads an old file and converts it while it works has changed the file that
somebody asked it only to read. A release that keeps an old key and gives the key a new meaning runs without an error
and does something its user did not choose.

Refusing costs the user one step, and [`mind-the-diff`](mind-the-diff.md) makes that step cheap: the refusal names an
entry, and the entry tells an agent where to look and what to change.

## Examples

Good, a refusal that names the entry:

```
acme: store format 2 is not supported by acme 2.1.0.
Upgrade it with the entry store-format-3 in .releasetools/mind-the-diff/2.0.0.md.
```

Good, a key whose meaning changed takes a new name. In `acme` 1.x, `policy.relax` could turn a user's setting off. The
key that replaces it in 2.0.0 cannot, and is named `policy.floor`. `acme` 2.0.0 refuses a file that still sets
`policy.relax`.

Bad, an alias kept for the old name. Nobody finds out that the name changed, and the alias never leaves:

```go
if v, ok := env["ACME_CONFIG_DIR"]; ok { // deprecated, use ACME_TRUST_FILE
```

Bad, a file converted while it is read. The command was a check, and the file it checked is now different:

```
acme: warning: store "team.store" uses format 2, upgraded to format 3
```

## Notes

Data that nobody can edit by hand still needs code to convert it. That code is one command in one release, and the
upgrade entry names the release. Later releases need not carry the command. [`immutable-tag`](immutable-tag.md) is what
keeps the named release available.

A file that outlives the release that wrote it carries a version marker, and a release refuses a marker it does not
know. The marker is what makes an older release fail cleanly on a newer file, so it has to ship before the first break
that relies on it.

Some breaks cannot be refused, because the input is still valid and only its effect changed. For those, the entry's
detect step is the only signal, which is why a changed meaning takes a new name wherever a new name is possible.

A project that follows this needs no deprecation release before a removal. The `deprecate` type stays available to a
project that wants to give notice.

This convention fits software whose every consumer upgrades together with the person who runs it. A protocol between
services deployed separately, or a file that other people read with older releases, has a second party on its own
schedule. A project keeps the compatibility that such a surface needs, and the entry names the second party under Ask
first.

What a refusal has to say, and what a release may still read, are in [FORMAT.md](../FORMAT.md#upgrade-files).
