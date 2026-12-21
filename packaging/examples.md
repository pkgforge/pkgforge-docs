# Examples

Real recipes from [soarpkgs](https://github.com/pkgforge/soarpkgs/tree/main/packages), one per common shape. Each is the whole `package.stav`. The pin next to it is written by `soar recipe resolve`.

## A static binary in an archive

The most common shape. The archive carries the binary, a licence, a manual page and completions, and `install` takes each out to where it belongs.

```stav
name        = "ripgrep"
description = "A search tool that combines the usability of ag with the raw speed of grep"
homepage    = ["https://github.com/BurntSushi/ripgrep"]
license     = "MIT OR Unlicense"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, Utility]
repology    = ["ripgrep"]

update github { repo = "BurntSushi/ripgrep" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch  = a
    asset = "ripgrep-#{self.version}-#{a}-unknown-linux-musl.tar.gz"
    root  = "ripgrep-#{self.version}-#{a}-unknown-linux-musl"
    install {
      COPYING            = "COPYING"
      "LICENSE-MIT"      = "LICENSE-MIT"
      UNLICENSE          = "UNLICENSE"
      rg                 = "bin/rg"
      "complete/rg.bash" = "share/bash-completion/completions/rg"
      "complete/rg.fish" = "share/fish/vendor_completions.d/rg.fish"
      "doc/rg.1"         = "share/man/man1/rg.1"
      "complete/_rg"     = "share/zsh/site-functions/_rg"
    }
  }
}
```

## A bare binary

The release asset is the executable itself, named after the architecture. `install_as` gives it its command name, and the licence comes from the repository.

```stav
name        = "direnv"
description = "Unclutter your .profile - per-directory shell configuration"
homepage    = ["https://direnv.net"]
license     = "MIT"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, Shell, Development]
repology    = ["direnv"]

update github { repo = "direnv/direnv" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch       = a
    url        = "https://github.com/direnv/direnv/releases/download/v#{self.version}/direnv.linux-#{goarch(a)}"
    install_as = "bin/direnv"
  }
}

extra LICENSE { repo = "https://github.com/direnv/direnv", path = "LICENSE" }
```

## An AppImage

An AppImage is the package, so the recipe only has to find it. This one comes from [pkgforge-dev](https://github.com/pkgforge-dev), whose releases carry one AppImage per architecture.

```stav
name        = "12to11"
description = "Tool for running Wayland applications on an X server"
homepage    = ["https://git.linuxping.win/12to11/12to11"]
license     = "GPL-3.0-only"
maintainer  = [samueru_sama]
category    = [System, Utility]

update github { repo = "pkgforge-dev/12to11-AppImage" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch  = a
    asset = "*#{a}*.appimage"
  }
}
```

No licence is fetched: GPL texts are shared, from [`licenses/`](https://github.com/pkgforge/soarpkgs/tree/main/licenses).

## A onelf

Like an AppImage, a [onelf](/formats/onelf) is the package.

```stav
name        = "aeris"
description = "Manages your package managers"
homepage    = ["https://github.com/pkgforge/aeris"]
license     = "MIT"
maintainer  = [qaidvoid]
category    = [System, PackageManager]

update github { repo = "pkgforge/aeris" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch = a
    url  = "https://github.com/pkgforge/aeris/releases/download/v#{self.version}/aeris-#{a}-linux.onelf"
  }
}

extra LICENSE { repo = "https://github.com/pkgforge/aeris", path = "LICENSE" }
```

## Extra names and a host requirement

`links` adds commands that point at the one installed file, and `note` tells the user what the host must provide.

```stav
name        = "distrobox"
description = "Use any Linux distribution inside your terminal"
homepage    = ["https://github.com/89luca89/distrobox"]
license     = "GPL-3.0-only"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, System, Utility]
repology    = ["distrobox"]
source      = "https://github.com/89luca89/distrobox"
note        = ["Requires Podman or Docker to run containers"]

update github { repo = "onelf-pkgs/distrobox" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch       = a
    url        = "https://github.com/onelf-pkgs/distrobox/releases/download/v#{self.version}/distrobox-#{a}.onelf"
    install_as = "bin/distrobox"
    links {
      "bin/distrobox-create" = "distrobox"
      "bin/distrobox-enter"  = "distrobox"
      "bin/distrobox-rm"     = "distrobox"
    }
  }
}
```

`source` points at the real upstream, because `update` follows the repository the onelf is published from.

## Upstream's own architecture names

A function maps soar's architectures onto upstream's, and `asset` globs for the archive.

```stav
name        = "7zip"
description = "File archiver with a high compression ratio"
homepage    = ["https://7-zip.org", "https://github.com/ip7z/7zip"]
license     = "LGPL-2.0-only"
maintainer  = [qaidvoid]
category    = [Archiving, Compression, Utility]
repology    = ["7zip"]

update github { repo = "ip7z/7zip" }

fn upstream_arch(a: Arch) -> Str = match a {
  x86_64  => "x64"
  aarch64 => "arm64"
  _       => "#{a}"
}

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch  = a
    asset = "*linux-#{upstream_arch(a)}*.tar.xz"
    install {
      "License.txt" = "License.txt"
      "7zz"         = "bin/7zz"
    }
    links {
      "bin/7z"  = "7zz"
      "bin/7za" = "7zz"
      "bin/7zr" = "7zz"
    }
  }
}
```

## URLs that differ per architecture

When the names follow no pattern, write each artifact out and share what is common with `let`.

```stav
name        = "fnm"
description = "Fast and simple Node.js version manager, built in Rust"
homepage    = ["https://github.com/Schniz/fnm"]
license     = "GPL-3.0-only"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, Development, Utility]
repology    = ["fnm"]

update github { repo = "Schniz/fnm" }

let files: Map<Str, Str> = { fnm = "bin/fnm" }

artifact x86_64 {
  arch    = x86_64
  url     = "https://github.com/Schniz/fnm/releases/download/v#{self.version}/fnm-linux.zip"
  install = files
}

artifact aarch64 {
  arch    = aarch64
  url     = "https://github.com/Schniz/fnm/releases/download/v#{self.version}/fnm-arm64.zip"
  install = files
}
```

## A version scraped from a web page

Not every upstream publishes on GitHub. `update html` finds the version on a page, and the licence comes from a Forgejo instance.

```stav
name        = "ncdu"
description = "Disk usage analyzer with an ncurses interface"
homepage    = ["https://dev.yorhel.nl/ncdu"]
license     = "MIT"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, Filesystem, Utility]
repology    = ["ncdu"]
source      = "https://code.blicky.net/yorhel/ncdu"

update html {
  url     = "https://dev.yorhel.nl/ncdu"
  pattern = r"ncdu-(\d+\.\d+(?:\.\d+)?)-linux"
}

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch = a
    url  = "https://dev.yorhel.nl/download/ncdu-#{self.version}-linux-#{a}.tar.gz"
    install {
      ncdu = "bin/ncdu"
    }
  }
}

extra LICENSE { repo = "https://code.blicky.net/yorhel/ncdu", path = "LICENSES/MIT.txt" }
```

## An architecture served by pkgforge/builds

Upstream publishes static musl builds for x86_64 and aarch64 but not riscv64, so [pkgforge/builds](/packaging/builds) builds that one. The version follows the builds release, so it is never one that riscv64 cannot download yet.

```stav
name        = "nushell"
description = "A new type of shell"
homepage    = ["https://www.nushell.sh"]
license     = "MIT"
maintainer  = [qaidvoid]
category    = [ConsoleOnly, System, Utility]
repology    = ["nushell"]
source      = "https://github.com/nushell/nushell"

update github { repo = "pkgforge/builds", tag = r"nushell-v?(\d.*)" }

let files: Map<Str, Str> = { nu = "bin/nu", LICENSE = "LICENSE" }

let arches: List<Arch> = [x86_64, aarch64]

for a in arches {
  artifact "#{a}" {
    arch    = a
    url     = "https://github.com/nushell/nushell/releases/download/#{self.version}/nu-#{self.version}-#{a}-unknown-linux-musl.tar.gz"
    root    = "nu-#{self.version}-#{a}-unknown-linux-musl"
    install = files
  }
}

artifact riscv64 {
  arch    = riscv64
  url     = "https://github.com/pkgforge/builds/releases/download/nushell-#{self.version}/nushell-#{self.version}-riscv64-linux.tar.gz"
  install = files
}
```
