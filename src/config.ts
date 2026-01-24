const DEFAULT_LABEL = "motivational";

export type Config = {
  token: string;
  label: string;
};

export function getConfig(): Config {
  const token = getInput("github-token") || process.env.GITHUB_TOKEN || "";
  if (!token) {
    throw new Error(
      "GitHub token is required. Provide it via the github-token input or GITHUB_TOKEN env.",
    );
  }

  const label = (getInput("label") || DEFAULT_LABEL).toLowerCase();

  return { token, label };
}

function getInput(name: string, options?: { required?: boolean }): string {
  const envName = `INPUT_${name.replace(/ /g, "_").replace(/-/g, "_").toUpperCase()}`;
  const value = process.env[envName];

  if ((value === undefined || value.trim() === "") && options?.required) {
    throw new Error(`Input '${name}' is required but was not provided.`);
  }

  return value ? value.trim() : "";
}
