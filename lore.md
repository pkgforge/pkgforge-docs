# History & Lore

::: info
Written by [@Azathothas](https://github.com/Azathothas) in late 2024 for the original docs, and kept here as he wrote it. Only some link targets were updated, where a project moved or the link pointed somewhere other than what it names. Names like bincache, pkgcache and Toolpacks refer to projects that have since been retired. For what came after, see [About](/about#history).
:::

## Toolpacks

::: tip
- This, at the time of writing is, the **largest collection** of _`downloadable`_ (without requiring compilation) & _`up-to-date`_ [static binaries](https://en.wikipedia.org/wiki/Static_build) available on the public web.
- **`More >`** than all of these _COMBINED_: [andrew-d/static-binaries](https://github.com/andrew-d/static-binaries), [s.minos.io/archive/](https://github.com/minos-org/minos-static), [polaco1782/linux-static-binaries](https://github.com/polaco1782/linux-static-binaries), [borestad/static-binaries](https://github.com/borestad/static-binaries), [files.serverless.industries/bin/](https://github.com/perryflynn/static-binaries), [mosajjal/binary-tools](https://github.com/mosajjal/binary-tools), [ryanwoodsmall/static-binaries](https://github.com/ryanwoodsmall/static-binaries), [bol-van/bins](https://github.com/bol-van/bins)
- All of the projects listed above, served as inspirations at one point, so we thank the authors of these projects from the deepest of our hearts. PkgForge wouldn't exist without their work.
:::

[**@Azathothas**](https://github.com/Azathothas) used to be [bug bounty hunter](https://en.wikipedia.org/wiki/Bug_bounty_program), a long time ago in another life. He often had to set up pentesting environments on remote Servers, at that time there used to be [six2dez/reconftw](https://github.com/six2dez/reconftw), which installed a bunch of tools (often installing go/rust just to install the tools), this made the setup time awfully slow & frustrated him.

Eventually, **`~ July, 2023`**, he would start modifying the setup scripts, as well as maintaining some homegrown scripts by himself. In the best of case, it was simply a wrapper around [eget](https://github.com/zyedidia/eget), to just fetch a precompiled binary from GitHub. In the worst of cases, it was installing go/rust toolchains, same as reconftw was doing just to install the tools. So he started creating repos on GitHub to build & release these binaries using GH's CI, and then using eget to pull them. The number of repos grew, and it was harder and harder to maintain each, thus [ToolPacks](https://github.com/Azathothas/Toolpacks/tree/main) (The precursor to all our works) was created to centralize them all. You can find all the several iterations this repository went through over the years, on the [web-archive](https://web.archive.org/web/20240000000000*/https://github.com/Azathothas/Toolpacks). Toolpacks was eventually archived on `2025-01-01` as part of [a massive rewrite](https://github.com/pkgforge/bincache/issues/1).

[**@Azathothas**](https://github.com/Azathothas) recommends reading these articles if you need a technical justification:

- ["Static Linking Considered Harmful" Considered Harmful](https://gavinhoward.com/2021/10/static-linking-considered-harmful-considered-harmful/)
- [Dynamic Linking Is Bad For Apps And Static Linking Is Also Bad For Apps](https://belkadan.com/blog/2022/02/Dynamic-Linking-and-Static-Linking/)
- [Oasis Linux](https://github.com/oasislinux/oasis) & [Anton Samokhvalov](https://github.com/pg83)'s [Stalix](https://stal-ix.github.io/STALIX.html) both are distros specifically using only Static Binaries. Check their project page to learn Why.
- And then we have things like [Cosmopolitan Libc](https://github.com/jart/cosmopolitan) & [T2 SDE](https://t2sde.org/about.html), they are very different from a Static Binary POV, but their rationale for doing so applies to why Static Binaries must exist.

A special mention to [**@pwnwriter**](https://github.com/pwnwriter) who reached out to [**@Azathothas**](https://github.com/Azathothas), and created the very first Package manager [**Hysp**](https://github.com/pwnwriter/hysp) **~** [`Nov 17, 2023`](https://github.com/pwnwriter/hysp/commits/main/?after=f9f9f3c3933b6ed35f0682bdec91d420430f898e+104). Sadly, [**Hysp**](https://github.com/pwnwriter/hysp) was **archived on May 26, 2024**.

Another mention to [**@Xplshn**](https://github.com/xplshn) who created a package manager in sh called [**bdl**](https://github.com/xplshn/Handyscripts/blob/master/bdl) [`~ Dec 20, 2023`](https://github.com/xplshn/Handyscripts/commits/master/bdl?after=3505b7757e01d41ea45bc24203a68a0ec0aa9c64+34), which later turned into the Golang [**BigDL**](https://github.com/xplshn/bigdl) [`~ Feb 5, 2024`](https://github.com/xplshn/bigdl/commits/master/?after=f54b3ea0d1465993b97acb8b332c226d307223f6+349), which again turned into [**Dbin**](https://github.com/xplshn/dbin) [`~ Aug 23, 2024`](https://github.com/xplshn/dbin/commit/5ae3f34eb2c3995919c06e14f92750f9802068af).

Seeing all these efforts, and some encouragements on [Lobsters](https://lobste.rs/s/iqxjee/poor_man_s_package_manager_only), [**@Azathothas**](https://github.com/Azathothas) approached [**@QaidVoid**](https://github.com/QaidVoid) and [**Soar**](https://github.com/pkgforge/soar) received it's first commit on [**`Oct 3, 2024`**](https://github.com/pkgforge/soar/commit/06331f438a35dbb40da868fdc606b71f0272d7d9). One thing led to another, and the [**PkgForge**](https://github.com/pkgforge) Organization came into being on **`Nov 4, 2024`** to do everything _**officially**_ and have more control over the direction of all our projects.

## PkgCache

- [**@Azathothas**](https://github.com/Azathothas) drafted repos & projects which would eventually become [Toolpacks](https://github.com/Azathothas/Toolpacks), **~ July, 2023**, You can read more about it [above](#toolpacks).
- Life was fun & everything was okay until: [Azathothas/Toolpacks#28](https://github.com/Azathothas/Toolpacks/issues/28), this made [**@Azathothas**](https://github.com/Azathothas) go down a rabbit hole where he discovered formats like: [AppBundles](https://github.com/xplshn/pelf/) `|` [AppImages](https://github.com/ivan-hc/AM) `|` [FlatImages](https://github.com/flatimage/flatimage) `|` [RunImages](https://github.com/VHSgunzo/runimage)
- Those didn't really fit the theme of Toolpacks, and thus this repo came into Existence **~ Sep 25, 2024**, later it served as an ingestor, after [**SoarPkgs**](#soarpkgs) [`~ Nov 04, 2024`](https://github.com/pkgforge/soarpkgs/commit/47b3023010232dfe8b13a83a1daa688e57aa21f1)

## SoarPkgs

- [**@Azathothas**](https://github.com/Azathothas) drafted repos & projects which would eventually become [Toolpacks](https://github.com/Azathothas/Toolpacks), **~ July, 2023**, You can read more about it [above](#toolpacks).
- After [Azathothas/Toolpacks#28](https://github.com/Azathothas/Toolpacks/issues/28), PkgCache was created **~ Sep 25, 2024**, You can read more about it [above](#pkgcache).
- We realized it pretty quickly that, PkgCache wasn't sustainable, and a User Repository consisting of community submitted packages, just like [**ivan-hc/AM**](https://github.com/ivan-hc/AM), was desperately needed. Thus, [Soarpkgs](https://github.com/pkgforge/soarpkgs), came into existence [`~ Nov 04, 2024`](https://github.com/pkgforge/soarpkgs/commit/47b3023010232dfe8b13a83a1daa688e57aa21f1)
