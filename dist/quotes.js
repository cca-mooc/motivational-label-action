"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchMotivationalQuote = fetchMotivationalQuote;
const http_1 = require("./http");
const random_1 = require("./random");
const QUOTES_URL = "https://type.fit/api/quotes";
async function fetchMotivationalQuote() {
    const quotes = await loadQuotes();
    const text = (0, random_1.pickRandom)(quotes);
    return text;
}
async function loadQuotes() {
    const response = await (0, http_1.fetchWithTimeout)(QUOTES_URL, {
        headers: { "user-agent": "motivational-label-action" },
    });
    if (!response.ok) {
        const message = await response.text();
        throw new Error(`Failed to load quotes (status ${response.status}): ${message}`);
    }
    const payload = (await response.json());
    const texts = payload
        .map((quote) => quote.text || "")
        .map((text) => text.trim())
        .filter(Boolean);
    if (texts.length === 0) {
        throw new Error("No quotes received from provider.");
    }
    return texts;
}
