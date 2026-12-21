# Security

## What Soar checks

```
hash recorded in the soarpkgs tree
  -> signed index          minisign, public key in keys/ and built into Soar
  -> artifact checked against that hash
```

- **The index is signed.** Soar checks its [minisign](https://jedisct1.github.io/minisign/) signature before reading it, with the key it ships for soarpkgs and whichever key you configured for any [other repository](/repositories/custom-repos).
- **Every download is hashed.** Each artifact in the index carries a BLAKE3 hash. Soar verifies the download against it before anything is unpacked, and refuses the package if it does not match.
- **The two checks are independent.** A validly signed index carrying a wrong hash still fails at install, so a repository cannot sign its way past a hash somebody reviewed.

## What soarpkgs guarantees

The format is the first line of defence. Nothing in soarpkgs executes, so there is no build script whose behaviour has to be taken on trust. A package is a URL, a hash and a list of paths, all visible in the diff of the commit that added it.

- Every artifact is pinned by its BLAKE3 hash, in git. Changing what a package downloads means changing a line somebody has to approve, and scheduled updates arrive as pull requests for the same reason.
- Every package states its upstream, through `update` or `source`, so provenance is always visible.
- Install paths are checked by the schema to stay inside the archive and the package.
- Anyone can verify a package without trusting the repository: download the pinned URL, hash it, compare against the pin. `soar recipe verify` does exactly that.

## Where trust moves

Pinning upstream's artifact instead of building it means trust moves upstream. We pin and verify the bytes upstream published. We do not vouch for what those bytes do. That is a better trade than trusting a build nobody can reproduce, but it is still a trade, and it is why packages are reviewed before merging.

Packages that cannot be pinned from an upstream release are built in [pkgforge/builds](/packaging/builds), which pins its sources by commit and its toolchains by image digest, attests build provenance through [GitHub artifact attestations](https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations), and rebuilds published packages on a schedule to check they still reproduce.

## What Soar does on your system

- **No superuser.** Packages install under your home directory. `soar --system` installs system-wide, and needs root only because writing outside your home requires it.
- **No distribution packages touched.** Soar writes only to its own directories.
- **HTTPS for remote metadata.** Plain http metadata is refused unless signature verification is on with a configured key.

## Reporting

- **Soar**: open a [security advisory](https://github.com/pkgforge/soar/security/advisories/new)
- **Packages**: open a [private security advisory](https://github.com/pkgforge/soarpkgs/security/advisories/new) on soarpkgs, or a public issue if disclosure would not make things worse. See [SECURITY.md](https://github.com/pkgforge/soarpkgs/blob/main/SECURITY.md).

High and critical issues are addressed within 24 hours of being reported.
