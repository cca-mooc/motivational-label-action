"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchWithTimeout = fetchWithTimeout;
const DEFAULT_TIMEOUT_MS = 60_000;
async function fetchWithTimeout(url, options = {}) {
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
        });
        return response;
    }
    catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
            throw new Error(`Request to ${url} timed out after ${timeoutMs} ms`);
        }
        throw error;
    }
    finally {
        clearTimeout(timeoutId);
    }
}
