"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const event_1 = require("./event");
const github_1 = require("./github");
const quotes_1 = require("./quotes");
async function run() {
    try {
        const { token, label } = (0, config_1.getConfig)();
        const payload = await (0, event_1.readEventPayload)();
        const { owner, repo, prNumber, labels } = (0, event_1.ensurePullRequest)(payload);
        if (!labels.includes(label)) {
            console.log(`Label '${label}' not present on pull request #${prNumber}; skipping.`);
            return;
        }
        const commentBody = await (0, quotes_1.fetchMotivationalQuote)();
        await (0, github_1.postComment)({
            token,
            owner,
            repo,
            issueNumber: prNumber,
            body: commentBody,
        });
        console.log(`Posted motivational comment to PR #${prNumber}.`);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error(message);
        process.exitCode = 1;
    }
}
void run();
