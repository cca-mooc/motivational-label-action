# Motivational Label Action

A GitHub Action that posts a random motivational comment on pull requests carrying a chosen label (default: `motivational`).

## Usage

```yaml
name: Motivational comment
on:
  pull_request:
    types: [opened, synchronize, reopened, labeled]

permissions:
  pull-requests: write

jobs:
  motivate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Add motivation
        uses: cca-mooc/motivational-label-action@v3
        with:
          label: motivational
```

## Inputs

- `label` (optional): Label that triggers the motivational comment. Defaults to `motivational`.

## Permissions

The action automatically uses the `GITHUB_TOKEN` provided by GitHub Actions. Your workflow must grant the following permission:

```yaml
permissions:
  pull-requests: write
```

Quotes are fetched dynamically from https://type.fit/api/quotes.

## Versioning

Consumers of this action can choose how strictly to pin versions:

- Use `@v3` to get the latest non-breaking v3.x updates.
- Use `@v3.0.0` to pin to a specific release.
- For maximum supply-chain security, pin to a full commit SHA.

Maintainers: keep the movable major tag up to date with the latest v3 release. For example, after publishing `v3.0.0`, set `v3` to point to that tag:

```bash
# Create or update the major tag to the v3.0.0 release
git tag -f v3 v3.0.0
# Push the major tag (force is expected when moving the tag between releases)
git push origin v3 --force
```

## Behavior

- Runs only on `pull_request` events.
- Checks whether the pull request has the configured label (case-insensitive).
- Fetches a random motivational quote and posts it when the label is present.

## Development

```bash
npm ci
npm run build
```

The compiled action entrypoint is `dist/index.js`.

## License

MIT
