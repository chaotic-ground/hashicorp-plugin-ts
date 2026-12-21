# hashicorp-plugin-ts

A TypeScript server for [HashiCorp go-plugin](https://github.com/hashicorp/go-plugin), used by the TypeScript Terraform Provider SDK.

This repository is an unofficial, automatically synced copy of `libs/hashicorp-plugin` from [entropitor/terraform-providers](https://github.com/entropitor/terraform-providers), packaged so that it can be installed from git. Upstream keeps the package private and unpublished. Use it at your own risk.

## Install

Releases are tags named `vX.Y.Z`. Each tag holds the compiled `dist/`, so nothing is built at install time. The version numbers are this mirror's own and unrelated to upstream, which publishes no versions.

```sh
npm install @entropitor/hashicorp-plugin@github:chaotic-ground/hashicorp-plugin-ts#v0.1.0
# or
pnpm add @entropitor/hashicorp-plugin@github:chaotic-ground/hashicorp-plugin-ts#v0.1.0
```

The package keeps its upstream name, `@entropitor/hashicorp-plugin`, so code written against upstream works unchanged.

Most people want [terraform-provider-sdk-ts](https://github.com/chaotic-ground/terraform-provider-sdk-ts), which depends on this package.

## How it is synced

Every day, [`sync.yml`](.github/workflows/sync.yml) extracts the history of `libs/hashicorp-plugin` (plus `LICENSE` and `NOTICE`) from upstream with `git filter-repo`, stores it in the `upstream` branch and merges it into `main`. If the merge conflicts, it opens an issue instead. [release-please](https://github.com/googleapis/release-please) then proposes a release from the merged commits. When that release is merged, [`release.yml`](.github/workflows/release.yml) builds the package and pushes the `vX.Y.Z` tag.

## Changes from upstream

Upstream files are not modified. Fixes that upstream lacks live in [`patches/`](patches), and `scripts/apply-patches.sh` applies them to `src/` before each build, so the `dist/` in a release tag includes them while `src/` stays as upstream has it. If upstream changes the patched lines, the patch stops applying and CI fails.

- `0001-listen-on-loopback.patch`: the plugin server listens on `127.0.0.1` instead of every interface. The handshake already tells Terraform to connect there, and the server does not check client certificates, so listening elsewhere only exposes it to the network. It also fails on hosts without IPv6.

This repository only adds files:

- `package.overlay.json` and `scripts/package.mjs`, which turn the upstream `package.json` into an installable one on release: a version, `exports` and `types`, the runtime dependencies that the upstream monorepo hoisted, and git URLs instead of `workspace:` dependencies.
- `tsconfig.build.json`, a standalone version of the upstream monorepo's TypeScript settings.
- `patches/` and `scripts/apply-patches.sh`, described above.
- `scripts/build.sh`, which runs the build steps that CI and releases share.
- `scripts/check.sh`, the workflows, the release-please files and this README.

## License

Apache License 2.0, see [LICENSE](LICENSE). Copyright entropitor BV. The [NOTICE](NOTICE) file is part of the license terms and is included in every release. Derivative works must keep it, and must keep the runtime warning that the SDK shows to provider users.
