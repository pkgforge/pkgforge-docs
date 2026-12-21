# Package Request

## Request a new package

1. Check whether it already exists: [soarpkgs.qaidvoid.dev](https://soarpkgs.qaidvoid.dev), and search the [existing issues](https://github.com/pkgforge/soarpkgs/issues)
2. Open a [package request](https://github.com/pkgforge/soarpkgs/issues/new/choose)

The template asks for:

- the command you would run after installing it
- where it is released, with a link to the releases page
- portability: whether it needs FUSE, and whether it works on musl distributions such as Alpine and non-FHS distributions such as NixOS

The last one decides most requests. See the [requirements](/contributing/creating-packages#requirements).

## Add it yourself

Most packages are a short recipe and a pin generated for you. See [Creating Packages](/contributing/creating-packages).

## What gets accepted

- An active upstream, clear licensing, and no equivalent already in the repository. Open source is strongly preferred.
- It runs on any recent distribution with nothing installed on the host first.
- It is pinnable. A project that publishes a release artifact per architecture is a few lines. One that publishes nothing, or ships glibc-linked binaries only, has to be built in [pkgforge/builds](/packaging/builds) first, which is a larger ask and is why that repository stays small.
