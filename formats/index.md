# Package Formats

Formats that run on any Linux distribution without being installed into one.

| Format | In soarpkgs | Description |
|---|---|---|
| [Static](/formats/static) | `static` | A statically linked executable, needing no libc on the host |
| [onelf](/formats/onelf) | `onelf` | A directory packed into one self-contained executable |
| [AppImage](/formats/appimage) | `appimage` | A single-file application that mounts or extracts itself |
| [FlatImage](/formats/flatimage) | | A sandboxed container in a single file |
| [RunImage](/formats/runimage) | | A single-file Arch Linux container |
| [NixAppImage](/formats/nixappimage) | | An AppImage built from a Nix closure |
| [Archive](/formats/archive) | | A compressed archive that files are taken out of |

They are preferred in that order: a static binary whenever the program can be one, a onelf when it cannot, and an AppImage only when neither exists. The type is measured from the download when it is pinned. See the [requirements](/contributing/creating-packages#requirements).

Soar installs FlatImages, RunImages and NixAppImages too, from a [custom repository](/repositories/custom-repos), a URL or a local file, but soarpkgs does not publish them.

An archive is a container rather than a format of its own. A tarball holding a static binary is a `static` package whose recipe takes the binary out.

## Host requirements

Static binaries need nothing. The others may still want something from the host:

- [FUSE](/troubleshooting/fuse), to mount the payload. AnyLinux AppImages and onelfs fall back on their own, and traditional AppImages can extract instead.
- [Fonts](/troubleshooting/fonts), to render non-Latin characters, symbols and emoji
- [User namespaces](/troubleshooting/namespaces), as a fallback when FUSE is missing, and for application sandboxes

::: danger
Never run `strip`, `objcopy` or any other binary rewriting tool on an AppImage, onelf, FlatImage, RunImage or NixAppImage. They are not plain ELF binaries: the runtime is followed by the payload, and rewriting the ELF drops the payload, leaving only the runtime.
:::
