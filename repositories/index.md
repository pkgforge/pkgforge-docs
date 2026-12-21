# Repositories

Soar installs packages. It does not build or host them. A repository publishes a metadata index, and Soar reads that index to search, install and update. [soarpkgs](/repositories/soarpkgs) is the official repository and is built into Soar, but any repository that publishes an index Soar can read works the same way.

## How soarpkgs gets to your machine

```
github.com/pkgforge/soarpkgs
  packages/<name>/package.stav       recipe, reviewed in a pull request
  packages/<name>/<version>.pin.stav URL + BLAKE3 + SHA-256, reviewed in the same pull request
        |
        |  soar recipe index, per architecture (no network, no build)
        v
  GitHub release
    metadata-<arch>-linux.sdb.zstd   + .sig (minisign)
        |
        |  soar sync: verify the signature, load the index
        v
  soar install
    download from the upstream URL, verify BLAKE3, install under your home
```

1. A contributor adds or changes a recipe and its pin, and opens a pull request.
2. CI runs `soar recipe check`, then `soar recipe verify` on the changed packages, downloading each artifact and comparing it against the pin.
3. After review and merge, the index is generated for each architecture, converted to SQLite, compressed, signed with minisign and published as a GitHub release, twice a week.
4. Soar fetches the index for its architecture, checks the signature, and installs packages straight from the upstream URLs, checking each download against its BLAKE3 hash.

Packages are not mirrored. The bytes you download are the ones upstream published, and the hash says which ones those are.

## Architectures

| Architecture | Notes |
|---|---|
| `x86_64-linux` | Nearly every package |
| `aarch64-linux` | Nearly every package |
| `riscv64-linux` | Thinner, since fewer upstreams publish for it. [pkgforge/builds](/packaging/builds) fills some gaps. |

## Topics

- [soarpkgs](/repositories/soarpkgs), the official repository
- [Metadata](/repositories/metadata), the index format and where it is published
- [Security](/repositories/security), what is verified and by whom
- [Custom Repositories](/repositories/custom-repos), adding another repository or running your own
