# RunImage

- **Author**: [@VHSgunzo](https://github.com/VHSgunzo)
- **Project**: [github.com/VHSgunzo/runimage](https://github.com/VHSgunzo/runimage)
- **Base**: an [Arch Linux rootfs](https://github.com/VHSgunzo/runimage-rootfs), with packages installed into it and the result repackaged

A RunImage is a single-file Linux container. It runs in unprivileged user namespaces, mounts a DwarFS or SquashFS payload through the [uruntime](https://github.com/VHSgunzo/uruntime), and does its containment with a statically compiled [bubblewrap](https://github.com/containers/bubblewrap). The binaries inside are static and wired up with [sharun](https://github.com/VHSgunzo/sharun), so nothing is taken from the host.

**In soarpkgs**: not published. Soar installs RunImages from a [custom repository](/repositories/custom-repos), a URL or a local file.

## Host requirements

- [User namespaces](/troubleshooting/namespaces): the real requirement, since the container is unprivileged. Kernel 5.0 or newer is recommended.
- [FUSE](/troubleshooting/fuse): preferred but not required. Without it the image runs unpacked:

  ```bash
  ./app.runimage --runtime-extract-and-run
  RUNTIME_EXTRACT_AND_RUN=1 ./app.runimage
  ```

- [Fonts](/troubleshooting/fonts), to render non-Latin characters, symbols and emoji

## Sandboxing

RunImages sandbox through bubblewrap, tuned with `RIM_UNSHARE_*` environment variables for the home directory, host processes and so on. See [usage](https://github.com/VHSgunzo/runimage#usage) for the full set.

## Quirks

::: danger
Never run `strip`, `objcopy` or any other binary rewriting tool on a RunImage. It is not a plain ELF binary, and rewriting it drops the payload, leaving only the runtime.
:::

- A RunImage carries a distribution rather than an application, so it is considerably larger than the equivalent AppImage or static binary.
- [pkgforge-dev/runimage-base](https://github.com/pkgforge-dev/runimage-base), which built the base images we used, is archived. Upstream's own rootfs is the live one.
