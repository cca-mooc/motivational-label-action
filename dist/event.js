"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readEventPayload = readEventPayload;
exports.ensurePullRequest = ensurePullRequest;
const fs_1 = require("fs");
async function readEventPayload() {
    const eventPath = process.env.GITHUB_EVENT_PATH;
    if (!eventPath) {
        throw new Error("GITHUB_EVENT_PATH is not set.");
    }
    const content = await fs_1.promises.readFile(eventPath, "utf8");
    return JSON.parse(content);
}
function ensurePullRequest(payload) {
    const pullRequest = payload.pull_request;
    const repository = payload.repository;
    if (!pullRequest || !repository) {
        throw new Error("This action only runs on pull_request events.");
    }
    if (!Array.isArray(pullRequest.labels)) {
        throw new Error("Pull request labels are not available in the event payload.");
    }
    return {
        owner: repository.owner.login,
        repo: repository.name,
        prNumber: pullRequest.number,
        labels: pullRequest.labels.map((label) => (label.name || "").toLowerCase()),
    };
}
