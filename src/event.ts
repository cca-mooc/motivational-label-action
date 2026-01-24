import { promises as fs } from "fs";

export type PullRequestLabel = {
  name?: string;
};

export type PullRequestPayload = {
  number: number;
  labels?: PullRequestLabel[];
};

export type RepositoryPayload = {
  owner: { login: string };
  name: string;
};

export type EventPayload = {
  pull_request?: PullRequestPayload;
  repository?: RepositoryPayload;
};

export type PullRequestContext = {
  owner: string;
  repo: string;
  prNumber: number;
  labels: string[];
};

export async function readEventPayload(): Promise<EventPayload> {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath) {
    throw new Error("GITHUB_EVENT_PATH is not set.");
  }

  const content = await fs.readFile(eventPath, "utf8");
  return JSON.parse(content) as EventPayload;
}

export function ensurePullRequest(payload: EventPayload): PullRequestContext {
  const pullRequest = payload.pull_request;
  const repository = payload.repository;

  if (!pullRequest || !repository) {
    throw new Error("This action only runs on pull_request events.");
  }

  if (!Array.isArray(pullRequest.labels)) {
    throw new Error(
      "Pull request labels are not available in the event payload.",
    );
  }

  return {
    owner: repository.owner.login,
    repo: repository.name,
    prNumber: pullRequest.number,
    labels: pullRequest.labels.map((label) => (label.name || "").toLowerCase()),
  };
}
