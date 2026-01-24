import { fetchWithTimeout } from "./http";
import { pickRandom } from "./random";

const QUOTES_URL = "https://type.fit/api/quotes";

export async function fetchMotivationalQuote(): Promise<string> {
  const quotes = await loadQuotes();
  const text = pickRandom(quotes);
  return text;
}

async function loadQuotes(): Promise<string[]> {
  const response = await fetchWithTimeout(QUOTES_URL, {
    headers: { "user-agent": "motivational-label-action" },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(
      `Failed to load quotes (status ${response.status}): ${message}`,
    );
  }

  const payload = (await response.json()) as Array<{ text?: string | null }>;
  const texts = payload
    .map((quote) => quote.text || "")
    .map((text) => text.trim())
    .filter(Boolean);

  if (texts.length === 0) {
    throw new Error("No quotes received from provider.");
  }

  return texts;
}
