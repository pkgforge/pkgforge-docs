# Pin

`packages/<name>/<version>.pin.stav` is one release of a package, written out literally. It records what was downloaded: the URL per architecture, its hashes, its size, and what the file turned out to be. This is the file a reviewer reads, and the source of everything the published index says about a release.

It is written by [`soar recipe resolve`](/packaging/tooling#resolve), never by hand, but it is committed and reviewed like anything else, which is the point of the format.

```stav
date = "2026-11-25T22:48:46Z"

artifact x86_64 {
  url    = "https://github.com/cli/cli/releases/download/v2.106.0/gh_2.106.0_linux_amd64.tar.gz"
  format = binary
  abi    = static
  blake3 = "4db141b62efcd0a52f17eaf41627fb95b6447f425c75f544f95edf7cfa599798"
  sha256 = "a476449fa9625413c54a3734eded62e9e480e49f421ff08e7f3b3879c059a033"
  size   = 15101741
}

extra LICENSE {
  url    = "https://raw.githubusercontent.com/cli/cli/0123456789abcdef0123456789abcdef01234567/LICENSE"
  blake3 = "..."
  sha256 = "..."
}
```

The version is the file name. The pin merges into the recipe evaluated at that version, so each `artifact` here fills in the artifact of the same label in the recipe.

| Field | Notes |
|---|---|
| `date` | When upstream published the release. Recorded because a version made from a commit hash has no order of its own. |
| `url` | The resolved download, with `asset` globs and `#{self.version}` already applied. |
| `blake3` | What Soar verifies the download against. |
| `sha256` | What forges report for an asset, so it can be cross-checked against the release's own checksums. |
| `size` | Bytes. |
| `format` | What the file installs, read from its magic bytes: `binary`, `appimage` or `onelf`. |
| `abi` | What the file needs from the host, measured from the download. |

## format

| format | means | index `pkg_type` |
|---|---|---|
| `binary` | plain executables, whether the file is one, is compressed, or is an archive that `install` takes them out of | `static` |
| `onelf` | a [onelf](/formats/onelf), as the file itself or taken out of an archive | `onelf` |
| `appimage` | an AppImage, as the file itself or taken out of an archive | `appimage` |

## abi

| abi | means |
|---|---|
| `static` | no program interpreter. Runs on any Linux kernel. |
| `musl` | dynamically linked against musl |
| `glibc(min = "2.17")` | dynamically linked against glibc, at least that version |
| `bundled` | carries its own loader and libraries, as an AnyLinux AppImage or a onelf does |

soarpkgs accepts `static` and `bundled`. The others are measured so that a package that would not run everywhere is visible in the diff. See the [package requirements](/contributing/creating-packages#requirements).

::: tip
Pins carried over from the earlier TOML format may lack `abi`, or carry an `extra` with a URL and no hash. The next `soar recipe resolve` of the package fills them in.
:::

## Extras are pinned too

An `extra` named by `repo` and `path` is resolved to the commit the repository's default branch was on, so the URL in the pin never changes under it. A licence edited upstream shows up as a diff on the next bump rather than silently.

## Why a pin is checked against its recipe

A pin is evaluated with the current recipe. A recipe change that no longer fits an old pin, such as an install path the old archive lacks or an artifact label that no longer exists, is an error from `soar recipe check`, rather than an old version that silently stops installing.

Resolving a release whose tag has moved, such as `continuous` or `nightly`, replaces the pin it used to resolve to.

## Several versions at once

A package directory may hold more than one pin. Each becomes its own entry in the index, so an older release stays installable after a newer one is pinned:

```bash
soar install ripgrep@15.2.0
```

Old pins are pruned from time to time, keeping the latest per package.
