import * as core from "@actions/core";

const DEFAULT_LABEL = "motivational";

export type Config = {
  token: string;
  label: string;
};

export function getConfig(): Config {
  // GitHub automatically provides GITHUB_TOKEN environment variable
  // which is equivalent to github.token context
  const token = process.env.GITHUB_TOKEN || "";

  if (!token) {
    throw new Error(
      "GITHUB_TOKEN is not available. This should be automatically provided by GitHub Actions.",
    );
  }

  // Read the label input using @actions/core
  const label = (core.getInput("label") || DEFAULT_LABEL).toLowerCase();

  return { token, label };
}
