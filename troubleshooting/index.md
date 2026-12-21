# Troubleshooting

What a portable package can still want from the host, and what to do when it is missing. Static binaries need none of it.

| Problem | Solution |
|---|---|
| `Cannot mount AppImage`, `fusermount: mount failed`, `libfuse.so.2` | [Extract instead, or install FUSE](/troubleshooting/fuse) |
| Boxes instead of characters, missing emoji | [Install fonts](/troubleshooting/fonts) |
| `clone failed: Operation not permitted`, user namespace errors | [Enable user namespaces](/troubleshooting/namespaces) |

For problems with Soar itself, such as syncing, rate limits or signature errors, see [Soar's docs](https://soar.qaidvoid.dev/configuration#common-issues). For a package that fails in a way none of this explains, open a [broken package issue](https://github.com/pkgforge/soarpkgs/issues/new/choose).
