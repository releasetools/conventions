---
name: backport-tag
status: draft
checked_by: []
superseded_by: null
---

# backport-tag

A release whose version is lower than the newest takes a registry tag that names its line, such as `backport-1`, never
`latest`.

## Why

A registry's mutable tags decide what a client installs when it asks for no version. `npm install @releasetools/mutex`
reads `latest`; `npm install @releasetools/mutex@1.4.0` reads no tag. Publishing 1.2.4 as `latest` after 2.0.0 shipped
gives the older code to everybody who named no version, and nothing tells them they were downgraded.

A backport still has to be installable without naming the exact patch, because the people on that line want its fixes
and not the next major. `backport-1` follows the 1.x line the way `latest` follows the newest release.

## Examples

Good, releasing 2.1.0 when `latest` is 2.0.0:

```shell
npm publish --tag latest
```

Good, releasing 1.2.4 when `latest` is 2.0.0:

```shell
npm publish --tag backport-1
```

Bad, releasing 1.2.4 as the newest. `latest` now means 1.2.4 for everybody:

```shell
npm publish --tag latest
```

Bad, one tag for every line. Releasing 1.2.4 after a 3.x backport moves the tag backwards:

```shell
npm publish --tag backport
```

## Notes

A line tag only moves forwards within its line. A release lower than what its own line tag names goes out under no
mutable tag, and people can still install it by its exact version.

npm refuses a tag that reads as a version range, so `v1` and `1.x` cannot be used.

The git tag for the same release is still `v1.2.4`.

A tool decides the registry tag by comparing the version being published with the one `latest` names. It does not need
to know which branch the release came from. [FORMAT.md](../FORMAT.md#distribution-tags) has the exact rules.
