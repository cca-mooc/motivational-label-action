# Motivational Label Action

A GitHub Action that posts a random motivational comment on pull requests carrying a chosen label (default: `motivational`).

## Usage

```yaml
name: Motivational comment
on:
  pull_request:
    types: [opened, synchronize, reopened, labeled]

jobs:
  motivate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Add motivation
        uses: ./. # or ghcr/owner/repo@v1 when published
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          label: motivational
```

## Inputs

- `github-token` (optional): Token used to post the comment. Defaults to `${{ github.token }}`.
- `label` (optional): Label that triggers the motivational comment. Defaults to `motivational`.
- Quotes are fetched dynamically from https://type.fit/api/quotes.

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
