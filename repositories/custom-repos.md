# Custom Repositories

[soarpkgs](/repositories/soarpkgs) is built into Soar. Any other repository that publishes an index Soar can read works the same way, whether somebody else runs it or you do.

## Adding one

```bash
soar repo add myrepo "https://example.com/metadata-x86_64-linux.sdb.zstd" --pubkey "RWQ..."
soar sync
soar list myrepo
```

`soar repo` also has `update`, `remove` and `list`. See [Repository Management](https://soar.qaidvoid.dev/repo) for every option.

Or declare it in the configuration. In `soar.stav` (nightly Soar):

```stav
repository myrepo {
  url      = "https://example.com/metadata-#{self.arch}-linux.sdb.zstd"
  pubkey   = "RWQ..."
  priority = 10
}
```

In `config.toml` (Soar 0.14 and older):

```toml
[[repositories]]
name   = "myrepo"
url    = "https://example.com/metadata-x86_64-linux.sdb.zstd"
pubkey = "RWQ..."
```

| Key | Notes |
|---|---|
| `url` | The index. A local path works too, such as `~/repo/metadata.json`. |
| `pubkey` | Base64 minisign public key. |
| `enabled` | `false` keeps the repository configured without using it. |
| `priority` | When several repositories have a package, the highest priority wins. soarpkgs is `0`. (`soar.stav` only) |
| `desktop_integration` | Whether packages get desktop entries and icons. |
| `sync_interval` | How long the metadata stays fresh, such as `3h`. Also `always` and `never`. |

See [Configuration](https://soar.qaidvoid.dev/configuration#repositories) for the rest.

::: warning
A repository without a `pubkey` is unsigned, and Soar cannot tell you whether its index is the one its author published. Prefer one that signs, and pass the key when you add it.
:::

## Running your own

The easiest way is the way soarpkgs does it: a tree of [stav recipes](/packaging/), managed with [`soar recipe`](/packaging/tooling), which needs nightly Soar for now.

```sh
mkdir ~/soar-recipes && cd ~/soar-recipes
```

Name yourself in `maintainers.stav`:

```stav
maintainer me {
  name   = "Your Name"
  github = "your-github-name"
}
```

Write and pin recipes, then generate an index per architecture:

```sh
soar recipe new bat sharkdp/bat -m me
soar recipe new hyperfine sharkdp/hyperfine -m me
soar recipe interface

soar recipe check
soar recipe index --arch x86_64-linux -o dist/metadata-x86_64-linux.json
soar recipe index --arch aarch64-linux -o dist/metadata-aarch64-linux.json
```

A local repository needs nothing more. Point Soar at the directory:

```stav
repository mine {
  url           = "~/soar-recipes/dist/metadata-#{self.arch}-linux.json"
  priority      = 10
  sync_interval = "always"
}
```

`sync_interval = "always"` reads the index on every command, so a new index takes effect at once. After `soar recipe resolve` pins a newer release, write the index again.

Nothing requires stav, however. The [index](/repositories/metadata) is a plain JSON format, and any generator that emits it will do.

## Publishing

To publish over HTTPS, convert the index to SQLite, compress it and sign it. Soar accepts `.json` or `.sdb`, either of them optionally compressed with zstd. The SQLite form is worth generating for a large repository, since Soar reads it directly instead of importing it on every sync.

```bash
soar json2db metadata-x86_64-linux.json metadata-x86_64-linux.sdb -r myrepo
zstd -19 metadata-x86_64-linux.sdb
minisign -S -s minisign.key -m metadata-x86_64-linux.sdb.zstd -x metadata-x86_64-linux.sdb.zstd.sig
```

Publish the `.sig` beside each file, at the same URL with `.sig` appended, and hand out the public key with the repository. soarpkgs' own [release workflow](https://github.com/pkgforge/soarpkgs/blob/main/.github/workflows/release-metadata.yaml) does exactly this on GitHub Actions and is a reasonable template.
