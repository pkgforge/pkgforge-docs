# FUSE

Most self-contained formats mount their own payload rather than unpacking it, and FUSE is what lets a normal user mount something. Whether you need anything installed for that depends on the runtime the package was built with.

::: tip Most soarpkgs packages need nothing
[onelfs](/formats/onelf) fall back from FUSE to namespaces to a private directory on their own. [AnyLinux AppImages](/formats/appimage#anylinux-appimages) ship a [uruntime](https://github.com/VHSgunzo/uruntime) with its own `squashfuse` and `dwarfs`, so it only calls `fusermount`. Where that is missing it retries under [user namespaces](/troubleshooting/namespaces), and where those are unavailable too it extracts into `TMPDIR`, runs, and cleans up. There is no `libfuse2` to install for these, and installing one changes nothing.
:::

Traditional AppImages, built with `linuxdeploy` or similar, are the ones that need FUSE on the host, usually the older `libfuse2` that many distributions no longer install by default.

## Common errors

```
fusermount: mount failed: Operation not permitted
```

```
Cannot mount AppImage, please check your FUSE setup
```

```
dlopen(): error loading libfuse.so.2
```

## Checking support

```bash
ls -l /dev/fuse          # should show: crw-rw-rw- 1 root root 10, 229 ...
fusermount3 --version
```

## Extract instead

The fix that needs nothing installed:

```bash
# AppImage, NixAppImage
./app.AppImage --appimage-extract-and-run
APPIMAGE_EXTRACT_AND_RUN=1 ./app.AppImage

# RunImage
./app.runimage --runtime-extract-and-run
RUNTIME_EXTRACT_AND_RUN=1 ./app.runimage

# onelf: force the private directory rung
ONELF_MODE=rundir ./app.onelf
```

Or unpack an AppImage once and run what comes out:

```bash
./app.AppImage --appimage-extract
./squashfs-root/AppRun
```

## Install FUSE

**Alpine**

```bash
apk add fuse fuse3
```

**Arch Linux and derivatives**

```bash
sudo pacman -S fuse2 fuse3
```

**Debian, Ubuntu and derivatives**

```bash
sudo apt install fuse3 libfuse2
```

On Ubuntu 24.04 and newer the package is `libfuse2t64`.

**Fedora**

```bash
sudo dnf install fuse fuse-libs fuse3
```

### "fuse: device not found"

The kernel module is not loaded. Load it with `sudo modprobe fuse`, or reboot after installing FUSE. In a container, pass `--device /dev/fuse` and the `SYS_ADMIN` capability, or extract instead.

## See also

- [AppImage troubleshooting](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)
- [Namespaces](/troubleshooting/namespaces)
