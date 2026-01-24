import { fetchWithTimeout } from "./http";

export async function postComment(params: {
  token: string;
  owner: string;
  repo: string;
  issueNumber: number;
  body: string;
}): Promise<void> {
  const { token, owner, repo, issueNumber, body } = params;
  const url = `https://api.github.com/repos/${owner}/${repo}/issues/${issueNumber}/comments`;

  const response = await fetchWithTimeout(url, {
    method: "POST",
    headers: {
      authorization: `token ${token}`,
      "content-type": "application/json",
      "user-agent": "motivational-label-action",
    },
    body: JSON.stringify({ body }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      `Failed to create comment (status ${response.status}): ${text}`,
    );
  }
}
