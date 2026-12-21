# Archive

A plain compressed archive, extracted rather than run as a single file. The [recipe](/packaging/recipe#install) says what to take out of it and where each file lands, so a tarball carrying a binary, a manual page and shell completions ends up integrated the same way a native package would be.

An archive is a container rather than a format of its own. Whether the download is an archive, compressed, or plain is read from the file itself, and the package's type names what comes out of it. A tarball holding a static binary is a `static` package. An archive holding an AppImage or onelf is that.

```stav
artifact "#{a}" {
  arch  = a
  asset = "ripgrep-#{self.version}-#{a}-unknown-linux-musl.tar.gz"
  root  = "ripgrep-#{self.version}-#{a}-unknown-linux-musl"
  install {
    rg         = "bin/rg"
    "doc/rg.1" = "share/man/man1/rg.1"
  }
}
```

An archive that is not portable as published has to be made portable before it can be shipped, with [sharun](https://github.com/VHSgunzo/sharun), [wrappe](https://github.com/Systemcluster/wrappe) or [onelf](/formats/onelf). That is a build, so it happens in [pkgforge/builds](/packaging/builds) or [pkgforge-dev](https://github.com/pkgforge-dev) rather than in a recipe.
