# onelf

- **Author**: [@QaidVoid](https://github.com/QaidVoid)
- **Project**: [github.com/QaidVoid/onelf](https://github.com/QaidVoid/onelf)
- **Docs**: [onelf.qaidvoid.dev](https://onelf.qaidvoid.dev)

onelf packs a directory into a single self-contained ELF executable. The file is a static musl runtime stub, followed by a compressed payload, a zstd-compressed manifest and a footer. The runtime knows how to bring the payload up.

It covers the case a static binary cannot: a program that comes with its own libraries or data files, where upstream ships something dynamically linked and there is nothing to link statically instead.

**In soarpkgs**: `onelf`, preferred over an AppImage whenever a static binary is not possible. The artifact is the package. They come from upstreams that publish onelfs, from [onelf-pkgs](https://github.com/onelf-pkgs), and from [pkgforge/builds](/packaging/builds).

## Host requirements

Nothing in particular. The runtime tries a ladder of execution modes and uses the first one the host supports. [Fonts](/troubleshooting/fonts) are still the host's, so non-Latin characters, symbols and emoji need them installed.

## Execution modes

```
memfd                 a static single binary, straight into an anonymous fd
userns + FUSE         private mount, invisible, torn down by the kernel
fusermount3 + FUSE    host-visible mount, still lazy
userns + tmpfs        extracted into a private tmpfs
runtime directory     extracted into a private per-user directory
persistent cache      only on request
```

Every rung but the last leaves nothing behind when the application exits. Mounting is preferred over extracting wherever the host allows it, since it decompresses blocks on demand and starts fast regardless of package size.

The runtime directory rung is what makes the ladder work. A host with no `/dev/fuse`, no unprivileged [user namespaces](/troubleshooting/namespaces) and no `fusermount3` still has a writable runtime directory, so the package still runs.

The persistent cache is the one mode that leaves something on disk, so the runtime never falls into it on its own. It is used when the package was built with it, when `ONELF_CACHE=1` is set, or when asked for explicitly.

`ONELF_MODE` forces a particular rung, which helps narrow down a problem. A forced mode that fails is an error rather than a fallback:

```bash
ONELF_MODE=fuse   ./myapp.onelf
ONELF_MODE=rundir ./myapp.onelf
```

See [execution modes](https://onelf.qaidvoid.dev/guide/execution-modes) for what each one requires and costs.

## Dependency sets

A onelf can run on a shared dependency set, such as GTK, instead of bundling it. Soar 0.14.2 and newer fetch the sets a package pins when it is installed, check each against its pinned BLAKE3, and share one copy between every package that uses it. See [onelf dependency sets](https://soar.qaidvoid.dev/install#onelf-dependency-sets).

## Quirks

::: danger
Never run `strip`, `objcopy` or any other binary rewriting tool on a onelf. They rewrite the ELF and drop everything past it, which is where the manifest and payload live.
:::

- Desktop entries and icons follow the `.onelf/` convention inside the payload, which is how Soar finds them for desktop integration.
- On Ubuntu 23.10 and later, AppArmor restricts unprivileged user namespaces for binaries without an installed profile, which a downloaded file never has. Those hosts land on the `fusermount3` rung instead, which works the same way but leaves a mount visible to other processes.
