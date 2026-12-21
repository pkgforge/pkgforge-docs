# AppImage

[AppImage](https://appimage.org/) packages an application as a single executable file: a runtime followed by a compressed filesystem that the runtime mounts or extracts.

**In soarpkgs**: `appimage`, the last choice. A [static binary](/formats/static) or a [onelf](/formats/onelf) is preferred whenever the project can provide one, and an AppImage is accepted only when neither exists.

The artifact is the package, so a recipe normally just finds it with `asset = "*#{a}*.appimage"` and installs nothing out of it.

## Sources

- **Upstream's own AppImage**, where it exists, is maintained, and is portable
- **[pkgforge-dev](https://github.com/pkgforge-dev)**, otherwise, most often through [Anylinux-AppImages](https://github.com/pkgforge-dev/Anylinux-AppImages)

## AnyLinux AppImages

Most AppImages in soarpkgs are [AnyLinux AppImages](https://github.com/pkgforge-dev/Anylinux-AppImages), 400+ applications maintained by [@Samueru-sama](https://github.com/Samueru-sama) and others at pkgforge-dev. They bundle everything they need instead of depending on host libraries, which is what most other AppImages get wrong:

- **No dependency on the host libc.** They work on glibc and musl systems alike, and on distributions far older than the build machine.
- **No FHS layout required.** They run directly on NixOS and Guix, with no wrapper.
- **No FUSE required.** The [uruntime](https://github.com/VHSgunzo/uruntime) they ship mounts with FUSE where `fusermount` exists, falls back to [user namespaces](/troubleshooting/namespaces) where it does not, and falls back again to extracting into `TMPDIR` and running from there.
- **Smaller**, thanks to [DwarFS](https://github.com/mhx/dwarfs) and [debloated packages](https://github.com/pkgforge-dev/archlinux-pkgs-debloated).

Most are made with [sharun](https://github.com/pkgforge-dev/Anylinux-sharun). See the [FAQ](https://github.com/pkgforge-dev/Anylinux-AppImages/blob/main/FAQ.md), [how to make these](https://github.com/pkgforge-dev/Anylinux-AppImages/blob/main/HOW-TO-MAKE-THESE.md), and the [size comparison against Flatpak](https://github.com/pkgforge-dev/Anylinux-AppImages/blob/main/disk-usage-vs-flatpak.md).

## Host requirements

What an AppImage needs from the host depends on which kind it is.

**AnyLinux AppImages** need effectively nothing. There is no `libfuse2` to install and no FHS layout to satisfy. [Fonts](/troubleshooting/fonts) are still the host's, so non-Latin characters, symbols and emoji need them installed.

**Traditional AppImages**, built with `linuxdeploy` or similar, ask for more: [FUSE](/troubleshooting/fuse) to mount themselves, an FHS-compliant system, and a glibc no older than the one they were built against. Where FUSE is unavailable, extract instead:

```bash
./app.AppImage --appimage-extract-and-run
APPIMAGE_EXTRACT_AND_RUN=1 ./app.AppImage
```

## Sandboxing

AppImages have no built-in sandboxing. An AppImage you run has whatever access your user does.

[simple-appimage-sandbox](https://github.com/Samueru-sama/simple-appimage-sandbox) wraps one in [bubblewrap](https://github.com/containers/bubblewrap) from POSIX shell. [aisap](https://github.com/mgord9518/aisap) does the same job but is no longer actively maintained.

## Quirks

::: danger
Never run `strip`, `objcopy` or any other binary rewriting tool on an AppImage. It is not a plain ELF binary, and rewriting it drops the SquashFS or DwarFS payload, leaving only the runtime.
:::

::: warning NixOS
Do not run an AnyLinux AppImage through `appimage-run`. It mounts the image itself instead of letting the image run itself, and expects SquashFS, so a DwarFS one fails with `ERROR: Can't find a valid SQUASHFS superblock`. These need no FHS wrapper on NixOS, so disabling `appimage-run` is the whole fix.

The [NixOS wiki page](https://wiki.nixos.org/wiki/Appimage) applies to traditional SquashFS AppImages, which do need an FHS environment and host libraries.
:::

::: info Thumbnails
A DwarFS AppImage needs a thumbnailer that understands DwarFS. [appimage-thumbnailer](https://github.com/kem-a/appimage-thumbnailer) and [simple-appimage-thumbnailer](https://github.com/Samueru-sama/simple-appimage-thumbnailer) both do.
:::

## See also

- [AppImage documentation](https://docs.appimage.org/)
- [FUSE](/troubleshooting/fuse)
