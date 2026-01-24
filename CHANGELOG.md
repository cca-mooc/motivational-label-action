# Changelog

## [3.0.2] - 2026-01-24
- **Fix README example**. It requires the env var for github token to be set explicitly.

## [3.0.1] - 2026-01-24

### Fixed

- **Fixed missing `@actions/core` dependency at runtime.** The action now properly bundles all dependencies using `@vercel/ncc`, ensuring the action works out-of-the-box without requiring `node_modules/` to be committed.

## [3.0.0] - 2026-01-24

### Breaking Changes

- **Removed `github-token` input.** The action now automatically uses the `GITHUB_TOKEN` provided by GitHub Actions through the `github.token` context. Users must ensure their workflow has the `pull-requests: write` permission.

### Changed

- Improved error messages when permissions are insufficient, providing clear guidance on required permissions.
- Simplified action configuration by removing the need to explicitly pass the GitHub token.

### Migration Guide

Remove the `github-token` input from your workflow and ensure you have the required permissions:

```yaml
# Before (v2)
- uses: cca-mooc/motivational-label-action@v2
  with:
    github-token: ${{ github.token }}
    label: motivational

# After (v3)
permissions:
  pull-requests: write

jobs:
  motivate:
    runs-on: ubuntu-latest
    steps:
      - uses: cca-mooc/motivational-label-action@v3
        with:
          label: motivational
```

## [2.0.0] - 2026-01-24

### Breaking Changes

- **`github-token` input is now required.** Previously it was optional and could be provided via the `GITHUB_TOKEN` environment variable. Now it must be explicitly passed via the `with:` section in your workflow.

### Changed

- Removed the misleading `default` value from `github-token` input in `action.yml` (it was not being interpolated by GitHub Actions).
- Updated config validation to require `github-token` input at action runtime.
- Clarified documentation in README.

### Migration Guide

Update your workflow to explicitly provide the token:

```yaml
- uses: cca-mooc/motivational-label-action@v2
  with:
    github-token: ${{ github.token }}
    label: motivational
```

## [1.0.0] - 2026-01-24

### Initial Release

- GitHub Action that posts random motivational comments on PRs with a specific label.
- Supports configurable labels and GitHub token via input or environment variable.
