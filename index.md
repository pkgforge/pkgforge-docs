---
layout: home

hero:
  name: pkgforge
  text: Portable packages for Linux
  tagline: A package manager, a package repository, and the tools for making software that runs on any Linux distribution, without root and without touching the host
  image:
    src: /mark.svg
    alt: The pkgforge anvil
  actions:
    - theme: brand
      text: Browse Packages
      link: https://soarpkgs.qaidvoid.dev
    - theme: alt
      text: Soar Docs
      link: https://soar.qaidvoid.dev
    - theme: alt
      text: Add a Package
      link: /contributing/creating-packages

features:
  - title: Runs Anywhere
    details: Packages must run on glibc, musl and non-FHS distributions alike, with nothing installed on the host first.
  - title: Nothing Executes
    details: A package is a typed stav recipe and a pin. Nothing in the tree runs, so a package is a URL, a hash and a list of paths you can read in a diff.
  - title: Verifiable by Anyone
    details: The index is signed with minisign and every download is checked against a BLAKE3 hash. Download the pinned URL, hash it, compare.
  - title: Static First
    details: A static binary whenever the program can be one, a onelf when it cannot, and an AppImage only when neither exists.
---

## Quick Start

Install [Soar](https://soar.qaidvoid.dev), the package manager:

```bash
curl -fsSL "https://soar.qaidvoid.dev/install.sh" | sh
```

Then install packages:

```bash
soar sync                # fetch repository metadata
soar search ripgrep      # find a package
soar install ripgrep     # install it
soar update              # update everything
soar remove ripgrep      # remove it
```

[soarpkgs](/repositories/soarpkgs), the official repository, is built in. A fresh Soar needs nothing added to it.

## How Packages Are Made

Every package in [soarpkgs](https://github.com/pkgforge/soarpkgs) is a short [stav](https://github.com/laft-linux/stav) recipe that says where upstream publishes its release, and a pin that records what that release resolved to:

```stav
name        = "ripgrep"
description = "A search tool that combines the usability of ag with the raw speed of grep"
homepage    = ["https://github.com/BurntSushi/ripgrep"]
license     = "MIT OR Unlicense"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, Utility]

update github { repo = "BurntSushi/ripgrep" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch    = a
    asset   = "ripgrep-#{self.version}-#{a}-unknown-linux-musl.tar.gz"
    root    = "ripgrep-#{self.version}-#{a}-unknown-linux-musl"
    install = { rg = "bin/rg", "doc/rg.1" = "share/man/man1/rg.1" }
  }
}
```

`soar recipe resolve` downloads the release and writes its URL, BLAKE3 and SHA-256 into a pin next to the recipe. Both files are reviewed in the pull request. See [Packaging](/packaging/) for the format, or [Creating Packages](/contributing/creating-packages) to add one.
