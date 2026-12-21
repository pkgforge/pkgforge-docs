# Metadata

soarpkgs publishes one index per architecture, generated from the tree by `soar recipe index` and converted to SQLite by `soar json2db`. Generation reads the tree and nothing else. No network, no build state, so the same tree always produces the same index, which is what makes the published file auditable.

## URLs

Everything is published on the [latest release](https://github.com/pkgforge/soarpkgs/releases/latest):

```
https://github.com/pkgforge/soarpkgs/releases/latest/download/metadata-${ARCH}.sdb.zstd
https://github.com/pkgforge/soarpkgs/releases/latest/download/metadata-${ARCH}.json
```

- `${ARCH}` is `x86_64-linux`, `aarch64-linux` or `riscv64-linux`
- Available as `.json` and `.sdb` (SQLite), each also as `.zstd`
- Every file has a `.sig` beside it, a minisign signature over that exact file
- Published twice a week, on Mondays and Thursdays

Soar uses `.sdb.zstd`, since it reads that directly. The JSON is there for anything else that wants to consume the index.

## Shape

```json
{
  "format": 1,
  "packages": [ ... ]
}
```

`format` is the index format version, so a client can tell an index it cannot read from one that merely lacks a field. Soar understands format `1` and refuses anything higher rather than guessing.

## Fields

One entry is a single package at a single version. A package with several pins contributes one entry each, newest first.

```json5
{
  // Identity
  "pkg_name":    "ripgrep",
  "pkg_type":    "static",      // static, appimage or onelf, measured from the download
  "description": "string",
  "version":     "16.0.0",
  "date":        "2026-11-22T22:59:48Z",   // when upstream published the release

  // The artifact
  "download_url": "https://github.com/...",
  "size":         2230229,      // bytes
  "bsum":         "string",     // BLAKE3, what soar verifies against
  "shasum":       "string",     // SHA-256, as the forge reports it

  // Metadata
  "src_url":    ["https://github.com/BurntSushi/ripgrep"],
  "homepage":   ["string"],
  "license":    ["MIT OR Unlicense"],   // one SPDX expression
  "maintainer": ["QaidVoid (contact@qaidvoid.dev)"],
  "category":   ["ConsoleOnly", "Utility"],
  "repology":   ["ripgrep"],
  "note":       ["string"],     // what the host must provide

  // What gets installed
  "files": [                    // absent means the artifact itself is the package
    { "source": "ripgrep-16.0.0-x86_64-unknown-linux-musl/rg", "to": "bin/rg" },
    { "source": "7zz", "to": "bin/7zz", "alias": ["bin/7z", "bin/7za"] }
  ],
  "extra": [                    // side files the artifact does not carry
    { "url": "string", "to": "LICENSE", "blake3": "string", "sha256": "string" }
  ]
}
```

Empty lists and absent values are left out rather than written as nulls, so a field you do not see is a field the package does not set.

`files` entries take their meaning from where they land: `bin/` is a command, `share/man/` a manual page. An empty `source` is the artifact itself. `alias` holds links to the file, relative to the package directory.

## Reading it

```bash
BASE="https://github.com/pkgforge/soarpkgs/releases/latest/download"
ARCH="$(uname -m)-linux"

# every package name
curl -qfsSL "${BASE}/metadata-${ARCH}.json" | jq -r '.packages[].pkg_name' | sort -u

# one package, in full
curl -qfsSL "${BASE}/metadata-${ARCH}.json" | jq '.packages[] | select(.pkg_name == "ripgrep")'

# search by name or description
curl -qfsSL "${BASE}/metadata-${ARCH}.json" \
  | jq '.packages[] | select((.pkg_name + " " + .description) | test("torrent"; "i"))'
```

## Verifying

```bash
BASE="https://github.com/pkgforge/soarpkgs/releases/latest/download"
ARCH="x86_64-linux"

curl -qfsSLO "${BASE}/metadata-${ARCH}.json"
curl -qfsSLO "${BASE}/metadata-${ARCH}.json.sig"
curl -qfsSLO "https://raw.githubusercontent.com/pkgforge/soarpkgs/main/keys/minisign.pub"

minisign -V -p minisign.pub -m "metadata-${ARCH}.json"
```

Soar does this for you, with the public key built in.
