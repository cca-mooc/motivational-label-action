# Changelog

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
