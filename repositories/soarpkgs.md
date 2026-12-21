# soarpkgs

[soarpkgs](https://github.com/pkgforge/soarpkgs) is the official package repository for [Soar](https://soar.qaidvoid.dev), and the only one PkgForge publishes. It is built in, so a fresh Soar installation needs nothing added to it.

- **600+ packages**: static binaries, onelfs, and AppImages where nothing better exists
- **Declarative**: every package is a [stav recipe](/packaging/recipe) and a [pin](/packaging/pin). Nothing in the tree executes.
- **Architectures**: `x86_64-linux`, `aarch64-linux` and `riscv64-linux`
- **Search**: [soarpkgs.qaidvoid.dev](https://soarpkgs.qaidvoid.dev)

## Structure

```
maintainers.stav
packages/<name>/
  package.stav           identity, update policy, how to find the artifacts
  <version>.pin.stav     what one release resolved to: URLs, hashes, measurements
```

See [Packaging](/packaging/) for the format.

## Package types

A package's type is measured from its download when it is pinned, not declared:

| Type | What it is |
|---|---|
| [`static`](/formats/static) | Statically linked executables, needing no libc on the host |
| [`onelf`](/formats/onelf) | A directory packed into a single self-contained executable |
| [`appimage`](/formats/appimage) | AppImages, mostly [AnyLinux AppImages](https://github.com/pkgforge-dev/Anylinux-AppImages) that bundle their own loader and libraries |

They are preferred in that order. A package must run on any recent distribution, including musl and non-FHS ones, with nothing installed first. See the [package requirements](/contributing/creating-packages#requirements).

## Where packages come from

Nearly all of them come straight from an upstream release: the recipe names the asset and the pin records its hash. Many AppImages come from [pkgforge-dev](https://github.com/orgs/pkgforge-dev/repositories), which makes AnyLinux AppImages of applications whose upstream publishes none, or one that only runs on the distribution it was built on.

The exceptions are built in [pkgforge/builds](/packaging/builds), which publishes ordinary GitHub releases that soarpkgs pins like anyone else's. A package is built there only when pinning upstream is impossible.

## FAQ

### Is this an AUR?

It borrows the idea of a community tree of package definitions, but not the model. AUR recipes build on your machine. soarpkgs never builds anything on yours, and nothing in the tree executes at all. A package is a URL and a hash, reviewed in a pull request before it is merged.

### Are there other repositories I should add?

No. soarpkgs is the only repository PkgForge publishes. Soar is not tied to it, though: if you find a third party repository, or want to [run your own](/repositories/custom-repos), Soar will use it.

### What happened to bincache and pkgcache?

They were the two prebuilt caches on GHCR that soarpkgs used to publish, one for static binaries and one for applications. Both are gone. soarpkgs publishes a single index per architecture, packages download from upstream, and the distinction lives in the package's type.

### What happened to SBUILD?

It was retired along with the caches. SBUILD was a YAML build script, and a package's hash was whatever the build happened to produce. Packages are now [declared](/packaging/), pinning upstream's own release artifact by hash.

### glibc or musl?

Neither, from the host. A static package has no program interpreter, so it needs no libc at all, and an AppImage or onelf carries its own. A binary that needs glibc or musl from the host is not accepted.

### How do I know a download was not tampered with?

The index is signed with minisign, and every artifact carries a BLAKE3 hash that was committed and reviewed. Soar checks both, independently, so a validly signed index carrying a wrong hash still fails at install. See [Security](/repositories/security).

### Which Soar version do I need?

Soar 0.13.0 or newer reads the current index. Older clients cannot, and need updating.
