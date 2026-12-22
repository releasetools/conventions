---
name: semver-versions
status: active
checked_by:
  - https://github.com/releasetools/actions/tree/main/versions-guard
superseded_by: null
---

# semver-versions

Every released version is a [semantic version](https://semver.org/spec/v2.0.0.html), and the version a release declares
is the version its tag names.

## Why

Resolvers, ranges, lockfiles and people can read a version because everybody agreed what its parts mean. A version in
any other shape sorts unpredictably, and a range over it can select the wrong release.

A manifest that says `0.4.1` under a tag that says `v0.4.2` gives two answers to one question. Each tool reads only one
of those places, so two tools can disagree about which version they have.

## Examples

Good, three valid versions:

```text
0.4.2          a release
1.0.0-rc.1     a pre-release of 1.0.0, which sorts before it
1.0.0+build.5  build metadata, which is ignored when versions are compared
```

Good, the manifest, the tag and the changelog heading agree:

```text
package.json   "version": "0.4.2"
tag            v0.4.2
CHANGELOG.md   ## 0.4.2 - 2026-09-19
```

Bad, two versions that do not parse:

```text
2026.09.19     a date, whose 09 has a leading zero
0.4            two parts
```

## Notes

A tag carries the `v`; a version does not. `v0.4.2` is what `git tag` holds, and `0.4.2` is what a manifest, a chart and
a package index hold. Tools accept either where a human types one, and print the one their output is for.

A pre-release sorts before the release it names, so `1.0.0-rc.1` is lower than `1.0.0`. Two versions that differ only
after a `+` are the same version.

A valid version can still be a bad release name. `0.4.2-SNAPSHOT` parses, but a name that is republished with new
content breaks [`immutable-tag`](immutable-tag.md).

Where projects version independently, each carries its own version. A repository declaring several projects can name
their tags with separate prefixes, as [FORMAT.md](../FORMAT.md#tag-templates) describes.

[`bump-from-type`](bump-from-type.md) says which part a change increments. It departs from Semantic Versioning in one
place: a breaking change increments the minor, so a caret range resolves across a break. Versions keep that
specification's shape and are compared by its rules.

`versions-guard` checks part of this. It refuses a manifest whose version it cannot parse, and two manifests of one
project that declare different versions. No tool checks that the tag names the version the release declares.
