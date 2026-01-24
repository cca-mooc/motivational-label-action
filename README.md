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
        uses: cca-mooc/motivational-label-action@v2
        with:
          github-token: ${{ github.token }}
          label: motivational
```

## Inputs

- `github-token` (required): Token used to post the comment.
- `label` (optional): Label that triggers the motivational comment. Defaults to `motivational`.
- Quotes are fetched dynamically from https://type.fit/api/quotes.

## Versioning

Consumers of this action can choose how strictly to pin versions:

- Use `@v2` to get the latest non-breaking v2.x updates.
- Use `@v2.0.0` to pin to a specific release.
- For maximum supply-chain security, pin to a full commit SHA.

Maintainers: keep the movable major tag up to date with the latest v2 release. For example, after publishing `v2.0.0`, set `v2` to point to that tag:

```bash
# Create or update the major tag to the v2.0.0 release
git tag -f v2 v2.0.0
# Push the major tag (force is expected when moving the tag between releases)
git push origin v2 --force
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
