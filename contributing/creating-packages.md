# Creating Packages

A package in [soarpkgs](https://github.com/pkgforge/soarpkgs) is a [recipe](/packaging/recipe) that says where upstream publishes its release, and a [pin](/packaging/pin) that records what that release resolved to. You write the first. `soar recipe` writes the second.

## Requirements

A package must run on any recent Linux distribution without the user installing anything first. That includes musl distributions such as Alpine and non-FHS distributions such as NixOS, not only glibc distributions like Ubuntu. A package that works on only some of them is not accepted.

### Preferred formats

Use the first of these the project can provide:

1. A [static binary](/formats/static)
2. A [onelf](/formats/onelf), when a static binary is not possible
3. An [AppImage](/formats/appimage), when neither of the above is available

### Binaries

Binaries must be statically linked. A binary that needs a shared library from the host is not accepted, even a common one such as glibc or OpenSSL.

```sh
file ./tool    # should say "statically linked" or "static-pie linked"
ldd ./tool     # should say "not a dynamic executable"
```

`soar recipe resolve` measures this too, and writes it into the pin as `abi = static`.

### AppImages, onelfs and other bundles

The bundle must provide everything it needs, including its own loader and libraries. It may carry them or fetch them itself at runtime, as long as the user does not have to install anything on the host.

An AppImage must not depend on FUSE. Many systems do not have it, and it is often unavailable in containers, so it must still start when FUSE is missing. [AnyLinux AppImages](https://github.com/pkgforge-dev/Anylinux-AppImages) meet all of this.

Check it on Alpine and NixOS before opening a pull request. Most glibc distributions work once those two do.

```sh
docker run --rm -it -v "$PWD:/pkg" alpine /pkg/app.AppImage --version
docker run --rm -it -v "$PWD:/pkg" nixos/nix /pkg/app.AppImage --version
```

### Programs needed at runtime

A package may call another program at runtime, such as Docker or `git`. It must still not need a *library* installed on the host. If the package cannot work without that program, say so in [`note`](/packaging/recipe#package-fields).

### When upstream ships nothing usable

If upstream publishes only glibc-linked binaries, only some architectures, or no releases at all, the package cannot be pinned directly. It may still be built in [pkgforge/builds](/packaging/builds), but that is a larger ask. Open a [request](/contributing/package-request) and explain the situation.

## Steps

### 1. Get the tools

You need a nightly build of Soar, since `soar recipe` is not in a stable release yet:

```sh
curl -fsSL "https://github.com/pkgforge/soar/releases/download/nightly/soar-$(uname -m)-linux" -o ~/.local/bin/soar
chmod +x ~/.local/bin/soar
```

Clone soarpkgs. The tree is mostly small text files with a long history, so a blobless clone is worth it:

```sh
git clone --filter=blob:none https://github.com/pkgforge/soarpkgs
cd soarpkgs
```

Set `GITHUB_TOKEN` so resolving does not run into GitHub's anonymous rate limit.

### 2. Add yourself as a maintainer

If this is your first package, add yourself to `maintainers.stav`:

```stav
maintainer yourname {
  name   = "Your Name"
  github = "YourGitHubName"
}
```

### 3. Write the recipe

For a project that publishes releases on GitHub, `soar recipe new` writes a starting point and pins the current release:

```sh
soar recipe new mytool owner/mytool -m yourname
```

Then read `packages/mytool/package.stav` and fix it up. Look at the [examples](/packaging/examples) and at [existing packages](https://github.com/pkgforge/soarpkgs/tree/main/packages) for something close to yours. Typically you will:

- set `category` and `repology`
- list the architectures upstream actually publishes for
- install the binary into `bin/`, and its licence, manual pages and completions where they belong
- add an `extra LICENSE` when the archive carries no licence

For anything that is not a GitHub release, write `packages/mytool/package.stav` yourself.

### 4. Pin and check it

```sh
soar recipe resolve mytool
soar recipe check
soar recipe verify mytool
```

`resolve` downloads every artifact and writes the pin. `check` is the gate CI runs. `verify` downloads the pinned artifacts again and checks that every install path is really in the archive.

None of these run the program. Download the pinned artifact and run it on Alpine and NixOS, as shown under [requirements](#appimages-onelfs-and-other-bundles), before opening the pull request.

### 5. Open a pull request

Commit `package.stav` and the pin, plus `maintainers.stav` if you changed it, and open a [pull request](https://github.com/pkgforge/soarpkgs/compare). The usual commit message is `mytool: init`.

CI runs `soar recipe check` on the whole tree and `soar recipe verify` on the packages you changed. A maintainer reviews the recipe and the pinned URLs, and will help fix anything that is off.

## After merging

You don't need to bump versions by hand. A scheduled job resolves every package daily and opens a pull request with the new pins. Change the recipe only when upstream changes how it publishes, such as renaming its assets.

If a release breaks the package, open a [broken package issue](https://github.com/pkgforge/soarpkgs/issues/new/choose) or send a fix.
