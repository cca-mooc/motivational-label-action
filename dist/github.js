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
        // Provide helpful error message for permission issues
        if (response.status === 403 || response.status === 401) {
            throw new Error(`Failed to create comment due to insufficient permissions (status ${response.status}).\n` +
                `Please ensure your workflow has the required permissions by adding:\n` +
                `\npermissions:\n` +
                `  pull-requests: write\n\n` +
                `Response: ${text}`);
        }
        throw new Error(`Failed to create comment (status ${response.status}): ${text}`);
    }
}
