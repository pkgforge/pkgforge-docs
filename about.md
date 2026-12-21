# About PkgForge

[PkgForge](https://github.com/pkgforge) provides portable packages and static binaries for Linux, and builds [Soar](https://github.com/pkgforge/soar), the package manager that installs them.

The two are deliberately separate. Soar reads a metadata index and installs what it finds. It does not build or host anything. [soarpkgs](/repositories/soarpkgs) produces that index from a tree of declarative recipes. Either side can be replaced without the other, which is why [running your own repository](/repositories/custom-repos) is supported rather than a fork.

## Projects

| Project | What it is |
|---|---|
| [Soar](https://github.com/pkgforge/soar) | The package manager. One static binary, no root, any distribution. [Docs](https://soar.qaidvoid.dev) |
| [soarpkgs](https://github.com/pkgforge/soarpkgs) | The official repository: stav recipes, each pinned by hash. [Search](https://soarpkgs.qaidvoid.dev) |
| [builds](https://github.com/pkgforge/builds) | Reproducible builds of the few packages that cannot be pinned from upstream. See [Builds](/packaging/builds). |
| [aeris](https://github.com/pkgforge/aeris) | An experimental GUI that drives Soar and other package managers you already have. |
| [Anylinux-AppImages](https://github.com/pkgforge-dev/Anylinux-AppImages) | AppImages that run on any distribution. See [AppImage](/formats/appimage). |

## Organizations

| Organization | Purpose |
|---|---|
| [pkgforge](https://github.com/pkgforge) | Core projects: Soar, soarpkgs, builds and these docs |
| [pkgforge-dev](https://github.com/pkgforge-dev) | Development and experimental projects, mostly making upstream applications portable enough to package. Many of the AppImages in soarpkgs come from here. |
| [pkgforge-community](https://github.com/pkgforge-community) | Community-maintained forks of dependencies, with history preserved |

## Principles

1. **Portability.** A package runs on any recent distribution, glibc, musl or non-FHS, without the user installing anything first.
2. **Nothing executes.** A package is a URL, a hash and a list of paths. There is no build script to trust.
3. **Verifiable.** Anyone can download a pinned URL, hash it and compare it against the tree.
4. **Static first.** A static binary whenever the program can be one, a onelf when it cannot, and an AppImage only when neither exists.
5. **Upstream first.** We pin what upstream publishes, and build only when that is impossible.

## History

The full story, as [@Azathothas](https://github.com/Azathothas) told it, is in [History & Lore](/lore). In short:

- **July 2023**: [Toolpacks](https://github.com/Azathothas/Toolpacks) starts as scripts and repositories for fetching precompiled static binaries
- **November 2023**: [Hysp](https://github.com/pwnwriter/hysp), the first package manager for Toolpacks
- **September 2024**: pkgcache is created for AppImages and other portable formats, beside bincache for static binaries
- **October 2024**: [Soar](https://github.com/pkgforge/soar) receives its first commit
- **November 2024**: the PkgForge organization is created, and [soarpkgs](https://github.com/pkgforge/soarpkgs) with it
- **January 2025**: Toolpacks is archived
- **2026**: bincache, pkgcache and SBUILD are retired. soarpkgs becomes a single index of declarative manifests that pin upstream releases by hash, and the few packages that need building move to [pkgforge/builds](/packaging/builds). Soar 0.13 is the first release to read it.
- **December 2026**: the manifests become typed [stav](https://github.com/laft-linux/stav) recipes, managed with `soar recipe`

## Contact

- **Discord**: [discord.gg/djJUs48Zbu](https://discord.gg/djJUs48Zbu), the primary and most active channel
- **Issues**: [soar](https://github.com/pkgforge/soar/issues) for the package manager, [soarpkgs](https://github.com/pkgforge/soarpkgs/issues) for packages
