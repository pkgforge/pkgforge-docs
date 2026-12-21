# Tooling

Recipes are managed with `soar recipe`, part of [Soar](https://soar.qaidvoid.dev) itself. There is no separate tool to install. It turns a [recipe](/packaging/recipe) into a [pin](/packaging/pin), checks the tree, and writes the index Soar reads.

::: warning Nightly only
`soar recipe` is not in a stable release yet (0.14.2 is the latest). Use a nightly build until the next release:

```bash
curl -fsSL "https://github.com/pkgforge/soar/releases/download/nightly/soar-$(uname -m)-linux" -o soar
chmod +x soar
```
:::

```sh
soar recipe new <name> <owner/repo> -m <maintainer>   # write a recipe and pin it
soar recipe resolve [package ...]                     # pin current releases
soar recipe check [package ...]                       # offline; the CI gate
soar recipe verify [package ...]                      # download newest pins and compare
soar recipe index --arch x86_64-linux -o index.json   # offline
soar recipe interface                                 # regenerate interface/
```

Every subcommand takes `--root <dir>` for the root of the tree, defaulting to the current directory. Commands that take packages act on every package when none is given.

`check`, `index` and `interface` need no network. `resolve` and `verify` download every artifact they touch, so an install path missing from an archive is found there rather than at install. Both take `--jobs` (default 4) to work on several packages at once. Set `GITHUB_TOKEN` to lift GitHub's anonymous rate limit of 60 requests an hour.

## new

Write a recipe for a project that publishes builds on GitHub, then pin its current release.

```sh
soar recipe new ripgrep BurntSushi/ripgrep -m qaidvoid
```

| Option | Notes |
|---|---|
| `-m`, `--maintainer` | Required, repeatable. An id from `maintainers.stav`. |
| `--license` | The SPDX expression, when the repository names none. |
| `--description` | The description, when the repository has none. |

The result is a starting point. Read it, fix categories and install paths, and resolve again.

## resolve

Ask each upstream what its current release is, download every artifact, and write the pin: URL, BLAKE3, SHA-256, size, format and ABI.

```sh
soar recipe resolve                 # every package
soar recipe resolve ripgrep fzf     # only these
soar recipe resolve --force gh      # resolve again even when already pinned
```

An `extra` named by `repo` and `path` is pinned to the commit the default branch is on.

## check

Evaluate every recipe and every pin against the schema, offline. This is the gate in CI, so a branch that passes it locally will not fail there for a reason you could have seen.

```sh
soar recipe check
soar recipe check --strict ripgrep
```

`--strict` treats every warning, such as a missing hash or a stale interface, as an error.

## verify

Download what the newest pin of each package names and check it still matches, with every install path present.

```sh
soar recipe verify ripgrep
```

This is how anyone checks a package without trusting the repository. CI runs it on the packages a pull request changes.

## index

Write the index for one architecture, out of the tree and nothing else. No network, no build state. The same tree always gives the same index, which is why it needs no runner of the architecture it generates for.

```sh
soar recipe index --arch riscv64-linux -o metadata-riscv64-linux.json
```

| Option | Notes |
|---|---|
| `--arch` | Required. `x86_64-linux`, `aarch64-linux` or `riscv64-linux`. |
| `-o`, `--output` | Where to write it. Standard output when not given. |
| `--licenses-url` | Where the texts in `licenses/` are published, to attach them to packages under those licences. |

The result is described in [Metadata](/repositories/metadata). `soar json2db` turns it into the SQLite form Soar reads directly.

## interface

Regenerate `interface/`, the schema that editors and `stav check` use. It reads package names and maintainer ids from the tree, so adding either never needs it. `soar recipe check` warns when it is out of date.

```sh
soar recipe interface
```

## Editor support

`stav.host` at the root points editors at the schema. An editor running `stav-lsp` completes fields, categories, maintainers and architectures, and shows schema errors as you type. Without an editor, `stav check packages/<name>/package.stav` runs the same check.

## In CI

soarpkgs runs these on GitHub Actions:

| Workflow | Runs |
|---|---|
| Validate | `soar recipe check` on every pull request, then `soar recipe verify` on the packages it changes |
| Update packages | `soar recipe resolve` on a schedule, opening a pull request with the new pins |
| Release metadata | `soar recipe index` for each architecture, `soar json2db`, zstd, minisign, then a GitHub release |
