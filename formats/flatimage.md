# FlatImage

- **Author**: [@ruanformigoni](https://github.com/ruanformigoni)
- **Project**: [github.com/flatimage/flatimage](https://github.com/flatimage/flatimage)
- **Docs**: [flatimage.github.io/docs](https://flatimage.github.io/docs)

A FlatImage is closer to a container than to a single packaged application. It carries a whole subsystem, Alpine with `apk` or Arch with `pacman`, and its configuration lives in reserved space inside the ELF itself, so permissions, environment and bindings can be changed after the fact without rebuilding.

The payload is DwarFS, decompressed on the fly, and the tools to bring it up are statically linked and embedded.

**In soarpkgs**: not published. Soar installs FlatImages from a [custom repository](/repositories/custom-repos), a URL or a local file.

## Host requirements

- [User namespaces](/troubleshooting/namespaces): the real requirement. The container is brought up unprivileged, so without them there is nothing to run in.
- [FUSE](/troubleshooting/fuse), to mount the DwarFS payload. The tools are embedded, so there is nothing to install.
- [Fonts](/troubleshooting/fonts), to render non-Latin characters, symbols and emoji

## Sandboxing

FlatImages sandbox by default, and the default is no access at all. Permissions are granted explicitly:

```bash
./alpine.flatimage fim-perms add xorg,wayland,network,audio
```

See [fim-perms](https://flatimage.github.io/docs/cmd/perms/) for the full list.

## Quirks

::: danger
Never run `strip`, `objcopy` or any other binary rewriting tool on a FlatImage. It is not a plain ELF binary, and rewriting it drops the payload and its configuration.
:::

- An application that works in another format may still need a permission granted here before it does anything visible, since nothing is allowed until it is asked for.
- The project moved from `ruanformigoni/flatimage` to its own [flatimage](https://github.com/flatimage) organization. The old URL still redirects.
