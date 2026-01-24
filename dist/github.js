"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postComment = postComment;
const http_1 = require("./http");
async function postComment(params) {
    const { token, owner, repo, issueNumber, body } = params;
    const url = `https://api.github.com/repos/${owner}/${repo}/issues/${issueNumber}/comments`;
    const response = await (0, http_1.fetchWithTimeout)(url, {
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
        throw new Error(`Failed to create comment (status ${response.status}): ${text}`);
    }
}
