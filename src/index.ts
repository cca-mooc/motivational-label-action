import { getConfig } from "./config";
import { ensurePullRequest, readEventPayload } from "./event";
import { postComment } from "./github";
import { fetchMotivationalQuote } from "./quotes";

async function run(): Promise<void> {
  try {
    const { token, label } = getConfig();
    const payload = await readEventPayload();
    const { owner, repo, prNumber, labels } = ensurePullRequest(payload);

    if (!labels.includes(label)) {
      console.log(
        `Label '${label}' not present on pull request #${prNumber}; skipping.`,
      );
      return;
    }

    const commentBody = await fetchMotivationalQuote();
    await postComment({
      token,
      owner,
      repo,
      issueNumber: prNumber,
      body: commentBody,
    });

    console.log(`Posted motivational comment to PR #${prNumber}.`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    process.exitCode = 1;
  }
}

void run();
