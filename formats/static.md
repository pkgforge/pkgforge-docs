# Static Binaries

A static package is one or more ELF executables with no `PT_INTERP`, so they need no libc on the host and run on any distribution of the right architecture. It is the format to prefer whenever a program can be built as one.

**In soarpkgs**: `static`, measured as `format = binary` and `abi = static` in the pin.

- No FUSE, namespaces or fonts needed
- Works on glibc, musl and non-FHS distributions alike
- Often arrives in an archive with its licence, manual pages and completions, which the recipe installs where they belong

## Sources

- **Upstream releases**, for nearly all of them. The [recipe](/packaging/recipe) names the asset and the pin records its hash. Nothing is built.
- **[pkgforge/builds](/packaging/builds)**, for the rest. A package ends up there only when upstream ships glibc-linked binaries, serves only some architectures, or publishes no releases.

Dynamically linked binaries are not published. They are not portable across distributions, which is the property this project rests on, so a program that cannot be built statically is shipped as a [onelf](/formats/onelf) or [AppImage](/formats/appimage) instead.

## Build profile

For the packages we build ourselves:

- musl, and statically linked. A dynamically linked result fails the build.
- Source pinned by commit, toolchain pinned by image digest
- [LTO](https://gcc.gnu.org/wiki/LinkTimeOptimization) and [PIE](https://en.wikipedia.org/wiki/Position-independent_code) where the project supports them
- [mimalloc](https://github.com/microsoft/mimalloc) preferred over musl's own allocator, which is slow enough to notice. Not always: it has caused segfaults on some old hardware.

Every built binary is checked before it is published: it is an ELF for the architecture it claims, it has no `PT_INTERP`, and it starts.

## Checking a binary

```sh
file ./tool    # "statically linked" or "static-pie linked"
ldd ./tool     # "not a dynamic executable"
```

::: info
A program that needs desktop integration, meaning a `.desktop` entry and an icon, is better shipped as an [AppImage](/formats/appimage) or [onelf](/formats/onelf).
:::
