# Recipe

`packages/<name>/package.stav` is the part of a package that survives a version bump: who the package is, how to find out that a new release exists, and how to find the artifact for each architecture inside it. It is written once for every version. The literal values live in the [pin](/packaging/pin).

```stav
name        = "gh"
description = "GitHub CLI tool"
homepage    = ["https://cli.github.com"]
license     = "MIT"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, Development, RevisionControl]
repology    = ["github-cli"]

update github { repo = "cli/cli" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch = a
    url  = "https://github.com/cli/cli/releases/download/v#{self.version}/gh_#{self.version}_linux_#{goarch(a)}.tar.gz"
    root = "gh_#{self.version}_linux_#{goarch(a)}"
    install {
      LICENSE     = "LICENSE"
      "bin/gh"    = "bin/gh"
      "share/man" = "share/man"
    }
  }
}
```

`self.version` is the version being evaluated. Each pin supplies its own, so one recipe serves every pinned release. `#{...}` puts a value into a string.

## Package fields

Required: `name`, `description`, `homepage`, `license`, `maintainer`, `update`, and at least one `artifact`.

| Field | Type | Notes |
|---|---|---|
| `name` | string | The name a user installs. Lowercase letters, digits and `._+-`. |
| `description` | string | One line, no trailing period. |
| `homepage` | list of strings | At least one. |
| `license` | SPDX expression | Such as `"MIT"` or `"MIT OR Apache-2.0"`. Proprietary software is `"LicenseRef-Proprietary"`. |
| `maintainer` | set of ids | Ids from [`maintainers.stav`](#maintainers), written bare: `[qaidvoid]`. |

The rest are for exceptions, and are better left out than stated to repeat a default:

| Field | Default | State it when |
|---|---|---|
| `category` | none | always, in practice. Bare [freedesktop.org categories](https://specifications.freedesktop.org/menu-spec/latest/apa.html): `[ConsoleOnly, Utility]`. |
| `repology` | none | the project is known to [Repology](https://repology.org), under these names |
| `source` | the `github` repository of `update` | the source code lives somewhere else, as it does for a package built in [pkgforge/builds](/packaging/builds) |
| `note` | none | the host must provide something, such as a program or a kernel feature |
| `disabled` | none | the package should not be installable. The value is the reason. |
| `depends` | none | every artifact needs other packages from the tree at run time |

A `note` is for what a user genuinely needs told and no field says. Anything the package needs from the host goes here:

```stav
note = ["Requires Podman or Docker to run containers"]
```

## update

`update` answers one question: which release is current. It is read by `soar recipe resolve` and never by a client, because resolution has already happened by the time an index is built.

### github

```stav
update github { repo = "cli/cli" }
```

| Field | Default | Notes |
|---|---|---|
| `repo` | required | `owner/name` |
| `tag` | `r"v?(\d[^@]*)(?:@.*)?"` | A regular expression. Its first capture group is the version, and releases whose tag does not match are skipped. |
| `prerelease` | `false` | Follow prereleases too. |

The default drops a leading `v` and a build suffix after `@`, so `v1.2.0` and `1.2.0@2026-01-01_1` are both `1.2.0`. Set `tag` when one repository releases several things:

```stav
update github { repo = "pkgforge/builds", tag = r"nushell-v?(\d.*)" }
```

### html

For anything that is not a GitHub release, scrape a page. The first capture group of `pattern` is the version:

```stav
update html {
  url     = "https://dev.yorhel.nl/ncdu"
  pattern = r"ncdu-(\d+\.\d+(?:\.\d+)?)-linux"
}
```

The page can just as well be an API that returns JSON, as it is for a Gitea or Forgejo instance:

```stav
update html {
  url     = "https://git.crueter.xyz/api/v1/repos/QFRC/QDash/releases/latest"
  pattern = "\"tag_name\":\"([^\"]+)\""
}
```

### Packages served partly from pkgforge/builds

A package whose artifact for some architecture comes from [pkgforge/builds](/packaging/builds) tracks *that* repository rather than upstream, and states its real origin in `source`. Tracking upstream would resolve a version released there but not yet built here, and the version pinned has to be one every architecture can download.

```stav
source = "https://github.com/nushell/nushell"

update github { repo = "pkgforge/builds", tag = r"nushell-v?(\d.*)" }
```

## artifact

An artifact is one downloadable file for one architecture. The label is any unique name, usually the architecture itself.

```stav
artifact x86_64 {
  arch = x86_64
  url  = "https://github.com/Schniz/fnm/releases/download/v#{self.version}/fnm-linux.zip"
  install = { fnm = "bin/fnm" }
}
```

It is found by one of:

| Field | Notes |
|---|---|
| `url` | The download, computed from the version. |
| `asset` | A glob, ignoring case, that must match exactly one asset of the GitHub release once checksums and signatures are set aside. |

```stav
artifact "#{a}" {
  arch  = a
  asset = "*#{a}*.appimage"
}
```

What is installed from it:

| Field | For |
|---|---|
| `arch` | `x86_64`, `aarch64` or `riscv64`. Required. |
| `root` | The directory inside the archive that `install` paths start from. |
| `install` | Archive paths and where they go in the package. A directory brings everything below it. |
| `install_as` | Where a single-file artifact goes, when it is not simply the package's command, such as `bin/direnv`. `install` must stay empty. |
| `links` | Symbolic links, from the link to the target written into it. |
| `depends` | Packages this artifact alone needs. |
| `extra` | Side files this artifact alone needs. |

An AppImage, a onelf or a single executable needs none of them. Whether the download is an archive, compressed, or plain is read from the file itself.

### install

The destination is a path inside the package directory, so the directory it lands in says what the file is. `bin/` is a command, `share/man/` a manual page, `share/bash-completion/completions/`, `share/fish/vendor_completions.d/` and `share/zsh/site-functions/` shell completions. Soar links each of them where your system already looks.

```stav
install {
  COPYING            = "COPYING"
  rg                 = "bin/rg"
  "doc/rg.1"         = "share/man/man1/rg.1"
  "complete/rg.bash" = "share/bash-completion/completions/rg"
  "complete/rg.fish" = "share/fish/vendor_completions.d/rg.fish"
  "complete/_rg"     = "share/zsh/site-functions/_rg"
}
```

Keys that are not plain identifiers are quoted. A map can also be written inline, `install = { rg = "bin/rg" }`, or bound once with `let` and reused by several artifacts.

### links

Extra names for an installed file. The target is written into the link as given, so a target in the same directory is just its file name:

```stav
install {
  "7zz" = "bin/7zz"
}
links {
  "bin/7z"  = "7zz"
  "bin/7za" = "7zz"
}
```

### Every path stays inside

Install sources cannot leave the archive, and destinations, links and extras cannot leave the package. A path is written one way only: no `..`, `.` or empty parts. Breaking either rule is a schema error, not something caught at install time.

## Architectures

The architectures are `x86_64`, `aarch64` and `riscv64`. The common case declares the list once and loops over it:

```stav
let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch = a
    # url or asset, install, and so on
  }
}
```

The type on `let` is needed: `[x86_64, aarch64]` alone is a list of unknown names. An architecture an upstream does not serve is simply left out of the list, and nothing is published for it.

Upstreams name architectures differently. `goarch(a)` gives Go's names (`amd64`, `arm64`, `riscv64`), and anything else is a small function in the recipe:

```stav
fn upstream_arch(a: Arch) -> Str = match a {
  x86_64  => "x64"
  aarch64 => "arm64"
  _       => "#{a}"
}
```

When the URLs differ in ways a function does not capture, write an artifact for each architecture instead of a loop. The [nushell example](/packaging/examples#an-architecture-served-by-pkgforge-builds) mixes both.

## extra

A file the artifact does not carry, almost always a licence:

```stav
extra LICENSE { repo = "https://github.com/direnv/direnv", path = "LICENSE" }
```

The label is where the file is installed in the package. Name it by:

| Field | Notes |
|---|---|
| `repo` + `path` | A file in a forge repository. `soar recipe resolve` pins `path` to the commit the default branch is on, so the file a pin records never changes under it. GitHub, GitLab, Gitea, Forgejo and cgit are understood. |
| `url` | Only for a URL whose content never changes. |

An `extra` inside an `artifact` applies to that artifact alone.

## Licences

A licence is shipped when the project has one to ship.

- If the archive contains it, `install` takes it out.
- If not, an `extra` fetches it, pinned like anything else.
- For the GPL family the text is verbatim by requirement, so the index uses the shared copy in [`licenses/`](https://github.com/pkgforge/soarpkgs/tree/main/licenses) when the package installs no `LICENSE` of its own. This does **not** apply to MIT or BSD, whose text carries a per-project copyright line.
- Proprietary software usually has no licence file, only terms on a web page. Its licence is `LicenseRef-Proprietary`, and the page is not fetched and saved as `LICENSE`.

## maintainers

`maintainers.stav`, at the root of the tree, names everyone `maintainer` can refer to:

```stav
maintainer qaidvoid {
  name   = "QaidVoid"
  email  = "contact@qaidvoid.dev"
  github = "QaidVoid"
}
```

The label is the id: a lowercase letter, then lowercase letters, digits and `_`. `email` is optional. Add yourself in the same pull request as your first package.

## Things to know about stav

- `#{...}` puts a value in a string. `r"..."` is a raw string, which is what you want for regular expressions.
- An `if` condition cannot read `self`. A `match` in a value can.
- Stav has no spread for lists. `flatten([a, b])` joins lists and `union(a, b)` merges maps.
- A recipe can only import files in its own directory or below it, so each package directory is complete in itself.

The full language is documented in the [stav repository](https://github.com/laft-linux/stav).
