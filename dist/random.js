"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pickRandom = pickRandom;
function pickRandom(items) {
    if (items.length === 0) {
        throw new Error("No items available to choose from.");
    }
    const index = Math.floor(Math.random() * items.length);
    return items[index];
}
