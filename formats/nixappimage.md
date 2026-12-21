# NixAppImage

- **Author**: [@ralismark](https://github.com/ralismark), with [others](https://github.com/NixOS/bundlers)
- **Project**: [github.com/ralismark/nix-appimage](https://github.com/ralismark/nix-appimage)
- **Sources**: [nixpkgs](https://github.com/NixOS/nixpkgs)

An AppImage produced by a [Nix bundler](https://github.com/NixOS/bundlers) rather than assembled by hand. The derivation's full closure goes into the image, which is what makes it portable: every dependency is present by construction, with nothing taken from the host and no dependency on the host's glibc.

```bash
nix bundle --bundler github:ralismark/nix-appimage nixpkgs#hello
```

The result is a [type 2 AppImage](https://github.com/AppImage/AppImageSpec/blob/master/draft.md#type-2-image-format), a runtime followed by a SquashFS filesystem, so everything true of a traditional [AppImage](/formats/appimage) is true of this one too.

**In soarpkgs**: not published. Soar installs NixAppImages from a [custom repository](/repositories/custom-repos), a URL or a local file.

## Host requirements

- [User namespaces](/troubleshooting/namespaces): required. The bundle has to put the Nix store where the closure expects it, which is what namespaces are for.
- [FUSE](/troubleshooting/fuse), to mount the SquashFS, with `--appimage-extract-and-run` as the fallback
- [Fonts](/troubleshooting/fonts), to render non-Latin characters, symbols and emoji

## Known issues

- **OpenGL**: graphics drivers are the one thing a closure cannot bring, since they have to match the host, so GL applications generally do not run off NixOS without something like [nixGL](https://github.com/guibou/nixGL). See [nixpkgs#9415](https://github.com/NixOS/nixpkgs/issues/9415).
- **Desktop integration**: `.desktop` files and icons are copied on a best-effort basis, so an application may run fine and still not appear in a launcher.
- **Size**: roughly 2 to 5 times larger than the other formats, the cost of shipping the whole closure.
- Plain files in the root directory are not visible to the bundled application.

## Quirks

::: danger
Never run `strip`, `objcopy` or any other binary rewriting tool on a NixAppImage. It is not a plain ELF binary, and rewriting it drops the SquashFS payload, leaving only the runtime.
:::

[pkgforge/nix-appimage](https://github.com/pkgforge/nix-appimage), our fork with bubblewrap and a universal AppRun, is archived. Upstream is the live one.
